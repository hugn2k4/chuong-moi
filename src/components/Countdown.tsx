"use client";

import { useEffect, useState } from "react";

/** "còn 12 ngày nữa" tính theo giờ Việt Nam. Chỉ hiện khi đã đặt giờ bắt đầu trong admin. */
export default function Countdown({ start, className = "" }: { start: string; className?: string }) {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    if (!start) return;
    const day = (d: Date) => Math.floor((d.getTime() + 7 * 3600_000) / 86_400_000); // ngày theo UTC+7
    const target = new Date(start.length <= 16 ? `${start}:00+07:00` : start);
    if (Number.isNaN(target.getTime())) return;
    const diff = day(target) - day(new Date());
    setText(diff > 1 ? `còn ${diff} ngày nữa` : diff === 1 ? "ngày mai là lễ rồi" : diff === 0 ? "hôm nay là ngày lễ!" : null);
  }, [start]);
  if (!text) return null;
  return <span className={className}>{text} ✦</span>;
}
