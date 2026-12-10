# Vạn Kiếp · Tiên Duyên RC40 Beta — Trung tâm giao diện trực tiếp

Phiên bản `2.0.0-beta.2-rc.40`, ID chính `van_kiep_tien_tai`. Nền: RC39, kế thừa bản RC38 đã được Claude rà soát.

## Cài và sử dụng

1. Xuất bản sao save, giữ ZIP RC39. Cài RC40 đè lên RC39; giữ gói tương thích `vkt_am_thuc_legacy_compat_rc38.zip` nếu save chứa món ID cũ.
2. Tải lại game, mở nút ✧ nổi (mặc định bên phải, phía trên các nút mod game) hoặc dock Tiên Duyên. `Alt + Shift + T` mở/đóng; không dùng Ctrl+Q để giảm trùng phím với Đa Năng. Esc đóng bảng cài đặt trước, rồi đóng trung tâm.
3. Chọn trực tiếp 13 trang chức năng, dùng thanh tìm tên không dấu. Bảng chức năng xuất hiện bên phải (điện thoại: menu cuộn ngang phía trên). Trang Đạo Lữ/Nhân Mạch, Gia thất, Ngự Thú và Vật phẩm chọn đúng tab Tiên Tài cũ; các nút và điều kiện sử dụng giữ nguyên. Tiện ích bị khóa vẫn phải đáp ứng điều kiện gốc.
4. Nút ◐: chủ đề Cổ phong / Thanh ngọc / Huyền dạ, cỡ 50–200%, Tự động / 100% / + / −, ẩn/hiện và đổi góc nút nổi, đặt lại mặc định. Cỡ thực tế bị giới hạn theo màn hình để không mất nút đóng. ◉ làm mờ nền, ⛶ phóng rộng, ↻ làm mới, ← quay lại, ? trợ giúp, ✕ đóng.
5. Nút “Mở bảng gốc” vẫn có ở từng trang. Modal riêng của game mở bên ngoài trung tâm (trung tâm đóng; mở lại từ nút ✧). Xác nhận `tt.ui.confirm` tạm ẩn trung tâm, rồi trả lại sau xác nhận/hủy. Không giữ nháp tùy ý khi chuyển trang/đóng/làm mới, để tránh dữ liệu form lỗi thời.

## Giới hạn

- Chưa chạy trực tiếp trên website hoặc cùng Đa Năng/Trợ Lý thật. Chỉ thử Chromium với API mô phỏng. Một số bảng cũ dùng màu cố định hoặc lớp CSS game gốc; màu/tỉ lệ có thể khác trong game. Dùng nút Mở bảng gốc nếu bị lỗi.
- Tùy chọn giao diện lưu riêng tại `vkt-tien-duyen:hub-ui:v1`; không thêm trường vào save. Tùy chọn mod con vẫn dùng cơ chế gốc và cần tải lại.
- RC40 không chỉnh nội dung YAML, vật phẩm, action, cơ chế cân bằng hoặc schema save. Không xác nhận đã sửa dứt điểm lỗi 0/66 trên game thật. Không phục hồi vật phẩm đã mất.
- Xem `BAN_GIAO_SANG_CHAT_MOI_RC40.md` để tiếp tục phát triển, `KET_QUA_RC40.md` để xem kết quả kiểm thử.
