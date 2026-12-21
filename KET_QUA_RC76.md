# KẾT QUẢ RC76 — 56 ảnh mới, chống mất đồ khi mod lỗi, chuộc người, Bệnh Kiều

## 1. Không mất công pháp, vật phẩm, linh thú khi mod lỗi/tải lại
Khi mod lỗi hoặc thiếu lúc game nạp save, game gỡ mọi thứ thuộc mod (công pháp trên kinh mạch, đồ trong túi/kho, linh thú của mod) nhưng giữ dữ liệu riêng của mod.
- Mod tự **sao lưu** tài sản của mình (túi, kinh mạch, trang bị, kho động phủ, tĩnh thất, mức thuần thục, linh thú) mỗi khi đồ đạc thay đổi.
- **Lần kiểm tra đầu tiên sau khi mod khởi động** so với bản sao lưu: phần thiếu được ghi vào danh sách "bị game gỡ". Sau đó mọi thay đổi trong lúc mod chạy (dùng đan, bán đồ…) là hợp lệ, không tính là mất.
- Trung tâm → **Khôi phục dữ liệu & tài sản mod**: bấm "Khôi phục vào túi" (bấm 2 lần) → đồ về túi, thuần thục về lại, **linh thú về nguyên con** (kèm Tín Nhiệm, ký ức). Công pháp cần tự đặt lại lên kinh mạch. Mỗi lần mất chỉ khôi phục một lần; khác kiếp không tính.
- Không khôi phục được: NPC do mod tạo (game đã xóa), dữ liệu của chính game.

## 2. Tà Mạch · Thương lượng chuộc người (5 kết cục) và tái ngộ
- **Tiền chuộc** = 80 × (cảnh giới+1)² × (1 + 10%/tiểu cảnh) × chức vị (chưởng môn ×4, chân truyền ×3, trưởng lão ×2,5, nội môn ×1,6, ngoại môn ×1,2; không tông môn: gia tộc ×0,6), tối đa 40.000 LT.
- **Kết cục** theo tình cảm hai bên lúc thương lượng: Lưu luyến (cả hai ≥70, thù hận ≤30 → người ấy tự về, chỉ nhận 30%), Người ấy vương vấn, Bạn vương vấn, Oán hận (thù hận ≥70 → nhận 120% nhưng sẽ có ngày đòi nợ), Sòng phẳng.
- **Thả không lấy tiền**: thân mật +10, thù hận −10 trước khi xét kết cục, truy xét −6.
- **Tái ngộ** (sau 1 năm, 3 năm một lần): thù địch / giữ khoảng cách / thân thiện. Thân thiện lần lượt: Tái ngộ → Hóa giải ân oán → Hộ đạo. Kèm tranh hậu truyện. Không đổi hảo cảm, danh phận game.

## 3. Bệnh Kiều
- Ngẫu nhiên **10%** khi kết giao bằng hữu/tri kỷ, thêm một lần **20%** khi kết Đạo Lữ; người **từng bị bạn giam giữ ×2**. Kiểu ngẫu nhiên: Ôn Nhu, Chiếm Hữu, Ẩn Nhẫn, Điên Cuồng. Tối đa 8 người.
- Chỉ số riêng: **Tin cậy**, **Chấp niệm**. Ở bên (tin cậy +6, chấp niệm tăng), Xoa dịu (cần tin cậy ≥50), Đặt ranh giới. 2 lần/năm.
- Lâu không gặp thì chấp niệm tăng; ≥90 hiện cảnh áp lực; 100 suốt 2 năm thì người ấy rời xa (trạng thái của mod). Không đổi hảo cảm, danh phận, tính cách game.
- Trung tâm → **Bệnh Kiều**: chân dung, cảnh 16:9, chỉ số, nút.

## 4. Ảnh
56 ảnh (16 hậu truyện, 24 Bệnh Kiều, 16 động phủ) thu về 1280×720, tải lên Cloudinary, khớp SHA-256 56/56. Bản gốc ở `docs/anh_goc_cloud/`.
Xem trước cả 100 tranh sự kiện trong Ảnh riêng. **Nền động phủ chưa có tính năng dùng** (chỉ xem trước).

## Kiểm thử
`test_rc76_tai_san.cjs`, `test_rc76_benh_kieu.cjs`, `test_rc72_giam_giu.cjs` (thêm chuộc người, tái ngộ), `test_rc75_so_tranh.cjs`, `test_rc76_ui.py` (1280/390 px). Toàn bộ test cũ: đạt.
**Chưa thử trong game thật**: khôi phục trên save bị game gỡ đồ thật; sự kiện quan hệ thật để tung Bệnh Kiều.
