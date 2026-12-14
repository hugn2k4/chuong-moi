import { isAdmin } from "@/lib/auth";
import { getStore } from "@/lib/store";

export const dynamic = "force-dynamic";

const cell = (v: string | number) => `"${String(v).replaceAll('"', '""')}"`;

export async function GET() {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  const rows = await getStore().listRsvps();
  const lines = [
    ["Khách", "Trả lời", "Số người", "Lời nhắn", "Thời gian"].map(cell).join(","),
    ...rows.map((r) => [r.guestName, r.attending ? "Sẽ đến" : "Không đến", r.people, r.note, r.createdAt].map(cell).join(",")),
  ];
  // BOM để Excel đọc đúng tiếng Việt
  return new Response("﻿" + lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="xac-nhan-tham-du.csv"',
    },
  });
}
