# RC106 · Mở lại truyện Ly Long, ấu thú không mở Mộng Ảnh, soát tranh Ngự Thú (02/01/2027)

## Đã sửa
- **Truyện Ly Long mở lại được.** Màn Long Duyên (5 chương, Thủy Trì, Họa Quyển) mất nút mở từ RC36, nên không ai hoàn thành được chuyện Long Đàm và **không nhận được Ly Long Triều Tức Quyết**. Nay có nút "🐉 Long Duyên" trong khung 🐾 Bầu bạn khi chọn Ly Long. Lời nhắc ở phần nhận công pháp cũng chỉ tới nút này.
- **Ngự Thú còn nhỏ vẫn mở được Mộng Ảnh và chuyện tình cảm của Ly Long**, kể cả Ôm và Gối đầu. Linh thú đã chặn từ trước, Ngự Thú thì sót. Nay cả hai theo cùng luật: người chơi đủ 18 tuổi, con vật đã trưởng thành.
- Chặn cả ở nút lẫn ở hành động: Mộng Ảnh, Tri giác Ly Long, Tâm giao, Tâm sự, các chương truyện Ly Long. Khung Mộng Ảnh ghi lý do thay cho nút.
- Ấu thú vẫn Bầu bạn được, Ly Long nhỏ vẫn được chăm ở Thủy Trì. Tín Nhiệm và tiến độ cũ giữ nguyên, lớn lên là mở lại.
- Bằng Sồ được tính là ấu thú. Tên của nó không có chữ "Ấu" nên trước đây lọt.

## Soát tranh
- 267 địa chỉ tranh linh thú, ngự thú đều tải được. 20 loài linh thú đủ cảnh.
- Ngự Thú: 57 khuôn, 27 loài. 6 loài có tranh Mộng Ảnh, **18 loài chưa có tranh**, 3 loài hình trẻ nhỏ hoặc thiếu nữ thì không vẽ Mộng Ảnh.
- 22 tranh linh thú cũ nhỏ hoặc mờ, nên vẽ lại.
- Danh sách giao vẽ: `docs/phat_trien/GIAO_ANH_RC106.md`.

## Kiểm thử
- Toàn bộ bài thử: đạt. Thêm `test_rc106_long_duyen.cjs` (đi đủ 5 chương qua đúng các hành động của nút, mất 29 tháng trong game) và phần nút Long Duyên trong `test_ngu_linh_bau_ban_ui.py`.
- `test_rc77…` trước dùng khuôn ấu thú để thử Mộng Ảnh, đã đổi sang khuôn trưởng thành và thêm phần ấu thú bị từ chối. `test_rc52` thêm tuổi cho nhân vật giả.
- **Trong game thật 0.3.7d** (máy tính, bản chơi thử tách riêng): ba ấu thú hiện câu khóa, con trưởng thành vẫn mở; màn Long Duyên mở đúng con đang chọn, Xoa đầu +2, xong Chương 1, Ly Long Ấu Tử chỉ còn Thủy Trì.
- Chưa thử: điện thoại thật; chương 2–5 trong game thật (mới chạy mô phỏng).
