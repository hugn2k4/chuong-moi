export type GroupKey = "gia-dinh" | "ho-hang" | "thay-co" | "anh-chi" | "ban-be" | "em";

/** Vai vế so với Hùng: lớn hơn, ngang hàng, nhỏ hơn */
export type Rank = "tren" | "ngang" | "duoi";

export type Guest = {
  id: string;
  slug: string;
  group: GroupKey;
  /** Tên hiển thị đầy đủ, ví dụ "Cô Nguyễn Thị Lan" */
  displayName: string;
  /** Cách gọi người nhận trong câu, ví dụ "Cô", "Bố Mẹ", "bạn" */
  recipient: string;
  /** Hùng tự xưng, ví dụ "em", "con", "cháu", "mình" */
  self: string;
  /** Lời nhắn riêng (một câu) */
  message: string;
  /** Ghi đè đoạn thư mời của nhóm, để trống thì dùng mẫu */
  invitation: string;
  partySize: number;
  status: "moi" | "da-gui";
  views: number;
  createdAt: string;
};

export type Template = {
  headline: string;
  invitation: string;
  thanks: string;
  chat: string;
};

/** Mẫu theo nhóm khách, cộng thêm mẫu "chung" cho thư mời gửi tất cả mọi người */
export type TemplateKey = GroupKey | "chung";
export type Templates = Record<TemplateKey, Template>;

export type EventSettings = {
  dateText: string;
  timeText: string;
  calendarStart: string;
  calendarEnd: string;
  venue: string;
  school: string;
  address: string;
  mapsUrl: string;
  /** Ảnh sơ đồ trường (hiện riêng, trước các bước đường vào) */
  mapImage: string;
  phone: string;
  /** Nhạc nền (mp3), phát khi khách mở thư. Trống = không có nhạc */
  music?: string;
  /** Mỗi bước: chữ, ảnh sơ đồ (image) và ảnh thực tế (photo) */
  directions: { title: string; image?: string; photo?: string }[];
};

export type Wish = {
  id: string;
  guestId: string | null;
  name: string;
  message: string;
  hidden: boolean;
  createdAt: string;
};

export type Rsvp = {
  id: string;
  guestId: string | null;
  guestName: string;
  attending: boolean;
  people: number;
  note: string;
  createdAt: string;
};
