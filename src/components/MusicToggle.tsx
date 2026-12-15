"use client";

import { useEffect, useRef, useState } from "react";
import { setStored, useStored } from "@/lib/useClient";

const KEY = "cm-tat-nhac";

/** Nút nhạc nền: tự phát (nhỏ, tăng dần) khi khách mở thư, trừ khi khách đã từng tắt. */
export default function MusicToggle({ src }: { src: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const muted = useStored(KEY) === "1";

  const play = () => {
    const a = audio.current;
    if (!a) return;
    a.volume = 0;
    a.play()
      .then(() => {
        // tăng âm lượng từ từ trong ~2 giây
        let v = 0;
        const id = setInterval(() => {
          v = Math.min(0.45, v + 0.03);
          a.volume = v;
          if (v >= 0.45) clearInterval(id);
        }, 130);
      })
      .catch(() => {});
  };

  useEffect(() => {
    const onOpen = () => {
      if (!muted) play();
    };
    window.addEventListener("cm:mo-thu", onOpen);
    return () => window.removeEventListener("cm:mo-thu", onOpen);
  }, [muted]);

  const toggle = () => {
    if (playing) {
      audio.current?.pause();
      setStored(KEY, "1");
    } else {
      setStored(KEY, "0");
      play();
    }
  };

  return (
    <>
      <audio ref={audio} src={src} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Tắt nhạc" : "Bật nhạc"}
        className="fixed right-3 top-3 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-trang/95 text-xanh shadow-[0_6px_18px_rgba(26,39,71,0.22)] backdrop-blur lg:right-6 lg:top-4"
      >
        {playing ? (
          <span aria-hidden="true" className="flex h-4 items-end gap-[3px]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="nhac-cot w-[3px] rounded-full bg-xanh" style={{ animationDelay: `${i * 0.18}s` }} />
            ))}
          </span>
        ) : (
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M9 18V5l11-2v13" />
            <circle cx="6.5" cy="18" r="2.5" />
            <circle cx="17.5" cy="16" r="2.5" />
          </svg>
        )}
      </button>
    </>
  );
}
