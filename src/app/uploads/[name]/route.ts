import { promises as fs } from "node:fs";
import path from "node:path";

// Chỉ dùng khi chạy trên máy (chưa có Supabase): phục vụ ảnh admin đã tải lên.
const TYPES: Record<string, string> = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", svg: "image/svg+xml", mp3: "audio/mpeg", m4a: "audio/mp4", aac: "audio/aac", ogg: "audio/ogg" };

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!/^[\w.-]+$/.test(name)) return new Response("Not found", { status: 404 });
  const dataDir = path.dirname(process.env.DATA_FILE ?? path.join(process.cwd(), ".data", "db.json"));
  try {
    const buf = await fs.readFile(path.join(dataDir, "uploads", name));
    const ext = name.split(".").pop()?.toLowerCase() ?? "";
    return new Response(buf, { headers: { "Content-Type": TYPES[ext] ?? "application/octet-stream", "Cache-Control": "public, max-age=31536000, immutable" } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
