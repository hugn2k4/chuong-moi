import Envelope from "@/components/Envelope";
import InviteView from "@/components/InviteView";
import { getStore } from "@/lib/store";
import { GENERIC_VOICE, letterFor } from "@/lib/personalize";

export const dynamic = "force-dynamic";

export default async function GeneralInvite() {
  const store = getStore();
  const [templates, event] = await Promise.all([store.getTemplates(), store.getEvent()]);
  const letter = letterFor(null, templates);
  return (
    <>
      <Envelope storageKey="chung" addressee={GENERIC_VOICE.displayName} greeting="kính gửi mọi người" headline={letter.headline} />
      <InviteView slug={null} letter={letter} event={event} partySize={1} wishes={(await store.listWishes()).map((w) => ({ id: w.id, name: w.name, message: w.message, createdAt: w.createdAt }))} />
    </>
  );
}
