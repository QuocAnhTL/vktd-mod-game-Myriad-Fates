# Vạn Kiếp · Tiên Duyên RC39 Beta — Trung tâm giao diện

Đây là **bản tiếp nối RC38 do Claude rà soát**, ưu tiên **giao diện**; không thêm vật phẩm, công pháp hay sửa save. `mod.yaml` giữ `id: van_kiep_tien_tai`, tăng version thành `2.0.0-beta.2-rc.39`.

## Thay đổi

- Giao diện cửa sổ lớn, phù hợp màn hình máy tính và điện thoại: thanh tìm kiếm, điều hướng nhóm chức năng, trang Tổng quan và các ô mở nhanh.
- Lấy ý tưởng **bố cục** từ Vạn Kiếp Đa Năng v4.22.1 và Trợ Lý v8.15.2; **không sao chép mã**, CSS hay dữ liệu của hai mod.
- Các mục Đạo Lữ/Gia thất/Ngự Thú, Ảnh riêng, Phi Thăng, Ngự Trù, Khai Tông, Thương Phường, Tà Mạch, Đoạt Xá/Huyết Tế, tùy chọn mod đều dẫn về panel **đang có** của Tiên Duyên.
- Nút dock cũ `Mở Tiên Tài` đổi thành `Mở Trung tâm Tiên Duyên`. Panel `bang_tien_tai` còn nguyên; có thêm lối quay về trung tâm ở đầu panel.
- Tìm kiếm không dấu, đóng bằng Escape, lớp giao diện cách ly Shadow DOM. Nếu mod con đang tắt, nút chính mở trang tùy chọn thay vì gọi chức năng đã tắt.
- Trạng thái nhân vật/kiếp/linh thú/mod con chỉ **đọc** API `tt.state()`. Không tự ghi modData, localStorage, hoặc dùng `modAction`.

## Cài đặt

1. Sao lưu **save chính**, giữ ZIP RC38 và gói compat Ẩm Thực hiện tại.
2. Thay RC38 bằng **RC39**, không cài hai bản có cùng mod ID một lúc.
3. Nếu save từng chứa `item.vkt_am_thuc_*`, tiếp tục giữ **gói tương thích Ẩm Thực RC38**; đừng tắt/gỡ rồi lưu save.
4. Tải lại game; ở dock **Tiên Duyên**, chọn **Mở Trung tâm Tiên Duyên**. Chọn mục trong sidebar để mở panel con.
5. Kiểm tra túi đồ và bảng danh mục vật phẩm. Nếu `0/66`, xem Nhật ký Mods và ngừng lưu đè save cho đến khi xác minh nguyên nhân.

## Giới hạn

- Giao diện mới là **trung tâm điều hướng**, chưa tái hiện tất cả biểu mẫu và giao dịch trong một cửa sổ. Mỗi nút mở panel gốc đã có.
- Đã kiểm thử UI Chromium ngoại tuyến (desktop/mobile) và bộ test hồi quy; **chưa thử trực tiếp trong website game phiên bản mới nhất**.
- Bản này **không** khắc phục được lỗi vật phẩm mất do trình nạp mod của game hoặc ID đã bị xóa khỏi save.
- Nếu các mod giao diện khác sử dụng lớp phủ z-index rất cao, đóng lớp phủ đó trước khi mở Tiên Duyên. Không viết lên giao diện/DOM bên trong hai mod tham khảo.

## Mã nguồn và kiểm thử

- `integration/rc39_hub.js.part`: giao diện RC39, cách ly style, điều hướng.
- `integration/build.py`: nạp giao diện vào `main.js`; chỉnh cả nhãn dock và lối mở lại.
- `integration/compose.js.part`: gọi `installVkt39Hub` trong `ready` sau khi các panel đã đăng ký.
- `integration/test_rc39_ui.py`: kiểm thử Chromium với game giả lập, không cần kết nối web.
- Luôn sửa tệp `*.part` rồi chạy `python integration/build.py`; không chỉ sửa `main.js` đã sinh.
