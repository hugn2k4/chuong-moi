"use client";

import { useSyncExternalStore } from "react";

const isApple = () => /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);

/** iPhone/Mac: mở file .ics (lịch của máy). Android/khác: mở Google Calendar. */
export default function CalendarButton({ google, className }: { google: string; className: string }) {
  const apple = useSyncExternalStore(() => () => {}, isApple, () => false);
  return (
    <a href={apple ? "/lich.ics" : google} target={apple ? undefined : "_blank"} rel="noreferrer" className={className}>
      Thêm vào lịch
    </a>
  );
}
