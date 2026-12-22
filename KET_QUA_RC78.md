# KẾT QUẢ RC78 — TD120: ghép phần ChatGPT + năm tuyến DU, TM, DH, NT, KT

Bộ cài: `dist/tien_duyen_cai_dat.zip` (chỉ `mod.yaml`, `main.js`, `content/`, `img/`, `ui/`). Báo cáo, test, file giao việc và manifest để ngoài bộ cài.

## 0. Ghép phần ChatGPT (Động Phủ · Duyên mộng, Bệnh Kiều 16 chương, sửa lỗi RC77)
- Bản RC77 trong gói đối chiếu trùng khớp từng byte với bản trên GitHub, nên ghép ba bên không có xung đột.
- 20 đoạn sửa của ChatGPT (sửa trực tiếp trong `main.js`) đã được chuyển về đúng file nguồn `integration/*.part`. Bản build lại trùng khớp từng byte với `main.js` của ChatGPT trước khi viết tiếp.
- Test của ChatGPT nằm ở `integration/test_td120_gpt.cjs`, chạy được cả 6 nhóm.
- Đã cập nhật hai test cũ theo hành vi mới của ChatGPT: từ chối lễ hội lưu riêng; bảng thứ 16 `td120_home`.

## 1. DU · Dịch Ước (Tà Mạch → Dịch Ước → "Hồ sơ Dịch Ước cũ")
- **Hồ sơ theo NPC, theo save + kiếp**, ghi **trước khi** xóa hợp đồng. Được ghi ở cả bốn trường hợp: mãn hạn, game tự gỡ cờ khi tới hạn, giải ước sớm, phản kháng bỏ đi.
- Lời hứa được ghi khi tâm sự: "hứa cho về thăm quê" và "khích lệ ước mơ mở trà quán". **Save cũ không có lời hứa thì không bao giờ bị tính thất hứa.**
- DU01–02 **Tiễn về quê**: tặng lộ phí (60 LT) hoặc chào tạm biệt. Mở trong 2 năm sau khi chia tay.
- DU03–04 **Thư mời khai trương** (1 năm sau): nhận lời thì ghi lịch hẹn, phải đến trong 2 năm; hoặc gửi lời mừng (30 LT).
- DU05–06 **Khách khanh**: khi trung thành lúc chia tay ≥ 80.
  - Có cơ nghiệp (thôn/tông Khai Tông hoặc tông riêng): nhận làm khách khanh. Trả công 60 LT mỗi năm, truy xét −2 mỗi năm. Thiếu tiền thì người ấy tự xin thôi và chuyển về thư từ, không phải phản bội.
  - Không có cơ nghiệp: chỉ mở nhánh thư từ.
- DU07–08 **Thất hứa**: chỉ khi đã nhận lời đến trà quán mà để quá hạn. Có thể xin lỗi (40 LT) hoặc chấm dứt liên lạc.
- DU09–10 **Đối thủ thương hội** / DU11–12 **Báo tin cứu thương đoàn**: chỉ một trong hai. Mở sau lần gặp gần nhất ≥ 2 năm.
  - Thành đối thủ nếu đã thất hứa hoặc trung thành < 50.
  - Báo tin nếu trung thành ≥ 60 và vẫn giữ liên lạc.
- Mỗi sự kiện chỉ xảy ra một lần, mở lại không phát thưởng lặp. NPC đã mất không xuất hiện. Không tạo NPC mới. Tắt Khai Tông không làm lỗi DU (chỉ mất lựa chọn khách khanh).

## 2. TM · Tà Mạch (Giam Giữ → dưới từng người trong "Hồ sơ người từng bị giữ")
- Bốn nhánh theo thứ tự trong bảng, dùng phe gốc của người ấy (Chính Đạo → TM01–08, Ma Môn → TM09–16):
  - **Vấn tội**: chỉ khi có thế lực đứng ra. Làm chứng / bồi thường (= 30% tiền chuộc, báo trước giá) / từ chối.
  - **Báo oán**: khi người ấy thù địch. Nhận thách đấu (chỉ có lời kể, **không giả lập thắng thua**) / hẹn hòa giải (80 LT) / né tránh.
  - **Lưỡng thanh**: khi nợ đã giải quyết và thù hận ≤ 40. Khép sổ một lần; sau đó không còn vấn tội hay báo oán. Không ép tha thứ, không ép kết đôi.
  - **Hợp tác**: khi đã có lòng tin. Tối đa 3 lần, lời kể ghi rõ "hỗ trợ nhất thời, không phải Đạo Lữ".
- Dùng chung mốc 3 năm với Tái ngộ.
- **Chặn lặp Hộ Đạo**: lợi ích truy xét −3 chỉ tính một lần cho mỗi người.
- Lịch sử cũ thiếu trường mới vẫn đọc được.

## 3. DH · Đại Hôn (Lễ hội · Đại hôn → Đại hôn)
- **Cầu hôn** là tùy chọn và tự nguyện: đọc hảo cảm game (chỉ đọc, ≥ 50 thì nhận lời). Chưa nhận thì năm sau hỏi lại.
- **Chuẩn bị lễ** mở thêm 2 kiểu **Biển hoa** và **Bí mật**. Kiểu Chính Đạo / Ma Môn cũ vẫn cưới ngay như trước, giữ nguyên lựa chọn kiểu qua bước xác nhận.
- **Tân hôn**: trong 3 năm đầu, một lần.
- **Mốc 10 / 100 / 1.000 năm** tính theo năm cưới cũ, khóa theo từng Đạo Lữ. Bế quan vượt nhiều mốc thì hiện danh sách chờ để tự xem. Mốc chỉ được đánh dấu sau khi ghi thành công.
- Không bắt người đã cưới phải cưới lại. Không đổi hảo cảm hay danh phận game. Tắt Ngự Trù vẫn cưới được.

## 4. NT · Ngự Trù (Bếp Linh → Tặng NPC, thẻ NPC, tab mới **Yến tiệc**)
- **Khẩu vị ổn định** theo (save, kiếp, NPC): Ngọt / Đậm vị / Thanh đạm. Hé lộ sau bữa mời đầu tiên.
  - Món hợp ý cho hiệu quả ×1,5 nhưng **vẫn trong trần năm `hao_year_cap`**; 0 vẫn là không giới hạn.
  - Trừ đúng 1 món khi thành công; bị từ chối thì không mất món.
- Ghi nhớ **món đầu tiên**. Mời lại đúng món ấy sau ≥ 1 năm thì mở **hồi ức** (một lần). Sau 3 bữa thì có **quà đáp lễ** một lần: 2 phần nguyên liệu có trong game.
- **Gia yến** (có Đạo Lữ hoặc người nhà, 3 món, mỗi năm một lần), **Hôn yến** (năm cưới hoặc năm kế tiếp, 4 món có 1 món phẩm 3+, mỗi lễ cưới một lần), **Tông yến** (đã lập tông, 5 món).
- **Hội trù nghệ** (bếp bậc 3, 5 năm một lần, kinh nghiệm bếp +10) và **Tửu Lâu** (có cơ nghiệp, bán 2 món lấy linh thạch, mỗi năm một lần).
- Mọi tiệc **hiện lý do thiếu điều kiện trước khi trừ món**. Món phẩm thấp được dùng trước. Nếu game trả thiếu món giữa chừng thì hoàn lại các món đã lấy.

## 5. KT · Khai Tông (Khai Tông → Tông → "Nghị sự nội bộ · năm phe"; nhắc thêm trong Điện Nghị Sự)
- Năm phe Bảo Thủ, Khai Phái, Thương Đạo, Truyền Thừa, Ám Phái. Mức ủng hộ 0–100, mặc định 50.
- 8 vụ việc, mỗi vụ có ít nhất 2 phương án, ghi rõ cái giá, hạn chót (2 năm) và phương án **trưởng lão sẽ tự chọn nếu bỏ lỡ**. Vụ mới mở 3 năm một lần; một vụ không lặp lại trong 24 năm.
- Mỗi phương án đổi tối đa 2 chỉ số sẵn có của tông do mod quản lý. **Không âm quỹ** (nút khóa kèm lý do, hành động tự từ chối). **Không chi hai lần.** **Không đụng dữ liệu thế lực gốc** (`run.admin`…).
- Mất quyền Tông chủ hoặc mất động phủ gốc thì vụ đang chờ bị hủy, không tốn gì.
- Hai vụ "Ghế chủ tọa trống" và "Tông chủ bế quan" chỉ mở sau khi đã có vụ do trưởng lão tự quyết.
- Chỉ có tông (sect) mới có nghị sự; thôn/thành chưa có.

## Ảnh
60 cảnh của Claude chưa có ảnh hay URL. Code đã gọi đúng tên file, và ảnh sẽ tự hiện khi tên được đăng ký. Danh sách và chỗ hiện: `docs/phat_trien/TD120_60_ANH_CHUA_CO_URL.md`. Nếu ảnh nằm trong một thư mục Cloudinary mới, phải nới thêm `VKT_ART_URL_OK`.

## Kiểm thử (đều là giả lập, KHÔNG phải game thật)
- Mới:
  - `test_td120_du_tm.cjs`, `test_td120_dh.cjs`, `test_td120_nt.cjs`, `test_td120_kt.cjs`, `test_td120_gpt.cjs` (của ChatGPT).
  - Giao diện ở 1280/390 px: `test_td120_du_tm_ui.py`, `test_td120_dh_ui.py`, `test_td120_nt_ui.py`, `test_td120_kt_ui.py`.
- Đã thử các tình huống: hợp đồng biến mất đúng hạn nhưng hồ sơ còn; mở lại không thưởng lặp; NPC đã mất; save cũ không lời hứa; chung mốc 3 năm; Hộ đạo một lần; bế quan vượt 2 mốc cưới; trần 0 và trần sát; sang năm mới; hết món; thiếu quỹ; quá hạn thì trưởng lão tự quyết; mất động phủ thì hủy vụ.
- Lỗi tìm được nhờ test và đã sửa:
  - Dữ liệu "chưa tân hôn" bị chuẩn hóa thành năm 0, vì `Number(null)` bằng 0.
  - Mãn ước do game tự gỡ cờ trước sẽ không được ghi hồ sơ.
  - Nút KT thiếu quỹ có thể không bị khóa nếu bộ giao diện bỏ qua `disabled`.

## Chưa chạy được / cần thử trong game thật
Bản đồ, màn hình nhỏ, bật/tắt mod con, tuổi và trạng thái NPC thật, rời động phủ, tải lại save, đổi kiếp, ảnh lỗi, bản dịch, chạy không có mạng. Đặc biệt cần thử:
- game có tự gỡ cờ dịch ước đúng hạn không;
- `setAffinity` ở 0.3.4;
- `layKhoiTui` khi trừ nhiều món;
- Khai Tông gắn thế lực gốc (`nativeAtHome`).

Các mốc thời gian, chỉ số và giá trong năm tuyến là lựa chọn thiết kế thử, có thể chỉnh sau khi thử game.
