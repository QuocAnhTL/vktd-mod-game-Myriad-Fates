# KẾT QUẢ RC81 — chân dung Bệnh Kiều đúng người, danh sách ảnh còn thiếu

## 1. Lỗi đã sửa
**Chân dung Chiếm Hữu và Ẩn Nhẫn bị đổi chỗ cho nhau.** Trong bảng Bệnh Kiều, người mang kiểu Chiếm Hữu hiện chân dung người cầm quạt tím, trong khi tranh cảnh ngay bên trên là người có lồng chim vàng; Ẩn Nhẫn thì ngược lại. Nguyên nhân: chân dung RC68 đặt tên theo tính cách, còn tranh cảnh RC76 đặt theo nhân vật. Mã biến thể trong save giữ nguyên, chỉ đổi ảnh hiển thị. Ảnh riêng do người chơi tự chọn không bị ảnh hưởng.

Thư viện chân dung ở mục Ảnh riêng cũng đổi nhãn theo đúng người trong ảnh, và bỏ ghi chú cũ nói Bệnh Kiều, Tà Mạch "đang chờ làm".

## 2. Đính chính về ảnh TD120
Các báo cáo trước ghi còn 60 ảnh chưa có URL. Con số đúng là **120**: 60 cảnh của ChatGPT (Động Phủ, Bệnh Kiều, Luân Hồi) cũng chưa có URL nào. Danh sách đủ: [`docs/phat_trien/TD120_ANH_CHUA_CO_URL.md`](docs/phat_trien/TD120_ANH_CHUA_CO_URL.md). Thiếu ảnh thì game vẫn hiện lời kể.

## 3. Kiểm thử (giả lập, KHÔNG phải game thật)
- Mới: `test_rc81_chan_dung.cjs`, kiểm đủ 4 kiểu × 2 giới. Trượt với RC80, đạt với RC81. Test này cũng báo khi danh sách ảnh thiếu không còn khớp mã.
- Toàn bộ test cũ: đạt. `test_rc68_anh.py` được sửa theo nhãn mới.
