"use client";

import { useActionState } from "react";
import { login } from "../actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <main className="flex min-h-dvh items-center justify-center bg-giay px-5">
      <form action={action} className="flex w-full max-w-sm flex-col gap-4 rounded-3xl bg-trang p-8 shadow-lg">
        <div>
          <p className="font-serif text-3xl italic">Chương Mới</p>
          <p className="text-sm text-muc-nhat">Trang quản lý thư mời</p>
        </div>
        <label htmlFor="password" className="text-sm">Mật khẩu</label>
        <input id="password" name="password" type="password" required autoFocus className="h-12 rounded-xl border border-xanh-nhat bg-white px-3" />
        {state?.error && <p className="text-sm text-sap">{state.error}</p>}
        <button disabled={pending} className="h-12 rounded-full bg-xanh font-medium text-giay disabled:opacity-60">
          {pending ? "Đang vào…" : "Đăng nhập"}
        </button>
      </form>
    </main>
  );
}
