# KẾT QUẢ RC86 — 32 tranh đầu của bộ 120 cảnh

## 1. Tranh mới
| Mã | Hiện ở đâu | Số ảnh |
|---|---|---|
| DP01–DP16 | **Động Phủ · Duyên mộng**: tám phòng, sau khi "Cùng sinh hoạt" với Đạo Lữ | 16 |
| BK01–BK08 | **Bệnh Kiều · Ôn Nhu**: bốn chương | 8 |
| BK09–BK16 | **Bệnh Kiều · Chiếm Hữu**: bốn chương | 8 |

- Mỗi cảnh có bản nam và bản nữ, chọn theo giới tính NPC.
- Cả 32 ảnh khớp mã SHA-256, tên, vai và cảnh trong hai bản kê; không trùng ảnh nào đã có.
- Ảnh nằm sẵn trong gói cài nên xem được khi không có mạng. Đã thu từ 1920 × 1080 về 1440 × 810 (32 ảnh còn 5,7 MB). Gói cài tăng từ 14 lên 20 MB.
- Từ đợt sau, chép tệp `td120_*.webp` vào `ui/` rồi dựng lại là mod tự nhận.

## 2. Đọc chương ngay trong thẻ Bệnh Kiều
Trước đây muốn đọc chương phải sang trang Động Phủ · Duyên mộng. Nay thẻ mỗi người có nút **Chương 1/4 … 4/4**; đọc xong thì tranh và lời kể hiện ngay tại đó. Nút khóa thì ghi lý do: cần tin cậy, cần chấp niệm ≤ 15, chờ năm sau hay hết lượt gặp. Luật mở chương không đổi.

## 3. Còn chờ ảnh: 88/120
- **BK17–BK32** (Ẩn Nhẫn, Điên Cuồng), Duyên mộng, Dịch Ước, Tà Mạch, Đại hôn và các nhóm còn lại. Danh sách: `docs/phat_trien/TD120_ANH_CHUA_CO_URL.md`.
- Cảnh chưa có tranh vẫn đọc được lời kể.

## 4. Kiểm thử
- **Trong game thật** (0.3.5e, Chrome máy tính, trang thử tách riêng): cài mới bằng link, 32/32 ảnh nạp được; đọc một chương của Chiếm Hữu nữ và Ôn Nhu nam, đúng tranh, đúng lời.
- **Giả lập:** toàn bộ bộ kiểm cũ và `test_rc86_tranh_td120.cjs` (đủ 16 cảnh × nam / nữ); dựng hai bảng ở khổ máy tính và điện thoại, không tràn.
- **Chưa thử:** điện thoại thật, nâng cấp từ RC85 trong game thật, chạy cùng nhiều mod khác.
