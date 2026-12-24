# KẾT QUẢ RC83 — chặn thêm một đường làm game tắt mod

Từ báo cáo "Mod Vạn Kiếp · Tiên Duyên đang tạm tắt vì lỗi" (không rõ phiên bản; ảnh giống nhau từ RC56 tới RC82).

## 1. Lỗi tìm thấy (có từ RC56 tới RC82)
**Trận Tâm Ma có thể làm game tắt cả mod.** Mod chỉnh bảng chỉ số của Tâm Ma theo mức tà công, nhưng làm tròn luôn cả hộ thể, trong khi hộ thể là tỉ lệ từ 0 đến dưới 0,6:
- Hộ thể từ 0,5 trở lên bị làm tròn thành 1, vượt trần. Theo tài liệu, game coi đó là lỗi và tắt mọi móc của mod tới lần tải lại.
- Hộ thể dưới 0,5 bị làm tròn thành 0, nên Tâm Ma yếu hơn thiết kế của game.

Xảy ra cả khi chưa chọn đạo lộ. Trận Tâm Ma có từ lúc đột phá Nguyên Anh, nên người đang giữ bản cũ có thể gặp.
Nay chưa phạm tà công thì giữ nguyên số của game; đã phạm thì tăng nhẹ và không vượt trần. **Hệ quả: Tâm Ma có lại hộ thể, sẽ khó hơn trước một chút.**

Lớp chặn lỗi của RC80 bỏ sót vì hàm này không ném lỗi, chỉ trả giá trị sai.

## 2. Phòng xa
- Mọi hàm sửa chỉ số của mod được kiểm giá trị trước khi trả cho game. Sai thì bỏ, giữ số gốc và ghi vào sổ lỗi.
- Nếu game vẫn tắt mod, Tiên Duyên báo một lần và Trung tâm hiện nút Tải lại trang. Báo lỗi sao chép có kèm phiên bản và dòng "MOD ĐANG BỊ GAME TẮT".

## 3. Kiểm thử (giả lập, KHÔNG phải game thật)
- Mới: `test_rc83_gia_tri_moc.cjs`, 540 lượt giá trị theo đúng khoảng ghi trong tài liệu API. Trượt với RC82, đạt với RC83.
- Toàn bộ test cũ: đạt.
- Chưa xác nhận được đây có phải nguyên nhân của ảnh người chơi gửi hay không.
