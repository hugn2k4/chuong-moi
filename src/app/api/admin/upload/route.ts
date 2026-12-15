import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getStore } from "@/lib/store";

export const dynamic = "force-dynamic";

const MAX_BYTES = 6 * 1024 * 1024;
// Vercel giới hạn thân yêu cầu khoảng 4,5MB
const MAX_AUDIO = 4.4 * 1024 * 1024;

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Chưa đăng nhập" }, { status: 401 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Không có ảnh" }, { status: 400 });
  const audio = file.type.startsWith("audio/");
  if (!file.type.startsWith("image/") && !audio) return NextResponse.json({ error: "Chỉ nhận ảnh hoặc nhạc" }, { status: 400 });
  if (audio && file.size > MAX_AUDIO) return NextResponse.json({ error: "Nhạc quá 4MB, hãy nén lại (mp3 96–128kbps) hoặc dán đường link" }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "Ảnh quá 6MB" }, { status: 400 });
  try {
    const url = await getStore().uploadImage(file);
    return NextResponse.json({ url });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
