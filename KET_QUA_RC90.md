# KẾT QUẢ RC90 — Đủ 120/120 tranh cảnh, 88 tranh mới trên Cloudinary

## 1. Tranh mới
| Mã | Hiện ở đâu | Số ảnh |
|---|---|---|
| BK17–BK32 | **Bệnh Kiều · Ẩn Nhẫn, Điên Cuồng**: bốn chương mỗi loại | 16 |
| LH01–LH12 | **Động Phủ · Duyên mộng**: cố nhân trong mộng, hai kết | 12 |
| DU01–DU12 | **Tà Mạch · Hồ sơ Dịch Ước cũ** | 12 |
| TM01–TM16 | **Tà Mạch · hậu truyện**: vấn tội, báo oán, lưỡng thanh, hợp tác | 16 |
| DH01–DH16 | **Lễ hội · Đại hôn**: cầu hôn, chuẩn bị, hôn lễ, tân hôn, mốc 10 / 100 / 1.000 năm | 16 |
| NT01–NT08 | **Ẩm Thực · Ngự Trù**: mời cơm và yến tiệc | 8 |
| KT01–KT08 | **Khai Tông · Nghị sự** | 8 |

- 88 tệp nhận được khớp mã SHA-256 trong bản kê, đúng tên, đúng vai; đã xem từng tranh.
- Tranh nằm trên Cloudinary (thư mục Home, 1440 × 810), tải ngược lại khớp 88/88. **Gói cài vẫn 20 MB.** Cần mạng để xem 88 tranh này; thiếu mạng thì lời kể vẫn chạy. 32 tranh của RC86 vẫn nằm trong gói.

## 2. Tranh hiện đúng lúc, đúng chỗ
- **Dịch Ước và Tà Mạch hậu truyện:** tranh hiện ngay lúc sự kiện đang chờ bạn chọn (tối đa ba tranh mỗi mục), thay vì chỉ hiện sau khi chọn xong.
- **Ngự Trù:** cảnh biết khẩu vị, món đầu tiên, hộp đáp lễ nay ở tab **Tặng NPC**; trước đây lạc sang tab Yến tiệc. Mọi tranh có chú thích tên và năm.
- **Đại hôn:** tranh cầu hôn và chuẩn bị lễ có kèm lời kể.
- **Ảnh tùy chỉnh:** mục xem trước thêm bốn tranh hôn lễ Biển hoa và Bí mật (60 ảnh).
- **Chế độ kín đáo:** che thêm tranh nữ hở vai trong đợt này; tranh Đại hôn và Tà Mạch · Chính Đạo mặc kín nên không che.

Không đổi mã mod, mã vật phẩm hay cấu trúc save.

## 3. Sửa lỗi bản dịch chen vào chữ của game
Khi chơi tiếng Anh hoặc tiếng Trung, bộ dịch của mod từng dịch nửa chừng các đoạn tiếng Việt của game, ví dụ nhật ký cập nhật chưa có bản dịch bị thành "Bản đồ zero still has báo lỗi". Nay mod bỏ qua nhật ký cập nhật, và đoạn nào ghép xong vẫn quá nửa là tiếng Việt thì giữ nguyên văn. So 1.850 câu trên mọi bảng của mod trước và sau khi sửa: không câu nào đổi.

## 4. Còn chờ
Sáu ảnh Kim Mao Thử (`docs/phat_trien/TD120_ANH_CHUA_CO_URL.md`).

## 5. Kiểm thử
- **Trong game thật** (0.3.5i, Chrome máy tính, bản tiếng Anh, trang thử tách riêng, nhân vật thử do máy dựng): 120/120 tranh nạp được; xem tận nơi tranh của sáu bảng ở trên; 21 trang của mod không lỗi, không sót tiếng Việt.
- **Bản cuối trong game thật:** nhật ký cập nhật tiếng Anh và tiếng Trung không bị mod sửa; đoạn tiếng Việt chèn thử giữ nguyên, chữ của mod vẫn dịch.
- **Giả lập:** toàn bộ bộ kiểm cũ, `test_rc90_tranh_td120.cjs` (từng cảnh, nam và nữ) và `test_rc90_dich_khong_lai.cjs`.
- **Chưa thử trong game thật:** điện thoại thật, chạy cùng nhiều mod khác, bản tiếng Trung của các chú thích mới.
