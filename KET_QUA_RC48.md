# KẾT QUẢ RC48 · Đa ngôn ngữ English / 简体中文

Mã: `2.0.0-beta.2-rc.48`. Không đổi ID mod, ID vật phẩm, namespace, schema save.

## Đã làm
- `integration/i18n.js.part` (lớp dịch) + `integration/i18n_data.json` (4.646 chuỗi giao diện + 392 trường nội dung × EN/ZH) + `integration/i18n_make_data.py`; `build.py` nhúng dữ liệu.
- Pha boot: `mod.addUiStrings` và `mod.addTranslation` cho `en`, `zh` (bọc try/catch, ghi nhật ký mod).
- Pha ready: bộ dịch DOM đọc `<html lang>`; theo dõi `document.body` và Shadow DOM của hub; dịch chữ, `placeholder`, `title`, `aria-label`, `alt`.
- Bảng **Bản dịch · Translation** (hub → Cài đặt): tìm, sửa từng câu, nhập/xuất JSON, xóa bản chỉnh. Kiểm tra giữ nguyên `{biến}`. Lưu `localStorage`, không vào save.
- Nhãn hub: "Giao diện RC44" → RC48.

## Đã thử (Chromium + mock game, KHÔNG phải game thật)
- `integration/test_rc48_i18n.py`: vi không đổi; hub en/zh dịch 17 mục; bảng Bản dịch lưu/nhập/xuất, bản chỉnh áp dụng sau tải lại; `registerBoot` gọi đúng API (392 trường nội dung × 2); mẫu có biến; bố cục 390×844 và 360×640.
- Hồi quy: test_rc37/38/39/40/41/43/47 UI, các test `.cjs` Node đều qua (test_rc39/40 đã sửa số bảng 11→12). `test_rc34_game`, `test_rc43_game` cần game thật nên không chạy.
- Kiểm tra độ phủ: ~98% chuỗi tiếng Việt trong mã khớp từ điển. Còn sót: vài nhãn chẩn đoán, vài câu ghép dài.

## Chưa thử / rủi ro
- Chưa chạy trong game thật và điện thoại thật: cần xác nhận game đặt `<html lang>` = en / zh khi đổi ngôn ngữ, và `addTranslation` chấp nhận đường dẫn tệp `mods/van_kiep_tien_tai/...` (suy ra từ bộ kit). Nếu `addTranslation` bỏ qua, bộ dịch DOM vẫn dịch chữ hiện trong giao diện mod.
- Dòng nhật ký do engine ghép không dịch được (hạn chế của game).
- Bản dịch do AI, chưa người bản ngữ đọc lại.
- Bộ dịch DOM quan sát cả `document.body`: chưa đo hiệu năng trong game thật (đã có bộ nhớ đệm và bỏ qua chữ không có dấu tiếng Việt).
