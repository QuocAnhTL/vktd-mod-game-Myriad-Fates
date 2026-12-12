# Kết quả RC40

- Dựng main.js và node --check: đạt.
- 7 bộ test Node: test.cjs; test_rc34, RC35, RC36, RC37, RC38 (có thư mục compat thật), test_treasury_rc34: đạt. 66 ID chính, 23 ID tương thích, 20 trường hợp nộp kho.
- Kiểm tĩnh 126 mục YAML đối chiếu bộ CSV game 0.3.1: 0 lỗi/cảnh báo.
- Chromium/Python: test_ui_smoke, test_rc37_ui, test_rc38_war_ui: đạt ngoại tuyến.
- `test_rc40_ui.py`: chạy ready và các mount của **main.js đầy đủ**, API game giả lập; 9 bảng/13 điểm đến, chuyển đúng tab Tiên Tài, dọn subscription khi rời trang/đóng, đường mở bảng gốc, mô phỏng kiếp đang chơi ở Tổng quan/Bếp Linh, tìm kiếm không dấu, phím tắt, chủ đề, cỡ 50/125/200, giới hạn viewport, ẩn/hiện làm mờ, phóng rộng, thay góc nút nổi, lưu/đọc tùy chọn, adapter tạm ẩn khi xác nhận và đóng khi modal native, chuyển cài đặt khi mod con tắt. Không phát sinh action tự động trong test điều hướng. Việc đổi tùy chọn chỉ ghi khóa giao diện trong storage giả lập. Test desktop 1280×860, mobile 390×844. Không có lỗi pageerror trong test. Không test giao dịch thực tế, không test game validator hoặc các mod UI khác đang chạy.
- Node Playwright không được cài: chưa chạy test_menu.cjs, test_familiar_tabs.cjs, test_rc34_game.cjs. Các test Python không thay thế toàn bộ các test Node này.

Lưu ý: gói compat không được gộp vào ZIP chính vì ID độc lập. Không thay đổi nội dung YAML hay ảnh so với RC39 (ngoại trừ version mod.yaml). Một số phần nội dung game cũ không có style chuẩn trong Shadow DOM; fallback mở bảng gốc vẫn giữ. Không bảo đảm hoàn toàn tương thích website hoặc save thật khi chưa thử. Không xác nhận lỗi 0/66 đã được sửa.
