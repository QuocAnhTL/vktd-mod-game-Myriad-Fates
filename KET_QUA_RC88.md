# KẾT QUẢ RC88 — Nút "Tạo hiện thân NPC mới" nói rõ lý do

## 1. Lỗi người chơi báo
Bấm **Tạo hiện thân NPC mới** thì hiện "Not eligible to create a new incarnation (present); the save was not edited." và không biết làm gì tiếp.

`present` là mã nội bộ, nghĩa là **linh thú ấy đã có NPC rồi**, nên không cần tạo nữa. Save không hỏng. Lỗi nằm ở chỗ nút vẫn sáng và lời báo khó hiểu; RC87 vẫn còn.

## 2. Đã sửa
| Tình trạng linh thú | Nút bây giờ |
|---|---|
| Đã có NPC | **Mở thẻ NPC trong Nhân Mạch**: mở đúng thẻ người ấy |
| Chưa từng có NPC | **Đưa vào Nhân Mạch** |
| NPC đã mất, trùng, xung đột, có bản lưu cũ… | Không tạo; nói lý do và việc nên làm bằng câu thường |
| Đủ điều kiện dựng lại | Như cũ |

- Không còn mã nội bộ trong lời báo của nút này, ở cả ba ngôn ngữ.
- **Bản tiếng Anh gọi Nhân Mạch là "Connections"** cho khớp tên bảng trong game (trước đây mod ghi "Bond Web"; trong game không có bảng nào tên ấy).

Không đổi mã mod, mã vật phẩm hay cấu trúc save.

## 3. Kiểm thử
- **Trong game thật** (0.3.5h, Chrome máy tính, bản tiếng Anh, trang thử tách riêng): thú đã có NPC thì mở đúng thẻ, đúng tộc; thú chưa có thì nút ghi "Add to Connections". Mở lần lượt 21 trang của mod: không lỗi, không sót tiếng Việt.
- **Giả lập:** toàn bộ bộ kiểm cũ và `test_rc88_tao_hien_than.cjs` (bốn tình trạng, ba ngôn ngữ, save không đổi).
- **Chưa thử trong game thật:** hai tình trạng NPC đã mất và dữ liệu xung đột, bấm "Add to Connections" tới cùng, bản tiếng Việt và tiếng Trung trên 0.3.5h, điện thoại thật, chạy cùng nhiều mod khác.
