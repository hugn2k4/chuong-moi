"use client";

import { useNow } from "@/lib/useClient";
import { parseVN } from "@/lib/time";

const dayVN = (t: number) => Math.floor((t + 7 * 3600_000) / 86_400_000);

/** Dòng chữ ngắn: "còn 12 ngày nữa ✦" */
export default function Countdown({ start, className = "" }: { start: string; className?: string }) {
  const now = useNow();
  const target = parseVN(start);
  if (!now || !target) return null;
  const diff = dayVN(target.getTime()) - dayVN(now);
  const text = diff > 1 ? `còn ${diff} ngày nữa` : diff === 1 ? "ngày mai là lễ rồi" : diff === 0 ? "hôm nay là ngày lễ!" : null;
  if (!text) return null;
  return <span className={className}>{text} ✦</span>;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Đồng hồ đếm ngược lớn: ngày · giờ · phút · giây */
export function CountdownClock({ start, end }: { start: string; end: string }) {
  const now = useNow();
  const s = parseVN(start);
  const e = parseVN(end) ?? (s ? new Date(s.getTime() + 3 * 3600_000) : null);
  if (!s) return null;

  if (now && e && now >= s.getTime() && now < e.getTime()) {
    return (
      <div className="flex flex-col items-center gap-1 py-2 text-center">
        <p className="font-serif text-3xl">Buổi lễ đang diễn ra</p>
        <p className="font-tay text-xl text-xanh">mọi người vào hội trường nha ✦</p>
      </div>
    );
  }
  if (now && e && now >= e.getTime()) {
    return (
      <div className="flex flex-col items-center gap-1 py-2 text-center">
        <p className="font-serif text-3xl">Chương mới đã bắt đầu</p>
        <p className="font-tay text-xl text-xanh">cảm ơn mọi người đã đến chung vui ✦</p>
      </div>
    );
  }

  const left = now ? Math.max(0, s.getTime() - now) : 0;
  const units = [
    { v: Math.floor(left / 86_400_000), label: "ngày" },
    { v: Math.floor(left / 3_600_000) % 24, label: "giờ" },
    { v: Math.floor(left / 60_000) % 60, label: "phút" },
    { v: Math.floor(left / 1000) % 60, label: "giây" },
  ];
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="font-tay text-xl text-xanh">còn bao lâu nữa nhỉ?</p>
      <div className="grid w-full max-w-md grid-cols-4 gap-2.5" role="timer" aria-live="off" aria-label={now ? `Còn ${units[0].v} ngày ${units[1].v} giờ ${units[2].v} phút` : "Đang tính"}>
        {units.map((u) => (
          <div key={u.label} className="flex flex-col items-center gap-1">
            <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-xanh text-giay shadow-[0_8px_16px_rgba(26,39,71,0.18)]">
              <span className="font-serif text-[clamp(28px,9vw,44px)] tabular-nums leading-none">{now ? (u.label === "ngày" ? u.v : pad(u.v)) : "–"}</span>
            </div>
            <span className="text-xs tracking-[0.18em] text-muc-nhat uppercase">{u.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
