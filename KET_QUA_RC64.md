# KẾT QUẢ RC64 — Bảng Khai Tông không tự đóng / nhảy về đầu sau mỗi thao tác

## Lỗi (báo từ Discord, điện thoại và PC)
Trong bảng Khai Tông · Lập Thành (và ô "Lãnh địa của ta", dock Tiện ích), mỗi lần thao tác thì các mục thu gọn ("Kho tông của game", "Mở tiện ích bổ sung Khai Tông Lập Thành"…) tự đóng lại và thanh cuộn nhảy về đầu, phải mở + cuộn lại.

## Nguyên nhân
Bảng vẽ lại toàn bộ mỗi khi state game đổi (`tt.subscribe`) mà không giữ trạng thái giao diện cũ: `<details>` mới tạo luôn đóng, vị trí cuộn mất, ô đang gõ bị xóa.

## Sửa
- Trước khi vẽ lại: ghi mục nào đang mở, vị trí cuộn của bảng và khung chứa, ô đang gõ dở (kèm con trỏ). Vẽ xong khôi phục lại. Khóa nhận diện mục bỏ qua con số (vd. số linh thạch trong tiêu đề) nên vẫn khớp khi số đổi.
- Gộp nhiều lần đổi state liền nhau vào một lần vẽ (mỗi khung hình), đỡ giật trên điện thoại.
- Chỉ đổi phần giao diện của mod; không đụng save, không đụng bảng quản trị gốc của game.

## Kiểm thử
- `test_rc64_khai_tong_ui.py` (Chromium + mock, 1280 px và 390 px): RC63 tái hiện lỗi (mục đang mở bị đóng), RC64 giữ mục mở và vị trí cuộn. Toàn bộ bộ test cũ: đạt. Chưa thử trong game thật.
