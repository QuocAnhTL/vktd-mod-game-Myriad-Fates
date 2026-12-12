# KẾT QUẢ RC58 — Mời dùng linh thiện · Chuyển Linh Đan cho người phục dịch

## Mới
- **Mời dùng linh thiện** (Bếp Linh → tab Quà, và nút trên thẻ NPC của game): tiêu 1 món, hảo cảm cộng ngay `3 + 2×phẩm` (Cháo +7 … Vạn Linh Tiểu Yến +15), qua `setAffinity` của game.
  - Trần riêng mỗi NPC mỗi năm, tùy chọn `hao_year_cap`: 10 / 15 (mặc định) / 25 / Không giới hạn. Cộng dồn với trần quà và trò chuyện của game.
  - Không áp dụng cho kẻ thù / hiềm khích / tử thù, người chưa 16 tuổi, NPC đã mất. Chặn ở 100; chỉ tính phần thực cộng.
  - Lưu ở `modData.vkt_am_thuc.haoYear58`, tự dọn năm cũ; dữ liệu Bếp Linh cũ giữ nguyên.
- **Âm Dương Chuyển Linh Đan cho người phục dịch**: nút ngay trên thẻ NPC (khối Tà Mạch) khi còn dịch ước, có hộp xác nhận, gọi hành động gốc `npc_cho_uong_am_duong_chuyen_linh` (vốn đã dùng được với mọi NPC).
- Tùy chọn của Bếp Linh đọc trực tiếp (đổi trong Cài đặt có hiệu lực ngay).

## Không làm
- Cưỡng ép người phục dịch cầu tự: không thêm. Muốn có con với người phục dịch: Giải ước → tăng hảo cảm → kết Đạo Lữ → cầu tự / Nhân Yêu Đồng Sinh như bình thường.

## Kiểm thử
- `test_rc58.cjs` mới + toàn bộ bộ test cũ: đạt (mock). Chưa chạy trong game thật.
