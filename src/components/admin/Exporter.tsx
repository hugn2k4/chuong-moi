"use client";

import { useState, useTransition } from "react";
import { setSent } from "@/app/admin/actions";

type Props = { nodeId: string; fileName: string; link: string; chat: string; guestId: string; sent: boolean };

async function capture(nodeId: string) {
  const { toPng } = await import("html-to-image");
  const node = document.getElementById(nodeId);
  if (!node) throw new Error("Không tìm thấy thư mời");
  await document.fonts.ready;
  // Chạy hai lần: lần đầu để trình duyệt nạp đủ ảnh và font vào bộ nhớ.
  await toPng(node, { pixelRatio: 1, cacheBust: true });
  return toPng(node, { pixelRatio: 2, cacheBust: true, backgroundColor: "#F7F4EC" });
}

function download(href: string, name: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  a.click();
}

export default function Exporter({ nodeId, fileName, link, chat, guestId, sent }: Props) {
  const [busy, setBusy] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [marking, startMarking] = useTransition();

  async function run(kind: "png" | "pdf") {
    setBusy(kind);
    setNote(null);
    try {
      const png = await capture(nodeId);
      if (kind === "png") {
        download(png, `${fileName}.png`);
      } else {
        const { jsPDF } = await import("jspdf");
        const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
        pdf.addImage(png, "PNG", 0, 0, 210, 297);
        pdf.save(`${fileName}.pdf`);
      }
    } catch (e) {
      setNote(`Chưa xuất được: ${(e as Error).message}`);
    } finally {
      setBusy(null);
    }
  }

  async function copy(text: string, label: string) {
    await navigator.clipboard.writeText(text);
    setNote(`Đã sao chép ${label}.`);
  }

  const btn = "h-11 rounded-full px-5 text-sm font-medium disabled:opacity-60";
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => run("png")} disabled={!!busy} className={`${btn} bg-xanh text-giay`}>
          {busy === "png" ? "Đang tạo ảnh…" : "Tải PNG (gửi Messenger)"}
        </button>
        <button type="button" onClick={() => run("pdf")} disabled={!!busy} className={`${btn} border border-xanh text-xanh`}>
          {busy === "pdf" ? "Đang tạo PDF…" : "Tải PDF A4 (để in)"}
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => copy(chat, "tin nhắn")} className={`${btn} border border-xanh-nhat`}>Sao chép tin nhắn</button>
        <button type="button" onClick={() => copy(link, "link")} className={`${btn} border border-xanh-nhat`}>Sao chép link</button>
        <a href={link} target="_blank" rel="noreferrer" className={`${btn} flex items-center border border-xanh-nhat`}>Mở thư ↗</a>
        <button
          type="button"
          disabled={marking}
          onClick={() =>
            startMarking(async () => {
              await setSent(guestId, !sent);
              setNote(sent ? "Đã bỏ đánh dấu đã gửi." : "Đã đánh dấu là đã gửi.");
            })
          }
          className={`${btn} ${sent ? "bg-xanh-mo" : "border border-dashed border-xanh"}`}
        >
          {marking ? "Đang lưu…" : sent ? "✓ Đã gửi" : "Đánh dấu đã gửi"}
        </button>
      </div>
      <pre className="whitespace-pre-wrap rounded-2xl bg-giay p-3 font-sans text-sm text-muc-nhat">{chat}</pre>
      {note && <p className="text-sm text-xanh" role="status">{note}</p>}
    </div>
  );
}
