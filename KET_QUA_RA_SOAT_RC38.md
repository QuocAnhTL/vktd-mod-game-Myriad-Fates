# Rà soát RC38 (02/12/2026)

## Đã kiểm được (ngoại tuyến)
- `main.js` khớp 100% với kết quả `integration/build.py`; `node --check` đạt; các bộ thử RC34–RC38 và kho đạt.
- 126 mục YAML (66 vật phẩm, 15 đơn phương, 44 NPC, 1 mở khóa): đúng dạng `<tiền tố>.van_kiep_tien_tai_<tên>`, không trùng id gốc, mọi id được tham chiếu đều tồn tại.
- Giá trị `loai`, `he`, `nguon`, `hoa`, khóa `bi_dong`/`chi_so`/`chieu`/`dung` đều có trong dữ liệu gốc; 3 hiệu ứng riêng (`..._tang_diem_luan_hoi`, `..._chuyen_linh_gioi_tinh`, `..._am_thuc_no_bung`) được đăng ký ở `boot`, đúng quy định.
- Tài liệu game ghi rõ: **một id sai tiền tố làm game bỏ cả phần nội dung của mod**. RC37 có đúng 23 id `item.vkt_am_thuc_*` vi phạm, khớp với `0/43` (cả 43 mục hợp lệ cũng bị bỏ). RC38 đã đổi hết; không còn id sai.

## Lỗi tìm thấy và đã sửa
1. `integration/test_rc38.cjs` đòi thư mục `../compat_am_thuc` không có trong ZIP, nên bản bàn giao ghi "PASS" nhưng không chạy lại được. Đã cho tìm `../compat_am_thuc`, `../compat` hoặc biến `VKT_COMPAT_DIR`; thiếu thì báo bỏ qua phần compat thay vì sập.
2. Thêm `integration/kiem_tinh_noi_dung.py` để kiểm tĩnh nội dung trước mỗi lần đóng gói:
   `python integration/kiem_tinh_noi_dung.py <thư mục giải nén tu-tien-bang-0_3_1>`

## Đã sửa thêm theo yêu cầu
- `Âm Dương Bổ Nguyên Quyết`: `bi_dong.an_tuc` 0.04 → 20 (YAML và khai báo trong `base.js.part`). Phẩm 4–6 gốc dùng 20–30; chỉnh lại nếu thấy mạnh/yếu.
- `Đan Luân Hồi`: thêm `canh_gioi: 4` (đan phẩm 6 gốc phần lớn là 4). YAML và khai báo JS khớp nhau.
- Kiểm tĩnh: 0 lỗi, 0 cảnh báo; các bộ thử đều đạt.

## Chưa xác nhận được
- Không chạy được game thật: trang web là ứng dụng nạp bằng JS, chỉ lấy được màn hình "Đang tải…". Không có Nhật ký Mods để xác nhận `66/66`.
- Nếu vẫn hiện `0/66`: vào Cấu hình → Mods → Nạp lại, chụp Nhật ký Mods, và kiểm tra không còn mod `vkt_am_thuc` 0.1.0 / `vkt_ta_mach` / `van_kiep_khai_tong_lap_thanh` / `van_kiep_phi_thang` độc lập đang bật (khai trong `conflicts` sẽ làm mod chính không nạp).
