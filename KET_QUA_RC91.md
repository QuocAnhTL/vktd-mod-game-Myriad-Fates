# KẾT QUẢ RC91 — Sửa lỗi "Mod Vạn Kiếp · Tiên Duyên đang tạm tắt vì lỗi"

Từ báo cáo của Phos san (27/12, game 0.3.5k, 14 mod): bấm chức năng nào cũng hiện hộp "đang tạm tắt vì lỗi", tải lại vẫn bị, sổ lỗi của mod trống.

## 1. Nguyên nhân (tái hiện được trong game thật)
Game cho mod xem bảng chỉ số trận của nhân vật, rồi **kiểm cả giá trị mod trả lại, kể cả khi mod không sửa gì**. Khi một chỉ số gốc đã hỏng sẵn (thân pháp -1, khí huyết âm…, do game hay do mod khác), Tiên Duyên trả lại đúng số ấy và bị game tính là lỗi:

`lỗi ở modifier playerSheet: playerSheet.maxHp phải là số hữu hạn ≥ 0, nhận -78`

Game tắt cả mod tới lần tải lại. Thanh nhân vật tính lại chỉ số liên tục nên tải lại xong lại bị tắt ngay. Mod không ném lỗi nào nên sổ lỗi trống. Chỉ cần **một** chỉ số bằng -1 là đủ.

Chưa có dòng lỗi gốc trong nhật ký của Phos san để đối chiếu, nhưng hộp thoại và dấu vết giống hệt.

## 2. Đã sửa
- **Chỉ số trận:** chỉ trả những ô Tiên Duyên thật sự đổi; số hỏng của game thì để game xử lý. Cộng hưởng Đạo Lữ giữ nguyên tác dụng.
- **Sát thương, đột phá:** luôn trả số hợp lệ.
- **Hai đường tắt mod khác được bịt trước:** hàm thay luật "bế quan" của hiện thân linh thú, và các ô của mod trên thẻ NPC.
- **Báo lỗi nói rõ hơn:** kèm nguyên văn lý do game tắt mod, chỉ số gốc nào đang hỏng, phiên bản mod lúc xảy ra và danh sách mod đang bật.

Không đổi mã mod, mã vật phẩm hay cấu trúc save.

## 3. Game sắp đổi tên hàm, content sang tiếng Anh
Thông báo của Hải Quân ngày 25/12. Bản 0.3.5k **chưa** đổi. Mức ảnh hưởng và việc cần làm: `docs/phat_trien/DOI_TEN_TIENG_ANH.md`.

## 4. Kiểm thử
- **Trong game thật** (0.3.5k, Chrome máy tính, trang thử tách riêng): RC90 bị tắt với một chỉ số -1; RC91 chạy tiếp với chỉ số -1, âm hết và NaN, có và không có cộng hưởng; một trận đánh thử; 21 trang của mod không lỗi.
- **Giả lập:** toàn bộ bộ kiểm và `test_rc91_tat_mod.cjs` (658 lượt; RC90 hỏng, RC91 đạt).
- **Chưa thử:** save của Phos san, chạy cùng đúng 14 mod ấy, điện thoại thật.
