# KẾT QUẢ RC68 — Tích hợp 19 ảnh mới

## 7 cảnh Ôm / Gối đùi (dùng ngay)
Đóng gói cục bộ trong `ui/` và thêm vào `PET_AFFECTION_APPROVED` (giữ khóa cũ):
Ngân Giác Lộc ôm nam / nữ · Thực Thiết Thú ôm nữ, gối đùi nữ · Bạch Hạc gối đùi nữ · Ngân Nguyệt Lang gối đùi nam · Ngọc Thố gối đùi nữ.
Nút Ôm / Gối đùi của các loài này giờ hiện đủ cho cả hai giới. Ảnh ngang (768×432 / 768×576) giữ tỉ lệ gốc.

## 12 chân dung dùng chung (chờ tính năng)
Thánh tử / Thánh nữ (chính đạo, tà đạo) và Bệnh Kiều (Si tình, Ghen tuông, Kiểm soát, Tự hủy × nam/nữ), 576×768.
- Mod hiện **chưa có** tính năng Thánh tử/Thánh nữ hay Bệnh Kiều, nên **không tự gán cho NPC nào**.
- Thêm hàm tra cứu `window.vktTienDuyenPortraits.file/url(nhóm, biến thể, giới tính)` cho tính năng sau này; thiếu thì trả `null`, không đoán.
- Trong **Ảnh riêng** có mục "Chân dung mẫu": xem trước 12 ảnh, bấm để gán làm ảnh riêng cho NPC đang chọn (lưu trên thiết bị như ảnh riêng cũ, không vào save; ảnh riêng có sẵn vẫn ưu tiên).

## Kiểm thử
- Rà ảnh: mọi loài, mọi giới tính, mọi kiểu chạm trỏ đúng file có thật; 7 cảnh mới trả đúng tên file.
- Chromium + mock (1280 px, 390 px): 12 ảnh tải đúng 576×768, nhãn đúng phe/giới tính, gán cho NPC thành công.
- Toàn bộ bộ test cũ: đạt. Chưa chạy RC68 trong game thật.
