"use client";

import { useRef, useState } from "react";

/** Tải file nhạc lên (≤4MB) hoặc dán đường link mp3. */
export default function MusicField({ name, defaultValue = "" }: { name: string; defaultValue?: string }) {
  const [url, setUrl] = useState(defaultValue);
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function pick(f: File | undefined) {
    if (!f) return;
    setState("busy");
    setErr("");
    try {
      const fd = new FormData();
      fd.append("file", f);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({ error: "Tải lên thất bại (file có thể quá lớn)" }));
      if (!res.ok) throw new Error(data.error || "Tải lên thất bại");
      setUrl(data.url);
      setState("done");
    } catch (e) {
      setErr((e as Error).message);
      setState("error");
    } finally {
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <label className={`inline-flex h-10 cursor-pointer items-center rounded-full border border-xanh px-4 text-sm text-xanh hover:bg-xanh hover:text-giay ${state === "busy" ? "pointer-events-none opacity-60" : ""}`}>
          {state === "busy" ? "Đang tải lên…" : url ? "Đổi nhạc" : "Tải nhạc lên"}
          <input ref={inputRef} type="file" accept="audio/*" aria-label="Nhạc nền" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} disabled={state === "busy"} />
        </label>
        {url && state !== "busy" && (
          <button type="button" onClick={() => { setUrl(""); setState("idle"); }} className="h-10 rounded-full px-3 text-sm text-sap hover:bg-sap/10">
            Bỏ nhạc
          </button>
        )}
        {state === "done" && <span className="text-sm text-xanh">✓ Đã tải, nhớ bấm Lưu</span>}
        {state === "error" && <span role="alert" className="text-sm text-sap">{err}</span>}
      </div>
      <input
        name={name}
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="hoặc dán đường link .mp3"
        className="h-10 rounded-xl border border-xanh-nhat bg-white px-3 font-mono text-xs"
      />
      {url && <audio controls preload="none" src={url} className="h-10 w-full max-w-sm" />}
      <p className="text-xs text-muc-nhat">Nhạc phát nhỏ khi khách mở thư, có nút tắt. File mp3 tối đa 4MB (nên nén 96–128kbps). Dùng nhạc bạn có quyền sử dụng.</p>
    </div>
  );
}
