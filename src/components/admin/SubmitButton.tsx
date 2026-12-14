"use client";

import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";

type Props = { children: React.ReactNode; pendingText?: string; doneText?: string; className?: string };

/** Nút gửi form: khoá khi đang xử lý, báo "Đã lưu" khi xong. */
export default function SubmitButton({ children, pendingText = "Đang lưu…", doneText = "✓ Đã lưu", className }: Props) {
  const { pending } = useFormStatus();
  const was = useRef(false);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (was.current && !pending) {
      setDone(true);
      const t = setTimeout(() => setDone(false), 2500);
      return () => clearTimeout(t);
    }
    was.current = pending;
  }, [pending]);
  return (
    <span className="inline-flex items-center gap-3">
      <button
        disabled={pending}
        className={className ?? "h-11 rounded-full bg-xanh px-6 text-sm font-medium text-giay disabled:cursor-wait disabled:opacity-60"}
      >
        {pending ? pendingText : children}
      </button>
      {done && <span className="text-sm text-xanh" role="status">{doneText}</span>}
    </span>
  );
}
