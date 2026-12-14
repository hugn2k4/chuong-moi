"use client";

import { useState } from "react";

type Props = { slug: string | null; recipient: string; self: string; askName: boolean; defaultPeople: number };

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function RsvpForm({ slug, recipient, self, askName, defaultPeople }: Props) {
  const [attending, setAttending] = useState(true);
  const [people, setPeople] = useState(Math.max(1, defaultPeople));
  const [note, setNote] = useState("");
  const [name, setName] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, attending, people: attending ? people : 0, note, name }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="flex flex-col items-center gap-2 py-6 text-center">
        <p className="font-serif text-2xl">{attending ? `${cap(self)} nhận được rồi ạ!` : `${cap(self)} hiểu rồi ạ.`}</p>
        <p className="font-tay text-xl text-xanh">
          {attending ? `hẹn gặp ${recipient} ở buổi lễ nha ✦` : `cảm ơn ${recipient} đã báo cho ${self} biết ✦`}
        </p>
        <button type="button" onClick={() => setState("idle")} className="mt-2 min-h-11 text-sm text-muc-nhat underline">
          Sửa lại câu trả lời
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      {askName && (
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ten" className="text-sm">Tên của bạn</label>
          <input id="ten" required value={name} onChange={(e) => setName(e.target.value)} className="h-12 rounded-xl border border-xanh-nhat bg-white px-3 text-[15px]" />
        </div>
      )}
      <fieldset className="flex flex-col gap-2.5">
        <legend className="sr-only">Xác nhận tham dự</legend>
        {[
          { v: true, label: `${cap(recipient)} sẽ đến` },
          { v: false, label: `Tiếc quá, ${recipient} bận mất rồi` },
        ].map((o) => (
          <label
            key={String(o.v)}
            className={`flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-full px-4 text-sm transition ${
              attending === o.v ? "bg-xanh font-medium text-giay" : "border border-xanh-nhat"
            }`}
          >
            <input type="radio" name="attending" checked={attending === o.v} onChange={() => setAttending(o.v)} className="accent-xanh-nhat" />
            {o.label}
          </label>
        ))}
      </fieldset>
      {attending && (
        <div className="flex items-center justify-between">
          <span id="so-nguoi-label" className="text-sm">Số người đi cùng</span>
          <div className="flex items-center gap-1.5" role="group" aria-labelledby="so-nguoi-label">
            <button type="button" aria-label="Bớt một người" onClick={() => setPeople((p) => Math.max(1, p - 1))} className="h-11 w-11 rounded-full border border-xanh text-lg text-xanh">−</button>
            <output aria-live="polite" className="w-10 text-center font-mono">{people}</output>
            <button type="button" aria-label="Thêm một người" onClick={() => setPeople((p) => Math.min(10, p + 1))} className="h-11 w-11 rounded-full border border-xanh text-lg text-xanh">+</button>
          </div>
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="loi-nhan" className="text-sm">Lời nhắn cho Hùng</label>
        <textarea id="loi-nhan" rows={3} value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} className="resize-none rounded-2xl border border-xanh-nhat bg-white p-3 text-sm" />
      </div>
      <button type="submit" disabled={state === "sending"} className="h-[52px] rounded-full bg-xanh text-[15px] font-semibold text-giay disabled:opacity-60">
        {state === "sending" ? "Đang gửi…" : "Gửi xác nhận ✦"}
      </button>
      {state === "error" && <p className="text-center text-sm text-sap">Chưa gửi được, {recipient} thử lại giúp {self} nhé.</p>}
    </form>
  );
}
