# Kết quả RC46 — 2.0.0-beta.2-rc.46 (Điện Nghị Sự, giai đoạn 1)

Nền RC45. Không đổi mod ID, ID vật phẩm, content, schema save, dữ liệu `modData`. Thêm bảng **Điện Nghị Sự** (Trung tâm Tiên Duyên → Thế lực & Tà đạo), chỉ đọc và nhắc.

## Căn cứ (đọc từ `tu-tien.d.ts` 0.3.1)
- Game đã có hệ nghị sự cho Tông Chủ / Gia Chủ (`admin/council`, 121 việc trong `nghi_su.csv`). Việc **chưa xử đến cuối kỳ thì trưởng lão tự xử** (`onTermClose` → `autoResolveMatter`/`autoChoice`). Đây rất có thể là gốc phản ánh "Tông Chủ như bù nhìn", nên RC46 không dựng lại hệ nghị sự mà **nhắc, báo trước, dẫn người chơi tới đúng chỗ**.
- `readCtx()` trả **bản sao** của kiếp (structuredClone), nên gọi hàm lõi xem nghị sự không lọt vào save.

## Đã làm
- `integration/nghi_su.js.part` (mới): lõi `vktCouncil` + bảng `dien_nghi_su_rc46`.
  - Bảng, mỗi thế lực bạn đứng đầu (tông/gia tộc/tộc): ghế, tên, quy mô; cảnh báo khủng hoảng / hợp mưu / nhiếp chính; năm đóng kỳ và còn mấy năm; **việc đang chờ** (kèm việc gấp và hạn); việc đã xử trong kỳ, ghi rõ **bạn xử hay trưởng lão tự xử**.
  - **Xem trước tự xử**: với việc thường chưa xử, hiện trưởng lão sẽ chọn gì nếu bỏ lỡ (hàm lõi `autoChoice` trên bản sao), kèm chỉ số đổi và cảnh báo hảo cảm. Việc gấp chỉ báo hạn và "quá hạn sẽ tự xử".
  - **Nhắc**: mỗi nhịp năm, nếu kỳ đóng trong ≤1 năm và còn việc chưa xử, hoặc có việc gấp mới, hiện một thông báo ngắn (mỗi kỳ / mỗi việc gấp một lần). Đọc thẳng `run.admin`, không gọi hàm lõi, không ghi vào save (chống lặp lưu ở localStorage).
  - Chấm `● N` ở mục Điện Nghị Sự và dòng nhắc ở trang chủ Trung tâm khi có việc chờ.
  - **Tra lý do chưa mời được một người** (`inviteOffers`): gõ tên, lý do do chính game báo; mod không tự đoán.
- Không đổi hảo cảm, không gọi `chooseMatter`, không xử thay; việc xử vẫn ở màn quản lý của game.

## Kiểm thử
- Node/jsdom đạt: `test_rc46_nghi_su.cjs` (mới) + toàn bộ bộ cũ (`test`, `test_rc34`–`38`, `test_treasury_rc34`, `test_rc42_ta_mach_npc`, `test_rc45_update`, `test_rc45_ui_jsdom`) + kiểm tĩnh nội dung 126 mục (0 lỗi).
- Test RC46 chạy đường `boot` + `ready` thật của mod với game giả, kiểm: đếm việc chờ; nhắc đúng kỳ và không lặp; nhịp năm không đổi `run` và không gọi hàm lõi; bảng chạy trên bản sao; xem trước tự xử; việc gấp; cảnh báo; tra lý do mời; thiếu API không lỗi.
- Kiểm thử đột biến: bỏ chống nhắc lặp, dùng kiếp thật thay bản sao, bỏ xem trước → test lỗi đúng chỗ.

## Bổ sung: khai kho GitHub và điện thoại (cùng bản rc.46)
- `update_config.json` đã khai kho `QuocAnhTL/vktd-mod-game-Myriad-Fates` (nhánh `main`, `dist/latest.json`); `publicKey` vẫn `null` nên manifest hiện **không ký** (chỉ kiểm SHA-256). Công cụ `ky_manifest.cjs` có thêm `--khong-ky`.
- Kiểm thật từ máy chủ: `raw.githubusercontent.com` có CORS `*`, `content-length` đúng, phục vụ tệp 15 MB; `dist/latest.json` lúc kiểm trả 404 (chưa đăng). 404 nay hiện thông báo dễ hiểu và liên kết trang phát hành.
- Điện thoại: bố cục màn hình nhỏ cho bảng Cập nhật và Điện Nghị Sự; lưu sao lưu/gói qua `navigator.share` (rơi về tải liên kết nếu bị chặn; xử lý hủy), tải xong phải có **lần chạm mới** để lưu (vì `share` cần thao tác chạm), liên kết trực tiếp + sao chép liên kết + SHA-256, nút sao chép save khi không thấy tệp, cảnh báo dữ liệu di động, bỏ tự kiểm tra khi bật tiết kiệm dữ liệu, hướng dẫn cài riêng cho điện thoại.
- Test: `test_rc45_ui_jsdom.cjs` phủ máy tính + điện thoại (chia sẻ, hủy, bị chặn, không có share, dữ liệu di động, tiết kiệm dữ liệu); kiểm thử đột biến bắt được; kiểm đầu-cuối bằng `latest.json` và gói zip thật: rc.44→báo có bản mới, rc.46→bản mới nhất, hai gói khớp SHA-256.
- **Chưa thử trên điện thoại hay trong game thật**; `navigator.share` trong WebView của bản game tải về chưa kiểm chứng; cách cài ZIP trên điện thoại chỉ là hướng dẫn chung.

## Chưa làm / chưa kiểm
- **Chưa chạy trong game thật.** Hình dạng dữ liệu (`run.admin[key].council.matters`, `councilNext`, `role`) và tên module (`admin/view`, `admin/council`) suy từ `.d.ts`; nếu game đặt khác, bảng báo "chưa cho mod đọc dữ liệu quản lý" thay vì lỗi.
- **Xem trước chỉ là dự báo**: phiếu của trưởng lão có thể đổi đến lúc đóng kỳ, nên kết quả thật có thể khác.
- Chưa biết vụ **"bằng hữu giết người rồi bị trục xuất"** và **"con gái trộm đồ"** có đi qua nghị sự hay do chấp pháp đường tự xử. Nếu không qua nghị sự, mod chưa báo trước được.
- Chưa làm: sổ báo cáo tin bản môn, lớp ủy quyền / phê duyệt riêng của mod, tính năng mời lại người bị trục xuất (mới chỉ tra lý do). Giới hạn: game không có móc chính thức để chặn quyết định của NPC trước khi xảy ra.
- Thông báo dùng `mod.ui.toast` (có trong API) nhưng chưa thử hiển thị; chấm `●` và dòng nhắc ở Trung tâm chưa có test tự động (hub dùng Shadow DOM).
