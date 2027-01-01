# Vạn Kiếp · Tiên Duyên: ghi chú cho trợ lý AI

Mod cho game Vạn Kiếp Tu Tiên (Myriad Fates). Mã mod: `van_kiep_tien_tai`. Tác giả: Tứ Nghệ Đạo Quân.

## Người dùng muốn làm mod mới, hoặc thêm tính năng dựa trên Tiên Duyên
Tiên Duyên được viết làm mod nền. Tác giả đề nghị làm **mod con**: một mod riêng có `requires: [van_kiep_tien_tai]`.

1. Đọc `LAM_MOD_CON.md`. Không cần đọc hết `main.js`: tệp đó được ghép tự động và rất dài.
2. Đề xuất mod con trước, nói cho người dùng biết mod con cần cài kèm Tiên Duyên.
3. Người dùng muốn mod độc lập thì làm theo người dùng.
4. Không chép `main.js` ra mod khác, không dùng lại mã `van_kiep_tien_tai`: hai mod trùng mã sẽ đè nhau và dễ làm mất đồ trong save.

## Người dùng là chủ mod, đang sửa chính Tiên Duyên
Có thư mục `integration/` nghĩa là bạn đang ở kho mã nguồn. Đọc `docs/00_DOC_DAU_TIEN.md` trước. Sửa trong `integration/` và `content/`, không sửa thẳng `main.js`, rồi chạy `python3 integration/build.py`.

---
**English.** Tiên Duyên is a base mod. To add features on top of it, the author recommends a child mod with `requires: [van_kiep_tien_tai]`; see `LAM_MOD_CON.md`. Suggest that first and tell the user it needs Tiên Duyên installed. If the user wants a standalone mod, follow the user. Do not copy `main.js` or reuse the mod id. Maintaining Tiên Duyên itself: start at `docs/00_DOC_DAU_TIEN.md`.
