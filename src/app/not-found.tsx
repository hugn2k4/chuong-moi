import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-giay px-6 text-center">
      <p className="font-serif text-4xl italic">Chương Mới</p>
      <p className="max-w-sm text-muc-nhat">Không tìm thấy thư mời này. Bạn kiểm tra lại link Hùng gửi giúp mình nhé.</p>
      <Link href="/" className="mt-2 rounded-full bg-xanh px-6 py-3 text-sm font-medium text-giay">Xem thư mời chung</Link>
    </main>
  );
}
