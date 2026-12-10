# Đánh giá gói bàn giao dịch của GPT và kế hoạch tích hợp

## Đánh giá
GPT không sửa mã (gói `RC46_source.zip` giống hệt RC46 của Claude), chỉ chuẩn bị nguồn dịch.

Đúng:
- Phạm vi nội dung: 21 YAML, 392 trường cần dịch, các template en/zh còn `# TODO` (chưa dịch).
- Dùng cơ chế dịch chính thức của game, không dịch AI lúc chạy, không làm menu ngôn ngữ riêng.

Cần sửa:
1. **Mã ngôn ngữ**: tiếng Trung chính thức của game là `zh` (tài liệu `docs/api/translation.md`: ngôn ngữ chính thức `vi` / `zh` / `en`). `cn` chỉ là mã của một *mod ngôn ngữ tự tạo* (bộ dịch `lang_cn`, fallback `zh`). Mod sẽ đăng ký bản dịch cho `en` và `zh`.
2. **Danh sách 699 "ứng viên UI" không dùng được**: đó là đếm chuỗi con khớp trong `main.js` (ví dụ `"."` xuất hiện 31.234 lần, `", "` 7.642 lần), không phải chuỗi giao diện. Thay hàng loạt theo danh sách này sẽ phá mã.
3. **Ước lượng thiếu**: phần giao diện JS có khoảng 4.646 câu tiếng Việt người chơi thấy (trích bằng cây cú pháp JS, đã bỏ khóa so sánh, khóa object, chỉ số…), khoảng 212.000 ký tự, chỉ 133 câu trùng nguyên văn với bản dịch chính thức của game.

## Cơ chế dịch của game 0.3.2 (đã đọc tài liệu chính thức)
- Nội dung: `mod.addTranslation(lang, { '<đường dẫn tệp>': { id: { 'đường.field': 'chữ' } } })` ở pha boot, hoặc tệp `i18n/<lang>/…yaml` trong gói.
- Chữ giao diện: `mod.addUiStrings(lang, { 'câu Việt': 'bản dịch' })`, khóa là câu tiếng Việt, biến giữ dạng `{tên}`.
- Đổi ngôn ngữ ở Cấu hình → Chung → Ngôn ngữ thì **trang tải lại**, nên mod chỉ cần đọc ngôn ngữ lúc khởi động, không cần theo dõi thay đổi. Thử nhanh bằng `?lang=en` / `?lang=zh` trên địa chỉ.
- Mod ngôn ngữ của người khác (ví dụ `cn`, `ru`) vẫn dịch đè được chữ của Tiên Duyên nếu Tiên Duyên đi qua `addUiStrings`/`t()`.

## Về "tự động dịch" (dịch máy lúc chạy)
Không khuyến nghị bật mặc định: cần mạng, chậm trên điện thoại, dịch sai thuật ngữ tu tiên, và game đã có cơ chế bản dịch tĩnh. Hướng chọn: dịch một lần bằng GPT/Gemini theo gói này, kiểm tra bằng script, rồi đóng vào mod.

## Kế hoạch tích hợp (Claude làm sau khi có bản dịch)
1. Nội dung: `build.py` nhúng bản dịch vào `main.js` và gọi `mod.addTranslation('en'|'zh', …)` ở pha boot.
2. Giao diện: hàm `T(câu, biến)`:
   - Lấy ngôn ngữ từ API ngôn ngữ của game nếu có (`tt.src['i18n/index']`); không có thì đọc `<html lang>` do game đặt; mặc định `vi`.
   - Đăng ký từ điển bằng `mod.addUiStrings`.
   - Bọc dần các chuỗi trong `integration/*.js.part`, theo thứ tự: Trung tâm Tiên Duyên và các bảng chính → thông báo/toast → mô tả dài → nhật ký kỹ thuật.
3. Test tự động:
   - Mọi câu được bọc đều có trong từ điển.
   - `{biến}` khớp.
   - Bố cục Chrome bằng tiếng Anh/Trung ở cỡ điện thoại (chữ tiếng Anh dài hơn).
   - Giao diện không vỡ khi thiếu bản dịch (hiện tiếng Việt).

### Cần thử trong game thật
- Khóa đường dẫn cho nội dung của mod trong `addTranslation`: bộ dịch xuất ra `mods/van_kiep_tien_tai/items/….yaml`.
- `tt.src['i18n/index']` có mở cho mod không.
- Độ dài chữ tiếng Anh trên điện thoại.

## Ghi chú bảng dữ liệu 0.3.2
88 ID "biến mất" so với bảng 0.3.1 đều là ID của chính Tiên Duyên (bảng 0.3.1 được xuất khi mod đang bật). Không có ID gốc nào của game mà mod đang dùng bị xóa ở 0.3.2.
