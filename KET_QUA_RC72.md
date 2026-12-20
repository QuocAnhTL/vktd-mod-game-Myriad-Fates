# KẾT QUẢ RC72 — Tà Mạch · Giam Giữ + Khôi phục dữ liệu linh thú

## 1. Vì sao hảo cảm/Tín Nhiệm "bị reset" sau khi game cập nhật
Đọc code game (bản đang chạy): khi nạp save mà một mod bị lỗi/thiếu, game giữ kiếp lại; nếu chơi tiếp lúc thiếu mod,
game **gỡ mọi thứ thuộc mod khỏi save** (linh thú có khuôn `enemy.van_kiep_tien_tai_*`, NPC do mod tạo…) nhưng **giữ nguyên modData**.
Cài lại mod và có lại linh thú thì đó là cá thể mới (ID mới) → Tín Nhiệm, ký ức, cốt truyện trông như mất. Dữ liệu cũ vẫn còn trong save.

**Khắc phục:** bảng mới **Khôi phục dữ liệu linh thú** (Trung tâm Tiên Duyên → Nhân duyên & Linh thú):
- Liệt kê dữ liệu của linh thú không còn trong save (hoặc thuộc kiếp/save cũ).
- Chọn linh thú cùng loài đang có → chuyển Tín Nhiệm, ký ức, cốt truyện, nơi ở, giới tính hóa hình… (14 loại bản ghi). Bấm 2 lần để xác nhận, hoàn tác được 1 lần.
- Không đụng dữ liệu của game (Thân thiết, cảnh giới, kỹ năng game không khôi phục được). Không chuyển liên kết NPC hóa hình cũ (NPC đó đã bị game xóa).
**Phòng tránh:** game báo thiếu/lỗi mod thì đừng chơi tiếp; cài bản mod mới rồi mở lại save.

## 2. Tà Mạch · Giam Giữ (mới)
- **Cơ hội bắt:** thắng một trận với NPC (sự kiện `combatEnd` của game) khi đang theo Tà Mạch → ghi cơ hội, có thông báo. Hiệu lực năm đó và năm sau.
- **Bắt giữ:** tỉ lệ 55% ± 10%/bậc chênh cảnh giới (25–90%). Giữ người bằng `reserveNpc` (như Dịch Ước), tối đa 2 người. Truy xét +6, nghiệp +4.
  Không bắt đạo lữ, thân nhân, người chưa trưởng thành, người đang bận/đồng hành, NPC của mod ngoài gói.
- **Diễn tiến theo năm:** áp giải → mới bắt về → giam. Thù hận dịu dần theo nơi giữ. Có thể **đào thoát**; thù hận ≥ 85 thì **phản kích** (mất ≤120 LT, truy xét +8).
  Cả hai chiều thân mật ≥ 70 và thù hận ≤ 20 → **tự nguyện ở lại** (không còn là tù nhân).
- **Tương tác (2 lượt/năm/người):** Chữa thương (60 LT), Đút ăn (30 LT); Tra khảo 1 lần/năm (+40–120 LT, thù hận +12).
  **Xoa đầu / Ôm / Gối đùi chỉ khi tự nguyện:** thù hận ≤ 30 và người ấy thân mật với bạn ≥ 55 / 70 / 80. Không đủ thì bị từ chối.
- **Nơi giữ:** Địa lao, Mật thất (80), Phòng giam cao cấp (200), Biệt viện (300, cần thân mật ≥ 60).
- **Trả tự do** bất cứ lúc nào. Về Chính Đạo thì thả hết.
- Chỉ số riêng của mod: *người ấy với bạn*, *bạn với người ấy*, *thù hận*. **Không** đổi hảo cảm, danh phận, giới tính trong game.

### Tranh
Tranh Tà Mạch tự hiện cho **chân truyền (Thánh tử/Thánh nữ)** của tông môn có phe rõ (trường `chinh_ma` của game: chính → chính đạo, ma/tà → tà đạo).
Ảnh riêng người chơi đặt luôn ưu tiên. Sự kiện năm nay → tranh sự kiện 16:9; nếu không → nền theo nơi giữ. Đào thoát/phản kích/thả/ở lại hiện ở "Biến cố gần đây".
NPC thường (không phải chân truyền) chưa dùng tranh mẫu; có thể gán tay trong Ảnh riêng.

## Kiểm thử
- `test_rc72_giam_giu.cjs` (chạy trên main.js đã build): cơ hội, bắt thành/bại, phe gốc, áp giải→giam, gia hạn giữ người, tra khảo, giới hạn lượt,
  thân mật bị từ chối khi chưa tự nguyện, ôm khi tự nguyện, đổi nơi giữ, tự nguyện ở lại, thả, phản kích, đào thoát, game gỡ cờ, về Chính Đạo, save cũ không bị thêm trường.
- `test_rc72_khoi_phuc.cjs`: chuyển dữ liệu, giữ dữ liệu khác, khác loài, scope cũ, hoàn tác, dữ liệu rác.
- `test_rc72_ui.py` (Chromium + mock, 1280/390 px): thẻ người bị giữ, nút theo điều kiện, tranh đúng file, bảng khôi phục gửi đúng action.
- Toàn bộ test cũ: đạt.

## Chưa thử trong game thật
- Sự kiện `combatEnd` có gửi ID NPC khi đánh NPC (đọc từ code game, chưa chạy thật); thời điểm ghi cơ hội sau trận.
- Game có cho `reserveNpc` với người vừa bại trận/đang chạy trốn không.
- Khôi phục dữ liệu trên save thật của bạn.
