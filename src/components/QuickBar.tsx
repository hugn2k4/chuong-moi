"use client";

import { useEffect, useState } from "react";

/** Thanh thao tác nhanh ở đáy màn hình điện thoại: chỉ đường và xác nhận tham dự. */
export default function QuickBar({ mapsUrl }: { mapsUrl: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let rsvpVisible = false;
    const target = document.getElementById("xac-nhan");
    const io = target
      ? new IntersectionObserver(([e]) => {
          rsvpVisible = e.isIntersecting;
          update();
        })
      : null;
    function update() {
      const envelopeOpen = !!document.querySelector('[role="dialog"][aria-label="Phong thư mời"]');
      setShow(window.scrollY > 520 && !rsvpVisible && !envelopeOpen);
    }
    if (target && io) io.observe(target);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 lg:hidden"
      style={{
        transform: show ? "none" : "translateY(120%)",
        transition: "transform .35s ease",
        background: "linear-gradient(to top, rgba(247,244,236,.96) 60%, rgba(247,244,236,0))",
      }}
      aria-hidden={!show}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a href={mapsUrl} target="_blank" rel="noreferrer" tabIndex={show ? 0 : -1} className="flex h-12 items-center justify-center rounded-full border border-xanh bg-giay text-sm font-medium text-xanh shadow-sm">
          Chỉ đường
        </a>
        <a href="#xac-nhan" tabIndex={show ? 0 : -1} className="flex h-12 items-center justify-center rounded-full bg-xanh text-sm font-semibold text-giay shadow-md">
          Xác nhận tham dự
        </a>
      </div>
    </div>
  );
}
