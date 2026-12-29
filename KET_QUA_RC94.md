# RC94: nút Tẩy Huyết trở lại, bỏ hẳn ba cảnh giới thêm

Ngày 29/12/2026 · game 0.3.5o · mod `2.0.0-beta.2-rc.94`

## 1. Nút Tẩy Huyết không hiện
- **Nguyên nhân:** không phải lỗi riêng điện thoại. Từ RC37 nút nằm sau tùy chọn "Tẩy Huyết Đan cũ" mặc định tắt, trong khi đan và đan phương vẫn ra trong game, nên người chơi có đan mà không có chỗ dùng.
- **Sửa:** nút hiện mặc định (điện thoại là biểu tượng 🩸 dưới ✧ và 🐾). Tùy chọn đổi tên thành **Nút Tẩy Huyết**; tắt đi thì nút ẩn, trừ khi trong túi còn đan.
- Bảng Tẩy Huyết canh theo mép màn, không tràn ra ngoài trên màn hẹp.
- Ghi bậc huyết mạch theo thang 6 của game (trước ghi "x/5"). Đan vẫn chỉ nâng tới bậc 5, mỗi con tối đa 2 lần, mỗi đại cảnh giới một lần.

## 2. Bỏ Luyện Hư, Hợp Thể, Đại Thừa
- RC49 mới bỏ giao diện Phi Thăng, phần khai báo ba cảnh giới vẫn chạy ngầm để giữ save cũ. Mod khác khai cùng mã là game báo lỗi.
- RC94 xóa hẳn `integration/phi_thang.js.part`. Mod này không khai cảnh giới nào nữa.
- **Save đã lên trên Hóa Thần:** game tự đưa nhân vật, linh thú và NPC về Hóa Thần Đại viên mãn, đầy tu vi. Nếu có mod cảnh giới khác giữ các cảnh giới đó thì cài mod ấy trước khi mở save.

## Đã kiểm
**Game thật 0.3.5o, Chrome máy tính, trang thử tách riêng:**
- Save thử ở Đại Thừa với 114 linh thú mở lại thành Hóa Thần Đại viên mãn, tu vi 8.200/8.200, đủ 114 con, không lỗi.
- Game còn đúng 6 cảnh giới; hàm kiểm khai báo của game chấp nhận `luyen_hu` (theo tài liệu game, hai mod khai trùng mã thì báo lỗi).
- Dùng một viên Tẩy Huyết Đan: tư chất 3 → 4, trừ đúng một viên. Con đã dùng ở cảnh giới hiện tại thì nút khóa và ghi lý do.
- Mở game trong khung rộng 390: game chuyển sang giao diện điện thoại, có nút 🩸, bảng nằm gọn trong màn.

**Mô phỏng:** toàn bộ bộ kiểm thử, thêm `test_rc94_tay_huyet_canh_gioi.cjs` và `test_rc94_ui.py` (1280, 390, 360).

**Chưa kiểm:** bản APK trên điện thoại thật; chạy chung với một mod thêm cảnh giới thật.
