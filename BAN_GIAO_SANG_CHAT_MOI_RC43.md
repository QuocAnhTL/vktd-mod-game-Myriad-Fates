# Bắt đầu từ RC43 BETA · ngày 03/12/2026

Gói cài và mã phát triển dùng chung một ZIP. Nền là tien_duyen_rc42_claude_day_du.zip, phiên bản mới 2.0.0-beta.2-rc.43, ID van_kiep_tien_tai. Khi chuyển chat, gửi nguyên ZIP này và yêu cầu đọc tệp này trước. Đọc thêm đề xuất Bản bàn giao Thánh Nữ / Thánh Tử và KET_QUA_RC42.md để hiểu cơ chế Dịch Ước hiện hành.

## Người chơi

1. Xuất một bản save và giữ ZIP RC42 trước khi cập nhật. Trong Mods chọn Cài mod, chọn nguyên ZIP RC43 rồi tải lại. Bật Tà Mạch trong tùy chọn mod phụ.
2. Vào Trung tâm Tiên Duyên → Tà Mạch → Tông Môn Kiêu Tử. Lọc theo tông, chức vị, cảnh giới hoặc quan hệ. Danh sách có 6 người mỗi trang. Chức danh hiển thị nguyên văn từ bảng nhân sự của game.
3. Theo Chính Đạo, đến sơn môn lúc NPC có mặt. Thẻ game quyết định các lựa chọn trò chuyện, luận đạo, tặng một món và kết giao. Số hảo cảm của quà lấy từ dự tính của game. Theo Tà Đạo, chọn Dịch ước để xem phí và xác nhận theo luật RC42. Dịch Ước và tình duyên độc lập.
4. Nếu muốn quay lại, cài nguyên ZIP RC42 cùng ID rồi tải lại. Để quay về đúng thời điểm trước khi thử, nhập bản save đã xuất. Bộ lọc và trang danh sách chỉ ở trong giao diện.

## Cách nhận diện NPC

Dùng game.staffView(slot), run.factionSeats và run.npc; chỉ nhận ghế core_disciple của môn phái, tông môn hoặc đại tông môn còn tồn tại. Đây là ghế game dùng cho các danh hiệu như Đại đệ tử, Thánh tử, Thánh nữ. Không suy chức danh từ giới tính. Với NPC thật chưa gặp ở xa, thẻ có thể thiếu cả npcId lẫn meetId. Khi đó phải khớp ID từ ghế, chức vị, mã ghế, tên trong hàng nhân sự, hồ sơ còn sống và cờ chưa gặp. Chỉ hiện nút gặp mặt khi game trả đúng meetId. Ghế ảo, chức vị trống, NPC đã chết, tông đã diệt và gia tộc bị loại. Bảng không gọi meetStaff để sinh người. Chân dung tối đa sáu ảnh/trang, tải khi cần, dùng ảnh riêng đã gán rồi tới ảnh NPC game. Nếu ảnh lỗi vẫn đọc được tên, bậc và tông.

## Tệp và kiểm tra

- integration/ta_mach.js.part bổ sung sectDisciples, busyReason và drawSectRoster, kiểm tra lại tình trạng khi bấm nút. npcCanContract chặn tuổi thiếu, việc vô thời hạn, đang đồng hành hoặc thám hiểm trước khi thử ép. vkt_ta_mach_ky_uoc kiểm tra lại ghế nếu lệnh xuất phát từ danh sách tông.
- integration/build.py liên kết phần đọc ảnh riêng của RC36 bên trong gói. main.js được dựng từ các phần nguồn. mod.yaml, nhãn ở integration/rc39_hub.js.part và kiểm tra phiên bản ở test_rc35/36/38 cập nhật số RC. Ảnh, bảng content, ID mod và schema save giữ nguyên.
- integration/test_rc42_ta_mach_npc.cjs bổ sung ca ghế cũ, tuổi thiếu và việc chưa hết hạn. integration/test_rc43_ui.py kiểm hai đạo lộ, phân trang, lọc, ghế ảo, bảo vệ NPC, quà hết, ảnh lỗi, đổi kiếp. integration/test_rc43_game.cjs cài ZIP vào trình duyệt riêng, nhập bản sao save, so danh sách nhiều trang với nhân sự game và so nguyên dữ liệu kiếp trước/sau mở bảng.
- Kiểm tra cú pháp main.js, 8 bộ Node gồm RC34–RC38, kho và Tà Mạch, kiểm tra UI Chromium RC40/41/43. Riêng RC38 kiểm đủ 66 ID nội bộ và 23 icon; thiếu gói tương thích Ẩm Thực rời để kiểm thêm 23 ID cũ.
- Validator trên bảng dữ liệu tải từ game 0.3.1 ngày 03/12/2026 kiểm 126 mục, 0 lỗi, 0 cảnh báo. Bản game thử từ website sử dụng assets/index-BS2BDEcr.js, chạy trong Chromium trên bản tải cục bộ. Save kiếp 36 có 260 NPC, tìm được 12 người đúng ghế trong danh sách RC43. Lựa chọn tặng lễ, kết giao và Dịch Ước đã chạy với dữ liệu mô phỏng. Chưa đi đến từng sơn môn để thử mọi lựa chọn trong một kiếp thật.

Dựng bằng python3 integration/build.py, kiểm node --check main.js. Chạy test mới bằng python3 integration/test_rc43_ui.py và node integration/test_rc43_game.cjs <URL-game> <ZIP-RC43> <bản-sao-save>. Test trình duyệt dùng Chromium. Không đóng gói save cá nhân.

## Phần để lại cho đợt sau

- Chưa xác nhận chức danh thiếu chủ của tông môn ở một ghế khác. Thiếu chủ của yêu tộc không thuộc danh sách tông môn. Chưa có tuyến kết minh hai thế lực, bắt giam sau giao chiến hoặc tiến độ truyện mới.
- Chưa chuyển NPC linh thú đang dùng khuôn riêng thành NPC tồn tại độc lập khi tắt gói mẹ; chưa mở lối tăng nhanh hảo cảm. Không đổi ID cũ để tránh đứt Gia Phả. Đánh giá riêng cờ giữ việc của Khai Tông trước khi di trú.
- Muốn làm tranh riêng, đọc đề xuất mỹ thuật trước. Bản này thêm 0 ảnh.
