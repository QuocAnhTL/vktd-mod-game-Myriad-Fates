# Hướng dẫn phát hành bản cập nhật (dành cho chủ mod)

Kho: https://github.com/QuocAnhTL/vktd-mod-game-Myriad-Fates (nhánh `main`). `integration/update_config.json` đã khai:
`manifestUrl = https://raw.githubusercontent.com/QuocAnhTL/vktd-mod-game-Myriad-Fates/main/dist/latest.json`.

Cập nhật hiện là **giai đoạn A**: mod báo bản mới, hiện thay đổi, hỗ trợ sao lưu save, tải gói và tự kiểm SHA-256; **người chơi tự cài ZIP** (máy tính lẫn điện thoại). Mod không tự cài vì chưa biết cách bản game tải về nhận mod.

## Đăng lên GitHub lần đầu (không cần dòng lệnh)
1. Vào kho → **Add file → Create new file**, đặt tên `dist/thay_doi.txt`, dán nội dung tệp `thay_doi.txt`, bấm **Commit changes**. (Gõ `dist/` trước tên tệp để GitHub tạo thư mục.)
2. Mở thư mục `dist` vừa tạo → **Add file → Upload files** → kéo vào 3 tệp: `latest.json`, `tien_duyen_rc46_cai_dat.zip`, `tien_duyen_rc44_cai_dat.zip` → **Commit changes**.
3. Kiểm tra: mở `https://raw.githubusercontent.com/QuocAnhTL/vktd-mod-game-Myriad-Fates/main/dist/latest.json` phải hiện chữ JSON. (GitHub có thể mất vài phút mới cập nhật bản mới.)
4. Cài `tien_duyen_rc46_cai_dat.zip` vào game rồi mở **Trung tâm Tiên Duyên → Cập nhật mod → Kiểm tra bản mới**: phải báo "đang dùng bản mới nhất".

## Mỗi lần ra bản mới
```sh
# đổi version trong mod.yaml, rồi:
python3 integration/build.py && node --check main.js
python3 integration/cap_nhat/dong_goi_cai_dat.py dist
node integration/cap_nhat/ky_manifest.cjs --zip dist/tien_duyen_<ver>_cai_dat.zip \
  --url https://raw.githubusercontent.com/QuocAnhTL/vktd-mod-game-Myriad-Fates/main/dist/tien_duyen_<ver>_cai_dat.zip \
  --khong-ky --out dist/latest.json --min-game 0.3.1 \
  --page https://github.com/QuocAnhTL/vktd-mod-game-Myriad-Fates --changelog dist/thay_doi.txt \
  --truoc "<ver cũ>|<url zip cũ>|<đường dẫn zip cũ>"
```
Rồi tải `latest.json` và ZIP mới lên `dist/` như trên. `thay_doi.txt`: mỗi dòng một ý, tối đa 40 dòng × 300 ký tự; `--truoc` lặp được, tối đa 5, để người chơi quay lại bản cũ.

## Chữ ký (khuyến nghị làm sớm)
Hiện `publicKey = null` và `latest.json` **không có chữ ký**: SHA-256 chỉ chống tệp bị hỏng, **không chống người chiếm tài khoản GitHub** đăng gói giả. Mod không bao giờ chạy gói tải về (người chơi tự cài), nhưng vẫn nên ký:
1. `node integration/cap_nhat/tao_khoa.cjs ~/khoa_tien_duyen.json` (khóa riêng ngoài thư mục dự án, sao lưu kỹ).
2. Dán khóa công khai in ra vào `publicKey` trong `update_config.json`, dựng lại và phát hành bản đó bằng tay.
3. Từ đó đổi `--khong-ky` thành `--khoa ~/khoa_tien_duyen.json`. Khi đã có `publicKey`, manifest không ký bị từ chối.

## Điện thoại
- Bảng cập nhật có bố cục màn hình nhỏ, nút lớn. Sao lưu save và gói đi qua **hộp chia sẻ** của hệ điều hành (chọn "Lưu vào Tệp"); không có thì tải bằng liên kết. Luôn có "liên kết tải trực tiếp", nút sao chép liên kết và SHA-256 để tự đối chiếu.
- Cảnh báo khi đang dùng dữ liệu di động (gói ~13 MB); không tự kiểm tra khi thiết bị bật tiết kiệm dữ liệu.
- Hộp chia sẻ phụ thuộc WebView của từng máy; đã có đường dự phòng nhưng **chưa thử trên máy thật**.

## Đã kiểm thật (từ máy chủ GitHub)
`raw.githubusercontent.com` trả `access-control-allow-origin: *`, `content-length` đúng, `content-type: application/zip`, bộ nhớ đệm ~5 phút. Tệp đính kèm trang Releases của GitHub thì chuyển hướng sang tên miền khác nên không dùng làm nguồn; hãy giữ gói trong `dist/`.

## Lưu ý
- Chỉ `raw.githubusercontent.com`, `github.com`, `objects.githubusercontent.com`, `release-assets.githubusercontent.com` và `allowedHosts` được phép; liên kết khác trong `latest.json` bị bỏ.
- Mod không giải nén hay chạy nội dung tải về.
