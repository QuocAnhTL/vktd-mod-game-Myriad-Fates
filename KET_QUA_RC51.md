# KẾT QUẢ RC51

Mã: `2.0.0-beta.2-rc.51`. Giữ nguyên ID, save cũ (thêm biên nhận `modData.van_kiep_tien_tai.lyLongTriGiacRc51`).

## Tri giác Ly Long
- Ngự Linh → nút 🐾 (Tương tác Ngự thú) → chọn **Ly Long**: hiện thêm mục **Tri giác · Ly Long (Mộng Ảnh)** với 4 tương tác:

| Tương tác | Cần Tín Nhiệm Tâm Giao | Ảnh (Cloudinary) |
|---|---|---|
| Xoa đầu | 0 | `ly_long_hoa_hinh_nu_xoa_dau.webp` |
| Vuốt sừng | 30 | `ly_long_hoa_hinh_nu_vuot_sung.webp` |
| Ôm | 50 | `ly_long_nu_hug.webp` |
| Gối đùi | 70 | `ly_long_nu_lap.webp` |

- 1 lượt Tri giác/tháng cho mỗi Ly Long (tính riêng với 4 nút Vuốt ve/Dạo chơi/Tĩnh tọa/Quan sát), mỗi lượt +1 Tín Nhiệm Tâm Giao, ghi vào Duyên Ký. Kết quả mở cửa sổ có ảnh + lời kể; ảnh lỗi thì hiện thông báo, không chặn.
- Chỉ là Mộng Ảnh: Ly Long vẫn là Ngự thú, không Hóa Hình thật, không đổi danh phận hay vật phẩm.
- Ảnh hiện chỉ có Ly Long nữ dạng người; Ly Long nam hoặc dạng thú chưa có ảnh riêng.

## Sửa thêm
- Nút 🩸 Tẩy Huyết cũ đáng lẽ ẩn mặc định (RC37) nhưng vẫn hiện do style `display:block` ghi đè `hidden`. Nay ẩn thật; bật lại bằng tùy chọn Tẩy Huyết Đan cũ.

## Đã thử (Chromium + mock game, KHÔNG phải game thật)
- `test_rc51_ly_long_tri_giac.cjs`: sai loài/kiểu, thiếu Tín Nhiệm, hết lượt tháng, +1 Tín Nhiệm, giữ dữ liệu Tâm Giao cũ, 4 link ảnh.
- `test_rc51_ui.py` (1280/390 px): mục Tri giác chỉ hiện với Ly Long, khóa đúng ngưỡng, gửi đúng hành động, mở cửa sổ ảnh.
- Toàn bộ test cũ đạt.

## Chưa thử
- Ảnh từ Cloudinary chưa tải được trong môi trường thử (mạng chặn cloudinary); cần kiểm tra trong game thật. Thử mở link trong trình duyệt: `https://res.cloudinary.com/y9t6jwmc/image/upload/ly_long_nu_lap.webp`.
