# RC102: xóa bốn truyện truyền thừa cũ, dọn gọn Trung tâm

Ngày 30/12/2026 · mod `2.0.0-beta.2-rc.102` · nền RC101

## Đã bỏ
- Cả nhóm **"Truyện truyền thừa cũ (4)"**: Hỏa Lân (RC17), Huyền Quy (RC18), Hỏa Loan (RC19), Thanh Loan (RC20). Gồm bảng, lời truyện, bốn lệnh ghi chương và 145 dòng dịch chỉ chúng dùng.
- `main.js` nhẹ đi khoảng 97 KB.

## Quà của bốn truyện vẫn còn
Trước đây đọc hết bốn chương (ít nhất bốn năm trong game) mới được nhận quà. Nay chỉ cần **Tín Nhiệm 60** với linh thú đó.

| Linh thú | Quà, một lần mỗi kiếp |
|---|---|
| Hỏa Lân | Lân Hỏa Phấn |
| Huyền Quy | Bí phương Huyền Vũ Hộ Mệnh Giáp |
| Hỏa Loan | Bí phương Loan Vũ Niết Hỏa Phiến |
| Thanh Loan | Thanh Ngọc Phôi |

- Chỗ nhận: Trung tâm → Ngự Thú & Họa Quyển → Vạn Linh · Luyện Bảo & Truyền Thừa. Dòng nào chưa đủ thì ghi rõ đang có bao nhiêu Tín Nhiệm.
- Tăng Tín Nhiệm bằng 🐾 Tương tác Ngự thú, mỗi tháng một lượt, mỗi lượt 2 điểm.
- Ly Long giữ nguyên: phải xong chuyện Long Đàm với kết đồng hành.

## Save
- Dữ liệu truyện cũ trong save không bị xóa.
- Ai đã đọc đủ bốn chương trong kiếp này mà chưa nhận quà thì vẫn nhận được, không cần Tín Nhiệm 60.
- Ai đã nhận rồi thì không nhận được lần hai.
- Đang đọc dở thì không đọc tiếp được, tính theo Tín Nhiệm.

## Giao diện
- Bỏ chữ "Beta.2" và "RC25" khỏi tên mục.
- Mũi tên mở mục chuyển sang bên phải. Trước đây nó đè lên viền trái của thẻ.
- Các mục con có khoảng cách, không còn dính vào nhau.
- Các trang Đạo Lữ, Gia thất, Ngự Thú bỏ hàng nút lọc bên trong vì trùng với thanh mục ở trên. Trang "Tiên Tài · Tất cả" vẫn có hàng này.

## Đã kiểm
- **Chỉ mô phỏng, chưa thử trong game thật.** Bộ kiểm thử đầy đủ chạy qua, xem thêm bằng mắt ở màn hình rộng 390 px.
- Bài mới `test_rc102_truyen_thua.cjs`: Tín Nhiệm 59 và 60, nhận hai lần, save cũ đủ bốn chương, mới ba chương, dữ liệu của kiếp khác, sai loài, Ly Long.
- Sửa hai bài cũ (`test_rc37_ui.py`, `test_rc84_kiem_loi_that.cjs`) vì chúng đòi bốn truyện phải còn.
