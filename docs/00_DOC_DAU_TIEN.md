# Đọc đầu tiên · Vạn Kiếp · Tiên Duyên (mod `van_kiep_tien_tai`)

Bản hiện tại: **RC108** (02/01/2027, game 0.3.7f), xem `KET_QUA_RC108.md`, `KET_QUA_RC107.md`, `KET_QUA_RC106.md`, `KET_QUA_RC105.md`, `KET_QUA_RC104.md`, `KET_QUA_RC103.md`, `KET_QUA_RC102.md`, `KET_QUA_RC101.md` và `KET_QUA_RC100.md`. **Trước khi sửa mã, đọc `docs/phat_trien/GAME_THAT_LUU_Y.md`**: những chỗ game thật khác khung giả lập. Phần dưới viết từ RC50, giữ lại cho quy tắc làm việc và lịch sử.

## 1. Trạng thái
- Mã: **RC50** (`mod.yaml` = `2.0.0-beta.2-rc.50`). RC50: bảng Tàng Phương Các (đổi đan phương bằng linh thạch), nút Ngự Linh thu gọn trên điện thoại và tự ẩn khi hộp thoại game che; xem `KET_QUA_RC50.md`. Mã nguồn có trên GitHub `QuocAnhTL/vktd-mod-game-Myriad-Fates`. RC49 so với RC48: gỡ Phi Thăng (giữ khai báo 3 cảnh giới không giao diện cho save cũ), thêm Ban linh thiện (Tà Mạch) và tab Tặng NPC (Bếp Linh), hub nhớ mục đang xem, bộ dịch nhanh hơn; xem `KET_QUA_RC49.md`. So với RC47: **thêm lớp dịch English / 简体中文** (không đổi ID, save, logic game).
- Cách hoạt động: `integration/i18n.js.part` + dữ liệu `integration/i18n_data.json` (sinh từ `docs/dich_thuat` bằng `integration/i18n_make_data.py`).
  - Nội dung (tên/mô tả vật phẩm, linh thú, công thức): `mod.addTranslation` + `mod.addUiStrings` ở pha boot.
  - Giao diện do mod tự vẽ (hub, bảng, thông báo): bộ dịch DOM theo `<html lang>` của game (en / zh*; vi = không chạy gì). Khớp đúng câu → khớp mẫu có `{biến}` → thay mảnh → từ ngắn cho câu ghép.
  - Người chơi tự chỉnh: bảng **Bản dịch · Translation** trong hub (tìm, sửa, nhập/xuất JSON); lưu ở `localStorage` khóa `vkt-tien-duyen:i18n-override:v1`, không vào save; cần tải lại trang để áp dụng.
- Thử bằng Chromium + mock game (`integration/test_rc48_i18n.py`): PASS. **Chưa thử trong game thật / điện thoại thật** (xem `KET_QUA_RC48.md`).
- Bản dịch là của AI, chưa có người bản ngữ đọc lại. Khoảng 2% chuỗi (nhãn chẩn đoán, vài câu ghép) vẫn có thể còn tiếng Việt.
- RC47 sửa: modifier `breakthroughChance` trước khi sẵn sàng; nút Ủng hộ đè menu.

## 2. Quy tắc làm việc (bắt buộc)
1. Không sửa trực tiếp `main.js`. Sửa nguồn `integration/*.js.part`, rồi `python3 integration/build.py` và `node --check main.js`.
2. Giữ nguyên ID mod `van_kiep_tien_tai`, ID vật phẩm, namespace, schema save. Không làm hỏng save cũ.
3. Không ghi "đã kiểm tra" nếu chưa chạy. Nói rõ phần nào chưa thử trong game thật.
4. Thay đổi phát triển lớn: **hỏi người dùng trước khi làm**.
5. Trả lời bằng tiếng Việt, ngắn gọn.
6. Game: "Vạn Kiếp Tu Tiên / Myriad Fates"; API 0.3.1→0.3.2. Bộ dịch chính thức (vi/zh/en) đã có trong `docs/dich_thuat/co_san/`.

## 3. Đọc theo thứ tự
| Tệp | Nội dung |
|---|---|
| `docs/phat_trien/PROMPT_PHAT_TRIEN_CONTENT.md` | Yêu cầu phát triển nội dung của chủ mod (Dịch Ước, Bệnh Kiều, Ngự Trù, Khai Tông…) |
| `docs/phat_trien/BAO_CAO_PHAN_TICH_RC48.md` | Đối chiếu yêu cầu với mã RC47 và API game 0.3.2; đề xuất A–D, đánh giá khả thi |
| `docs/phat_trien/THIET_KE_BENH_KIEU_GIAM_CAM_RC50.md` | Thiết kế Bệnh Kiều và lối chơi bị giam giữ (đề xuất, chờ xác nhận) |
| `docs/phat_trien/DANH_GIA_BAN_GIAO_GPT_VA_KE_HOACH.md` | Đánh giá gói bàn giao của GPT và kế hoạch dịch |
| `docs/dich_thuat/README.md` | Trạng thái bản dịch, cách kiểm tra/sửa |
| `docs/dich_thuat/thuat_ngu_chot.md` | Thuật ngữ chuẩn EN/ZH |
| `KET_QUA_RC50.md`, `KET_QUA_RC49.md`, `KET_QUA_RC48.md`, `KET_QUA_RC47.md`, `BAN_GIAO_*.md`, `HUONG_DAN_PHAT_HANH_CAP_NHAT_RC45.md` | Lịch sử bản dựng và cách phát hành cập nhật |

## 4. Câu hỏi đang chờ người dùng trả lời
1. **Bệnh Kiều**: làm bản dung hòa (có lựa chọn, kết cục nặng tắt mặc định) hay đúng như bản yêu cầu gốc?
2. Có chấp nhận dùng API **không ổn định** (`dieAt`, `startEncounter`, `mod.patch`) cho các cảnh nặng không? Nếu không, chỉ làm phần "Trực tiếp".
3. Thuật ngữ **Hóa Hình = Shapeshifting / 化形** (đã dùng trong bản dịch): giữ nguyên?
4. (Đã tích hợp bản dịch trong RC48.) Có cần người bản ngữ đọc lại phần truyện/lời thoại không?
5. **Bệnh Kiều / Giam Cầm**: xem 5 câu hỏi cuối `docs/phat_trien/THIET_KE_BENH_KIEU_GIAM_CAM_RC50.md` (chờ chủ mod). Hóa Hình = Shapeshifting: chủ mod đã nói để sau.
6. (Xong ở RC94) Đã xóa khai báo Luyện Hư, Hợp Thể, Đại Thừa. **Không khai cảnh giới trong mod này nữa**: trùng mã với mod khác là game báo lỗi; save vượt trần được game kéo về Hóa Thần Đại viên mãn.

## 5. Việc tiếp theo (đề xuất, chưa làm)
**Đa ngôn ngữ**: kiểm trong game thật (tên vật phẩm/linh thú có đổi nhờ `addTranslation` không; đường dẫn tệp `mods/van_kiep_tien_tai/...` đã đoán theo bộ kit, nếu sai thì bộ dịch DOM vẫn dịch tên hiển thị trong giao diện mod); bổ sung chuỗi còn sót; người bản ngữ đọc lại. Khi sửa bản dịch: sửa `docs/dich_thuat/tra_ve`, chạy `kiem_tra_ban_dich.py`, `python3 integration/i18n_make_data.py`, rồi `build.py`.

**Nội dung (sau khi người dùng trả lời mục 4)**
- Sửa cờ `modJob` ở Khai Tông (~12 chỗ dùng sai ID gốc).
- B1 Dịch Ước hai chiều; B2 Bệnh Kiều; B3 Ngự Trù/linh thiện/sở thích/yến tiệc; B4 Khai Tông (tính cách đệ tử). Chi tiết ở báo cáo RC48.
- Thử game thật và điện thoại; khóa ký cập nhật (`publicKey` hiện `null` trong `integration/update_config.json`); tự cài đặt cập nhật.

## 6. Lệnh thường dùng
```
python3 integration/i18n_make_data.py   # sau khi sửa bản dịch
python3 integration/build.py && node --check main.js
python3 -I integration/test_rc48_i18n.py [thư mục ảnh]
cd docs/dich_thuat && python3 -I kiem_tra_ban_dich.py
```
