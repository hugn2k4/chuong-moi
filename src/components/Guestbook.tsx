"use client";

import { useState } from "react";

export type PublicWish = { id?: string; name: string; message: string; createdAt: string };

// Mẩu giấy nhớ: màu và độ nghiêng lấy theo vị trí để cố định giữa các lần tải.
const PAPERS = ["#FFFDF8", "#DCE4F1", "#F3ECDA", "#E6EEF7", "#FBF3E4"];
const TILTS = [-2.2, 1.6, -1, 2.4, -1.8, 0.8];

function Note({ w, i, fresh }: { w: PublicWish; i: number; fresh?: boolean }) {
  return (
    <li
      className={`relative mb-4 break-inside-avoid rounded-[3px] px-4 pb-3.5 pt-5 shadow-[0_6px_14px_rgba(26,39,71,0.12)] ${fresh ? "hien" : ""}`}
      style={{ background: PAPERS[i % PAPERS.length], transform: `rotate(${TILTS[i % TILTS.length]}deg)` }}
    >
      {/* băng dính */}
      <span aria-hidden="true" className="absolute -top-2 left-1/2 h-4 w-14 -translate-x-1/2 rotate-[-3deg] bg-xanh-nhat/70" />
      <p className="whitespace-pre-line font-tay text-[19px] leading-snug text-muc">{w.message}</p>
      <p className="mt-2 text-right text-[12.5px] text-muc-nhat">— {w.name}</p>
    </li>
  );
}

export default function Guestbook({ slug, initial, defaultName }: { slug: string | null; initial: PublicWish[]; defaultName: string }) {
  const [wishes, setWishes] = useState(initial);
  const [fresh, setFresh] = useState(0);
  const [name, setName] = useState(defaultName);
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");
  const [more, setMore] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/wish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, name, message }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Chưa gửi được, thử lại nha");
        setState("error");
        return;
      }
      setWishes((ws) => [data.wish as PublicWish, ...ws]);
      setFresh((n) => n + 1);
      setMessage("");
      setState("idle");
    } catch {
      setError("Mạng chập chờn, thử lại nha");
      setState("error");
    }
  }

  const shown = more ? wishes : wishes.slice(0, 8);

  return (
    <div className="flex flex-col gap-7">
      <form onSubmit={submit} className="flex flex-col gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="lb-ten" className="text-sm">Tên</label>
          <input id="lb-ten" required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} className="h-12 rounded-xl border border-xanh-nhat bg-white px-3 text-[15px]" />
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between">
            <label htmlFor="lb-loi" className="text-sm">Lời chúc</label>
            <span className="font-mono text-[11px] text-muc-nhat">{message.length}/280</span>
          </div>
          <textarea
            id="lb-loi"
            required
            rows={3}
            maxLength={280}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Viết vài dòng cho Hùng nha…"
            className="rounded-xl border border-xanh-nhat bg-white px-3 py-2.5 font-tay text-[19px] leading-snug placeholder:text-muc-nhat/60"
          />
        </div>
        {state === "error" && <p role="alert" className="text-sm text-sap">{error}</p>}
        <button disabled={state === "sending"} className="h-12 rounded-full bg-xanh text-sm font-medium text-giay transition disabled:opacity-60">
          {state === "sending" ? "Đang dán lên tường…" : "Dán lời chúc lên tường"}
        </button>
      </form>

      {wishes.length > 0 ? (
        <>
          <ul className="columns-1 gap-4 px-1 sm:columns-2" aria-label="Lời chúc của mọi người">
            {shown.map((w, i) => (
              <Note key={w.id ?? `${w.createdAt}-${i}`} w={w} i={i} fresh={fresh > 0 && i === 0} />
            ))}
          </ul>
          {wishes.length > 8 && (
            <button type="button" onClick={() => setMore((m) => !m)} className="min-h-11 self-center text-sm text-xanh underline">
              {more ? "Thu gọn" : `Xem tất cả ${wishes.length} lời chúc`}
            </button>
          )}
        </>
      ) : (
        <p className="text-center font-tay text-lg text-muc-nhat">chưa có ai viết cả, bạn là người đầu tiên nha ✦</p>
      )}
    </div>
  );
}
