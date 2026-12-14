"use client";

import { useState } from "react";
import { GROUPS } from "@/lib/personalize";
import type { Guest, GroupKey } from "@/lib/types";
import { saveGuest } from "@/app/admin/actions";
import SubmitButton from "./SubmitButton";

const input = "h-11 rounded-xl border border-xanh-nhat bg-white px-3 text-[15px]";

export default function GuestForm({ guest, compact = false }: { guest?: Guest; compact?: boolean }) {
  const [group, setGroup] = useState<GroupKey>(guest?.group ?? "thay-co");
  const g = GROUPS.find((x) => x.key === group)!;
  const [recipient, setRecipient] = useState(guest?.recipient ?? g.recipient);
  const [self, setSelf] = useState(guest?.self ?? g.self);
  const [message, setMessage] = useState(guest?.message ?? "");
  const [invitation, setInvitation] = useState(guest?.invitation ?? "");
  const used = invitation.length + Math.round(message.length * 1.3);

  function changeGroup(k: GroupKey) {
    setGroup(k);
    const ng = GROUPS.find((x) => x.key === k)!;
    setRecipient(ng.recipient);
    setSelf(ng.self);
  }

  return (
    <form action={saveGuest} className="flex flex-col gap-4">
      {guest && <input type="hidden" name="id" value={guest.id} />}
      <div className={`grid gap-4 ${compact ? "md:grid-cols-[1fr_1.4fr]" : ""}`}>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="group" className="text-sm font-medium">Nhóm</label>
          <select id="group" name="group" value={group} onChange={(e) => changeGroup(e.target.value as GroupKey)} className={input}>
            {GROUPS.map((x) => (
              <option key={x.key} value={x.key}>{x.label}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="displayName" className="text-sm font-medium">Tên trên thư</label>
          <input id="displayName" name="displayName" required defaultValue={guest?.displayName} placeholder="Cô Nguyễn Thị Lan" className={input} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="recipient" className="text-sm font-medium">Gọi người nhận là</label>
          <input id="recipient" name="recipient" value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Cô" className={input} />
          <p className="text-xs text-muc-nhat">Ví dụ: Anh, Chị, Bác, Dì, Ông Bà, em, bạn</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="self" className="text-sm font-medium">Hùng xưng là</label>
          <input id="self" name="self" value={self} onChange={(e) => setSelf(e.target.value)} placeholder="em" className={input} />
        </div>
      </div>
      <p className="-mt-2 text-xs text-muc-nhat">
        Ví dụ câu mời: &ldquo;{self.charAt(0).toUpperCase() + self.slice(1)} kính mời {recipient} đến dự lễ tốt nghiệp của {self}.&rdquo;
      </p>
      {!compact && (
        <>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-sm font-medium">Lời nhắn riêng (một câu, hiện chữ viết tay)</label>
            <input id="message" name="message" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={140} className={input} />
            <p className="text-xs text-muc-nhat">{message.length}/140 ký tự</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="invitation" className="text-sm font-medium">Đoạn thư riêng (để trống sẽ dùng mẫu của nhóm)</label>
            <textarea id="invitation" name="invitation" rows={4} value={invitation} onChange={(e) => setInvitation(e.target.value)} maxLength={850} className="rounded-xl border border-xanh-nhat bg-white p-3 text-[15px]" />
            {invitation && (
              <p className={`text-xs ${used > 600 ? "text-sap" : "text-muc-nhat"}`}>
                {used}/600 ký tự (tính cả lời nhắn){used > 600 && " · dài hơn mức đẹp, chữ trên tờ A4 sẽ tự nhỏ lại"}
              </p>
            )}
          </div>
          <div className="flex w-40 flex-col gap-1.5">
            <label htmlFor="partySize" className="text-sm font-medium">Số người dự kiến</label>
            <input id="partySize" name="partySize" type="number" min={1} max={10} defaultValue={guest?.partySize ?? 1} className={input} />
          </div>
        </>
      )}
      <div>
        <SubmitButton pendingText={guest ? "Đang lưu…" : "Đang thêm…"} doneText={guest ? "✓ Đã lưu" : "✓ Đã thêm"}>{guest ? "Lưu thay đổi" : "Thêm khách"}</SubmitButton>
      </div>
    </form>
  );
}
