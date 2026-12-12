# KẾT QUẢ RC56 · Học theo Bình Yên, Vạn Bảo Các, Tông Môn Mở Rộng

Mã: `2.0.0-beta.2-rc.56`. Không đổi save hay ID. Đối chiếu tương thích: `docs/phat_trien/TUONG_THICH_MOD_KHAC_RC56.md`.

## Mới
1. **Bớt khung "Tiếp tục"**: khoảng 25 loại kết quả lặt vặt (nấu/mua/hái ở Bếp Linh, đổi đan phương, tâm sự, ban linh thiện, thân thiết linh thú, ghi truyền thừa, đổi giới tính kiếp sau, Thiếp Thất, song tu linh thú…) hiện bằng thông báo nhanh. Chỉ hiện khi hành động thật sự ghi vào save. Việc lớn (sinh con, tin vui, tạo/cứu hộ NPC, Tâm Khế, Tẩy Huyết, lỗi/hoàn trả) vẫn giữ khung. Tắt bằng tùy chọn mới "Kết quả nhỏ hiện dạng thông báo nhanh".
2. **Chú thích khi rê chuột lên vật phẩm**:
   - Nguyên liệu Bếp Linh: "dùng cho: món × số lượng" (tối đa 3 món).
   - Linh thiện: cách dùng (tặng NPC / ban cho người phục dịch).
   - 15 cuốn đan phương của mod: "Đã học" hoặc "Chưa học · đổi ở Tàng Phương Các".
   - Nối thêm vào dòng của game và mod khác (Vạn Bảo Các, Bình Yên), không đè.
3. **Thẻ NPC của game** (khối Tà Mạch): với người phục dịch còn hiệu lực, hiện Trung thành, câu Tâm sự với 3 lựa chọn, và nút Ban linh thiện (tự chọn món phẩm cao nhất trong túi).
4. **Sổ lỗi**: lỗi thật của hành động/nhịp thời gian (không tính lỗi người chơi như thiếu linh thạch) được ghi lại; Tổng quan hiện một dòng khi có lỗi, nút "Sao chép báo lỗi" và "Xóa". Lưu trong trình duyệt, không vào save.
5. **Nhẹ hơn**: bảng Tiên Tài dùng chung một bản sao dữ liệu kiếp cho tới khi game đổi trạng thái (trước đó sao chép cả kiếp mỗi lần vẽ).

## Đã thử (Node/Chromium + mock game, KHÔNG phải game thật)
- `test_rc56.cjs`, `test_rc56_ui.py` (1280/390 px) và toàn bộ test cũ đạt.

## Chưa thử
- Trong game thật: thông báo nhanh của game (`mod.ui.toast`) có tự đóng/không che chữ; dòng chú thích hiển thị cùng Vạn Bảo Các/Bình Yên.
