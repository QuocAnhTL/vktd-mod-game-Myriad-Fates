# KẾT QUẢ RC60 — Tối ưu cho game 0.3.3

## Đã kiểm tra trên game 0.3.3 (12/12/2026)
- 192 hàm/hằng số của game mà mod dùng (35 module): **không thiếu cái nào**. Changelog 0.3.3 không gỡ API mod nào, chỉ thêm khóa YAML.
- 48 mẫu linh thú và 25 vật phẩm gốc mod tham chiếu: đều còn (5 tên còn lại chỉ là tên dự phòng để nhận diện, không bắt buộc).
- RC51 đang cài trong trình duyệt nạp không lỗi, không cảnh báo.

## Bỏ phần trùng / cộng chồng
- **Song tu × Hợp hoan**: 0.3.3 nhân đôi tu vi song tu cho lối Hợp hoan ngay trong `dualGain`. Hệ số song tu Tiên Duyên (cảnh giới × công pháp × loài) trước đây nhân lên con số đã ×2 → cộng chồng. RC60 tính hệ số mod trên phần gốc và **lấy mức cao hơn** giữa Hợp hoan và hệ số mod (áp cho song tu gốc, song tu linh thú và Song Tu Tâm Khế).
- **Bảo khố Khai Tông**: 0.3.3 giảm đồ rơi; kho tìm đồ của mod giảm theo, tối đa 2 món/năm (trước 3).

## Không trùng (giữ nguyên)
- Dị hỏa, Quỷ thị, phái Nho/Phù, Ý cảnh, Ngự lực, bản năng dòng: mod không có cơ chế tương tự.
- 7 thể chất huyết duệ của mod khác 7 thể chất theo hệ mới của game (khác id, chỉ số nhỏ hơn).
- Công pháp Tà Mạch chỉ +4–12% sát thương cho đường tà, giữ.

## Kiểm thử
- `test_rc60_song_tu.cjs` mới + toàn bộ bộ cũ: đạt (mock). Chưa chạy bản RC60 trong game thật.
