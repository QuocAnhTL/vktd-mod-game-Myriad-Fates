# KẾT QUẢ RC70 — Nối 8/12 ảnh Tà Mạch

## Ảnh
- 8 ảnh `ta_mach_than_mat_{thap,cao}_{chanh,ta}_dao_{nu,nam}` đã có trên Cloudinary (576×768), đã khai báo trong `CLOUDINARY_ART` (không nhúng vào gói).
- 4 ảnh `ta_mach_bat_coc_*` **chưa có**: không có trên Cloudinary (tìm cả thư viện), không có trong repo hay các gói đã gửi. Không khai báo URL ảo.

## Quy tắc chọn ảnh (sẵn sàng, chưa tự chạy)
`window.vktTienDuyenPortraits.taMach.pick(state)` / `.url(state)`:
1. Đã thoát / được thả, thiếu phe gốc hoặc giới tính → chân dung thường (null).
2. Áp giải → cảnh dây trói (`thap`).
3. Mới bắt về / tra khảo → `bat_coc` (hiện chưa có ảnh → chân dung thường).
4. Ngoài sự kiện: cả hai chiều thân mật ≥ ngưỡng cao → `cao`; cả hai ≤ ngưỡng thấp → `thap`; trung gian → chân dung thường.
   Không lấy trung bình, không xét một chiều; thiếu một chiều hoặc thiếu ngưỡng → chân dung thường, trả lý do rõ.
Phe theo NPC bị bắt, không theo phe người bắt. Ảnh riêng người chơi đặt luôn ưu tiên ở nơi hiển thị.

## Vì sao chưa tự gắn
Tà Mạch bản hiện hành chưa có: bắt giam sau trận, trạng thái áp giải/tra khảo, chỉ số thân mật hai chiều, nhận diện Thánh tử/Thánh nữ.
Chỉ có khế ước phục dịch với **một** chỉ số trung thành (một chiều). Theo bàn giao, không tự tạo sự kiện hay đổi save.
Tạm thời 8 ảnh nằm trong **Ảnh riêng → Chân dung mẫu** (nay 20 ảnh) để gán tay.

## Kiểm thử
- 15 ca quy tắc chọn ảnh (`test_rc70_ta_mach_anh.cjs`): đạt.
- Chromium + mock: 20 ô ảnh, nhãn đúng, gán cho NPC được. 8 ảnh thật đã xem trực tiếp trên Cloudinary.
- Toàn bộ test cũ: đạt. Chưa chạy trong game thật.
