# Kết quả RC41 Hotfix — 2.0.0-beta.2-rc.41

Nền RC40 nguyên bản. ID mod `van_kiep_tien_tai`, content, ảnh, khóa save, ID 66 vật phẩm, các mod con và luật giao dịch giữ nguyên. Không gộp thêm gói compat độc lập.

## Sửa lỗi từ ảnh người chơi
- Bạch Văn Mãnh Hổ (`enemy.bach_van_manh_ho`) là linh thú game 0.3.1. Lỗi nằm ở nhãn giới tính mặc định trong `drawFamiliars`, không phải phụ thuộc Tứ Hung. Chỉ `tuHungSpecies` đúng prefix mod mới hiện chờ mod Tứ Hung. Thú gốc chưa hóa hình hiển thị Chưa Hóa Hình, thú đã hóa hình chưa có giới tính hiện Chưa nhận diện giới tính. Không tự gán giới tính/đổi tiến độ. Bổ sung ID tiến hóa gốc `enemy.bach_ngach_ho` vào dòng ảnh Hổ. Tên nội bộ `enemy.*` được tra từ registry nếu có tên, tên người chơi đặt thông thường giữ nguyên.
- Trung tâm RC40 có z-index cao hơn popup game từ `baoNguoiChoi`. `routeGame` đóng trung tâm ngay trước 4 hành động có thông báo/sự kiện Song Tu (npc_song_tu, linh_thu_song_tu, tuc_can_song_tu_2014, khung_duyen_song_tu_2018). Không gửi lại action, không đoán DOM game, không tự đóng popup, không đổi tu vi/cooldown. Sau đọc kết quả bấm nút nổi mở lại, giữ trang nhưng dựng lại bảng (không giữ nháp/lựa chọn cá thể). Nếu action thất bại, trung tâm cũng đã đóng; thông báo lỗi dùng cơ chế hiện có. Chưa sửa tổng quát mọi popup do game tự sinh.
- Kéo nút nổi bằng Pointer Events (chuột/chạm), ngưỡng 6px phân biệt kéo/bấm; giới hạn trong viewport, lưu tọa độ tỷ lệ x/y ở `vkt-tien-duyen:hub-ui:v1` (localStorage). Đổi góc trái/phải hoặc Mặc định để xóa vị trí tùy chỉnh. Không ghi save.
- Wheel ở window capture chỉ khi event thuộc cửa sổ Tiên Duyên đang mở. Dùng composedPath để xác định vùng cuộn trong Shadow DOM; truyền phần delta còn lại sang vùng cuộn cha khi chạm mép. Chặn việc game/handler cũ nhận wheel đó, không chặn wheel ngoài cửa sổ, Ctrl/Meta vẫn để trình duyệt xử lý. Không sửa API/game global. Dọn listener khi destroy. Nếu game hoặc mod khác đã chặn ngay window capture trước handler này bằng stopImmediatePropagation, vẫn có thể xung đột; cần thử live.

## Kiểm thử thực hiện
- `node --check main.js`, dựng từ `integration/build.py`: đạt.
- 7 bộ Node: test.cjs, test_rc34, RC35, RC36, RC37, RC38, test_treasury_rc34: đạt, gồm 66 ID chính, 23 ID compat thật, 20 ca nộp kho. Chỉ cập nhật kiểm tra version hardcode RC40 -> RC41 trong các test cần thiết.
- Validator tĩnh `kiem_tinh_noi_dung.py` với CSV game 0.3.1: 126 mục, 0 lỗi/cảnh báo.
- `test_rc40_ui.py`: đạt trong Chromium với API giả lập (9 panel/13 trang, desktop/mobile và tùy chỉnh, xác nhận/modal).
- `test_rc41_ui.py`: đạt trong Chromium với main.js đầy đủ và game giả lập. Kiểm tra Hổ gốc/Cùng Kỳ/Hồ, lăn chuột thật với document capture chặn mặc định, cuộn lồng nhau, dispatch Song Tu đúng một lần khi hub đã ẩn, popup mô phỏng hiện, kéo chuột thật không mở cửa sổ, lưu lại vị trí khi dựng lại, giới hạn khi đổi viewport, reset. Chưa kiểm thử thao tác chạm thật, website game, save thật hoặc chạy chung Đa Năng/Trợ Lý.
- So sánh bytes của content/, img/, ui/ với ZIP RC40: giống hệt.

Không khẳng định đã sửa lỗi nạp 0/66 trên website thật. Không hồi sinh hoặc cấp lại vật phẩm đã mất. Giữ gói tương thích Ẩm Thực RC38 nếu save cần.
