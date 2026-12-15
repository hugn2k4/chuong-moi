import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { after } from "next/server";
import Envelope from "@/components/Envelope";
import InviteView from "@/components/InviteView";
import { getStore } from "@/lib/store";
import { letterFor } from "@/lib/personalize";
import { SITE } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guest = await getStore().getGuestBySlug(slug);
  if (!guest) return {};
  const title = `Thư mời gửi ${guest.displayName} · ${SITE.title}`;
  return {
    title,
    description: `Lễ tốt nghiệp của ${SITE.name} · ${SITE.major} · ${SITE.cohort}`,
    openGraph: { title, description: SITE.tagline, type: "website" },
  };
}

export default async function GuestInvite({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const store = getStore();
  const guest = await store.getGuestBySlug(slug);
  if (!guest) notFound();
  const [templates, event] = await Promise.all([store.getTemplates(), store.getEvent()]);
  const letter = letterFor(guest, templates);

  after(() => store.addView(guest.id).catch(() => {}));

  return (
    <>
      <Envelope storageKey={slug} addressee={guest.displayName} greeting={`${letter.salutation.toLowerCase()} ${guest.displayName}`} headline={letter.headline} />
      <InviteView slug={slug} letter={letter} event={event} partySize={guest.partySize} wishes={(await store.listWishes()).map((w) => ({ id: w.id, name: w.name, message: w.message, createdAt: w.createdAt }))} guestName={guest.displayName} />
    </>
  );
}
