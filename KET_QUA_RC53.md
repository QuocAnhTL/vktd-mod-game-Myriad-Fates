# KẾT QUẢ RC53 · Làm mới giao diện menu Tiên Duyên

Mã: `2.0.0-beta.2-rc.53`. Chỉ đổi giao diện menu (hub); không đổi logic, save hay ID.

Theo các nguyên tắc phổ biến của giao diện được đánh giá tốt (Material Design 3, Apple HIG, menu game kiểu lưới ô): việc quan trọng đặt trên cùng, ít nút khó hiểu, vùng chạm ≥ 40 px, điều hướng điện thoại dạng chip cuộn ngang.

## Thay đổi
- **Thanh trên:** 7 nút biểu tượng → 5 (Quay lại, ⚙ Giao diện, Làm mới, Trợ giúp, Đóng). Làm mờ nền, Phóng rộng, Gắn cạnh chuyển vào ⚙ Giao diện thành nút có chữ.
- **Trang Tổng quan:** bỏ tiêu đề dài; thẻ nhân vật gồm tên, cảnh giới, năm, kiếp và 5 chỉ số (Tuổi, Linh thạch, Tu vi, Linh thú, Ngự thú mới thêm). "Mod con đang bật" chuyển xuống dòng gợi ý.
- **Việc cần làm** (nghị sự chờ, bản cập nhật) đưa lên trên lối tắt, có vạch nhấn màu.
- **Mở nhanh:** ô lối tắt dạng lưới có biểu tượng trong khung, mô tả tối đa 2 dòng, nổi nhẹ khi rê chuột. Máy tính 4 cột, điện thoại 2 cột.
- **Thanh bên:** mục đang chọn có vạch màu bên trái; nút cao 40 px.
- **Điện thoại:** đầu trang 1 dòng (ẩn phụ đề), danh mục là chip tròn có biểu tượng, cuộn ngang, chip đang chọn tô màu; chỉ số 3 cột; bỏ dòng phím tắt ở chân trang.
- Tôn trọng cài đặt "giảm chuyển động" của hệ thống.
- Esc đóng bảng cài đặt sẽ đưa con trỏ về nút ⚙ (nhấn Esc lần nữa để đóng menu).

## Đã thử (Chromium + mock game, KHÔNG phải game thật)
- Toàn bộ test (sửa `test_rc40_ui.py` vì đổi chữ trang chủ). Kiểm tra 4 cỡ màn hình (390×844, 360×640, 844×390, 1280×860), 3 chủ đề.
- Ảnh so sánh: `giao_dien_truoc_sau_RC53.png`.

## Còn lại
- Điện thoại rất hẹp: tên "Vạn Kiếp · Tiên Duyên" có thể bị cắt bằng dấu "…".
- Các bảng con (Tiên Tài, Tà Mạch, Khai Tông…) vẫn giữ giao diện riêng; chưa làm lại trong đợt này.
