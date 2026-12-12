# BẮT ĐẦU TẠI ĐÂY — Tiên Duyên RC37 Beta

**Nguồn nâng cấp:** RC36 Beta người dùng đã cung cấp. ID mod chính không thay đổi: `van_kiep_tien_tai`.

## Cài đặt an toàn

1. **Xuất bản sao save thô** (cất thêm ngoài trình duyệt) và giữ ZIP RC36, Phi Thăng 0.1 Beta, Ẩm Thực 0.1.0.
2. **Không vào hoặc lưu game trong lúc thiếu mod định nghĩa các cảnh giới/vật phẩm đã sở hữu.** Gỡ/tắt bản Phi Thăng và Ẩm Thực độc lập để tránh `conflicts`, sau đó cài ZIP RC37 **trước khi nạp lại save**.
3. Vào Cấu hình → Mods → kiểm tra RC37 được bật, không còn mod `vkt_am_thuc` hoặc `van_kiep_phi_thang` độc lập. Mở Nhật ký Mods kiểm tra lỗi nội dung.
4. Nạp **save sao chép** để thử. Xem túi đồ còn các món có tiền tố `item.vkt_am_thuc_` và `item.van_kiep_tien_tai_`, Phi Thăng còn cảnh giới/đạo vận, Tà Mạch/Khai Tông còn dữ liệu. Chạy vài năm trong save thử, sau đó mới sử dụng save chính.
5. Trong bảng **Tiên Duyên → ⚙ Tiện ích mở rộng** có Bếp Linh, Phi Thăng, Khai Tông, Tà Thuật, Thương Phường, Ảnh cá nhân.

**Lưu ý:** Không cài đồng thời ZIP Ẩm Thực và Phi Thăng bản độc lập cũ. RC37 đã gộp logic và vật phẩm, giữ nguyên ID món cùng namespace tiến độ (`modData.vkt_am_thuc`, `modData.van_kiep_phi_thang`). Kéo ZIP mới vào chỗ game cài mod; **không giải nén** khi cài.

## Mất đồ sau tắt/gỡ mod là vấn đề gì?

- Các món của mod được lưu trong save dưới dạng ID. Khi mod không nạp định nghĩa món, game có thể **không hiển thị** món dù số lượng vẫn có trong dữ liệu save.
- RC37 nạp sẵn YAML định nghĩa 23 món/nguyên liệu Ẩm Thực *ngay cả khi tùy chọn Bếp Linh bị tắt*; hiệu ứng thức ăn được đăng ký để tránh ID chưa định nghĩa. Các ID Tiên Duyên cũ vẫn giữ.
- **Không tự ý phát lại vật phẩm** khi mod được bật để tránh nhân đôi, cấp sai đồ hoặc phá save. Nếu dữ liệu túi đã bị xóa thật khỏi save, chỉ có thể khôi phục từ **bản sao save trước khi bị mất**; việc bật lại mod không thể tạo ra số lượng đã bị xóa.
- Trường hợp không thấy đồ: kiểm tra Nhật ký Mods, giữ nguyên save thô, thử cài lại đúng phiên bản RC37 và nạp bản sao save gốc. Đừng lưu đè nhiều lần trên save đang báo thiếu mod.

## Tính năng RC37

- **Giao diện gọn:** Ảnh cá nhân không còn ô menu nổi độc lập; các tiện ích nằm trong mục gập. Bốn truyện truyền thừa Hỏa Lân / Thanh Loan / Hỏa Loan / Huyền Quy gộp vào một mục; không xóa cốt truyện hay tiến độ.
- **Phi Thăng + Ẩm Thực gộp:** phiên bản Phi Thăng 0.1 Beta (Luyện Hư, Hợp Thể, Đại Thừa), Ẩm Thực 0.1.0 (10 nguyên liệu, 12 món + món cháy). Dữ liệu cũ có ID giống nhau. Khi tắt UI, **định nghĩa cảnh giới/hiệu ứng món vẫn giữ** để bảo vệ save.
- **Huyết mạch:** Tẩy Huyết Đan cũ được giữ ID nhưng hành động **mặc định tắt** để tránh trùng hệ nâng tư chất game mới. Có thể bật tùy chọn `legacy_tay_huyet` trong Mods nếu vẫn cần dùng cơ chế cũ.
- **Tà Mạch:** thử nghiệm Đoạt Xá chỉ với **thi thể NPC trưởng thành đã bị người chơi giết**, có năm sinh/năm mất, còn trong vòng 3 năm. Tối đa 2 lần/kiếp, cách 50 năm, mất 1500 linh thạch + 20% tu vi; tuổi người chơi bằng tuổi NPC lúc chết, không đổi quan hệ/danh tính/giới tính. Có hình phạt sát thương, xác suất đột phá và sức mạnh **địch Tâm Ma** (modifier game chính thức). Nghi thức Huyết Tế hấp thụ từ cùng loại thi thể, không cho dùng lại mục tiêu đã tiêu hao.
- **Ma Thần:** cần lãnh địa Khai Tông đang có dữ liệu và Tà Đạo, trả phí liên hệ 2500 linh thạch một lần; mỗi năm tế một lần bằng 1200 linh thạch hoặc 1 `Vạn Linh Tiểu Yến` (bật Ngự Trù). Nhận ít tu vi và tăng ô nhiễm tà khí/độ truy xét. Là nghi thức thử nghiệm, **chưa có NPC Tà Thần riêng**.
- **Khai Tông:** mở Đan Phòng / Khí Phòng / Phù Phòng trong gia tộc–thành trấn hoặc tông môn đã lập, tiêu ngân khố và vật liệu. Tửu Lâu cần Ngự Trù được bật. Có doanh thu thụ động mỗi năm; **chưa có kho mua bán vật phẩm thật hoặc nhân viên cửa tiệm**.

## Chưa triển khai trong RC37

- API chủ động giết NPC hoặc bắt NPC sống, chiếm thân xác NPC còn sống và giao chiến khi đoạt xá. Không tự sửa `npc.song` vì có thể phá gia phả, quan hệ, thế lực và save.
- Huyết tế nguyên một thành/tông, liên hệ và chọn nhiều tà thần, thức ăn dành riêng cho từng thần, phản phệ sự kiện thật / vật phẩm thần ban, mô hình quản lý tửu lâu đầy đủ.
- Kiểm thử game online. Website game không truy xuất được từ môi trường kiểm thử ngày 02/12/2026; chỉ đối chiếu ảnh cập nhật do người dùng gửi và API/bộ mod mẫu 0.3.1.

## Kiểm thử và mức độ an toàn

Đã qua cú pháp JS, kiểm tra YAML, kiểm thử action có xác nhận seed/kiếp/năm, giới hạn chi phí và đối tượng, kiểm thử bộ mô phỏng save; Chromium ngoại tuyến xác minh menu gập. **Chưa chạy trên game live, không cam kết hoàn toàn tương thích update mới sau bộ mẫu 0.3.1.**

Nếu muốn quay lui: nạp lại RC36 + các mod độc lập **đúng như khi xuất save** rồi nhập bản save dự phòng. Không quay về bản cũ từ save đã có Đoạt Xá hay cảnh giới vượt trần nếu chưa có bản sao.
