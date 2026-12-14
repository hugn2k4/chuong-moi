# Chương Mới · Thiệp mời tốt nghiệp của Lê Công Hùng

Website thiệp mời (Next.js) gồm:

- **Thư mời riêng cho từng khách** tại `/m/<mã>`: màn mở phong thư, lời mời đúng xưng hô, thông tin buổi lễ, đường vào, xác nhận tham dự. Có ảnh xem trước mang tên người nhận khi dán link vào Messenger/Zalo.
- **Thư mời chung** tại `/`.
- **Trang quản lý** tại `/admin`: thêm khách, sửa lời nhắn, xem trước và **tải tờ thư mời A4** (PNG để gửi Messenger, PDF để in), sao chép tin nhắn kèm link, xem danh sách xác nhận và tải file Excel.

## Chạy trên máy

```bash
npm install
cp .env.example .env.local   # sửa ADMIN_PASSWORD
npm run dev
```

Mở http://localhost:3000/admin, đăng nhập rồi thêm khách. Khi chưa cấu hình Supabase, dữ liệu lưu ở `.data/db.json`.

## Sửa nội dung

| Muốn sửa | Ở đâu |
|---|---|
| Ngày, giờ, địa điểm, số điện thoại, các bước đường vào | `/admin/cai-dat` |
| Mẫu lời mời và tin nhắn cho từng nhóm (gia đình, họ hàng, thầy cô, bạn bè) | `/admin/cai-dat` |
| Tên, ngành, bốn chương, bảng điểm biết ơn, lời cảm ơn | `src/lib/content.ts` |
| Ảnh xoá phông của Hùng | Chép vào `public/images/hung.png`, rồi đổi `cutout: null` thành `cutout: "/images/hung.png"` trong `src/lib/content.ts` |
| Ảnh đường vào | Chép vào `public/images/`, điền đường dẫn trong `/admin/cai-dat` |

Ảnh trường trong `public/images` đã được chuyển sang tông cyanotype. Ảnh mới sẽ tự đổi tông khi hiển thị.

## Đưa lên internet (grad.hungle.me)

1. **GitHub:** tạo repo riêng tư và đẩy mã nguồn lên.
2. **Supabase** (miễn phí, https://supabase.com): tạo dự án, mở *SQL Editor*, chạy toàn bộ file `supabase/schema.sql`. Vào *Project Settings › API* lấy `Project URL` và khoá `service_role`.
3. **Vercel** (https://vercel.com): *Add New › Project* → chọn repo → thêm biến môi trường:
   - `NEXT_PUBLIC_SITE_URL` = `https://grad.hungle.me`
   - `ADMIN_PASSWORD` = mật khẩu của bạn
   - `ADMIN_SECRET` = một chuỗi ngẫu nhiên dài
   - `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` = lấy ở bước 2
   
   Sau đó bấm *Deploy*.
4. **Tên miền:** trong Vercel › *Settings › Domains* thêm `grad.hungle.me`. Vercel sẽ hiện một bản ghi CNAME. Vào Namecheap › *Domain List › hungle.me › Advanced DNS* → *Add New Record*: loại **CNAME**, Host **grad**, Value **giá trị Vercel đưa**. Đợi vài phút đến vài giờ để tên miền hoạt động.

> Khoá `service_role` chỉ đặt trong biến môi trường của Vercel, không đưa vào mã nguồn.

## Gửi thư mời

Vào `/admin` → chọn khách → **Tải PNG** (ảnh A4 1588×2246, gửi vào Messenger hiện ngay trong khung chat) → **Sao chép tin nhắn** (đã có link riêng) → dán vào Messenger → **Đánh dấu đã gửi**.

Trang đã chặn công cụ tìm kiếm (`noindex`). Ảnh khuôn viên lấy từ trang của HCMUTE và có ghi nguồn ở cuối trang.
