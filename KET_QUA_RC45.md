# Kết quả RC45 — 2.0.0-beta.2-rc.45 (cập nhật mod, giai đoạn A)

Nền RC44. Không đổi mod ID, ID vật phẩm, content, schema save. Thêm: bảng **Cập nhật mod** (Trung tâm Tiên Duyên → Cài đặt), tùy chọn `cap_nhat_tu_dong` (mặc định bật), và công cụ phát hành.

## Đã làm
- `integration/update_check.js.part` (mới): lõi `vktUpdateCore` + bảng `cap_nhat_rc45`.
  - So phiên bản dạng `2.0.0-beta.2-rc.N` (so số, bản chính thức > bản thử, không tự hạ cấp).
  - Đọc `latest.json` (schema 1, id `van_kiep_tien_tai`); làm sạch từng trường; link chỉ `https` và chỉ máy chủ cho phép; gói bắt buộc có `size` + `sha256`.
  - Có khóa công khai trong `update_config.json` thì bắt buộc chữ ký ECDSA P-256 hợp lệ; không có thì ghi "chưa xác minh chữ ký".
  - Tải gói: kiểm `content-length`, kích thước, SHA-256; chỉ trả tệp khi khớp. Không chạy, không giải nén.
  - Giao diện ba bước: sao lưu save (`tt.game.exportSave`, tải về máy) → tải gói (bấm hai lần xác nhận) → hướng dẫn cài + quay lại bản cũ (từ `previous`) + "Nhắc tôi sau". Cảnh báo (không chặn) khi game có biến cố/việc dang dở.
  - Tự kiểm tra tối đa mỗi 12 giờ lúc mở game (có thể tắt), chỉ tải `latest.json`; báo bằng thông báo ngắn và chấm "● Mới" ở Trung tâm.
- `integration/update_config.json` (mới, **đang trống**: `manifestUrl`, `publicKey`…); `build.py` chèn vào `main.js` và đọc version từ `mod.yaml` (không phải sửa chuỗi version ở nhiều nơi nữa).
- Công cụ trong `integration/cap_nhat/`: `tao_khoa.cjs` (từ chối ghi khóa riêng vào dự án), `ky_manifest.cjs` (băm, ký, tự kiểm chữ ký), `dong_goi_cai_dat.py`. Hướng dẫn: `HUONG_DAN_PHAT_HANH_CAP_NHAT_RC45.md`.

## Kiểm thử
- Node đạt: `test`, `test_rc34`–`38`, `test_treasury_rc34`, `test_rc42_ta_mach_npc`, `test_rc45_update` (mới), kiểm tĩnh nội dung 126 mục 0 lỗi.
- `test_rc45_ui_jsdom.cjs` (mới): bảng cập nhật trong jsdom (cần `npm i jsdom` ngoài dự án; thiếu thì bỏ qua). Phủ: bản mới + chữ ký, sao lưu, tải hai bước, gói bị sửa bị hủy, mất mạng, quay lại bản cũ.
- Kiểm thử đột biến: bỏ bước so SHA-256 hoặc bỏ danh sách host → test lỗi đúng chỗ.

## Chưa làm / chưa kiểm
- **Chưa tự cài tại chỗ** (giai đoạn B): chưa biết cách bản game tải về cài mod; chỉ làm sau khi kiểm chứng.
- Chưa chạy trong game thật, chưa chạy test Chromium; chấm "● Mới" và callout ở Trung tâm chưa có test tự động (hub dùng Shadow DOM).
- Chưa có kho GitHub và khóa ký thật: `manifestUrl` đang trống nên bảng báo "chưa khai nguồn cập nhật".
- Chưa kiểm CORS thực tế của GitHub raw từ trong game (kiến thức chung, cần thử khi có kho).
- Mặc định bật tự kiểm tra: mỗi 12 giờ có một kết nối tới nguồn cập nhật (lộ IP với GitHub). Nói rõ trong mô tả tùy chọn; muốn tắt mặc định thì đổi `default` trong `mod.yaml`.
