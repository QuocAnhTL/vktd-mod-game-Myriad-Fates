# Tiên Duyên RC44 Beta · Bàn giao

Nền: RC43 Beta. Mod ID giữ nguyên `van_kiep_tien_tai`; phiên bản `2.0.0-beta.2-rc.44`.

## Thay đổi RC44
- Thêm mục **✦ Ủng hộ phát triển mod** ở cuối thanh menu bên trái của Trung tâm Tiên Duyên. Mục này gập mặc định; QR chỉ được gắn vào ảnh khi người chơi chủ động mở mục.
- QR VietQR được lấy từ ảnh người dùng cung cấp. Đã kiểm tra giải mã được payload VietQR.
- Nội dung nêu rõ khoản ủng hộ là tự nguyện, nhằm hỗ trợ chi phí duy trì và công cụ AI; không ảnh hưởng quyền truy cập hoặc tính năng.
- Thay biểu tượng nút nổi và huy hiệu tiêu đề bằng biểu trưng kiếm ngọc–liên hoa riêng cho Tiên Duyên. Biểu tượng Tà Mạch trong danh sách đổi từ âm dương sang ký hiệu giả kim `⚚`.
- Không sửa ID vật phẩm, nội dung YAML, action giao dịch, dữ liệu save hay schema save.

## Kiểm tra
- `python3 integration/build.py`: dựng thành công.
- `node --check main.js`: đạt.
- `python3 integration/test_rc43_ui.py`: đạt (hồi quy RC43).
- QR đã được giải mã thử bằng bộ đọc QR; payload VietQR đọc được đầy đủ.

## Cài đặt
1. Xuất bản sao save và giữ ZIP RC43.
2. Cài ZIP RC44 qua Cấu hình → Mods, thay thế bản cũ cùng ID `van_kiep_tien_tai`.
3. Tải lại game, mở Trung tâm Tiên Duyên. Mục ủng hộ nằm cuối menu trái và đóng mặc định.

Nếu muốn quay lại, cài lại ZIP RC43. Không cần chuyển đổi save vì RC44 không thay đổi schema save.
