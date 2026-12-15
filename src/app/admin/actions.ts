"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkPassword, endSession, requireAdmin, startSession } from "@/lib/auth";
import { getStore, newId } from "@/lib/store";
import { DEFAULT_TEMPLATES, TEMPLATE_SECTIONS, groupInfo, slugify } from "@/lib/personalize";
import type { EventSettings, GroupKey, Guest, Templates } from "@/lib/types";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

export async function login(_: unknown, form: FormData) {
  if (!checkPassword(str(form, "password"))) return { error: "Sai mật khẩu" };
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/dang-nhap");
}

export async function saveGuest(form: FormData) {
  await requireAdmin();
  const store = getStore();
  const id = str(form, "id");
  const group = (str(form, "group") || "thay-co") as GroupKey;
  const g = groupInfo(group);
  const existing = id ? await store.getGuest(id) : null;
  const displayName = str(form, "displayName");
  if (!displayName) return;
  const guest: Guest = {
    id: existing?.id ?? newId(),
    slug: existing?.slug ?? slugify(displayName),
    group,
    displayName,
    recipient: str(form, "recipient") || g.recipient,
    self: str(form, "self") || g.self,
    message: str(form, "message"),
    invitation: str(form, "invitation"),
    partySize: Math.max(1, Number(str(form, "partySize")) || 1),
    status: existing?.status ?? "moi",
    views: existing?.views ?? 0,
    createdAt: existing?.createdAt ?? new Date().toISOString(),
  };
  await store.saveGuest(guest);
  revalidatePath("/admin");
  if (!existing) redirect(`/admin/khach/${guest.id}`);
  revalidatePath(`/admin/khach/${guest.id}`);
}

export async function deleteGuest(form: FormData) {
  await requireAdmin();
  await getStore().deleteGuest(str(form, "id"));
  redirect("/admin");
}

export async function setSent(id: string, sent: boolean) {
  await requireAdmin();
  const store = getStore();
  const g = await store.getGuest(id);
  if (!g) return;
  await store.saveGuest({ ...g, status: sent ? "da-gui" : "moi" });
  revalidatePath("/admin");
  revalidatePath(`/admin/khach/${id}`);
}

export async function saveTemplates(form: FormData) {
  await requireAdmin();
  const t = {} as Templates;
  for (const { key } of TEMPLATE_SECTIONS) {
    t[key] = {
      headline: str(form, `${key}.headline`) || DEFAULT_TEMPLATES[key].headline,
      invitation: str(form, `${key}.invitation`) || DEFAULT_TEMPLATES[key].invitation,
      thanks: str(form, `${key}.thanks`) || DEFAULT_TEMPLATES[key].thanks,
      chat: String(form.get(`${key}.chat`) ?? "").trim() || DEFAULT_TEMPLATES[key].chat,
    };
  }
  await getStore().saveTemplates(t);
  revalidatePath("/admin/cai-dat");
}

export async function saveEvent(form: FormData) {
  await requireAdmin();
  const directions: EventSettings["directions"] = [];
  for (let i = 0; i < 6; i++) {
    const title = str(form, `dir${i}.title`);
    const image = str(form, `dir${i}.image`);
    const photo = str(form, `dir${i}.photo`);
    if (title) directions.push({ title, ...(image ? { image } : {}), ...(photo ? { photo } : {}) });
  }
  const e: EventSettings = {
    dateText: str(form, "dateText"),
    timeText: str(form, "timeText"),
    calendarStart: str(form, "calendarStart"),
    calendarEnd: str(form, "calendarEnd"),
    venue: str(form, "venue"),
    school: str(form, "school"),
    address: str(form, "address"),
    mapsUrl: str(form, "mapsUrl"),
    mapImage: str(form, "mapImage"),
    phone: str(form, "phone"),
    music: str(form, "music"),
    directions,
  };
  await getStore().saveEvent(e);
  revalidatePath("/admin/cai-dat");
}

export async function toggleWish(form: FormData) {
  await requireAdmin();
  await getStore().setWishHidden(String(form.get("id")), form.get("hidden") === "1");
  revalidatePath("/admin/luu-but");
}

export async function removeWish(form: FormData) {
  await requireAdmin();
  await getStore().deleteWish(String(form.get("id")));
  revalidatePath("/admin/luu-but");
}
