# KẾT QUẢ RC74 — Sửa đơ máy khi bấm biểu tượng mod

## Báo lỗi
"Lúc mới vào mod vẫn chạy bình thường, nhấp vào icon của mod thì máy đơ" (Discord, bản trước RC72).

## Đã kiểm tra
- Mở trung tâm và lần lượt 13 trang trong Chromium (400 NPC, 12 linh thú), cả tiếng Việt, English, 中文:
  mỗi trang dựng xong trong 1–20 ms, không trang nào tự vẽ lại liên tục, không lỗi. Không phải vòng lặp logic.
- Ô chọn của game (kit.select, React) chỉ gọi onChange khi người chơi đổi → ô "Kiểu tranh" RC73 không gây vòng lặp.

## Nguyên nhân khả dĩ nhất và cách sửa
Trung tâm phủ lớp nền `backdrop-filter: blur` lên **toàn màn hình**, ngay trên bản đồ game (canvas) đang chuyển động.
Trên máy yếu hoặc trình duyệt tắt tăng tốc phần cứng, mỗi khung hình phải làm mờ lại cả màn hình → đơ.
- Làm mờ nền nay **mặc định tắt**, kể cả với người đã dùng bản cũ (thiết lập cũ là mặc định cũ, không phải lựa chọn).
- Ai muốn vẫn bật lại bằng nút ◉ trong trung tâm; lựa chọn đó được nhớ.

## Kiểm thử
`test_rc74_hub_blur.py`: chưa có thiết lập → tắt; thiết lập cũ blur:true → tắt; tự bật từ RC74 → giữ; bấm ◉ → bật và nhớ. Toàn bộ test cũ: đạt.
**Chưa xác nhận trên máy của người báo lỗi.** Nếu vẫn đơ: bật "Dùng tăng tốc phần cứng" trong trình duyệt, hoặc gửi "Sao chép báo lỗi" ở trang Tổng quan.
