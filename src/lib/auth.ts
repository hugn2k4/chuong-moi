import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "cm_admin";
const secret = () => process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || "doi-mat-khau-nay";
const sign = (v: string) => createHmac("sha256", secret()).update(v).digest("hex");

export function checkPassword(input: string) {
  const expected = process.env.ADMIN_PASSWORD || "chuongmoi";
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function startSession() {
  const value = `admin.${Date.now()}`;
  (await cookies()).set(COOKIE, `${value}.${sign(value)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return false;
  const i = raw.lastIndexOf(".");
  const value = raw.slice(0, i);
  const mac = raw.slice(i + 1);
  const good = sign(value);
  return mac.length === good.length && timingSafeEqual(Buffer.from(mac), Buffer.from(good));
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/dang-nhap");
}
