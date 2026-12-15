"use client";

import { useEffect, useState } from "react";
import { setStored, useStored } from "@/lib/useClient";
import { brush } from "@/lib/shapes";
import { CapIcon, Sparkle } from "./Doodles";
import { IMAGES, SITE } from "@/lib/content";

/** storageKey: ghi nhớ khách đã mở thư, lần sau vào thẳng nội dung */
type Props = { addressee: string; greeting: string; headline: string; storageKey: string };

const SEAL_PATH = "M40 4C58 3 74 14 76 32C79 50 70 70 52 76C34 81 12 74 6 56C0 38 8 12 26 7C31 5 35 4 40 4Z";

function SealHalf({ side, open }: { side: "l" | "r"; open: boolean }) {
  const clip =
    side === "l"
      ? "polygon(0 0, 52% 0, 46% 30%, 55% 52%, 44% 75%, 50% 100%, 0 100%)"
      : "polygon(52% 0, 100% 0, 100% 100%, 50% 100%, 44% 75%, 55% 52%, 46% 30%)";
  const moved = side === "l" ? "translate(-14px, 10px) rotate(-22deg)" : "translate(14px, 14px) rotate(18deg)";
  return (
    <div
      className="absolute inset-0"
      style={{
        clipPath: clip,
        transform: open ? moved : "none",
        opacity: open ? 0 : 1,
        transition: "transform .6s cubic-bezier(.3,.7,.3,1), opacity .6s ease .25s",
      }}
    >
      <svg width="80" height="80" viewBox="0 0 80 80">
        <defs>
          <radialGradient id={`seal-${side}`} cx="0.38" cy="0.32" r="0.75">
            <stop offset="0" stopColor="#D2564B" />
            <stop offset="0.55" stopColor="#B83A32" />
            <stop offset="1" stopColor="#7E241E" />
          </radialGradient>
        </defs>
        <path d={SEAL_PATH} fill={`url(#seal-${side})`} />
        <circle cx="40" cy="40" r="24" fill="none" stroke="rgba(60,10,8,0.28)" strokeWidth="1.5" />
        <text x="41" y="47" textAnchor="middle" fontFamily="Fraunces, serif" fontWeight="600" fontSize="18" fill="#E9877D">HCL</text>
        <text x="40" y="46" textAnchor="middle" fontFamily="Fraunces, serif" fontWeight="600" fontSize="18" fill="#6E1E19">HCL</text>
      </svg>
    </div>
  );
}

export default function Envelope({ addressee, greeting, headline, storageKey }: Props) {
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);
  const [hidden, setHidden] = useState(false);
  const key = `cm-da-mo:${storageKey}`;
  const seen = useStored(key); // undefined: chưa biết (đang ở máy chủ)
  const remember = () => setStored(key, "1");

  // Đã từng mở thư thì lần sau vào thẳng nội dung
  const showing = !hidden && !(seen === "1" && !open);
  useEffect(() => {
    document.documentElement.style.overflow = showing ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [showing]);

  const close = (hash?: string) => {
    remember();
    setGone(true);
    setTimeout(() => {
      setHidden(true);
      if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }, 650);
  };

  if (!showing) return null;
  // Chờ biết khách đã mở thư chưa, tránh phong thư loé lên rồi biến mất
  if (seen === undefined) return <div className="fixed inset-0 z-40" style={{ background: "#EDE7DA" }} />;

  return (
    <div
      className="fixed inset-0 z-40 overflow-hidden"
      style={{ opacity: gone ? 0 : 1, transition: "opacity .6s ease", background: "#EDE7DA" }}
      role="dialog"
      aria-label="Phong thư mời"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMAGES.background} alt="" className="absolute max-w-none object-cover" style={{ left: -32, top: -32, width: "calc(100% + 64px)", height: "calc(100% + 64px)", objectPosition: "35% 50%" }} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 55%, rgba(247,244,236,.55) 0%, rgba(236,230,216,.74) 90%)" }} />

      <div className="relative flex h-full flex-col items-center justify-between py-[8vh]">
        <div className="flex flex-col items-center gap-1 text-center">
          <p className="font-mono text-[11px] tracking-[0.08em] text-xanh">{SITE.cohort} · {SITE.years}</p>
          <h1 className="font-serif text-5xl italic">{SITE.title}</h1>
          <p className="font-tay text-[21px] text-xanh">lễ tốt nghiệp của Hùng</p>
        </div>

        <div className="relative h-[214px] w-[320px] sm:scale-125" style={{ perspective: 1400 }}>
          <div className="absolute inset-0 z-[1] rounded" style={{ background: "#E3D9C5", boxShadow: "0 26px 44px rgba(26,39,71,.2), 0 3px 6px rgba(26,39,71,.12), inset 0 0 30px rgba(120,100,70,.18)" }} />
          <div
            className="bong-giay absolute left-[14px] right-[14px] top-2 z-0 h-[196px]"
            style={{
              transform: open ? "translateY(-152px) rotate(-2.5deg)" : "none",
              transition: `transform 1s cubic-bezier(.2,.8,.25,1) ${open ? ".95s" : "0s"}`,
            }}
          >
            <div className="flex h-full flex-col items-center gap-1.5 px-4 pt-5 text-center text-giay" style={{ background: "#1D3B6E", clipPath: brush(1) }}>
              <p className="font-tay text-[17px] text-xanh-nhat">{greeting} ✦</p>
              <p className="font-serif text-[25px] leading-tight">{headline}</p>
            </div>
          </div>
          <svg aria-hidden="true" className="absolute inset-0 z-[3]" width="320" height="214" viewBox="0 0 320 214">
            <defs>
              <linearGradient id="pocketG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#F6F0E3" />
                <stop offset="1" stopColor="#ECE3D0" />
              </linearGradient>
            </defs>
            <path d="M0 66 L148 146 Q160 152 172 146 L320 66 L320 210 Q320 214 316 214 L4 214 Q0 214 0 210 Z" fill="url(#pocketG)" />
            <path d="M0 66 L148 146 Q160 152 172 146 L320 66" fill="none" stroke="rgba(120,100,70,.28)" />
            <path d="M2 212 L118 128 M318 212 L202 128" fill="none" stroke="rgba(120,100,70,.16)" />
          </svg>
          <div className="absolute inset-x-0 bottom-2 z-[4] text-center">
            <p className="font-tay text-[26px]">{addressee}</p>
          </div>
          <div className="absolute right-4 top-[92px] z-[4] flex h-[54px] w-[44px] rotate-[5deg] items-center justify-center bg-xanh" style={{ outline: "3px dotted #F3ECDD", outlineOffset: -2 }}>
            <CapIcon />
          </div>
          <div className="absolute right-11 top-[104px] z-[4] flex h-[46px] w-[46px] -rotate-12 items-center justify-center rounded-full border border-muc/30 font-mono text-[8px] text-muc/50">
            K22·2026
          </div>
          <svg
            aria-hidden="true"
            className="absolute left-0 top-0"
            width="320"
            height="124"
            viewBox="0 0 320 124"
            style={{
              zIndex: open ? -1 : 5,
              transformOrigin: "160px 0",
              transform: open ? "rotateX(178deg) skewX(-2deg)" : "none",
              filter: open ? "brightness(.9)" : "none",
              transition: `transform .8s cubic-bezier(.4,.1,.25,1) ${open ? ".35s" : ".2s"}, filter .8s ease, z-index 0s linear ${open ? ".75s" : "0s"}`,
            }}
          >
            <defs>
              <linearGradient id="flapG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#F3ECDD" />
                <stop offset="1" stopColor="#E2D7C1" />
              </linearGradient>
            </defs>
            <path d="M0 4 Q0 0 4 0 L316 0 Q320 0 320 4 L168 118 Q160 124 152 118 Z" fill="url(#flapG)" stroke="rgba(120,100,70,.22)" />
          </svg>
          <button
            type="button"
            onClick={() => {
              setOpen(true);
              remember();
              // Báo cho trình phát nhạc: đây là thao tác của khách nên trình duyệt cho phép phát
              window.dispatchEvent(new Event("cm:mo-thu"));
            }}
            disabled={open}
            aria-label="Chạm vào dấu sáp để mở thư"
            className="absolute left-[120px] top-[80px] z-[7] h-20 w-20 cursor-pointer"
            style={{ animation: open ? "none" : "tho 2.8s ease-in-out infinite" }}
          >
            <SealHalf side="l" open={open} />
            <SealHalf side="r" open={open} />
          </button>
        </div>

        <div className="flex min-h-[110px] flex-col items-center gap-1">
          {!open ? (
            <div className="flex items-center gap-1.5 text-xanh">
              <svg aria-hidden="true" width="30" height="24" viewBox="0 0 34 26">
                <path d="M30 22C20 22 10 16 6 5M6 5L3 11M6 5L12 7" fill="none" stroke="#1D3B6E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-tay text-[22px]">chạm vào dấu sáp nha</span>
            </div>
          ) : (
            <button type="button" onClick={() => close()} className="hien inline-flex h-[50px] items-center gap-2 rounded-full bg-xanh px-8 text-[15px] font-medium text-giay" style={{ animationDelay: "1.5s" }}>
              Đọc thư mời <span aria-hidden="true">→</span>
            </button>
          )}
          <button type="button" onClick={() => close("buoi-le")} className="mt-2 min-h-11 text-xs text-muc-nhat underline-offset-4 hover:underline">
            Xem nhanh giờ &amp; địa điểm
          </button>
        </div>
        <Sparkle className="absolute left-9 top-[26%]" fill="#B9C9E2" />
        <Sparkle size={15} className="absolute right-12 top-[22%]" fill="#B83A32" />
      </div>
    </div>
  );
}
