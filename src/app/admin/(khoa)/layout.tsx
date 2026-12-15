import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logout } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="min-h-dvh bg-giay-dam/40">
      <header className="border-b border-xanh-nhat/60 bg-giay">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3 text-sm">
          <Link href="/admin" className="mr-2 font-serif text-xl italic">Chương Mới</Link>
          <Link href="/admin" className="hover:text-xanh">Khách mời</Link>
          <Link href="/admin/xac-nhan" className="hover:text-xanh">Xác nhận tham dự</Link>
          <Link href="/admin/luu-but" className="hover:text-xanh">Lưu bút</Link>
          <Link href="/admin/cai-dat" className="hover:text-xanh">Buổi lễ &amp; mẫu lời mời</Link>
          <a href="/" target="_blank" className="hover:text-xanh">Xem thiệp chung ↗</a>
          <form action={logout} className="ml-auto">
            <button className="text-muc-nhat hover:text-sap">Đăng xuất</button>
          </form>
        </nav>
      </header>
      <div className="mx-auto max-w-6xl px-5 py-8">{children}</div>
    </div>
  );
}
