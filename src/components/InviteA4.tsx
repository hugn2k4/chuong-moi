/* eslint-disable @next/next/no-img-element */
import { brush } from "@/lib/shapes";
import { IMAGES, SITE } from "@/lib/content";
import { formatPhone } from "@/lib/personalize";
import type { EventSettings } from "@/lib/types";
import { Seal, Sparkle } from "./Doodles";

type Props = {
  id?: string;
  displayName: string;
  invitation: string;
  message: string;
  thanks: string;
  event: EventSettings;
  qr: string;
  link: string;
};

// Tờ thư mời khổ A4 (794×1123 px ở 96 dpi). Xuất PNG ×2 để gửi Messenger, hoặc PDF để in.
export default function InviteA4({ id, displayName, invitation, message, thanks, event, qr, link }: Props) {
  return (
    <div
      id={id}
      className="relative isolate flex flex-col overflow-hidden bg-giay text-muc"
      style={{ width: 794, height: 1123, padding: "56px 64px 52px", fontFamily: "'Be Vietnam Pro', sans-serif" }}
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 overflow-hidden" style={{ height: 560 }}>
        <img src={IMAGES.background} alt="" className="absolute max-w-none object-cover" style={{ left: -30, top: -30, width: "calc(100% + 60px)", height: "calc(100% + 60px)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(247,244,236,.45) 0%, rgba(247,244,236,.7) 55%, #F7F4EC 100%)" }} />
      </div>

      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-xs tracking-[0.08em] text-xanh">THƯ MỜI · v4.0 · {SITE.cohort} · {SITE.years.replace(/\s/g, "")}</p>
          <p className="font-serif italic" style={{ fontSize: 70, lineHeight: 1 }}>{SITE.title}</p>
        </div>
        <Seal size={78} id={`seal-a4-${id ?? "x"}`} style={{ transform: "rotate(10deg)", marginTop: 4 }} />
      </div>

      <div className="relative" style={{ height: 372, marginTop: 22 }}>
        <div className="bong-giay absolute inset-x-0 bottom-0" style={{ top: 48 }}>
          <div className="h-full w-full bg-xanh" style={{ clipPath: brush(91), padding: 16 }}>
            <div className="relative h-full w-full">
              <img src={IMAGES.letterPrint} alt="" className="block h-full w-full object-cover" style={{ objectPosition: "50% 18%" }} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(16,34,70,.82) 0%, rgba(16,34,70,.5) 34%, rgba(16,34,70,0) 58%)" }} />
            </div>
          </div>
        </div>
        {IMAGES.cutout && (
          <img src={IMAGES.cutout} alt="" className="absolute object-contain object-bottom" style={{ left: 330, width: 300, top: 0, height: 364, filter: "grayscale(1) sepia(1) hue-rotate(178deg) saturate(2.4) brightness(.85) contrast(1.15)" }} />
        )}
        <div className="absolute flex flex-col gap-1 text-giay" style={{ left: 40, top: 112 }}>
          <p className="font-serif" style={{ fontSize: 108, lineHeight: 0.9, letterSpacing: "-0.02em" }}>2026</p>
          <p className="font-tay text-2xl text-giay">khép bốn năm,<br />mở một chương ✦</p>
        </div>
        <span className="absolute" style={{ right: 34, top: 88 }}>
          <Sparkle size={28} stroke="#F7F4EC" />
        </span>
      </div>

      <div className="mt-[30px]">
        <p className="text-xs tracking-[0.24em] text-muc-nhat">KÍNH GỬI</p>
        <p className="font-serif" style={{ fontSize: 38, lineHeight: 1.1 }}>{displayName}</p>
      </div>
      <p className="mt-3.5 text-base leading-[1.65] text-[#2A3656]">{invitation}</p>
      {message && <p className="mt-3 font-tay text-[21px] leading-snug text-xanh">{message}</p>}

      <div className="mt-[26px] grid grid-cols-3 gap-6 border-y py-5" style={{ borderTopWidth: 1.5, borderTopColor: "#1D3B6E", borderBottomStyle: "dashed", borderBottomColor: "#9FB2D2" }}>
        <div className="flex flex-col gap-1">
          <p className="text-[11px] tracking-[0.2em] text-muc-nhat">THỜI GIAN</p>
          <p className="font-serif text-[26px] leading-tight">{event.timeText}</p>
          <p className="text-sm font-medium text-xanh">{event.dateText}</p>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-[11px] tracking-[0.2em] text-muc-nhat">ĐỊA ĐIỂM</p>
          <p className="font-serif text-[22px] leading-tight">{event.venue}</p>
          <p className="text-[13px] leading-normal text-[#2A3656]">{event.school}<br />{event.address}</p>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-[11px] tracking-[0.2em] text-muc-nhat">LIÊN HỆ</p>
          <p className="font-serif text-[22px] leading-tight">{SITE.shortName}</p>
          <p className="font-mono text-sm">{formatPhone(event.phone)}</p>
        </div>
      </div>

      <div className="mt-auto flex items-end justify-between">
        <div>
          <p className="text-sm text-muc-nhat">{thanks}</p>
          <p className="font-serif italic" style={{ fontSize: 44, lineHeight: 1.1 }}>{SITE.shortName}</p>
          <p className="mt-1 text-xs text-muc-nhat">{SITE.name} · {SITE.major} · {SITE.cohort}</p>
        </div>
        <div className="flex items-center gap-3.5">
          <div className="flex flex-col items-end gap-1 text-right">
            <p className="font-tay text-lg leading-tight text-xanh">quét để xem thư mời<br />&amp; xác nhận tham dự</p>
            <p className="font-mono text-xs">{link.replace(/^https?:\/\//, "")}</p>
          </div>
          <img src={qr} alt="Mã QR tới thư mời riêng" width={104} height={104} className="border-[1.5px] border-xanh bg-white p-1.5" />
        </div>
      </div>
    </div>
  );
}
