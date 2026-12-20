# KẾT QUẢ RC71 — Nối đủ 64 tranh Tà Mạch

## Ảnh
- 64 tranh Tà Mạch khai báo trong `CLOUDINARY_ART` bằng URL **có phiên bản** (tránh cache ảnh cũ), không nhúng vào gói.
  - 20 chân dung 3:4 (576×768): áp giải/thân mật thấp, mới bắt về/tra khảo (`bat_coc`), thân mật trung bình, thân mật cao, thù hận cực cao × 4 nhân vật.
  - 36 tranh sự kiện 16:9 (1280×720): chữa thương, đút ăn, xoa đầu, ôm, gối đùi, đào thoát, phản kích, trả tự do, tự nguyện ở lại × 4 nhân vật.
  - 8 nền 16:9: địa lao, mật thất, phòng giam cao cấp, biệt viện, ôn tuyền, đình viễn trăng, đại điện, đại trận hộ sơn.
- Kiểm tra trên Cloudinary: 64/64 link HTTP 200; 52 ảnh mới trùng SHA-256 với file trong `Ta_Mach_52_Hoan_Chinh.zip`; kích thước đúng (20 dọc, 44 ngang).
- 19 ảnh Ngự linh / Thánh tử-nữ / Bệnh Kiều giữ nguyên.

## Quy tắc chọn tranh — `vktTienDuyenPortraits.taMach.pick(state)`
Phe gốc + giới tính của NPC bị giữ (không theo phe người bắt). Thứ tự ưu tiên:
1. **Sự kiện đang xảy ra** → tranh sự kiện 16:9. Xoa đầu / ôm / gối đùi chỉ hiện khi `willing === true`.
   Đã thoát hoặc được thả: chỉ còn tranh kết quả (đào thoát, phản kích, trả tự do, tự nguyện ở lại).
2. Áp giải → thân mật thấp. Mới bắt về / tra khảo → `bat_coc`.
3. Thù hận ≥ ngưỡng cực cao → bộ thù hận.
4. Thân mật **hai chiều**: cả hai cao → cao; cả hai thấp → thấp; cả hai trung bình → trung bình; lệch mức nhau → chân dung thường.
   Không lấy trung bình, không xét một chiều. Thiếu một chiều, thiếu ngưỡng, phe/giới lạ, đã thoát/được thả → chân dung thường, kèm lý do.
Nền: `taMach.background(địa điểm)`, chỉ làm nền, không làm avatar.

## Phần còn phải nối (chưa có trong bản hiện hành)
Tà Mạch chỉ có khế ước phục dịch với **một** chỉ số trung thành. Chưa có: bắt giam sau trận, trạng thái áp giải/tra khảo,
thân mật hai chiều, thù hận, ngưỡng, cờ tự nguyện, các sự kiện chữa thương…ở lại, đào thoát, thả, nhận diện Thánh tử/Thánh nữ.
Theo bàn giao: giữ ánh xạ, không tự kích hoạt sự kiện hay đổi save. Tranh chưa tự hiện trong game.

## Xem trước trong game
Ảnh riêng → **Chân dung mẫu** (32 ảnh, bấm để gán làm ảnh riêng cho NPC) và **Tranh sự kiện và nền Tà Mạch** (44 ảnh, chỉ xem, chỉ tải khi mở).

## Kiểm thử
- 33 ca quy tắc chọn tranh (`test_rc70_ta_mach_anh.cjs`): 4 nhân vật, từng sự kiện, tự nguyện, thân mật hai chiều, thù hận, thoát/thả, thiếu dữ liệu.
- Chromium + mock (1280 px, 390 px): 32 chân dung + 44 tranh xem trước đúng khổ; tranh chưa tải trước khi mở mục.
- Ngự linh cũ: bộ rà ảnh 20 loài vẫn đạt. Toàn bộ test cũ: đạt.
- **Chưa chạy trong game thật.**
