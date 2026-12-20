# KẾT QUẢ RC73 — Đồng Sinh Đan cho cặp cùng giới · Tranh cho mọi người bị giữ

## 1. Nhân Yêu Đồng Sinh Đan · Cầu tự cùng giới
- Kiếp Thế giới sống: Cầu tự bằng đan nay nhận cả cặp **cùng giới** (nam–nam, nữ–nữ), kể cả linh thú Hóa Hình có NPC liên kết.
- Tỷ lệ giữ nguyên: ×2 tỷ lệ gốc của game (tối đa 95%), linh thú Hóa Hình 75%; cách nhau 5 năm; sinh sau 1 năm.
- Đọc code game: hàm sinh con (`giveBirth` / `createChild`) không kiểm giới tính cha mẹ; chỉ Cầu tự thường của game (`conceiveBlock`) chặn cùng giới,
  và đan của mod vốn không đi qua bước đó. Con vẫn do Gia đình game sinh ra như cặp khác giới.
- Mang thai tự nhiên của game vẫn chỉ cho khác giới (không đổi). Cơ chế Đồng Sinh Ấn của kiếp cũ giữ nguyên.
- Cập nhật mô tả đan và lời xác nhận kết Đạo Lữ cùng giới.

## 2. Giam Giữ · tranh cho mọi người bị giữ
- Trước đây chỉ chân truyền (Thánh tử/Thánh nữ) có tranh → người thường như Bành Sương không có ảnh nào.
- Nay: thành viên bất kỳ của tông môn lấy phe theo tông môn (chính/ma). Người không thuộc tông môn: mặc định tranh **Chính đạo**, có ô **Kiểu tranh** để đổi sang Tà đạo.
- Từ lúc bắt: chân dung áp giải (dây trói) + nền theo nơi giữ. Làm hành động nào trong năm thì khung trên đổi sang tranh sự kiện đó.

## Kiểm thử
- `test_rc73_dong_gioi.cjs`: nam–nam, nữ–nữ, nam–nữ, nữ–nam đều tạo thai kỳ; thiếu giới tính thì báo lỗi và không tiêu đan.
- `test_rc72_giam_giu.cjs`: phe theo tông môn cho thành viên thường; chọn kiểu tranh.
- `test_rc72_ui.py`: người không tông môn có ô Kiểu tranh, hiện chân dung áp giải + nền.
- Toàn bộ test cũ: đạt. **Chưa thử trong game thật** (đặc biệt: game sinh con cho cặp cùng giới, Gia phả hiển thị cha/mẹ).
