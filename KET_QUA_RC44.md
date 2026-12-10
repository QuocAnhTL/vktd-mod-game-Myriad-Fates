# Kết quả kiểm RC44 (06/12/2026)

Nền: gói `tien_duyen_rc44_claude_handoff.zip` trong `nguồn_mod_game.rar`. Không đổi mod ID, ID vật phẩm, content, schema save hay tính năng; chỉ sửa test và tài liệu.

## Đã kiểm thật
- `python3 integration/build.py` dựng lại `main.js` **trùng từng byte** với bản đóng gói; `node --check main.js` đạt.
- Kiểm tĩnh nội dung (`integration/kiem_tinh_noi_dung.py`, đối chiếu bảng game 0.3.1): 126 mục, 0 lỗi, 0 cảnh báo.
- 8 bộ Node đạt: `test`, `test_rc34`, `test_rc35`, `test_rc36`, `test_rc37`, `test_rc38` (kèm gói compat Ẩm Thực rời qua `VKT_COMPAT_DIR`, 23 ID cũ giữ nguyên), `test_treasury_rc34`, `test_rc42_ta_mach_npc`.
- RC44 giữ đủ các sửa lỗi RC42: `jobIsMine`, cờ giữ việc ghi ID gói mẹ + nhãn `Dịch ước Tà Mạch` (cờ cũ ID mod con vẫn nhận ra và tự di trú), Dịch Ước cưỡng ép không cần hảo cảm (`coercionGap`), giữ người trước rồi mới trừ phí.
- `main.js` không có `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `eval`, `new Function`. Mục Ủng hộ là `details` đóng mặc định; ảnh QR chỉ gắn khi người chơi mở.

## Đã sửa trong lượt này
- `test_rc35/36/38.cjs` khóa cứng `rc.43` nên hỏng ngay khi lên RC44 (lỗi lặp lại mỗi lần nâng bản). Đổi sang `rc\.\d+`, không phải sửa nữa ở các bản sau.

## Chưa kiểm (không giả vờ đã kiểm)
- Test giao diện Playwright (`test_rc37_ui`, `test_rc38_war_ui`, `test_rc39_ui`, `test_rc40_ui`, `test_rc41_ui`, `test_rc43_ui`, `test_ui_smoke`) và `test_rc43_game.cjs`/`test_rc34_game.cjs`: môi trường này không có Chromium nên không chạy. Mới tin kết quả RC43 do phiên trước ghi.
- Không cài vào game thật, không thử trên save. Không xác minh được website game hiện tại.
- Dòng "việc đặt QR đã được xin phép Ad" trong mục Ủng hộ là lời khai của chủ mod; mình không kiểm chứng được.

## Lưu ý về nguồn trong RAR
- `mod_cua_claude.zip` (v1.3.1) và `van_kiep_tien_tai_mod_1.6.0.zip` là bản cũ độc lập **cùng ID `van_kiep_tien_tai`**: cài vào sẽ thay mất RC44. Chỉ để tham khảo lịch sử, không cài.
- `lang_vn/eng/cn.zip` là bộ khung dịch của game 0.3.1: 0 câu đã dịch, toàn bộ `# TODO`, và chỉ chứa chữ của game gốc, không có chữ của Tiên Duyên. Cài nguyên trạng không có tác dụng dịch.
- `main.js` có 222 chỗ dẫn ảnh Hóa Hình từ `res.cloudinary.com`: phụ thuộc mạng và dịch vụ ngoài; nếu Cloudinary đổi/xóa ảnh thì tranh mất. Cân nhắc đưa vào `ui/` về sau.
