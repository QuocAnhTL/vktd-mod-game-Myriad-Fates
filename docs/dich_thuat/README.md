# Bản dịch Tiên Duyên RC47 → English / 简体中文

**Trạng thái: ĐÃ DỊCH ĐỦ 100% (4.905/4.905 mục × 2 ngôn ngữ). Từ RC48 ĐÃ nối vào mod (`integration/i18n.js.part`); CHƯA thử trong game thật.** Sau khi sửa bản dịch: `python3 integration/i18n_make_data.py` rồi `python3 integration/build.py`.

| Phần | Thư mục | Số mục | Trạng thái |
|---|---|---|---|
| Nội dung (tên/mô tả vật phẩm, đan phương, linh thú) | `1_noi_dung/` | 392 | xong EN+ZH |
| Giao diện (nút, nhãn, thông báo) | `2_giao_dien/` | 3.852 | xong EN+ZH |
| Mô tả/truyện dài | `3_mo_ta_dai/` | 470 | xong EN+ZH |
| Nhật ký kỹ thuật | `4_ky_thuat_tuy_chon/` | 191 | xong EN+ZH (có thể bỏ qua khi tích hợp) |
| Đã có bản dịch chính thức của game | `co_san/` | 133 | không cần dịch |

Kết quả cuối: `ket_qua/ban_dich_en.json`, `ket_qua/ban_dich_zh.json` (khóa `k` → bản dịch; gồm 4.905 mục của mod + 133 mục chính thức). Bản gốc theo từng lô nằm ở `tra_ve/<lô>.<en|zh>.json`.

## Ai dịch, chất lượng thế nào
- Toàn bộ do Claude dịch (AI), có chạy script kiểm tra: **0 lỗi** (đủ khóa, đúng `{biến}`, thẻ HTML, `\n`), 88 cảnh báo nhẹ (chủ yếu tên riêng `Bình Yên`, tiền tố nhật ký `[Tiên Duyên …]`).
- Thuật ngữ thống nhất theo `thuat_ngu_chot.md`. Ba chỉ số **Căn cốt / Thần thức / Thân pháp** lấy theo bản dịch chính thức của game (Constitution / Divine Sense / Agility; 根骨 / 神识 / 身法).
- Đây là bản dịch AI, **chưa có người bản ngữ đọc lại**. Phần truyện/lời thoại (`3_mo_ta_dai`) nên được người bản ngữ đọc nếu có điều kiện.
- Quy ước zh: không giữ khoảng trắng đầu/cuối của đoạn gốc (tiếng Trung không cần). Quy ước en: giữ nguyên khoảng trắng đầu/cuối, vì đoạn có thể được ghép trong mã.

## Cách kiểm tra lại
```
cd docs/dich_thuat
python3 -I kiem_tra_ban_dich.py     # → bao_cao_kiem_tra.md + ket_qua/*.json
```
LỖI phải sửa; cảnh báo chỉ để xem. Bảng thuật ngữ dùng để kiểm: `thuat_ngu_chot.json` (`en_ok`/`zh_ok` là các dạng chấp nhận được).

## Cách sửa/dịch thêm
- Xem một lô: `python3 _cong_cu/xem.py 3_mo_ta_dai mt_01 0 20`
- Nạp bản dịch (mỗi dòng `k¦en¦zh`, hoặc dùng TAB): `python3 _cong_cu/nap3.py mt_01 <<'EOF' … EOF`
  - Một mục = một dòng; `\n` viết đúng hai ký tự `\n`; giữ `{biến}`, thẻ HTML, `&amp;`.
- Muốn nhờ GPT/Gemini dịch thêm ngôn ngữ khác: dán `HUONG_DAN_CHO_AI.md`, gửi từng lô, lưu vào `tra_ve/`. (Trường `thuat_ngu` trong từng lô là gợi ý tự động cũ, nhiều mục nhiễu; **`thuat_ngu_chot.md` mới là chuẩn**.)

## Còn phải làm để dùng được trong game (RC48)
Xem `../00_DOC_DAU_TIEN.md`, mục "Việc tiếp theo". Tóm tắt: viết hàm `T()` bọc các câu tiếng Việt trong mã, nạp qua `mod.addUiStrings` / `mod.addTranslation`, thêm chỗ cho người chơi tự thay/nhập bản dịch, rồi thử `?lang=en` và `?lang=zh` (cả bố cục điện thoại).

## Lưu ý kỹ thuật
- Câu gốc ghép bằng nhiều đoạn trong mã (fragment): khóa `k` có thể là một đoạn không trọn câu (ví dụ `u4270`, `u4476`). Dịch theo vị trí đoạn; đừng gộp.
- Một số bản dịch chỉ là hằng đường dẫn/tên API (ví dụ `u0106–u0109`) giữ nguyên Latin.
- Mục trùng câu gốc đã được gán cùng một bản dịch.
