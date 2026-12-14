import type { EventSettings, GroupKey, Guest, Rank, Template, TemplateKey, Templates } from "./types";

export const GROUPS: { key: GroupKey; label: string; self: string; recipient: string; rank: Rank }[] = [
  { key: "gia-dinh", label: "Bố mẹ, ông bà", self: "con", recipient: "Bố Mẹ", rank: "tren" },
  { key: "ho-hang", label: "Họ hàng lớn tuổi (cô chú, bác, dì)", self: "cháu", recipient: "Cô Chú", rank: "tren" },
  { key: "thay-co", label: "Thầy cô", self: "em", recipient: "Cô", rank: "tren" },
  { key: "anh-chi", label: "Anh chị (họ hàng hoặc bạn lớn tuổi hơn)", self: "em", recipient: "Anh", rank: "tren" },
  { key: "ban-be", label: "Bạn bè cùng tuổi", self: "mình", recipient: "bạn", rank: "ngang" },
  { key: "em", label: "Em (họ hàng hoặc bạn nhỏ tuổi hơn)", self: "anh", recipient: "em", rank: "duoi" },
];

/** Người lớn hơn: "Kính gửi". Bạn bè và em: "Thân gửi" cho thân thiện. */
export const SALUTATION: Record<Rank, string> = { tren: "Kính gửi", ngang: "Thân gửi", duoi: "Thân gửi" };

export const TEMPLATE_SECTIONS: { key: TemplateKey; label: string }[] = [
  { key: "chung", label: "Thư mời chung (gửi tất cả mọi người)" },
  ...GROUPS.map((g) => ({ key: g.key as TemplateKey, label: g.label })),
];

export const groupInfo = (key: GroupKey) => GROUPS.find((g) => g.key === key) ?? GROUPS[2];
export const rankOf = (key: TemplateKey): Rank => (key === "chung" ? "tren" : groupInfo(key).rank);

const STUDY =
  "Sau bốn năm học tại Khoa Công nghệ Thông tin, Trường Đại học Công nghệ Kỹ thuật TP.HCM, {tu} sắp khép lại chặng đường sinh viên.";

export const DEFAULT_TEMPLATES: Templates = {
  chung: {
    headline: "Trân trọng kính mời đến dự Lễ Tốt nghiệp của Hùng.",
    invitation:
      "Bốn năm ở Trường Đại học Công nghệ Kỹ thuật TP.HCM đã cho Hùng nhiều hơn một tấm bằng Công nghệ Thông tin: những người thầy tận tâm, những người bạn cùng thức trắng trước mỗi mùa thi, và một gia đình luôn lặng lẽ đứng phía sau. Ngày tốt nghiệp là trang cuối của chặng đường ấy, cũng là trang đầu của một chương mới. Hùng rất mong có mọi người ở bên trong khoảnh khắc này, bởi sự hiện diện của mọi người chính là món quà ý nghĩa nhất.",
    thanks: "Trân trọng cảm ơn và hẹn gặp mọi người,",
    chat: "Hùng gửi mọi người thư mời dự lễ tốt nghiệp. Mọi người mở xem giúp Hùng nhé:\n{link}",
  },
  "gia-dinh": {
    headline: "{Tu} mời {ban} đến dự lễ tốt nghiệp của {tu}.",
    invitation: `${STUDY} {Tu} muốn mời {ban} đến dự Lễ Tốt nghiệp, để {ban} được thấy ngày mà {ban} đã chờ suốt bốn năm qua.`,
    thanks: "{Tu} thương {ban} nhiều,",
    chat: "{Tu} gửi {ban} thư mời dự lễ tốt nghiệp của {tu} nè. {ban_hoa} mở xem nha:\n{link}",
  },
  "ho-hang": {
    headline: "{Tu} kính mời {ban} đến dự lễ tốt nghiệp của {tu}.",
    invitation: `${STUDY} {Tu} trân trọng kính mời {ban} đến dự Lễ Tốt nghiệp của {tu}, để cùng {tu} đánh dấu ngày mở ra một chương mới.`,
    thanks: "{Tu} cảm ơn {ban},",
    chat: "{Tu} kính gửi {ban} thư mời dự lễ tốt nghiệp của {tu} ạ. {ban_hoa} mở xem giúp {tu} nhé:\n{link}",
  },
  "thay-co": {
    headline: "{Tu} kính mời {ban} đến dự lễ tốt nghiệp của {tu}.",
    invitation: `${STUDY} {Tu} trân trọng kính mời {ban} đến dự Lễ Tốt nghiệp của {tu}, để cùng {tu} đánh dấu ngày mở ra một chương mới.`,
    thanks: "{Tu} cảm ơn {ban},",
    chat: "{Tu} chào {ban} ạ. {Tu} gửi {ban} thư mời dự lễ tốt nghiệp của {tu}, mong {ban} sắp xếp đến chung vui cùng {tu} ạ:\n{link}",
  },
  "anh-chi": {
    headline: "{Tu} mời {ban} đến dự lễ tốt nghiệp của {tu} nhé.",
    invitation: `${STUDY} Ngày tốt nghiệp sẽ trọn vẹn hơn nhiều nếu có {ban} ở đó. {Tu} rất mong {ban} sắp xếp được thời gian ghé chung vui và chụp cùng {tu} vài tấm ảnh kỷ niệm.`,
    thanks: "{Tu} cảm ơn {ban} nhiều,",
    chat: "{Tu} chào {ban}! {Tu} tốt nghiệp rồi nè, {tu} gửi {ban} thư mời dự lễ của {tu}, {ban} mở xem nhé:\n{link}",
  },
  em: {
    headline: "Mời {ban} đến chung vui lễ tốt nghiệp của {tu} nha!",
    invitation:
      "Sau bốn năm học tại Khoa Công nghệ Thông tin, Trường Đại học Công nghệ Kỹ thuật TP.HCM, cuối cùng {tu} cũng tới ngày ra trường rồi. {Tu} muốn mời {ban} đến dự lễ tốt nghiệp, cùng {tu} chụp vài tấm ảnh thật đẹp để đánh dấu chương mới này nhé.",
    thanks: "Cảm ơn {ban} nha,",
    chat: "{ban_hoa} ơi, {tu} tốt nghiệp rồi nè! Đây là thư mời của {tu}, {ban} mở xem nha:\n{link}",
  },
  "ban-be": {
    headline: "Mời {ban} đến chung vui lễ tốt nghiệp của {tu} nha!",
    invitation: `Bốn năm deadline, đồ án và những đêm debug cuối cùng cũng xong rồi. {Tu} muốn mời {ban} đến Lễ Tốt nghiệp, chụp với {tu} vài tấm ảnh để đánh dấu chương mới.`,
    thanks: "Cảm ơn {ban} nhiều,",
    chat: "Ê {ban}, {tu} tốt nghiệp rồi nè! Đây là thư mời của {tu}, mở xem nha:\n{link}",
  },
};

const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

export type Voice = { self: string; recipient: string; displayName: string };

export const GENERIC_VOICE: Voice = { self: "Hùng", recipient: "bạn", displayName: "gia đình, thầy cô & bạn bè" };

export function fill(text: string, v: Voice, extra: Record<string, string> = {}) {
  return text
    .replaceAll("{Tu}", cap(v.self))
    .replaceAll("{tu}", v.self)
    .replaceAll("{ban_hoa}", cap(v.recipient))
    .replaceAll("{ban}", v.recipient)
    .replaceAll("{ten}", v.displayName)
    .replace(/\{(\w+)\}/g, (m, k) => extra[k] ?? m);
}

export function letterFor(guest: Guest | null, templates: Templates) {
  const group: TemplateKey = guest?.group ?? "chung";
  const t: Template = templates[group] ?? DEFAULT_TEMPLATES[group];
  const voice: Voice = guest
    ? { self: guest.self, recipient: guest.recipient, displayName: guest.displayName }
    : GENERIC_VOICE;
  return {
    group,
    voice,
    salutation: SALUTATION[rankOf(group)],
    headline: fill(t.headline, voice),
    invitation: fill(guest?.invitation?.trim() ? guest.invitation : t.invitation, voice),
    thanks: fill(t.thanks, voice),
    message: guest?.message ?? "",
    chat: (link: string) => fill(t.chat, voice, { link }),
  };
}

export const DEFAULT_EVENT: EventSettings = {
  dateText: "[Thứ …, ngày … tháng … năm …]",
  timeText: "09:00 – 12:00",
  calendarStart: "",
  calendarEnd: "",
  venue: "Hội trường Lớn, Khu A",
  school: "Trường Đại học Công nghệ Kỹ thuật TP.HCM",
  address: "1 Võ Văn Ngân, Phường Thủ Đức, TP.HCM",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tr%C6%B0%E1%BB%9Dng+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+C%C3%B4ng+ngh%E1%BB%87+K%E1%BB%B9+thu%E1%BA%ADt+TP.HCM+1+V%C3%B5+V%C4%83n+Ng%C3%A2n",
  phone: "0945396133",
  mapImage: "/images/so-do-truong.jpg",
  directions: [
    { title: "Vào Cổng chính, số 1 Võ Văn Ngân", image: "/images/b1.jpg" },
    { title: "Đi thẳng theo đường nội bộ về phía cổng Lê Văn Chí", image: "/images/b2.jpg" },
    { title: "Gửi xe tại Bãi xe cạnh sân vận động", image: "/images/b3.jpg" },
    { title: "Đi bộ theo mũi tên đến Hội trường, cạnh cây đa giữa khu A và D", image: "/images/b4.jpg" },
  ],
};

export function formatPhone(p: string) {
  const d = p.replace(/\D/g, "");
  return d.length === 10 ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : p;
}

export function slugify(name: string) {
  const base = name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);
  const rand = Math.random().toString(36).slice(2, 6);
  return `${base || "khach"}-${rand}`;
}

export function calendarUrl(e: EventSettings) {
  if (!e.calendarStart || !e.calendarEnd) return null;
  const fmt = (s: string) => {
    const x = s.replace(/[-:]/g, "").replace(/\.\d+/, "");
    return /T\d{4}$/.test(x) ? `${x}00` : x;
  };
  const params = new URLSearchParams({
    action: "TEMPLATE",
    ctz: "Asia/Ho_Chi_Minh",
    text: "Lễ tốt nghiệp của Lê Công Hùng",
    dates: `${fmt(e.calendarStart)}/${fmt(e.calendarEnd)}`,
    location: `${e.venue}, ${e.school}, ${e.address}`,
    details: "Chương Mới · Lễ tốt nghiệp K22 – Công nghệ Thông tin",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
