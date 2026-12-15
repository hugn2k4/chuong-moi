import { getStore } from "@/lib/store";
import { SITE } from "@/lib/content";
import { parseVN } from "@/lib/time";

export const dynamic = "force-dynamic";

const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

// File lịch (.ics) để iPhone, Outlook, lịch máy tính thêm sự kiện một chạm.
export async function GET() {
  const e = await getStore().getEvent();
  const start = parseVN(e.calendarStart);
  if (!start) return new Response("Chưa đặt giờ bắt đầu", { status: 404 });
  const end = parseVN(e.calendarEnd) ?? new Date(start.getTime() + 3 * 3600_000);
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Chuong Moi//VI",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:chuong-moi-${fmt(start)}@grad.hungle.me`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${esc(`Lễ tốt nghiệp của ${SITE.name}`)}`,
    `LOCATION:${esc(`${e.venue}, ${e.school}, ${e.address}`)}`,
    `DESCRIPTION:${esc(`${SITE.title} · ${SITE.major} · ${SITE.cohort}\n${SITE.url}`)}`,
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc("Ngày mai là lễ tốt nghiệp của Hùng")}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return new Response(ics, {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="le-tot-nghiep-hung.ics"' },
  });
}
