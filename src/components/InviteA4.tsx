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
  salutation?: string;
  event: EventSettings;
  qr: string;
  link?: string;
};

// Tờ thư mời khổ A4 (794×1123 px ở 96 dpi). Xuất PNG ×2 để gửi Messenger, hoặc PDF để in.
/** Giới hạn khuyến nghị cho đoạn thư + lời nhắn để vừa tờ A4 */
export const A4_TEXT_SOFT_LIMIT = 600;
export const A4_TEXT_MAX = 850;

function bodySize(chars: number) {
  if (chars <= 520) return { fontSize: 16, lineHeight: 1.62 };
  if (chars <= 700) return { fontSize: 15, lineHeight: 1.58 };
  return { fontSize: 14, lineHeight: 1.55 };
}

/** Tách "Thứ Bảy, ngày 16 tháng 01 năm 2027" thành 2 dòng gọn gàng */
function splitDate(text: string) {
  const i = text.indexOf(",");
  return i > 0 ? [text.slice(0, i).trim(), text.slice(i + 1).trim()] : [text];
}

export default function InviteA4({ id, displayName, invitation, message, thanks, salutation = "Kính gửi", event, qr }: Props) {
  const body = bodySize(invitation.length + Math.round(message.length * 1.3));
  const dateLines = splitDate(event.dateText);
  return (
    <div
      id={id}
      className="relative isolate flex flex-col overflow-hidden bg-giay text-muc"
      style={{ width: 794, height: 1123, padding: "52px 64px 46px", fontFamily: "'Be Vietnam Pro', sans-serif" }}
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 overflow-hidden" style={{ height: 560 }}>
        <img src={IMAGES.background} alt="" className="absolute max-w-none object-cover" style={{ left: -30, top: -30, width: "calc(100% + 60px)", height: "calc(100% + 60px)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(247,244,236,.45) 0%, rgba(247,244,236,.7) 55%, #F7F4EC 100%)" }} />
      </div>

      <div className="flex shrink-0 items-start justify-between">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-xs tracking-[0.08em] text-xanh">THƯ MỜI · {SITE.cohort} · {SITE.years.replace(/\s/g, "")}</p>
          <p className="font-serif italic" style={{ fontSize: 62, lineHeight: 1 }}>{SITE.title}</p>
        </div>
        <Seal size={70} id={`seal-a4-${id ?? "x"}`} style={{ transform: "rotate(10deg)", marginTop: 4 }} />
      </div>

      <div className="relative shrink-0" style={{ height: 292, marginTop: 14 }}>
        <div className="bong-giay absolute inset-x-0 bottom-0" style={{ top: 36 }}>
          <div className="h-full w-full bg-xanh" style={{ clipPath: brush(91), padding: 16 }}>
            <div className="relative h-full w-full">
              <img src={IMAGES.letterPrint} alt="" className="block h-full w-full object-cover" style={{ objectPosition: "50% 18%" }} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(16,34,70,.82) 0%, rgba(16,34,70,.5) 34%, rgba(16,34,70,0) 58%)" }} />
            </div>
          </div>
        </div>
        {IMAGES.cutout && (
          <img src={IMAGES.cutout} alt="" className="absolute object-contain object-bottom" style={{ left: 340, width: 260, top: 0, height: 288, filter: "grayscale(1) sepia(1) hue-rotate(178deg) saturate(2.4) brightness(.85) contrast(1.15)" }} />
        )}
        <div className="absolute flex flex-col gap-1 text-giay" style={{ left: 40, top: 72 }}>
          <p className="font-serif" style={{ fontSize: 96, lineHeight: 0.9, letterSpacing: "-0.02em" }}>2026</p>
          <p className="font-tay text-2xl text-giay">khép bốn năm,<br />mở một chương ✦</p>
        </div>
        <span className="absolute" style={{ right: 34, top: 70 }}>
          <Sparkle size={28} stroke="#F7F4EC" />
        </span>
      </div>

      <div className="mt-5 shrink-0">
        <p className="text-xs uppercase tracking-[0.24em] text-muc-nhat">{salutation}</p>
        <p className="font-serif" style={{ fontSize: 34, lineHeight: 1.12 }}>{displayName}</p>
      </div>
      <div className="min-h-0 overflow-hidden">
        <p className="mt-3 text-[#2A3656]" style={{ ...body, textWrap: "pretty" }}>{invitation}</p>
        {message && <p className="mt-2.5 font-tay leading-snug text-xanh" style={{ fontSize: body.fontSize + 5 }}>{message}</p>}
      </div>

      <div className="mt-5 grid shrink-0 gap-6 border-y py-4" style={{ gridTemplateColumns: "1.15fr 1.15fr 0.7fr", borderTopWidth: 1.5, borderTopColor: "#1D3B6E", borderBottomStyle: "dashed", borderBottomColor: "#9FB2D2" }}>
        <div className="flex flex-col gap-1">
          <p className="text-[11px] tracking-[0.2em] text-muc-nhat">THỜI GIAN</p>
          <p className="font-serif text-[26px] leading-tight">{event.timeText}</p>
          <p className="text-sm font-medium leading-snug text-xanh">
            {dateLines.map((l, i) => (
              <span key={i} className="block" style={{ textWrap: "balance" }}>{l}</span>
            ))}
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-[11px] tracking-[0.2em] text-muc-nhat">ĐỊA ĐIỂM</p>
          <p className="font-serif text-[22px] leading-tight">{event.venue}</p>
          <p className="text-[13px] leading-normal text-[#2A3656]" style={{ textWrap: "balance" }}>{event.school}<br />{event.address}</p>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-[11px] tracking-[0.2em] text-muc-nhat">LIÊN HỆ</p>
          <p className="font-serif text-[22px] leading-tight">{SITE.shortName}</p>
          <p className="font-mono text-sm">{formatPhone(event.phone)}</p>
        </div>
      </div>

      <div className="mt-auto flex shrink-0 items-end justify-between pt-4">
        <div>
          <p className="text-sm text-muc-nhat">{thanks}</p>
          <p className="font-serif italic" style={{ fontSize: 40, lineHeight: 1.1 }}>{SITE.shortName}</p>
          <p className="mt-1 text-xs text-muc-nhat">{SITE.name} · {SITE.major} · {SITE.cohort}</p>
        </div>
        <div className="flex items-end gap-3.5">
          <p className="pb-0.5 text-right font-tay text-xl leading-tight text-xanh">
            quét mã để xem thư mời
            <br />
            &amp; hướng dẫn đường đến
          </p>
          <img src={qr} alt="Mã QR tới thư mời riêng" width={96} height={96} className="border-[1.5px] border-xanh bg-white p-1.5" />
        </div>
      </div>
    </div>
  );
}
