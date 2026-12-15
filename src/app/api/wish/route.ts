import { NextResponse } from "next/server";
import { getStore } from "@/lib/store";

// Chặn gửi liên tục từ cùng một địa chỉ (đơn giản, trong bộ nhớ của máy chủ).
const recent = new Map<string, number>();

export async function POST(req: Request) {
  let body: { slug?: string | null; name?: string; message?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "?";
  const last = recent.get(ip) ?? 0;
  if (Date.now() - last < 20_000) return NextResponse.json({ error: "Bạn vừa gửi rồi, đợi chút nha" }, { status: 429 });

  const store = getStore();
  const guest = body.slug ? await store.getGuestBySlug(String(body.slug)) : null;
  const name = String(body.name ?? "").trim().slice(0, 60) || guest?.displayName || "";
  const message = String(body.message ?? "").trim().slice(0, 280);
  if (!name) return NextResponse.json({ error: "Cho mình xin tên nha" }, { status: 400 });
  if (message.length < 2) return NextResponse.json({ error: "Lời chúc còn trống" }, { status: 400 });

  await store.addWish({ guestId: guest?.id ?? null, name, message });
  recent.set(ip, Date.now());
  return NextResponse.json({ ok: true, wish: { name, message, createdAt: new Date().toISOString() } });
}
