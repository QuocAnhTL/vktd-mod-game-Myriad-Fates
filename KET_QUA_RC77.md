# KẾT QUẢ RC77 — Đủ 112 ảnh: Mộng Ảnh 6 loài Ngự thú, Lễ hội, Đại hôn, Tiền kiếp

## 1. Ảnh
56 ảnh bàn giao (ChatGPT) dùng thẳng URL Cloudinary có phiên bản trong thư mục `tien_duyen_mo_rong_112/`, không nhúng vào gói. Đã tải lại cả 56 ảnh qua trình duyệt: 56/56 trả 200 và khớp SHA-256 trong manifest.
Sổ tranh mở rộng giờ **112/112 sẵn sàng**. Ảnh riêng → mục mới "Tranh Ngự thú, lễ hội, Đại hôn, tiền kiếp (56 ảnh, chỉ xem)"; mục 100 tranh cũ giữ nguyên.

## 2. Mộng Ảnh 6 loài Ngự thú (hộp Ngự thú · Tương tác nhanh)
Nhận loài theo **mã gốc trong `enemy.csv` của game**, không đoán từ tên ảnh:
- Liệt Không Ưng: `enemy.liet_khong_au_ung`, `enemy.liet_khong_ung`
- Phần Sơn Hổ: `enemy.phan_son_au_ho`, `enemy.phan_son_ho`
- Bích Lân Mãng: `enemy.bich_lan_au_mang`, `enemy.bich_lan_xa`, `enemy.bich_lan_mang`
- Huyền Quy: `enemy.huyen_quy_au_tu`, `enemy.huyen_quy`; Hỏa Loan: `enemy.hoa_loan_au_so`, `enemy.hoa_loan`; Ly Long: `enemy.ly_long_au_tu`, `enemy.ly_long`

Cách hoạt động:
- Chọn đúng loài thì hiện mục **Mộng Ảnh**: chân dung hóa hình và 2 cảnh theo giới. Nữ: xoa đầu / vuốt cánh / xoa tai / vuốt đuôi / vuốt mai. Nam: ôm / gối đầu / luận đạo / nhận hồng vũ.
- Ngưỡng Tín Nhiệm: 0 / 20 / 30 / 40 / 50 / 70. Mỗi cá thể 1 lượt/tháng, +1 Tín Nhiệm. Không thưởng vật phẩm.
- **Giới tính**: cá thể đã có giới tính trong game/mod thì theo đúng giới tính đó và khóa lại. Chưa có thì người chơi chọn một lần. Mod không bao giờ đổi giới tính cá thể.
- **Ly Long v2 chỉ thêm lựa chọn**: Tri giác nữ cũ, cốt truyện cũ, mặc định nữ giữ nguyên. Thêm nữ Trà đạo / Thủy liên. Được chọn Mộng Ảnh nam (Vuốt long giác, Gối đầu: Ly Long nằm trên đùi người chơi). Tri giác cũ và Mộng Ảnh **dùng chung 1 lượt/tháng**.
- Chỉ là Mộng Ảnh minh họa: không Hóa Hình thật, không tạo trứng, không tạo linh thú hay NPC mới.
- Dữ liệu (`mongAnhRc77`, `mongAnhGenderV1`) đã thêm vào danh sách khôi phục linh thú RC72.

## 3. Lễ hội · Đại hôn · Tiền kiếp (Trung tâm → "Lễ hội · Đại hôn")
- **Game 0.3.4 không có ngày Thất Tịch/Trung Thu.** Lễ hội gốc của game là "thế cục" theo nơi chốn. Vì vậy mod tự đặt lịch theo tháng trong năm, lấy từ bộ đếm tháng của game: Nguyên Tiêu tháng 1, Hoa đăng xuân tháng 3, Thất Tịch tháng 7, Trung Thu tháng 8.
  - Thất Tịch và Nguyên Tiêu dùng tranh Chính Đạo; Trung Thu và Hoa đăng dùng tranh Ma Môn, theo bàn giao.
- **Lễ hội**: đúng tháng và có Đạo Lữ còn sống thì mời một người "Cùng dự lễ" hoặc "Từ chối", mỗi lễ mỗi năm một lần. Không có popup ép buộc. Nếu người ấy mang Bệnh Kiều: tin cậy +3, chấp niệm −3 (chỉ số của mod).
- **Đại hôn**: chỉ cho người đã là Đạo Lữ trong game, mỗi người một lần, bấm 2 lần để xác nhận. Kiểu Chính Đạo / Ma Môn (gợi ý theo phe tông môn, người chơi đổi được). Không đổi danh phận, không thưởng.
- **Mộng Ảnh tiền kiếp**: mỗi năm một giấc, 4 chủ đề.
  - "Linh thú đợi chủ" cần có Huyền Quy và theo giới tính của nó.
  - Mod **không khẳng định** ai trong kiếp này là người trong mộng. Người chơi có thể tự liên tưởng tới một Đạo Lữ; câu chữ ghi rõ "chỉ là cảm giác, không có gì chứng minh".
  - Không đụng cơ chế luân hồi của game, không phát đồ.
- Sổ kỷ niệm lưu 40 dòng gần nhất (`tienDuyenLeHoiV1`, theo kiếp).

## 4. Chưa làm
- Chân dung 6 loài **không** thay ảnh linh thú ở bảng gốc / thẻ NPC, vì các loài này chưa có Hóa Hình thật trong mod. Chỉ hiện trong Mộng Ảnh.
- Nền động phủ vẫn chỉ để xem trước.
- Không có Truyền Âm Ngọc / thư mời tự động.

## Kiểm thử
- Mới: `test_rc77_mong_anh_le_hoi.cjs` (hành động, giới hạn, quyền, khóa giới tính, tên ảnh) và `test_rc77_ui.py` (1280 / 390 px, mock).
- Cập nhật: `test_rc75_so_tranh.cjs` (112/112), `test_rc40_ui.py` (15 bảng).
- Toàn bộ test cũ: đạt.

**Chưa thử trong game thật**: bộ đếm tháng thật của game (giả định `currentMonth` tăng 1 mỗi tháng, tháng trong năm = phần dư cho 12); hộp Ngự thú với 6 loài thật; Đạo Lữ thật trong bảng lễ hội.
