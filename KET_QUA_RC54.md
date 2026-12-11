# KẾT QUẢ RC54 · Sửa đơ màn hình ở Thế giới sống

Mã: `2.0.0-beta.2-rc.54`. Không đổi save, ID hay giao diện.

## Sửa
- Tin "Duyên Cảnh" (NPC quen đột phá, kết duyên, giao đấu, qua đời…) trước đây tạo **một giao dịch cho mỗi sự kiện NPC** của game, kể cả người không quen. Qua năm/song tu ở Thế giới sống có thể sinh hàng trăm giao dịch liên tiếp → đơ vài giây tới cả phút trên điện thoại, nặng hơn khi chạy cùng Đa Duyên và Bình Yên.
- Nay: lọc ngay (chỉ người thân quen, tin chưa ghi), gom lại và ghi **một lần** sau 300 ms (`duyen_can_the_gioi_lo_rc54`).
- Mô phỏng 600 sự kiện NPC: 0 giao dịch tức thời, 1 giao dịch gom (trước: 600).

## Phân tích kèm theo
- `docs/phat_trien/BAO_CAO_DA_DUYEN_VA_API_BENH_KIEU_RC54.md`: tương thích với Đa Duyên Đạo Lữ 1.3.0, cơ chế ghen của game, danh sách API nên xin admin cho Bệnh Kiều.

## Đã thử (Chromium/Node + mock game, KHÔNG phải game thật)
- `test_rc54_perf.py`, `test_rc54_lo.cjs`, toàn bộ test cũ đạt.

## Chưa thử
- Trên điện thoại thật cùng Đa Duyên và Bình Yên. Chưa có tài liệu API của bản game 9/12.
