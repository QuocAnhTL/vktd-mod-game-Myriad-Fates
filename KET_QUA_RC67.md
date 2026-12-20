# KẾT QUẢ RC67 — Rà ảnh linh thú bằng chính bộ chọn ảnh của mod

## Cách rà (không đoán theo tên file)
Chạy thẳng 3 hàm chọn ảnh của mod (`petSceneArtFile`, `petPortraitArtFile`, `affectionArt`) cho 20 loài × giới tính × dạng thú/hóa hình × mọi kiểu chạm (đầu, tai, đuôi, cánh, sừng, bờm, ôm, gối đùi), rồi đối chiếu từng tên ảnh với danh sách Cloudinary và thư mục `ui/`.

## Kết quả
- **Không có ảnh nào được gọi mà thiếu file.**
- **Sửa:** Huyền Dực Bức hóa hình thành NPC không có chân dung → dùng tranh Xoa đầu đúng giới tính (như 7 loài mới). Không cần vẽ thêm.
- **Ảnh còn thiếu thật (7)** — nút Ôm / Gối đùi đang ẩn vì chưa có tranh:
  Ngân Giác Lộc ôm nam, ôm nữ · Thực Thiết Thú ôm nữ, gối đùi nữ · Bạch Hạc gối đùi nữ · Ngân Nguyệt Lang gối đùi nam · Ngọc Thố gối đùi nữ.
- Ly Long dùng hệ ảnh cốt truyện riêng (đủ). Thanh Lân Giao dùng chung tranh Thanh Ngọc Linh Xà (cố ý). Hỏa Lân Thú, Hỏa Loan, Thanh Loan, Huyền Quy là Ngự thú/Truyền thừa, mod không cho hóa hình nên không thiếu ảnh hóa hình.
- Test mới `test_rc67_art_audit.cjs` chạy rà này mỗi lần build.
