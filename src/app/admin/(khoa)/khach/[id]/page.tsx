import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { getStore } from "@/lib/store";
import { letterFor, slugify } from "@/lib/personalize";
import { siteOrigin } from "@/lib/origin";
import GuestForm from "@/components/admin/GuestForm";
import Exporter from "@/components/admin/Exporter";
import InviteA4 from "@/components/InviteA4";
import ScaleBox from "@/components/admin/ScaleBox";
import { deleteGuest } from "../../../actions";

export default async function GuestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const store = getStore();
  const guest = await store.getGuest(id);
  if (!guest) notFound();
  const [templates, event, origin] = await Promise.all([store.getTemplates(), store.getEvent(), siteOrigin()]);
  const letter = letterFor(guest, templates);
  const link = `${origin}/m/${guest.slug}`;
  const qr = await QRCode.toDataURL(link, { margin: 1, width: 300, color: { dark: "#1D3B6Eff", light: "#FFFFFFff" } });
  const fileName = `thu-moi-${slugify(guest.displayName).replace(/-[a-z0-9]{4}$/, "")}`;

  return (
    <div className="flex flex-col gap-6">
      <Link href="/admin" className="text-sm text-muc-nhat hover:text-xanh">← Danh sách khách</Link>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="flex flex-col gap-6">
          <section className="rounded-3xl bg-trang p-6">
            <h1 className="mb-4 font-serif text-3xl">{guest.displayName}</h1>
            <GuestForm guest={guest} />
          </section>
          <section className="rounded-3xl bg-trang p-6">
            <h2 className="mb-3 font-serif text-xl">Gửi thư mời</h2>
            <Exporter nodeId="a4" fileName={fileName} link={link} chat={letter.chat(link)} guestId={guest.id} sent={guest.status === "da-gui"} />
          </section>
          <form action={deleteGuest}>
            <input type="hidden" name="id" value={guest.id} />
            <button className="text-sm text-sap hover:underline">Xoá khách này</button>
          </form>
        </div>
        <div className="flex flex-col items-center gap-2">
          <p className="self-start text-sm text-muc-nhat">Xem trước tờ A4 (bản tải về có độ nét gấp đôi)</p>
          <div className="w-full max-w-[600px]">
            <ScaleBox width={794} height={1123}>
              <InviteA4 id="a4" displayName={guest.displayName} invitation={letter.invitation} salutation={letter.salutation} message={letter.message} thanks={letter.thanks} event={event} qr={qr} link={link} />
            </ScaleBox>
          </div>
        </div>
      </div>
    </div>
  );
}
