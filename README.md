# Vạn Kiếp · Tiên Duyên — mod cho Vạn Kiếp Tu Tiên / Myriad Fates

Mod ID: `van_kiep_tien_tai` · Phiên bản: `2.0.0-beta.2-rc.49`

## Cài đặt
Tải [`dist/tien_duyen_rc49_cai_dat.zip`](dist/tien_duyen_rc49_cai_dat.zip) và cài vào game như mod thường. Mã SHA256 ở `dist/SHA256_RC49.txt`.

> Bản thử nghiệm: đã chạy kiểm thử tự động (Chromium + mô phỏng game), **chưa kiểm tra đầy đủ trong game thật / điện thoại**.

## Ngôn ngữ
Tiếng Việt (gốc), English, 简体中文 — tự theo ngôn ngữ của game. Có bảng **Bản dịch · Translation** trong menu mod để tự sửa câu dịch.

## Có gì mới ở RC49
Xem [`KET_QUA_RC49.md`](KET_QUA_RC49.md): gỡ Phi Thăng, linh thiện kết hợp (Ban linh thiện cho người phục dịch, tặng linh thiện cho NPC), menu nhớ mục đang xem, bộ dịch nhanh hơn.

## Dành cho người phát triển
Đọc trước: [`docs/00_DOC_DAU_TIEN.md`](docs/00_DOC_DAU_TIEN.md).

- Không sửa trực tiếp `main.js`. Sửa `integration/*.js.part`, rồi:
  ```
  python3 integration/i18n_make_data.py   # nếu sửa bản dịch
  python3 integration/build.py && node --check main.js
  ```
- Giữ nguyên mod ID, ID vật phẩm, namespace, schema save.
- Thiết kế đang chờ duyệt: `docs/phat_trien/THIET_KE_BENH_KIEU_GIAM_CAM_RC50.md`.
