# BÀN GIAO TIÊN DUYÊN RC39 — GIAO DIỆN TRUNG TÂM

**Nền:** `van_kiep_tien_duyen_rc38_claude_ra_soat.zip` (bản Claude rà soát); mod ID `van_kiep_tien_tai`; mới nhất hiện trong gói này `2.0.0-beta.2-rc.39`.

## Prompt khởi đầu chat mới

> Tiếp tục phát triển Vạn Kiếp · Tiên Duyên RC39 từ ZIP đính kèm. Đọc `BAT_DAU_RC39.md`, `BAN_GIAO_SANG_CHAT_MOI_RC39.md`, tài liệu RC38, `integration/build.py`, `integration/rc39_hub.js.part`, `integration/compose.js.part` và các bài test trước khi sửa. Ưu tiên giữ save, namespace, item IDs và các mod con. RC39 đã làm trung tâm giao diện dựa trên ý tưởng bố cục Vạn Kiếp Đa Năng và Trợ Lý. Chỉ mở rộng dần giao diện, tránh can thiệp DOM/hook của mod khác. Test website thật, nhất là lỗi `0/66` vật phẩm và tương thích save, trước khi phát hành ổn định.

## Kiến trúc

- `main.js` là kết quả sinh từ `integration/build.py` (RC39 thay vào phần ghép `rc39_hub.js.part`, không sửa riêng `main.js`).
- Giao diện sử dụng một ShadowRoot cố định `#vkt-tien-duyen-hub-rc39`, không chạm cửa sổ mod khác.
- Nút dock `tien_tai_status` mở trung tâm, còn panel `bang_tien_tai` vẫn đầy đủ. Panel phụ gồm `anh_rieng_rc36`, `bep_linh`, `tien_lo`, `lanh_dia`, `thuong_phuong_rc37`, `ta_mach`, `ta_thuat_rc37`, `mod_phu`.
- Chưa chuyển các thao tác `modAction` vào lớp UI mới. Các bảng cũ vẫn chịu trách nhiệm xác nhận và thực thi giao dịch.
- Khi mod con bị tắt, UI chỉ hướng đến `mod_phu`. Giao diện không làm thay đổi dữ liệu mod con.

## Tình trạng test RC39

- `node --check main.js`: đạt.
- `python integration/test_rc39_ui.py`: đạt Chromium ngoại tuyến desktop/mobile, tìm kiếm không dấu, mở đúng panel, Escape/đóng, chuyển tới cấu hình khi mod con tắt, **0 thao tác ghi save/localStorage**.
- `node integration/test.cjs`, `test_rc34.cjs` đến `test_rc38.cjs`, `test_treasury_rc34.cjs`: đạt. Các test kiểm version được cập nhật RC39 theo bump version, phần kiểm logic giữ nguyên.
- `python integration/kiem_tinh_noi_dung.py <thu_muc_csv_game_0.3.1>`: 126 mục, 0 lỗi/cảnh báo.
- `test_menu.cjs`, `test_familiar_tabs.cjs` dùng Playwright Node, môi trường này chưa có gói Node `playwright` nên chưa chạy. Thay thế bằng Playwright Python RC39 **chỉ kiểm lớp hub mới**, không thay thế toàn bộ test gốc.
- Không kiểm thử game thật; không khẳng định mọi nút sẽ được game cập nhật cuối 2026 chấp nhận.

## Những việc ưu tiên tiếp theo

1. Xác minh **RC39** trên website game mới cập nhật khi chạy đồng thời **Trợ Lý 8.15.2** và **Đa Năng 4.22.1**, đặc biệt chồng lớp phủ, dock và tương tác chuột.
2. Dọn UI panel cũ từng bước: chuyển các tab thực sự hữu ích vào trung tâm nếu việc nhúng không tạo các panel lồng nhau; tránh gọi hai cơ chế action đồng thời.
3. Ưu tiên xử lý dứt điểm lỗi `Tiên Duyên 0/66 vật phẩm`, kiểm validator/nhật ký mod và bảo toàn ID trong save. Không tự phát lại đồ và không báo đã sửa nếu chưa test game thật.
4. Kiểm thử đầy đủ game API chiến tranh, Đoạt Xá, Huyết Tế, Ngự Trù, Phi Thăng và save qua chuyển kiếp như bàn giao RC38.

## Tương thích và phục hồi

- Gói `vkt_am_thuc_legacy_compat_rc38.zip` là mod tương thích **riêng**, chỉ cài khi save chứa vật phẩm Ẩm Thực ID cũ; không đổi id gói.
- Nếu UI RC39 gây khó dùng, **quay lại RC38 Claude rà soát** với save dự phòng. Dữ liệu mod không bị RC39 chuyển đổi schema.
- Giữ ID chính và namespace của các mod con: `vkt_ta_mach`, `van_kiep_khai_tong_lap_thanh`, `vkt_am_thuc`, `van_kiep_phi_thang`.

Tham khảo chi tiết nội dung và rủi ro RC38 trong `BAN_GIAO_SANG_CHAT_MOI_RC38.md` nằm cùng ZIP.
