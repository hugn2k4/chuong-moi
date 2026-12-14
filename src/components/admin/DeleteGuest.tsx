"use client";

import { deleteGuest } from "@/app/admin/actions";
import SubmitButton from "./SubmitButton";

export default function DeleteGuest({ id, name }: { id: string; name: string }) {
  return (
    <form
      action={deleteGuest}
      onSubmit={(e) => {
        if (!confirm(`Xoá khách "${name}"? Link mời của người này sẽ không mở được nữa.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <SubmitButton pendingText="Đang xoá…" doneText="" className="text-sm text-sap hover:underline disabled:opacity-60">
        Xoá khách này
      </SubmitButton>
    </form>
  );
}
