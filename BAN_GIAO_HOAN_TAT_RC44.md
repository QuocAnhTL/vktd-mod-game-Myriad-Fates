# Bàn giao hoàn tất · Vạn Kiếp · Tiên Duyên RC44 Beta

**Mod ID:** `van_kiep_tien_tai` · **version:** `2.0.0-beta.2-rc.44` · save schema không đổi từ RC37.
Đọc theo thứ tự: tệp này → `KET_QUA_RC44.md` → `BAN_GIAO_CHO_CLAUDE_RC44.md` → `BAN_GIAO_SANG_CHAT_MOI_RC43.md`. Các tệp `KET_QUA_*`, `BAT_DAU_*` cũ là lịch sử.

## Trạng thái
Đã dựng lại trùng byte, kiểm cú pháp, kiểm tĩnh 126 mục (0 lỗi) và 8 bộ Node đạt. **Chưa chạy** các test Chromium và chưa thử game thật; chi tiết ở `KET_QUA_RC44.md`.

## Quy tắc (giữ từ các bàn giao trước)
- Sửa nguồn `integration/*.js.part` rồi `python3 integration/build.py`; không sửa tay `main.js`.
- Không đổi mod ID, namespace dữ liệu, ID vật phẩm/NPC, action giao dịch, schema save. Không đưa save cá nhân vào ZIP.
- Không giữ đoạn cảnh báo ủng hộ ở dạng rút gọn; không thay QR/tài khoản khi chưa được chủ mod yêu cầu.
- Không cài bản 1.3.1/1.6.0 cũ (cùng ID, sẽ thay RC44). Bộ khung `lang_*` chưa dịch gì.

## Việc còn mở (theo ưu tiên đề xuất)
1. **Chạy test Chromium** ở máy có Chromium: `python3 integration/test_rc43_ui.py` (và RC40/41), `node integration/test_rc43_game.cjs "$GAME_URL" "$MOD_ZIP" "$SAVE_COPY"` trên **bản sao** save. Đây là bước xác nhận còn thiếu của RC44.
2. **Cờ giữ việc của Khai Tông** (cùng lỗi Tà Mạch đã sửa ở RC42): `khai_tong.js.part` ghi cờ `modJob` bằng `ID` mod con nên game coi là không hiệu lực. Chỗ cần đổi: dòng 581–582, 595, 602–603 (`officialActive`/`roleActive`/điều kiện giao), 938–944, 998–1014, 1027–1045 (giải nhiệm/thay người), 1006 và 1035 (`reserveNpc`). Làm theo mẫu `jobIsMine` + `jobOwner` trong `compose.js.part`/`ta_mach.js.part`, thêm nhãn riêng để phân biệt với Tà Mạch (cả hai sẽ dùng ID gói mẹ), có di trú cờ cũ và test ca cờ cũ.
3. **NPC Hóa Hình khi tắt/bật gói mẹ** và **tăng hảo cảm/kết Đạo Lữ nhanh** (xem `BAN_GIAO_SANG_CHAT_MOI_RC43.md`). Tài liệu game 0.3.1 không có lệnh chính thức để cộng hảo cảm trực tiếp; hướng an toàn là mở hộp tặng quà/sự kiện quan hệ của game cho đúng NPC liên kết. Thử trên bản sao save, giữ ID NPC, Đạo Lữ, con cái, Gia Phả.
4. **Đa ngôn ngữ**: các khung `lang_*` chỉ có chữ game gốc; chữ của Tiên Duyên chưa có bản dịch.
5. **Tranh Hóa Hình từ Cloudinary** (222 dẫn): cân nhắc đưa vào gói.
6. Phần mở rộng tông môn còn chờ API: ghế Thiếu chủ, kết minh hai thế lực, bắt giam sau giao chiến; Ly Long chưa xong phần Ngự Thú.

## Tin nhắn mở chat mới
> Đọc `BAN_GIAO_HOAN_TAT_RC44.md` và `KET_QUA_RC44.md` trước, rồi làm việc trên đúng ZIP RC44. Giữ mod ID, ID, schema save. Sửa nguồn trong `integration/`, dựng lại, kiểm `node --check main.js`, chạy các bộ Node liên quan và ghi rõ phần chưa chạy (đặc biệt test Chromium). Việc đầu tiên tôi muốn: <điền yêu cầu>.

## Lệnh
```sh
python3 integration/build.py && node --check main.js
python3 integration/kiem_tinh_noi_dung.py <thư mục bảng game 0.3.1 đã giải nén>
for t in test test_rc34 test_rc35 test_rc36 test_rc37 test_rc38 test_treasury_rc34 test_rc42_ta_mach_npc; do node integration/$t.cjs; done
# test_rc38 cần giải nén gói compat Ẩm Thực rời và đặt VKT_COMPAT_DIR=<thư mục đó>, nếu không sẽ báo bỏ qua phần compat.
```
