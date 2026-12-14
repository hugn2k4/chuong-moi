import { getStore } from "@/lib/store";

export default async function RsvpPage() {
  const rsvps = await getStore().listRsvps();
  const fmt = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });
  return (
    <section className="overflow-x-auto rounded-3xl bg-trang p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif text-3xl">Xác nhận tham dự</h1>
        <a href="/admin/xac-nhan/csv" className="rounded-full border border-xanh px-4 py-2 text-sm text-xanh hover:bg-xanh hover:text-giay">
          Tải Excel (CSV)
        </a>
      </div>
      {rsvps.length === 0 ? (
        <p className="text-sm text-muc-nhat">Chưa có ai xác nhận.</p>
      ) : (
        <table className="w-full min-w-[600px] text-sm">
          <thead>
            <tr className="border-b border-xanh text-left text-xs text-muc-nhat">
              <th scope="col" className="py-2 font-medium">Khách</th>
              <th scope="col" className="py-2 font-medium">Trả lời</th>
              <th scope="col" className="py-2 text-right font-medium">Số người</th>
              <th scope="col" className="py-2 font-medium">Lời nhắn</th>
              <th scope="col" className="py-2 font-medium">Lúc</th>
            </tr>
          </thead>
          <tbody>
            {rsvps.map((r) => (
              <tr key={r.id} className="border-b border-dashed border-xanh-nhat align-top last:border-0">
                <th scope="row" className="py-3 text-left font-medium">{r.guestName}</th>
                <td className="py-3">{r.attending ? "Sẽ đến" : "Không đến"}</td>
                <td className="py-3 text-right font-mono">{r.people}</td>
                <td className="max-w-xs py-3 text-muc-nhat">{r.note || "—"}</td>
                <td className="py-3 text-muc-nhat">{fmt.format(new Date(r.createdAt))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
