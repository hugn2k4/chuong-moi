/** Giờ nhập trong admin là giờ Việt Nam (UTC+7). Trả về null nếu trống hoặc sai định dạng. */
export function parseVN(s: string) {
  if (!s) return null;
  const d = new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? s : `${s.length <= 16 ? `${s}:00` : s}+07:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}
