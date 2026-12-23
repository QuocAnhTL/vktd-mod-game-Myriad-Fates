# KẾT QUẢ RC82 — Khai Tông: bỏ phần game đã có, gọn và nhẹ hơn

Không xóa dữ liệu nào trong save. Mã mod, vật phẩm, cấu trúc save và mọi lệnh cũ giữ nguyên; chỉ giao diện thay đổi.

## 1. Đã bỏ hẳn (game có sẵn)
| Phần của mod | Dùng thay bằng |
|---|---|
| Chinh phạt, chiến lợi phẩm, chư hầu, mở chi nhánh | Bảng Tông/Nhà của game, thẻ Ngoại giao |
| Ô nộp linh thạch vào kho tông/nhà | Thẻ Kho |
| Hàng nút "Game đã có sẵn" | Bốn nút mở thẳng Nghị sự, Kho, Nhân sự, Ngoại giao |
| Sơ đồ kiến thiết | Trùng với danh sách công trình ngay trong mod |
| Danh sách đệ tử thứ hai | Gộp vào sổ đệ tử (nút Lưu danh chuyển sang đó) |

## 2. Ẩn khi bạn là Tông chủ/Gia chủ thật và đã gắn cơ nghiệp mod vào thế lực đó
Quản sự, trưởng lão chuyên môn, chức vụ nội bộ, phân công nhân lực, hội đồng nội vụ, thăm dò tài nguyên, dự án 5 năm, công vụ, biến cố.

- Việc nào **đang chạy** thì vẫn hiện để kết thúc hoặc bãi nhiệm, chỉ không mở việc mới.
- Mất quyền Tông chủ thì các mục này hiện lại.
- Tông chủ thật không còn được mời lập thêm một tông riêng của mod, chỉ thấy nút Kế thừa.

## 3. Giữ lại (game không có hoặc là nội dung riêng)
Thôn → Tiên thành, tông riêng cho người chưa đủ cảnh giới khai sơn, khảo nghiệm đệ tử, sổ đệ tử, thương đội, điền viên, linh thú cảnh, bảo khố, lễ hội và giảng pháp, nghị sự năm phe.
Người chơi cơ nghiệp tự lập **không mất nút nào** (đã so từng nút với RC81).

## 4. Tối ưu
| | RC81 | RC82 |
|---|---|---|
| Bố cục | 20 mục trong một trang | 5 thẻ, chỉ dựng thẻ đang xem |
| Số nút hiện cùng lúc (tông gắn thế lực gốc) | 156 | 21 ở thẻ đầu |
| Mỗi lần vẽ lại | 15–18 ms | 1–7 ms tùy thẻ |
| Dựng bảng quản trị của game khi vẽ | 5 lần + 2 lần bảng ngoại giao | nhiều nhất 1 lần mỗi bên cho mỗi lần kiếp đổi |
| State đổi nhưng kiếp không đổi | vẫn vẽ lại | không vẽ lại |

Thẻ nặng nhất là Nhân sự (3–7 ms). Đo trên trình duyệt giả lập, máy thật sẽ khác.

Thẻ có việc chờ (biến cố, vụ nghị sự, vụ mùa chín, công vụ xong…) hiện số ●, và thẻ Tổng quan có nút "Tới xử lý". Nút ở Điện Nghị Sự mở thẳng thẻ Nghị sự.

## 5. Kiểm thử (giả lập, KHÔNG phải game thật)
- Mới: `test_rc82_khai_tong.cjs`. Toàn bộ test còn lại: đạt.
- Bấm ngẫu nhiên 6.720 lần trên bảng Khai Tông, chạm 50 loại lệnh, có qua năm và mất/được quyền giữa chừng: không lỗi.
- Bỏ hai test của phần đã xóa: `test_treasury_rc34.cjs`, `test_rc38_war_ui.py`.
- Việc bảng của game có đủ các thẻ trên dựa theo tài liệu API ngày 2/12 và bản 0.3.4; cần xem lại trên bản game vừa cập nhật giao diện 23/12.
