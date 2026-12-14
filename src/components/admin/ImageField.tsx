"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";

/** Thu nhỏ ảnh trên trình duyệt trước khi tải lên: nhanh hơn và nhẹ cho khách xem. */
async function shrink(file: File, max = 1800): Promise<Blob> {
  if (file.type === "image/gif" || file.type === "image/svg+xml") return file;
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  const keepPng = file.type === "image/png";
  return new Promise((ok) => canvas.toBlob((b) => ok(b ?? file), keepPng ? "image/png" : "image/jpeg", 0.85));
}

type Props = { name: string; label: string; defaultValue?: string };

export default function ImageField({ name, label, defaultValue = "" }: Props) {
  const [url, setUrl] = useState(defaultValue);
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function pick(f: File | undefined) {
    if (!f) return;
    setState("busy");
    setErr("");
    try {
      const blob = await shrink(f);
      const fd = new FormData();
      const ext = blob.type === "image/png" ? "png" : blob.type === "image/jpeg" ? "jpg" : f.name.split(".").pop();
      fd.append("file", new File([blob], `anh.${ext}`, { type: blob.type || f.type }));
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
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
    <div className="flex items-center gap-3">
      <input type="hidden" name={name} value={url} />
      <div className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-dashed border-xanh-nhat bg-white">
        {url ? <img src={url} alt="" className="h-full w-full object-cover" /> : <span className="text-[10px] text-muc-nhat">chưa có ảnh</span>}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <label className={`inline-flex h-10 cursor-pointer items-center rounded-full border border-xanh px-4 text-sm text-xanh hover:bg-xanh hover:text-giay ${state === "busy" ? "pointer-events-none opacity-60" : ""}`}>
          {state === "busy" ? "Đang tải lên…" : url ? "Đổi ảnh" : "Tải ảnh lên"}
          <input ref={inputRef} type="file" accept="image/*" aria-label={label} className="sr-only" onChange={(e) => pick(e.target.files?.[0])} disabled={state === "busy"} />
        </label>
        {url && state !== "busy" && (
          <button type="button" onClick={() => { setUrl(""); setState("idle"); }} className="h-10 px-2 text-sm text-muc-nhat hover:text-sap">
            Bỏ ảnh
          </button>
        )}
        {state === "done" && <span className="text-sm text-xanh" role="status">✓ Đã tải lên, nhớ bấm Lưu</span>}
        {state === "error" && <span className="text-sm text-sap" role="alert">{err}</span>}
      </div>
    </div>
  );
}
