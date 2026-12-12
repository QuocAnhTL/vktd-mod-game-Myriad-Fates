# KẾT QUẢ RC49

Mã: `2.0.0-beta.2-rc.49`. Giữ nguyên ID mod, ID vật phẩm, namespace, schema save.

## Đã làm
1. **Ảnh Ly Long**: 12 ảnh `ui/ly_long_t01…t12.webp` tách thành gói riêng `anh_ly_long_de_chinh.zip` (webp gốc, PNG, ảnh tổng hợp, bảng cảnh/lời kể, quy cách 16:9 1672×941). Thay ảnh = giữ đúng tên tệp, không cần sửa mã.
2. **Bệnh Kiều**: chưa có mã (mới có thiết kế). Đã viết `docs/phat_trien/THIET_KE_BENH_KIEU_GIAM_CAM_RC50.md`: giam giữ có lối ra, 4 hướng (thoát / phản công / chấp nhận dỗ dành / nhẫn nại), 4 kết cục, không chết người chơi, không cảnh tình dục. **Chờ xác nhận 5 câu** ở cuối tài liệu.
3. **Phi Thăng**: gỡ bảng Tiên Lộ, mục menu, tùy chọn bật/tắt, hành động Ngộ đạo/Đột phá. **Giữ lại khai báo 3 cảnh giới Luyện Hư / Hợp Thể / Đại Thừa (không giao diện)** để save đã vượt Hóa Thần viên mãn không hỏng. Có thể xóa nốt nếu chắc chắn không save nào cần.
4. **Linh thiện kết hợp**:
   - Tà Mạch · Dịch Ước: nút **Ban linh thiện** cho người phục dịch. Tiêu 1 món trong túi (qua API túi đồ), lòng tin +(3 + 2×phẩm cấp), thêm +3 nếu đang oán giận (lòng tin ≤ 40); mỗi người một món mỗi năm; ghi Duyên Ký. Lòng tin là chỉ số kháng cự/oán giận hiện có của Dịch Ước (lòng tin ≤ 22 là ngưỡng bỏ đi).
   - Bếp Linh · tab **Tặng NPC**: mở **hộp tặng quà gốc của game**. Hảo cảm do game tính (phẩm cấp món, sở thích, trần năm); mod **không** tự cộng hảo cảm (nguyên tắc cũ của mod).
5. **Tối ưu**: bộ dịch EN/ZH nhanh hơn ~3 lần với chữ Việt chưa dịch (chỉ mục theo từ đầu, tiền lọc mẫu); hub nhớ mục đang xem ở lần mở sau (ghi `localStorage` khóa UI, không vào save); bỏ mục thừa sau khi gỡ Phi Thăng (menu 17 → 16 mục).

## Đã thử (Chromium + mock game, KHÔNG phải game thật)
- Node: toàn bộ `test*.cjs` (trừ hai test cần game thật), thêm `test_rc49_linh_thien.cjs` (tiêu đúng 1 món, theo phẩm cấp, giới hạn năm, chặn xác nhận cũ).
- Playwright: toàn bộ test UI cũ, `test_rc48_i18n.py`, thêm `test_rc49_ui.py` (tab Tặng NPC, nút Ban linh thiện, màn 1280 và 390 px). Sửa 4 test cũ vì số mục menu/bảng đổi do gỡ Phi Thăng, và cho phép ghi khóa UI khi điều hướng.

## Chưa thử / rủi ro
- Chưa chạy trong game thật hay điện thoại thật.
- Chưa xác nhận trong game thật: `layKhoiTui` có trừ đúng 1 món; hộp tặng quà mở được từ Bếp Linh (API `openGiftBox` có thể không khả dụng ở vài bản game, khi đó báo lỗi rõ).
- Gỡ Phi Thăng: nếu muốn xóa cả khai báo cảnh giới, save nào đang ở Luyện Hư trở lên sẽ có thể không tải được.
- Đường dẫn `addTranslation` cho nội dung mod chưa kiểm trong game thật (xem `KET_QUA_RC48.md`).
