# Báo cáo RC36 Beta — Vạn Kiếp · Tiên Duyên

Ngày: 02/12/2026. Nền: ZIP **RC35 Beta** do người dùng gửi; không làm lại RC29. Mã mod giữ nguyên `van_kiep_tien_tai`, bản `2.0.0-beta.2-rc.36`. Tích hợp sẵn Tà Mạch và Khai Tông; không thay đổi ID, schema hoặc quy tắc đã lưu của hai mod con.

## 1. Đối chiếu nguồn và game

Đã đọc `tu-tien-mod-mau`, bộ API/kiểu của game **0.3.1**, `van-kiep-hoa-do-giam-v1_0_17-thai-binh-duong.zip`, ba gói ngôn ngữ và ZIP RC35. Đã thử mở website chính ngày 02/12/2026 nhưng máy chủ công cụ trả **Cache miss**, do đó **không xác nhận được phiên bản/bundle online mới nhất hoặc thay đổi kể từ 0.3.1**. Khi game có bản mới cần tải lại mẫu game rồi kiểm khả năng tương thích trước khi coi RC36 là ổn định.

Họa Đồ Giám: chỉ tham khảo kỹ thuật lưu ảnh người dùng bằng IndexedDB, không sao chép hình của mod đó; dữ liệu ảnh Tiên Duyên dùng một tên database khác để tránh giẫm lên nhau.

## 2. Đã thực hiện trong RC36

- **Ảnh riêng**: bảng `Ảnh riêng · Tiên Duyên` mở từ Tiên Tài; liệt kê NPC còn sống và Ngự Linh có trong save; nhập PNG/JPEG/WebP đến 8 MB, chuẩn hóa 512×512 có giữ tỉ lệ, lưu IndexedDB trên thiết bị người chơi; xem và xóa ảnh. Ảnh Ngự Linh đã lưu ưu tiên dùng ở phần hình của Tiên Duyên. Tùy chọn cũ `native_familiar_portrait` phải bật nếu muốn thay hình tương ứng ở cửa sổ Ngự Linh gốc. **Ảnh NPC chỉ được xem ở bảng Ảnh riêng, chưa can thiệp thẻ NPC gốc**, để không xung đột với Họa Đồ Giám hoặc Chân Dung NPC. Không nhúng ảnh người chơi vào save, không có đồng bộ giữa máy.
- **Ngự Thú đơn giản**: nút `🐾 Tương tác Ngự thú` trong cửa sổ Ngự Linh gốc; bảng nhỏ với Vuốt ve, Dạo chơi, Tĩnh tọa, Quan sát. Kiểm `familiar.kind==='thu'`, ID và template thú đang sở hữu; 1 lượt/tháng của từng thú, Tín Nhiệm +2 (0–100), chỉ ghi dữ liệu mod/nhật ký; không sửa điểm Tri Giác, đồ đạc hay tu vi của game. Dữ liệu cốt truyện Ngự thú cũ vẫn giữ, không tự chuyển đổi/tẩy xóa.
- **Kiểm tra dữ liệu**: yêu cầu seed/kiếp đúng, không xử lý khi đang chiến đấu/sự kiện, chống lặp trong tháng; lưu dữ liệu ở `modData.van_kiep_tien_tai.beastCompanionRc36`, record phân tách kiếp và giữ phần dữ liệu cũ.
- **Mod độc lập Vạn Kiếp · Phi Thăng 0.1 Beta** (ZIP riêng): đăng ký ba **cảnh giới thật** Luyện Hư, Hợp Thể, Đại Thừa với `mod.addRealm()` của API 0.3.1, có thọ nguyên/tu vi/đột phá. Tránh ghi đè ID cảnh giới đã xuất hiện trong bảng engine. Bảng Tiên Lộ phụ có Đạo Vận tăng 20 mỗi 3 năm và các mốc tiến độ, **không phải điều kiện đột phá chính thức**. Trạng thái riêng `modData.van_kiep_phi_thang` phân cách theo seed/kiếp; không yêu cầu cài Tiên Duyên.

## 3. Ngôn ngữ

Cả `lang_vn.zip`, `lang_cn.zip`, `lang_en.zip` đều là template xuất từ 0.3.1. README của mỗi gói báo `UI strings: 10417 (translated 0)` và `Content fields: 38603 (translated 0)`. **Không gộp vào RC36 vì không phải bản dịch đã hoàn tất**. Nội dung giao diện riêng của mod vẫn chủ yếu bằng tiếng Việt. Hỗ trợ đa ngôn ngữ là công việc tương lai: tách câu mod sang từ điển rồi dịch và thử 3 ngôn ngữ, ưu tiên API `addUiStrings`/gói i18n đúng định dạng.

## 4. Phong cách ảnh theo tài liệu game

- Icon vật: **công bút đạm thái**, 128×128, nền trong suốt, sắc khoáng nhạt, nét mực mảnh.
- Chân dung/linh thú/người: **thủy mặc đen xám** nền trắng, một điểm son, không chữ/triện đỏ/khung, nhân vật hình người không vẽ mặt; 384×480 (4:5) để xuất, mẫu prompt viết 3:4.
- Tranh cảnh: 1280×720; ảnh kỹ năng: 128×128 mực đen đặc, không màu vì game tự tô màu.
- Ảnh tài nguyên nên WebP hoặc PNG ≤1 MB; ảnh người chơi tải vào bảng ảnh riêng sẽ được tối ưu riêng thành 512×512.

## 5. Kiểm thử đã chạy

- `python integration/build.py` và `node --check main.js`: đạt.
- Node tests RC34, RC35, RC36, nộp kho và 4 tổ hợp bật/tắt mod con: đạt trên mô hình dữ liệu/mocks.
- Bộ test độc lập Phi Thăng: đăng ký ba cảnh giới, giới hạn ngộ đạo, bảo vệ seed/kiếp và nguyên trạng game khi dùng tiến độ phụ: đạt.
- Headless Chromium `about:blank`: kiểm tra chọn NPC/Ngự Linh, hướng dẫn ảnh và bốn nút Ngự thú trong DOM mô phỏng: đạt. **Không phải kiểm thử tương tác với game trực tuyến**; khả năng lưu IndexedDB/đồng bộ giao diện thật cần được xác nhận trên web.

## 6. Chưa triển khai

- Bản dịch Anh/Trung của giao diện Tiên Duyên, đồng bộ ảnh tùy chỉnh giữa thiết bị, tự thay ảnh NPC trên UI gốc.
- Cơ chế mới Tà Mạch (sát hại NPC, giam giữ, phản kháng, phản thải bổ, song tu cưỡng ép), Khai Tông (Từ Đường, Thần Hồn Hộ Mệnh, hoạt động thành trấn/tông môn), và liên động tà đạo–thế lực. Cần xác minh API tác động chiến đấu/NPC/quyền cai quản trước khi viết để tránh giả dữ liệu hoặc phá save.
- Nội dung cảnh giới Phi Thăng 6–8: chưa có địch, map mới, sự kiện và đan dược riêng. Hệ thống lõi tự nối bảng cân bằng, nhưng cần thử cân bằng thực tế.
- Chưa kiểm game live, nhiều mod cùng lúc, mobile, save chuyển kiếp dài hoặc gỡ Phi Thăng khi đang ở cảnh giới mới.

## 7. Chỉ dẫn tiếp nhận

**Sao lưu save trước cài!** Cài RC36 đè cùng ID RC35. Phi Thăng cài riêng và chỉ thử trên save sao chép; đây là mod **thay luật cảnh giới**, game có thể khóa Tỉ Thí và có thể kẹp nhân vật/NPC về trần cũ nếu gỡ. Giữ RC35 để quay lui (trước khi dùng Phi Thăng). Xem `HUONG_DAN_ANH_RIENG_RC36.md` và `KE_HOACH_SAU_RC36.md`.
