# Tiên Duyên RC35 BETA — lớp tương thích ảnh Ngự Linh

## Thay đổi
- Tùy chọn `native_familiar_portrait` mặc định **tắt**: ảnh Hóa Hình vẫn hiển thị trong ô xem trước của Tiên Duyên nhưng mod **không ghi đè** ảnh gốc trong cửa sổ Ngự Linh nếu người chơi không bật tùy chọn.
- Nếu bật tùy chọn, cơ chế cũ hoạt động với linh thú đã xác định duy nhất; bỏ qua những ảnh mang dấu dữ liệu ownership của mod chân dung. Cơ chế nhận diện dấu sở hữu chỉ là bảo vệ bổ sung, không đảm bảo nhận được mọi mod ảnh.
- Không thêm bản sao kho tranh của Chân Dung NPC.
- Không đổi ID mod, khóa save, action, công thức, số liệu cân bằng, nội dung NPC, ảnh hoặc schema dữ liệu.

## Tương thích
Giữ `van_kiep_tien_tai`, `vkt_ta_mach`, `van_kiep_khai_tong_lap_thanh` và đường dẫn asset cũ. Nếu đang cài RC34 và muốn giữ cơ chế thay ảnh Ngự Linh y nguyên, bật tùy chọn trong Cấu hình → Mods rồi tải lại. Nếu đang dùng mod Chân Dung NPC, nên để tùy chọn tắt.

## Kiểm chứng và giới hạn
Xem `KIEM_THU_RC35.md` cho kết quả chạy thực tế. Chưa khẳng định tương thích toàn bộ với web game hiện hành hoặc các gói mod chân dung khác. Xuất save dự phòng trước khi cài. ZIP này là **beta**.
