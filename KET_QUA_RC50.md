# KẾT QUẢ RC50

Mã: `2.0.0-beta.2-rc.50`. Giữ nguyên ID mod, ID vật phẩm, namespace, schema save cũ (thêm `modData.vkt_tang_phuong` mới).

## 1. Sửa nút nổi che cốt truyện trên điện thoại (báo lỗi từ người chơi Android)
- Nguyên nhân: 3 nút Tiên Tài / Tương tác Ngự thú / Tẩy Huyết nằm trên lớp riêng (z-index cao) cạnh bảng Ngự Linh. Khi game mở hộp thoại kể chuyện (VD "Ấu Thú · Xoa đầu") đè lên Ngự Linh, các nút vẫn nổi trên cùng và che chữ.
- Sửa: kiểm tra bằng hit-test xem bảng Ngự Linh còn bấm được không. Nếu bị lớp khác phủ, nút tự ẩn và popup đang mở tự đóng; đóng hộp thoại thì nút hiện lại. Kiểm tra lại sau mỗi lần chạm (ngay, 180 ms, 600 ms) và khi game gắn/gỡ lớp mới vào `body`.
- Màn hẹp (< 700 px hoặc thanh tab Ngự Linh < 420 px): nút chỉ còn biểu tượng 40×40 (✧ Tiên Tài, 🐾 Ngự thú, 🩸 Tẩy Huyết), tên đầy đủ vẫn ở `aria-label`/`title`.
- Tệp: `integration/base.js.part` (installFamiliarNativeBridge).

## 2. Cách kiếm đan phương / bí phương
- Bảng mới **Tàng Phương Các** (hub, nhóm Tu luyện & Ngự Trù; có trong lối tắt trang chủ thay Khai Tông · Lãnh địa).
- Đổi 15 cuốn đan phương/bí phương của mod bằng linh thạch: giá = giá gốc × 2; cần đủ cảnh giới của cuốn; không bán cuốn đã học hoặc đang có trong túi; **1 cuốn/năm**.
- Có **Đan Phòng** (đan phương) hoặc **Khí Phòng** (bí phương luyện bảo) ở Thương Phường Khai Tông: −25% và 2 cuốn/năm.
- Mục "Đan phương / bí phương kiếm ở đâu?" liệt kê mọi nguồn: Tàng Phương Các, rơi từ tu sĩ, phường thị/đấu giá/đặt hàng của game, truyền thừa Ngự thú (Huyền Quy, Ly Long, Hỏa Loan), cách học.
- Tệp: `integration/tang_phuong.js.part` (mới), `build.py`, `compose.js.part`, `rc39_hub.js.part`. Dịch EN/ZH: `docs/dich_thuat/bo_sung_rc50.json` (`i18n_make_data.py` nay gộp mọi `bo_sung_rc*.json`).

## Đã thử (Chromium + mock game, KHÔNG phải game thật)
- `test_rc50_tang_phuong.cjs`: giá, cảnh giới, đã học, đã có, giới hạn năm, ưu đãi Khí Phòng, thiếu linh thạch, save đổi.
- `test_rc50_ui.py` (1280 và 390 px): nút thu gọn trên điện thoại, tự ẩn khi hộp thoại phủ, hiện lại khi đóng, popup tự đóng; bảng Tàng Phương Các hiển thị và gửi đúng hành động.
- Toàn bộ test cũ (trừ 2 test cần game thật). Sửa `test_rc39/40_ui.py`: số bảng 11 → 12.
- Kiểm tra bản dịch English của bảng mới.

## Chưa thử / rủi ro
- Chưa chạy trên Android thật. Cách nhận biết "bị che" dựa vào hit-test: nếu game có lớp trong suốt bắt chạm phủ lên Ngự Linh, nút có thể bị ẩn nhầm (khi đó báo lại để thêm ngoại lệ).
- Giá 2× giá gốc và giới hạn 1 cuốn/năm là đề xuất; có thể chỉnh.
