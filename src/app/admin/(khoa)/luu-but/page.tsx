import { getStore } from "@/lib/store";
import { removeWish, toggleWish } from "../../actions";

export default async function WishesPage() {
  const wishes = await getStore().listWishes(true);
  const fmt = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });
  return (
    <section className="rounded-3xl bg-trang p-6">
      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="font-serif text-3xl">Lưu bút</h1>
        <p className="text-sm text-muc-nhat">{wishes.length} lời chúc · {wishes.filter((w) => w.hidden).length} đang ẩn</p>
      </div>
      <p className="mb-5 text-sm text-muc-nhat">Lời chúc hiện ngay trên thiệp khi khách gửi. Ẩn để gỡ khỏi trang mà vẫn giữ lại cho bạn đọc.</p>
      {wishes.length === 0 ? (
        <p className="text-sm text-muc-nhat">Chưa có lời chúc nào.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {wishes.map((w) => (
            <li key={w.id} className={`flex flex-col gap-2 rounded-2xl border p-4 ${w.hidden ? "border-dashed border-muc-nhat/40 opacity-60" : "border-xanh-nhat"}`}>
              <p className="whitespace-pre-line font-tay text-lg leading-snug">{w.message}</p>
              <p className="text-xs text-muc-nhat">— {w.name} · {fmt.format(new Date(w.createdAt))}{w.hidden ? " · đang ẩn" : ""}</p>
              <div className="mt-auto flex gap-2 pt-1">
                <form action={toggleWish}>
                  <input type="hidden" name="id" value={w.id} />
                  <input type="hidden" name="hidden" value={w.hidden ? "0" : "1"} />
                  <button className="h-9 rounded-full border border-xanh px-3.5 text-xs text-xanh hover:bg-xanh hover:text-giay">{w.hidden ? "Hiện lại" : "Ẩn"}</button>
                </form>
                <form action={removeWish}>
                  <input type="hidden" name="id" value={w.id} />
                  <button className="h-9 rounded-full px-3.5 text-xs text-sap hover:bg-sap/10">Xoá</button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
