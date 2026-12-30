# RC100: Ngự Trù ở Nhân Vật, gặp người bị giữ tại chỗ, Bình Chọn, tranh riêng, Âm Dương Tạo Hóa Đan

Ngày 30/12/2026 · game 0.3.6f · mod `2.0.0-beta.2-rc.100` · phần chính do ChatGPT viết trên RC99, Claude kiểm, sửa và thử trong game

## 1. Tính năng đã ghép
- **Ngự Trù:** Nhân Vật → Mod → Ngự Trù nấu trực tiếp, lọc món, tìm không cần dấu, nấu 1, 3 hoặc 5 mẻ. Động phủ có lối vào nhanh.
- **Tà Mạch tại chỗ:** người bị giữ có nơi ở cụ thể (động phủ hoặc lãnh địa của bạn). Muốn chăm, trò chuyện, tra khảo hay đổi chỗ thì phải đến nơi. Thương lượng và trả tự do vẫn làm từ xa được.
- **Bảng địa điểm của game** có thêm hàng Tiên Duyên (Động phủ, Gia thất, Ngự Trù, Nghi thức) và Nơi ở · Tà Mạch.
- **Bình Chọn** trong Trung tâm Tiên Duyên, nội dung đọc từ `integration/polls.json` trên GitHub, không cần ra bản mod mới.
- **Tùy Chỉnh Tranh:** thay tranh từng tương tác của linh thú bằng ảnh trên máy, riêng một con hoặc cả loài. Xuất, nhập gói ảnh được. Ảnh chỉ nằm trên thiết bị.
- **Âm Dương Tạo Hóa Đan** và đan phương (Tàng Phương Các, 3.600 linh thạch).

## 2 và 3. Lỗi trong phần nhận về, và cách đã sửa
| Lỗi | Hậu quả | Đã sửa |
|---|---|---|
| Nơi giữ người so đúng mã bản đồ | Mã này đổi sau mỗi lần game cập nhật bản đồ, khi đó mọi nơi giữ người bị coi là sai chỗ | So theo ô đất, chấp nhận mã cũ (`vktMap.same`). **Khai Tông cũng có lỗi này từ trước**: thôn, tông môn đứng yên sau khi game cập nhật. Đã sửa luôn |
| Mất động phủ thì người bị giữ kẹt | Không gặp, không bố trí lại được | Báo nơi cũ không còn là của bạn và cho bố trí lại ở nơi khác |
| Đan phương cần Hỏa Tâm Tuyết Liên | Game không bán, chỉ có trong 2 sự kiện của một bí cảnh, gần như không luyện được | Đổi thành Xích Tinh Quả (cùng hệ hỏa, có bán) |
| Tắt thụ thai tự nhiên khi gọi từ móc ngoài chưa nhận diện | Đổi luật cũ mà không ai yêu cầu | Trả như cũ |
| Đan không cho Cầu Tự khi một người khác đang mang thai | Chặt hơn luật của game | Dùng đúng luật game, lý do hiện trên thẻ trước khi bấm |
| Game ghi "Ôn dưỡng 0 năm…" khi đan nâng phẩm | Tưởng mất lượt Ôn Dưỡng | Câu này nay ghi tên đan |
| Kết quả đan chỉ hiện thoáng qua | Dễ bỏ lỡ | Thêm một dòng ở màn tổng kết |
| Khôi phục / nhập tranh dùng hộp hỏi của trình duyệt | Bản app có thể chặn, nút bấm không có gì xảy ra | Dùng hộp hỏi của game |

## 4. Nâng phẩm chất đột phá 0,01%: **bật, an toàn**
Đo thẳng hàm `progress/grade.changeGrade` của game 0.3.6f trên bản sao dữ liệu, cảnh giới 2 đến 5, từng bậc:
- Chỉ đổi phẩm của cảnh giới hiện tại, thêm Kim Đan hoặc dị anh tương ứng, lên Hoàn Mỹ thì mở thêm 1 huyệt. Mọi thứ do game tự tính, mod không ghi thẳng dữ liệu phẩm chất.
- **Không** dùng và không đánh dấu lượt Ôn Dưỡng, Trùng Kết. Không tốn năm, tuổi, tu vi, linh thạch. Không đụng cảnh giới đã qua.
- Thượng → Hoàn Mỹ chạy được (Ôn Dưỡng thường chỉ tới Thượng).
- Ép trúng bằng nút thật: Thượng → Hoàn Mỹ, huyệt +1, khí huyết tối đa tăng đúng phần của huyệt. Tải lại trang: không lệch ô nào, không cộng hai lần.
- 1.000.000 lượt mô phỏng ra 87 lần (kỳ vọng 100). Không có bảo hiểm. Đã Hoàn Mỹ thì hai tác dụng còn lại vẫn chạy. Lệnh của game lỗi giữa chừng thì dữ liệu phẩm được trả về như cũ.
- Cảnh giới do mod khác thêm: chỉ chạy nếu game đưa cảnh giới đó vào danh sách có phẩm. Chưa thử được.

## 5. Cầu Tự +30% tương đối: **bật, an toàn, chỉ khi người chơi tự tích chọn**
- Điều kiện hỏi thẳng `conceiveBlock` của game: Đạo Lữ, khác giới, đủ 18 tuổi, cùng nơi, tuổi còn sinh được, chưa có tin vui, cách lần trước 5 năm. Tỉ lệ lấy từ `conceiveChance` × 1,3, tối đa 100%.
- Một lần roll, tối đa một thai. Hụt thì ghi năm và số lần hụt như Cầu Tự của game.
- Trên game thật: có thai → sinh sau 1 năm, đúng một con, cha mẹ đúng, hiện trong Gia phả. Thai Nguyên Linh Lộ, Ngũ Hành Dưỡng Mạch Đan, Cửu Chuyển Bảo Thai Liên nhận thai này bình thường, Bảo Thai Liên nâng linh căn đúng.
- Thụ thai tự nhiên và mục Cầu Tự sẵn có giữ nguyên.

## 6. Save cũ
- Giữ mod ID, ID vật phẩm, cấu trúc save. Chỉ thêm ô mới, không có thì coi như trống.
- Người bị giữ từ trước chưa có nơi ở: đến động phủ rồi bấm **Bố trí tại đây**.
- Save thử tạo ở bản game cũ, mã bản đồ đã đổi: lãnh địa Khai Tông chạy lại, thôn tính tiếp năm.
- Đan đang chờ vẫn còn sau khi tải lại trang.

## 7. Thay đổi cân bằng
- Đan mới: 1 lượt Song Tu có thưởng, quà ngẫu nhiên ×1,2, Cầu Tự ×1,3 (nếu chọn), nâng phẩm 0,01%. Mỗi lượt một viên, không cộng dồn. Bán 1.100, vốn luyện khoảng 570 linh thạch.
- Đan phương: 1 Minh Đăng Thảo, 1 Xích Tinh Quả, 2 Huyết Linh Chi, 250 linh thạch.
- Chăm sóc, tra khảo người bị giữ phải đến tận nơi (trước đây làm từ xa).
- Lượt thêm của Đạo Lữ ∞ không tiêu đan, không kích hoạt gì.

## 8. Đã kiểm
**Game thật 0.3.6f, Chrome máy tính, trang thử tách riêng, save thử, tiếng Việt:**
- Đổi đan phương ở Tàng Phương Các (trừ đúng 3.600, bấm lần hai không mất gì), Học nhanh, hiện trong màn Luyện chế. Luyện 3 mẻ bằng hàm của game trên bản sao: ra 3 viên, trừ đúng nguyên liệu.
- Chuẩn bị đan trên thẻ Đạo Lữ rồi Song tu một năm bằng nút thật, xem màn tổng kết.
- 10 lượt thêm của Đạo Lữ ∞ khi có đan chờ: save không đổi ô nào.
- Tà Mạch: bố trí, chăm tại chỗ, bị từ chối khi ở xa, mã bản đồ cũ, mất động phủ rồi chuyển nơi, trả tự do từ xa.
- Ngự Trù: nấu 3 mẻ, bấm đúp chỉ trừ một lần.
- Tranh riêng: chọn, xem trước, riêng một con và cả loài, xuất, nhập, khôi phục, tệp hỏng bị từ chối, tranh hiện đúng khi Nựng má. Save không phình thêm.
- Bình Chọn: giao diện, dấu "chưa xem", hết hạn, ẩn. Danh sách lúc này là **dữ liệu thử nạp trong trang**, vì tệp chưa có trên GitHub.
- Mod báo 0 lỗi.

**Mô phỏng:** toàn bộ bộ kiểm thử, thêm `test_rc99_tao_hoa`, `test_rc99_vi_tri_bep_vote`, `test_rc99_tranh_ui`, `test_rc100_ban_do_dan`. 550 NPC và 550 linh thú: ba bảng mới vẽ hết 132 ms.

**Bài kiểm có sửa, và lý do:** bài vị trí của RC99 giả định mã bản đồ đổi khi đi lại, game thật không như vậy, nên viết lại theo số đo. Bài Đạo Lữ ∞ thêm trường hợp có đan chờ. Bài tranh riêng trả lời hộp hỏi của game thay cho hộp của trình duyệt.

**Chưa kiểm trong game thật:** điện thoại, tiếng Anh, tiếng Trung (mới thử bằng Chromium cỡ 320 đến 1152 px), chạy cùng mod khác, save trên 500 NPC, cảnh giới do mod khác thêm, bản itch.io / Android, Bình Chọn tải từ GitHub.

## 9. Cách dùng
- **Nấu ăn:** Nhân Vật → Mod → Ngự Trù.
- **Người bị giữ:** đến động phủ → Nơi ở · Tà Mạch → Tương tác.
- **Đan:** Tàng Phương Các đổi đan phương → Học → Luyện chế. Mở thẻ Đạo Lữ (hoặc Nhân Vật, bảng linh thú) → Chuẩn bị cho Song Tu, tích Cầu Tự nếu muốn. Hủy được khi chưa dùng.
- **Tranh riêng:** Trung tâm → Ngự Thú & Họa Quyển → chọn linh thú → Tùy Chỉnh Tranh. Đổi máy hoặc xóa dữ liệu trình duyệt thì mất ảnh, nên xuất gói để giữ.
- **Bình Chọn:** Trung tâm → Bình Chọn.

## 10. Cập nhật Bình Chọn
Xem [`docs/HUONG_DAN_BINH_CHON.md`](docs/HUONG_DAN_BINH_CHON.md).
