# CÀI ĐẶT RC38 BETA — TRÁNH MẤT ĐỒ

**BẮT BUỘC:** Xuất save dự phòng từ RC37 trước. Nếu có đồ từ Ẩm Thực 0.1/RC37 (`item.vkt_am_thuc_*`), giữ save gốc chưa nạp khi thiếu nội dung mod.

1. Cài `van_kiep_tien_duyen_rc38_beta.zip` qua Cấu hình → Mods, cập nhật đúng mod ID `van_kiep_tien_tai`. Không cần cài riêng Phi Thăng; đã gộp.
2. **Nếu đã có item Ẩm Thực cũ**: thay mod `vkt_am_thuc` độc lập bằng gói `vkt_am_thuc_legacy_compat_rc38.zip` (cài sau mod chính). Đảm bảo cả 2 bật trước khi nạp save cũ. Gói này chỉ giữ định nghĩa ID cũ, không thêm bảng Bếp riêng.
3. Nếu chưa từng có món Ẩm Thực ID cũ, chỉ cần ZIP RC38. Tất cả món nấu mới của RC38 sử dụng tên ID `item.van_kiep_tien_tai_am_thuc_*`.
4. Vào Nhật ký Mods kiểm tra lỗi `content`, `validator` và số vật phẩm nạp. Trong Tiên Duyên → Thêm vật phẩm → kiểm danh mục: **mục tiêu 66/66**. Nếu hiện 0/66, **dừng thử trên save chính** và gửi nhật ký để sửa tiếp.
5. Thử thêm 1 món Tiên Duyên bằng **save sao chép**, xác nhận túi tăng; mở Khai Tông → mục gập `⚔ Chinh phạt` khi là Gia chủ/Tông chủ thật.
6. Khi thao tác đánh chiếm: game gốc trừ chi phí và điều hành chiến dịch. Mod chỉ thêm lối mở trực quan và nút xác nhận. Sau thắng có thể chọn chư hầu / cắt đất bồi thường / diệt tùy quyền mà game cung cấp.

**Giới hạn:** RC38 chưa được kiểm thử trực tiếp website. Game có thể dọn item ID thiếu khỏi save khi người chơi chấp nhận nạp save thiếu mod; bật lại không khôi phục được đồ đã bị xóa, phải dùng bản sao save trước đó.
