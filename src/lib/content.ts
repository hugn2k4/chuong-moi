// Nội dung cố định của thiệp. Sửa file này để cập nhật câu chuyện, ảnh, lời cảm ơn.
// Thông tin buổi lễ (ngày, giờ, địa điểm, gửi xe) chỉnh được trong trang admin.

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://grad.hungle.me",
  title: "Chương Mới",
  tagline: "Khép bốn năm, mở một chương.",
  name: "Lê Công Hùng",
  shortName: "Công Hùng",
  major: "Công nghệ Thông tin",
  cohort: "K22",
  years: "2022 — 2026",
  school: "Trường Đại học Công nghệ Kỹ thuật TP.HCM",
  schoolShort: "HCMUTE",
  photoCredit: "Ảnh khuôn viên: HCMUTE",
};

export const IMAGES = {
  background: "/images/nen-mo.jpg",
  heroPrint: "/images/gieng-troi.jpg",
  letterPrint: "/images/toa-nha.jpg",
  // Đặt ảnh xoá phông của Hùng tại public/images/hung.png rồi đổi null thành "/images/hung.png"
  cutout: null as string | null,
};

export type Chapter = { version: string; year: string; title: string; story: string; image?: string };

// Bốn chương. Để mảng rỗng thì phần này tự ẩn đi.
export const CHAPTERS: Chapter[] = [];

export type Gratitude = { subject: string; credits: string; grade: string; note?: string };

export const GRATITUDE: Gratitude[] = [
  { subject: "Bố", credits: "∞", grade: "A+" },
  { subject: "Mẹ", credits: "∞", grade: "A+" },
];

export const THANKS: { who: string; line?: string }[] = [
  { who: "Bố & Mẹ", line: "nhà sản xuất của mọi phiên bản" },
  { who: "Quý thầy cô Khoa Công nghệ Thông tin" },
];
