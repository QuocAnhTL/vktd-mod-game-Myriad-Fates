# Kết quả RC37 — Beta

**Ngày:** 02/12/2026; **nền:** RC36 Beta 14,4 MB; **ID:** `van_kiep_tien_tai`; **mới:** `2.0.0-beta.2-rc.37`.

## Đã triển khai

1. Gộp `vkt_am_thuc` 0.1.0 và `van_kiep_phi_thang` 0.1 Beta (không đổi tên bảng lưu tiến độ, ID item và ID realm). Đồng thời đưa các định nghĩa thực phẩm/ảnh vào gói chính và đổi tên effect cho hợp tiền tố ID mod cha; action vẫn ghi vào `modData.vkt_am_thuc`.
2. Các mục phụ về chung nút gập Tiện ích. Ẩn dock Bếp Linh và nút Ảnh cá nhân nổi; bốn truyền thừa linh thú cũ được nhóm. Không xóa code cũ hoặc dữ liệu cũ.
3. Chế độ **Tẩy Huyết cũ** mặc định không kích hoạt; định nghĩa đan cũ vẫn nằm trong YAML để đồ trong save không bị mồ côi.
4. Tà Mạch RC37: đoạt xá thi thể, phản phệ, huyết tế hấp thụ, liên hệ/tế Ma Thần một năm/lần. Sát thương, khả năng đột phá và địch Tâm Ma bị ảnh hưởng bởi modifier chính thức. Không chủ động giết NPC bằng API chưa kiểm chứng.
5. Khai Tông: Đan Phòng, Khí Phòng, Phù Phòng, Tửu Lâu; cập nhật ngân khố theo tick; có điều kiện bật Ngự Trù.

## Hạn chế và rủi ro

- Không thể xác nhận bản build web trực tuyến. Ảnh thông báo 02/12 cho thấy game đã cập nhật Ngự Linh và `addRealm`, nhưng chúng tôi **chưa độc lập xác minh bằng source server**; đã so sánh bộ mẫu API 0.3.1.
- Việc gộp nội dung mod riêng thành một gói chính cần kiểm thử game thật xem validator của game có chấp nhận toàn bộ YAML mới. **Chưa tuyên bố bản ổn định.**
- Mod chính bật là điều kiện để game nạp các YAML/realm đã gộp. Tắt cả Tiên Duyên vẫn có nguy cơ làm vật phẩm/cảnh giới không được nhận diện. Gỡ mod riêng rồi cài gói này trong một lần, không nạp save lúc ở trạng thái trung gian.
- Bài kiểm thử không giả định có API giết/sửa thân xác NPC thật. Hệ thống Đoạt Xá cố ý chỉ lấy xác NPC mà game đã đánh dấu chết (`biGiet`, `namMat`, `namSinh`).
- `Phi Thăng` khi UI bị tắt vẫn đăng ký cảnh giới; `Ẩm Thực` khi UI bị tắt vẫn đăng ký effect và item để tránh hư save. Đây là **ẩn tính năng**, không phải xóa luật cảnh giới/vật phẩm.
- Cửa hàng hiện là kinh tế nội bộ trong lãnh địa mod; không tự sửa shop native, không tạo vật phẩm mới hay bán trực tiếp.
- Tà ô và phản phệ ở riêng `modData.vkt_ta_mach`, **không chép đè chỉ số tâm ma trong game gốc**. Chỉ tác động đến đối thủ Tâm Ma qua `enemySheet` và cơ chế xác suất `breakthroughChance`.

## Đã thử

- `node --check main.js`: đạt.
- `integration/test_rc37.cjs`: đạt (tích hợp ID, khôi phục namespace, action, không dùng lặp xác NPC, nuôi Ma Thần, chi phí thương phường và thức ăn).
- `integration/test_rc35.cjs`, `integration/test_rc36.cjs`, `integration/test_rc34.cjs`, `integration/test_treasury_rc34.cjs`: đạt sau đổi version assertion.
- `integration/test_rc37_ui.py`, `integration/test_ui_smoke.py`: đạt trên Chromium ngoại tuyến; không phải browser game thật.
- Kiểm tra YAML toàn bộ item: 66 ID không trùng, có 23 ID Ẩm Thực.
- Playwright Node cũ (`integration/test_menu.cjs` và `integration/test_rc34_game.cjs`) không chạy vì môi trường Node thiếu module `playwright`; đã thay bằng Python Playwright smoke cho phạm vi giao diện hỗ trợ.
