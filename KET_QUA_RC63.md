# KẾT QUẢ RC63 — Hiện thân linh thú không bị "bế quan" chặn Kết giao / đồng hành

## Lỗi (save Krim, kiếp 30, năm 1703)
Cửu Vĩ Thiên Hồ (hiện thân `npc.van_kiep_tien_tai_thien_ho_nu.2`): hảo cảm 92, quen 5 năm, cùng nơi, không còn giữ chức Vạn Bảo Các — đủ điều kiện, nhưng Kết giao báo "Người này đang không tiện gặp" và Rủ đồng hành báo busy.

## Nguyên nhân (luật của game)
Game xếp lịch bận NPC theo cửa sổ 3 năm: băm FNV-1a chuỗi `seed|busy|retreat|<id NPC>|<năm/3>`; dưới 0,15 là **bế quan**, NPC cảnh giới ≥ Trúc Cơ. Vì chỉ vài ký tự cuối thay đổi, các cửa sổ liền nhau ra giá trị gần nhau. Với save này, hiện thân rơi vào bế quan **liên tục từ năm 1698 tới 1800**, nên chờ cũng không hết.

## Sửa
- Dùng `mod.patch('core/character/npc_busy', 'npcBusyReason')` (có trong `/mod/patchable.json` của 0.3.3): NPC là hiện thân của linh thú **còn trong túi người chơi** bỏ qua `be_quan` / `gap_nan`. Đi xa, ở quốc gia khác vẫn theo luật gốc. NPC thường không đổi.
- Tùy chọn mới `hien_than_khong_ban` (mặc định bật) để tắt nếu muốn luật gốc.
- Test `test_rc63_pet_busy.cjs` + toàn bộ bộ cũ: đạt. Đã giải mã save Krim để kiểm nguyên nhân; chưa chạy RC63 trong game thật.
