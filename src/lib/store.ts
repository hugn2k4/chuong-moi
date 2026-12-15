// Lớp lưu trữ: dùng Supabase khi có biến môi trường, nếu không thì lưu vào file JSON (chạy trên máy).
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { EventSettings, Guest, Rsvp, Templates, Wish } from "./types";
import { DEFAULT_EVENT, DEFAULT_TEMPLATES } from "./personalize";

export interface Store {
  listGuests(): Promise<Guest[]>;
  getGuest(id: string): Promise<Guest | null>;
  getGuestBySlug(slug: string): Promise<Guest | null>;
  saveGuest(g: Guest): Promise<void>;
  deleteGuest(id: string): Promise<void>;
  addView(id: string): Promise<void>;
  getTemplates(): Promise<Templates>;
  saveTemplates(t: Templates): Promise<void>;
  getEvent(): Promise<EventSettings>;
  saveEvent(e: EventSettings): Promise<void>;
  addRsvp(r: Omit<Rsvp, "id" | "createdAt">): Promise<void>;
  listRsvps(): Promise<Rsvp[]>;
  addWish(w: Omit<Wish, "id" | "createdAt" | "hidden">): Promise<void>;
  /** all = true: gồm cả lời chúc đã ẩn (cho admin) */
  listWishes(all?: boolean): Promise<Wish[]>;
  setWishHidden(id: string, hidden: boolean): Promise<void>;
  deleteWish(id: string): Promise<void>;
  /** Lưu ảnh và trả về đường dẫn công khai */
  uploadImage(file: File): Promise<string>;
}

export const newId = () => randomUUID();

const EXT: Record<string, string> = { "image/jpeg": "jpg", "image/svg+xml": "svg", "audio/mpeg": "mp3", "audio/mp3": "mp3", "audio/mp4": "m4a", "audio/x-m4a": "m4a", "audio/aac": "aac", "audio/ogg": "ogg" };
const extOf = (f: File) => EXT[f.type] ?? (f.type.split("/")[1] || "jpg");

/* ---------- File JSON (dùng khi phát triển trên máy) ---------- */
type Db = { guests: Guest[]; rsvps: Rsvp[]; wishes?: Wish[]; templates?: Templates; event?: EventSettings };

class FileStore implements Store {
  private file = process.env.DATA_FILE ?? path.join(process.cwd(), ".data", "db.json");
  private queue: Promise<unknown> = Promise.resolve();

  private async read(): Promise<Db> {
    try {
      return JSON.parse(await fs.readFile(this.file, "utf8")) as Db;
    } catch {
      return { guests: [], rsvps: [] };
    }
  }
  private write(fn: (db: Db) => void) {
    const run = this.queue.then(async () => {
      const db = await this.read();
      fn(db);
      await fs.mkdir(path.dirname(this.file), { recursive: true });
      await fs.writeFile(this.file, JSON.stringify(db, null, 2));
    });
    this.queue = run.catch(() => {});
    return run;
  }
  async listGuests() {
    return (await this.read()).guests.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  async getGuest(id: string) {
    return (await this.read()).guests.find((g) => g.id === id) ?? null;
  }
  async getGuestBySlug(slug: string) {
    return (await this.read()).guests.find((g) => g.slug === slug) ?? null;
  }
  async saveGuest(g: Guest) {
    await this.write((db) => {
      const i = db.guests.findIndex((x) => x.id === g.id);
      if (i >= 0) db.guests[i] = g;
      else db.guests.push(g);
    });
  }
  async deleteGuest(id: string) {
    await this.write((db) => {
      db.guests = db.guests.filter((g) => g.id !== id);
    });
  }
  async addView(id: string) {
    await this.write((db) => {
      const g = db.guests.find((x) => x.id === id);
      if (g) g.views += 1;
    });
  }
  async getTemplates() {
    return { ...DEFAULT_TEMPLATES, ...((await this.read()).templates ?? {}) };
  }
  async saveTemplates(t: Templates) {
    await this.write((db) => {
      db.templates = t;
    });
  }
  async getEvent() {
    return { ...DEFAULT_EVENT, ...((await this.read()).event ?? {}) };
  }
  async saveEvent(e: EventSettings) {
    await this.write((db) => {
      db.event = e;
    });
  }
  async addRsvp(r: Omit<Rsvp, "id" | "createdAt">) {
    await this.write((db) => {
      db.rsvps.push({ ...r, id: newId(), createdAt: new Date().toISOString() });
    });
  }
  async listRsvps() {
    return (await this.read()).rsvps.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  async addWish(w: Omit<Wish, "id" | "createdAt" | "hidden">) {
    await this.write((db) => {
      (db.wishes ??= []).push({ ...w, id: newId(), hidden: false, createdAt: new Date().toISOString() });
    });
  }
  async listWishes(all = false) {
    return ((await this.read()).wishes ?? []).filter((w) => all || !w.hidden).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  async setWishHidden(id: string, hidden: boolean) {
    await this.write((db) => {
      const w = db.wishes?.find((x) => x.id === id);
      if (w) w.hidden = hidden;
    });
  }
  async deleteWish(id: string) {
    await this.write((db) => {
      db.wishes = (db.wishes ?? []).filter((x) => x.id !== id);
    });
  }
  async uploadImage(file: File) {
    const dir = path.join(path.dirname(this.file), "uploads");
    await fs.mkdir(dir, { recursive: true });
    const name = `${Date.now()}-${newId().slice(0, 8)}.${extOf(file)}`;
    await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
    return `/uploads/${name}`;
  }
}

/* ---------- Supabase (dùng khi deploy) ---------- */
type GuestRow = {
  id: string; slug: string; grp: Guest["group"]; display_name: string; recipient: string; self: string;
  message: string; invitation: string; party_size: number; status: Guest["status"]; views: number; created_at: string;
};
const toGuest = (r: GuestRow): Guest => ({
  id: r.id, slug: r.slug, group: r.grp, displayName: r.display_name, recipient: r.recipient, self: r.self,
  message: r.message ?? "", invitation: r.invitation ?? "", partySize: r.party_size ?? 1, status: r.status,
  views: r.views ?? 0, createdAt: r.created_at,
});
const fromGuest = (g: Guest): GuestRow => ({
  id: g.id, slug: g.slug, grp: g.group, display_name: g.displayName, recipient: g.recipient, self: g.self,
  message: g.message, invitation: g.invitation, party_size: g.partySize, status: g.status, views: g.views,
  created_at: g.createdAt,
});

class SupabaseStore implements Store {
  constructor(private db: SupabaseClient) {}
  private async must<T>(p: PromiseLike<{ data: T; error: { message: string } | null }>) {
    const { data, error } = await p;
    if (error) throw new Error(error.message);
    return data;
  }
  async listGuests() {
    const rows = await this.must(this.db.from("guests").select("*").order("created_at", { ascending: false }));
    return (rows as GuestRow[]).map(toGuest);
  }
  async getGuest(id: string) {
    const rows = await this.must(this.db.from("guests").select("*").eq("id", id).limit(1));
    return (rows as GuestRow[])[0] ? toGuest((rows as GuestRow[])[0]) : null;
  }
  async getGuestBySlug(slug: string) {
    const rows = await this.must(this.db.from("guests").select("*").eq("slug", slug).limit(1));
    return (rows as GuestRow[])[0] ? toGuest((rows as GuestRow[])[0]) : null;
  }
  async saveGuest(g: Guest) {
    await this.must(this.db.from("guests").upsert(fromGuest(g)));
  }
  async deleteGuest(id: string) {
    await this.must(this.db.from("guests").delete().eq("id", id));
  }
  async addView(id: string) {
    await this.must(this.db.rpc("add_view", { guest_id: id }));
  }
  private async setting<T>(key: string, fallback: T): Promise<T> {
    const rows = await this.must(this.db.from("settings").select("value").eq("key", key).limit(1));
    const v = (rows as { value: T }[])[0]?.value;
    return v ? { ...fallback, ...v } : fallback;
  }
  private async put(key: string, value: unknown) {
    await this.must(this.db.from("settings").upsert({ key, value }));
  }
  getTemplates() { return this.setting("templates", DEFAULT_TEMPLATES); }
  saveTemplates(t: Templates) { return this.put("templates", t); }
  getEvent() { return this.setting("event", DEFAULT_EVENT); }
  saveEvent(e: EventSettings) { return this.put("event", e); }
  async addRsvp(r: Omit<Rsvp, "id" | "createdAt">) {
    await this.must(this.db.from("rsvps").insert({
      guest_id: r.guestId, guest_name: r.guestName, attending: r.attending, people: r.people, note: r.note,
    }));
  }
  async listRsvps() {
    const rows = await this.must(this.db.from("rsvps").select("*").order("created_at", { ascending: false }));
    return (rows as { id: string; guest_id: string | null; guest_name: string; attending: boolean; people: number; note: string; created_at: string }[])
      .map((r) => ({ id: r.id, guestId: r.guest_id, guestName: r.guest_name, attending: r.attending, people: r.people, note: r.note ?? "", createdAt: r.created_at }));
  }
  async addWish(w: Omit<Wish, "id" | "createdAt" | "hidden">) {
    await this.must(this.db.from("wishes").insert({ guest_id: w.guestId, name: w.name, message: w.message }));
  }
  async listWishes(all = false) {
    let q = this.db.from("wishes").select("*").order("created_at", { ascending: false }).limit(300);
    if (!all) q = q.eq("hidden", false);
    const { data, error } = await q;
    if (error) {
      // Bảng chưa tạo (chưa chạy SQL nâng cấp): trang vẫn chạy, chỉ chưa có lưu bút.
      console.error("wishes:", error.message);
      return [];
    }
    return (data as { id: string; guest_id: string | null; name: string; message: string; hidden: boolean; created_at: string }[])
      .map((r) => ({ id: r.id, guestId: r.guest_id, name: r.name, message: r.message, hidden: r.hidden, createdAt: r.created_at }));
  }
  async setWishHidden(id: string, hidden: boolean) {
    await this.must(this.db.from("wishes").update({ hidden }).eq("id", id));
  }
  async deleteWish(id: string) {
    await this.must(this.db.from("wishes").delete().eq("id", id));
  }
  private bucketReady = false;
  async uploadImage(file: File) {
    const bucket = "anh";
    if (!this.bucketReady) {
      // Tạo kho ảnh công khai ở lần tải đầu tiên; nếu đã có thì bỏ qua.
      const { error } = await this.db.storage.createBucket(bucket, { public: true });
      if (error && !/exist/i.test(error.message)) throw new Error(error.message);
      this.bucketReady = true;
    }
    const name = `${Date.now()}-${newId().slice(0, 8)}.${extOf(file)}`;
    const { error } = await this.db.storage.from(bucket).upload(name, await file.arrayBuffer(), { contentType: file.type, upsert: false });
    if (error) throw new Error(error.message);
    return this.db.storage.from(bucket).getPublicUrl(name).data.publicUrl;
  }
}

let store: Store | null = null;
export function getStore(): Store {
  if (store) return store;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  store = url && key ? new SupabaseStore(createClient(url, key, { auth: { persistSession: false } })) : new FileStore();
  return store;
}
