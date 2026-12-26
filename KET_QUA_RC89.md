# KẾT QUẢ RC89 — Nhãn 18+, Chế độ kín đáo, giới hạn cảnh thân mật ở Tà Mạch

Làm theo điều khoản game cập nhật 25/12/2026 (bản 0.3.5g), áp dụng cho cả mod.

## 1. Nhãn 18+ và ghi chú tranh AI
Có ở README và trang tải (tiếng Việt, tiếng Anh), phần mô tả trong **Cấu hình → Mods** và cuối trang **Tổng quan** của mod (tiếng Việt, tiếng Anh, tiếng Trung).

## 2. Chế độ kín đáo
Bật ở **Cấu hình → Mods → Vạn Kiếp · Tiên Duyên → Chế độ kín đáo**, rồi tải lại trang. **Mặc định tắt.**

- **Che hơn 250 tranh** bằng tranh rèm lụa: tranh hở vai, lưng, ngực; tranh ôm, gối đùi, ngủ cạnh; mọi tranh người bị giữ ở Tà Mạch.
- **Vẫn hiện:** dạng thú, phong cảnh, động phủ, vật phẩm và các tranh kín.
- Lời kể, nút bấm và phần thưởng giữ nguyên. Bảng Giam Giữ chỉ còn tranh phòng.
- Chân dung linh thú bị che thì cửa sổ gốc của game dùng lại hình gốc.
- Ảnh riêng người chơi tự tải lên không bị che.
- Danh sách tranh được chọn bằng mắt, nằm ở `VKT_COVER_RULES` trong `integration/base.js.part`. Tranh nữ mới của Bệnh Kiều và TD120 tự động bị che; tranh loài mới phải thêm vào danh sách.

## 3. Tà Mạch
- **Ôm và gối đùi chỉ mở khi người ấy đã hết là tù nhân mà vẫn tự nguyện ở lại** (hai bên thân mật từ 70, thù hận không quá 20, sang năm). Trước đây người đang bị giữ cũng mở được nếu đủ thân mật.
- Xoa đầu, chữa thương, đút ăn giữ nguyên.
- Người đã tự do thì ở Biệt viện, không còn nút chuyển vào ngục; nút "Trả tự do" thành **"Tiễn người ấy đi"**.

Không đổi mã mod, mã vật phẩm hay cấu trúc save. Người đã "tự nguyện ở lại" mà save cũ còn ghi ở ngục sẽ được tính là ở Biệt viện.

## 4. Kiểm thử
- **Trong game thật** (0.3.5h, Chrome máy tính, bản tiếng Việt, trang thử tách riêng, nhân vật thử do máy dựng): nhãn hiện đúng chỗ; bật công tắc rồi tải lại thì mở lần lượt 21 trang không tranh nào lọt ra; đọc chương Bệnh Kiều vẫn đủ lời kể; người bị giữ không có nút Ôm, người đã tự do thì có và bấm được.
- **Giả lập:** toàn bộ bộ kiểm cũ và `test_rc89_kin_dao.cjs`.
- **Chưa thử trong game thật:** bản tiếng Anh và tiếng Trung của các câu mới, điện thoại thật, chạy cùng nhiều mod khác.
