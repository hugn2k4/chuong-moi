import Link from "next/link";
import { getStore } from "@/lib/store";
import { groupInfo } from "@/lib/personalize";
import GuestForm from "@/components/admin/GuestForm";

export default async function AdminHome() {
  const store = getStore();
  const [guests, rsvps] = await Promise.all([store.listGuests(), store.listRsvps()]);
  const latest = new Map<string, (typeof rsvps)[number]>();
  for (const r of rsvps) if (r.guestId && !latest.has(r.guestId)) latest.set(r.guestId, r);
  const coming = [...latest.values()].filter((r) => r.attending);
  const people = coming.reduce((s, r) => s + r.people, 0);

  const stats = [
    { label: "Khách mời", value: guests.length },
    { label: "Đã gửi", value: guests.filter((g) => g.status === "da-gui").length },
    { label: "Đã mở thư", value: guests.filter((g) => g.views > 0).length },
    { label: "Sẽ đến (người)", value: people },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-trang p-5">
            <p className="font-serif text-4xl">{s.value}</p>
            <p className="text-sm text-muc-nhat">{s.label}</p>
          </div>
        ))}
      </div>

      <section className="rounded-3xl bg-trang p-6">
        <h2 className="mb-4 font-serif text-2xl">Thêm khách mời</h2>
        <GuestForm compact />
      </section>

      <section className="overflow-x-auto rounded-3xl bg-trang p-6">
        <h2 className="mb-4 font-serif text-2xl">Danh sách</h2>
        {guests.length === 0 ? (
          <p className="text-sm text-muc-nhat">Chưa có khách nào. Thêm người đầu tiên ở trên nhé.</p>
        ) : (
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-xanh text-left text-xs text-muc-nhat">
                <th scope="col" className="py-2 font-medium">Tên trên thư</th>
                <th scope="col" className="py-2 font-medium">Nhóm</th>
                <th scope="col" className="py-2 font-medium">Trạng thái</th>
                <th scope="col" className="py-2 text-right font-medium">Lượt mở</th>
                <th scope="col" className="py-2 font-medium">Phản hồi</th>
                <th scope="col" className="py-2"><span className="sr-only">Mở</span></th>
              </tr>
            </thead>
            <tbody>
              {guests.map((g) => {
                const r = latest.get(g.id);
                return (
                  <tr key={g.id} className="border-b border-dashed border-xanh-nhat last:border-0">
                    <th scope="row" className="py-3 text-left font-medium">{g.displayName}</th>
                    <td className="py-3 text-muc-nhat">{groupInfo(g.group).label.split(" (")[0]}</td>
                    <td className="py-3">
                      <span className={`rounded-full px-2.5 py-1 text-xs ${g.status === "da-gui" ? "bg-xanh text-giay" : "bg-xanh-mo"}`}>
                        {g.status === "da-gui" ? "Đã gửi" : "Chưa gửi"}
                      </span>
                    </td>
                    <td className="py-3 text-right font-mono">{g.views}</td>
                    <td className="py-3">{r ? (r.attending ? `Đến · ${r.people} người` : "Không đến") : "—"}</td>
                    <td className="py-3 text-right">
                      <Link href={`/admin/khach/${g.id}`} className="rounded-full border border-xanh px-3 py-1.5 text-xs text-xanh hover:bg-xanh hover:text-giay">
                        Thư mời →
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
