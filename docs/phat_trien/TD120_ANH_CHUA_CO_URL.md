# Ảnh còn chờ

> **TD120 đã đủ 120/120.** 32 tranh đầu (DP01–DP16, BK01–BK16, RC86) nằm trong `ui/` của gói cài. 88 tranh còn lại (RC90) nằm trên Cloudinary, tên giữ nguyên, địa chỉ ở `CLOUDINARY_ART` (`integration/base.js.part`) và ở `TD120_MANIFEST_120.json`.

**Thay hoặc thêm tranh qua Cloudinary (cách chính):** thu về 1440 × 810 WebP, chất lượng 80, tải lên thư mục Home, rồi thêm dòng `'tên.webp':'https://res.cloudinary.com/y9t6jwmc/image/upload/vNNN/tên.webp'` vào `CLOUDINARY_ART`. Tải đè cùng tên thì số `vNNN` đổi, phải sửa theo. Thư mục mới thì nới biểu thức `VKT_ART_URL_OK`.

**Kèm trong gói (khi cần xem không mạng):** chép tệp `td120_*.webp` vào `ui/` rồi chạy `python3 integration/build.py`; bản dựng tự đăng ký. Tên có ở cả hai nơi thì mod dùng Cloudinary.

## Kim Mao Thử: 6 ảnh khai tên nhưng chưa có trên Cloudinary (đo 24/12/2026: 404)

Nút Ôm / Gối đùi của Kim Mao Thử đang khóa; xoa đầu, sờ đuôi vẫn chạy bằng lời kể. Có ảnh thì tải lên cùng thư mục với ảnh Kim Mao Thử khác, rồi xóa tên ảnh khỏi `PET_ART_PENDING` trong `integration/base.js.part`.

| Tên tệp | Cảnh |
|---|---|
| `kim_mao_thu_thu_xoa_dau.webp` | Dạng thú, được xoa đầu |
| `kim_mao_thu_thu_so_duoi.webp` | Dạng thú, được vuốt đuôi |
| `kim_mao_thu_nu_hug.webp` | Hóa Hình nữ, ôm |
| `kim_mao_thu_nam_hug.webp` | Hóa Hình nam, ôm |
| `kim_mao_thu_nu_lap.webp` | Hóa Hình nữ, gối đùi |
| `kim_mao_thu_nam_lap.webp` | Hóa Hình nam, gối đùi |
