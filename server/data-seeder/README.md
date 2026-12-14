# data-seeder

Service chạy **một lần** trong `docker compose up` để sinh dữ liệu mẫu cho hệ thống tuyển dụng.

## Cách hoạt động

1. Chờ MySQL và các bảng do Hibernate (`ddl-auto=update`) của từng service tạo ra.
2. Chờ `identity-service` tạo xong role và tài khoản admin.
3. Nếu DB chưa có dữ liệu seed: sinh và insert toàn bộ trong **một transaction** (lỗi thì rollback hết, container tự chạy lại tối đa 5 lần).
4. Đã có dữ liệu seed thì bỏ qua, in thống kê rồi thoát.

Text được mã hóa bằng `CharacterReference.encode` (jericho), giống các Mapper của service, nên hiển thị, tìm kiếm và lọc theo địa điểm/tiêu đề hoạt động như dữ liệu nhập từ giao diện.

## Dữ liệu sinh ra (mặc định)

| Loại | Số lượng |
|---|---|
| Nhà tuyển dụng (user) | 150 |
| Công ty (có logo + ảnh bìa) | 150 |
| Ứng viên (user) | 150 |
| Tin tuyển dụng | 200 |
| Hồ sơ CV | 200 |
| Đơn ứng tuyển | 200 |
| Tin nhắn chat | ~200 (50 cuộc hội thoại) |

Logo, ảnh bìa và avatar là ảnh SVG dạng data URI lưu thẳng trong DB, nên luôn hiển thị (không cần internet hay Cloudinary).

## Tài khoản demo

Mật khẩu chung: `123456`

- Nhà tuyển dụng: `employer1@example.com` … `employer150@example.com` (`employer1` có 6 tin và nhiều ứng viên)
- Ứng viên: `candidate1@example.com` … `candidate150@example.com` (`candidate1` có 2 CV, đã ứng tuyển và có tin nhắn với `employer1`)
- Admin: `admin@gmail.com` / `admin123` (do identity-service tạo)

## Lệnh hữu ích

```bash
docker compose logs -f data-seeder                    # xem tiến trình / thống kê
SEED_RESET=true docker compose up -d data-seeder      # xóa dữ liệu seed cũ (id bắt đầu 5eed) và sinh lại
docker compose down -v && docker compose up -d --build  # xóa toàn bộ DB, chạy lại từ đầu
```

Trên PowerShell: `$env:SEED_RESET="true"; docker compose up -d data-seeder`.

## Biến môi trường

`SEED_ENABLED` (true), `SEED_RESET` (false), `SEED_EMPLOYERS` (150), `SEED_CANDIDATES` (150), `SEED_JOBS` (200),
`SEED_PROFILES` (200), `SEED_APPLICATIONS` (200, tối đa bằng số CV), `SEED_CHAT_CONVERSATIONS` (50), `SEED_PASSWORD` (123456).
