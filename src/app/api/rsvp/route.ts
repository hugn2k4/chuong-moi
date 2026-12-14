import { NextResponse } from "next/server";
import { getStore } from "@/lib/store";

export async function POST(req: Request) {
  let body: { slug?: string | null; attending?: boolean; people?: number; note?: string; name?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  }
  const store = getStore();
  const guest = body.slug ? await store.getGuestBySlug(String(body.slug)) : null;
  if (body.slug && !guest) return NextResponse.json({ error: "Không tìm thấy thư mời" }, { status: 404 });
  const guestName = guest?.displayName ?? String(body.name ?? "").trim().slice(0, 80);
  if (!guestName) return NextResponse.json({ error: "Thiếu tên" }, { status: 400 });

  await store.addRsvp({
    guestId: guest?.id ?? null,
    guestName,
    attending: Boolean(body.attending),
    people: Math.max(0, Math.min(10, Number(body.people) || 0)),
    note: String(body.note ?? "").slice(0, 500),
  });
  return NextResponse.json({ ok: true });
}
