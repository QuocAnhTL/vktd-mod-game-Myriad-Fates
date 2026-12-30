# RC101: Ngự Trù trong cửa sổ Luyện chế, Bình Chọn có sẵn phiếu

Ngày 30/12/2026 · game 0.3.6f · mod `2.0.0-beta.2-rc.101` · gồm cả phần RC100 (xem `KET_QUA_RC100.md`), bản RC100 không phát hành riêng

## Có gì mới
- **Ngự Trù là thẻ thứ năm trong Luyện chế**, cạnh Luyện đan, Chế phù, Luyện bảo, Trận pháp. Bố cục giống Luyện bảo: danh sách món bên trái, chi tiết bên phải, số mẻ và nút Nấu ở dưới.
  - Món nấu được đứng trước, rồi tới món thiếu nguyên liệu, rồi món chưa mở khóa.
  - Thiếu nguyên liệu nào thì có nút mua đúng phần thiếu ngay tại dòng đó.
  - Có bảng Tỉ lệ cháy và Kết quả mẻ như lò luyện.
  - Nút **Tối đa**: nấu một lần tới hết lượt của năm. Trước đây mỗi lần tối đa 5 mẻ. Số mẻ mỗi năm không đổi.
  - Thu hái và mua gộp vào một phần **Nguyên liệu**.
- **Nhân Vật → Mod → Ngự Trù và Trung tâm** dùng cùng giao diện mới. Tặng NPC và Yến tiệc nằm ở hai chỗ này.
- **Bình Chọn luôn có phiếu khảo sát của chủ mod**, kể cả khi mất mạng. Phiếu mở sẵn, có nút mở và nút sao chép link. Đổi hoặc thêm bình chọn vẫn làm trên GitHub như `docs/HUONG_DAN_BINH_CHON.md`.
- **Trung tâm Tiên Duyên:** nút Mở bảng gốc nằm cạnh tiêu đề, không chiếm cả hàng. Mở ra không còn viền đỏ ở ô tìm; cứ gõ chữ là tự nhảy vào ô tìm.

## Cân bằng, save
- Không đổi công thức, giá, tỉ lệ, kinh nghiệm, số lượt. Không đổi cấu trúc save.
- Đang mở Luyện chế thì nấu, mua, thu hái được. Các sự kiện khác và trận đấu vẫn chặn như cũ.

## Đã kiểm
**Game thật 0.3.6f, Chrome máy tính, trang thử tách riêng, tiếng Việt:**
- Mở thẻ, đổi qua lại các thẻ, nút Thôi đóng cửa sổ và kết thúc sự kiện sạch.
- Nấu 7 mẻ bằng nút Tối đa, bấm đúp chỉ tính một lần, trừ đúng 14 và 7 nguyên liệu, năm không đổi.
- Luyện một mẻ Hồi Xuân Đan của game ngay sau đó: bình thường.
- Bình Chọn tải danh sách từ GitHub (nhánh `main`) thành công, bấm Làm mới là thấy.
- Bếp ở Nhân Vật → Mod hiện đúng.
- Mod báo 0 lỗi.
- Bản thử khác bản phát hành đúng hai dòng kiểu chữ (nút Nấu khi khóa, số cột nguyên liệu), hai dòng này mới thử mô phỏng.

**Mô phỏng:** toàn bộ bộ kiểm thử. Bài mới `test_rc101_luyen_che_ui.py` dựng cửa sổ bằng React thật, thử vẽ lại, đổi thẻ, đóng mở, ba thứ tiếng, màn hình 360 và 390 px.

**Chưa kiểm trong game thật:** điện thoại, tiếng Anh, tiếng Trung.

**Bài kiểm có sửa, và lý do:** `test_rc99_vi_tri_bep_vote`, `test_rc40_ui` (nút số mẻ và nhãn đổi theo giao diện mới, bình chọn đầu mở sẵn), `test_rc84_ui` (con trỏ khi mở Trung tâm đổi theo chủ ý).

## Ghi chú kỹ thuật
Game không có chỗ cắm cho mod ở cửa sổ Luyện chế, nên thẻ được gắn vào DOM (`installCraftTab` trong `am_thuc.js.part`). Nếu game đổi khuôn cửa sổ này thì thẻ không hiện, bếp vẫn dùng được ở Nhân Vật.
