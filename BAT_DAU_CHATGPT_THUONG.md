**Bản hiện tại RC44 BETA. Đọc BAN_GIAO_SANG_CHAT_MOI_RC44.md trước.**

# Tiếp tục Tiên Duyên RC41 trong ChatGPT thường · 02/12/2026

## Tin nhắn để bắt đầu chat mới

> Tôi gửi gói Tiên Duyên RC41 Hotfix đang phát triển. Hãy đọc BAT_DAU_CHATGPT_THUONG.md và BAN_GIAO_SANG_CHAT_MOI_RC41.md. Dùng đúng RC41 và các ghi chú kiểm chứng ngày 02/12. Tôi muốn hoàn thiện tính năng trước. Khi tôi giao tính năng tiếp theo, hãy làm từng phần nhỏ và giữ ID, save, tranh hiện tại. Tôi sẽ yêu cầu tối ưu sau.

RC41 có ID `van_kiep_tien_tai`, phiên bản `2.0.0-beta.2-rc.41`. ZIP bàn giao chỉ bổ sung tài liệu này vào gói người dùng gửi. ZIP nguồn RC41 có SHA-256 `f08ec769f380c48dd7eeca13b831f9ce8e1b1289bcd6db9174044e61f89025ff`. Gói tự chứa mã nguồn, tài nguyên hiện hành và kiểm thử. Người đang chạy RC41 có thể tiếp tục chơi bằng bản đang cài.

## Bản cập nhật RC44\n\nĐọc `BAN_GIAO_SANG_CHAT_MOI_RC44.md` để xem thay đổi QR ủng hộ và biểu trưng menu.\n\n## Kết quả kiểm ngày 02/12

Game công khai sử dụng `index--pYr86n_.js`, SHA-256 `7c998a8dbb4e03774291689a2ea0573a456cd66b7216e94b23d0c0c4ec0370d7`. Mẫu người dùng gửi trùng từng byte với `/mod/template.zip` từ website. Game báo 0.3.1, API 1. Dùng Chromium với hồ sơ trống và bản sao cục bộ lấy tài nguyên từ website, qua màn Cài mod và tải lại sau mỗi lần. Không nhập save cá nhân.

| Lần kiểm | Kết quả thực đo |
|---|---|
| Hồ sơ sạch, trước cài | 0/66 ID của Tiên Duyên hiện diện, đúng như dự kiến |
| Cài RC41 | 66/66 ID có trong registry của game, hub khởi tạo |
| Cài thêm Trợ Lý 8.15.2 | 66/66, hub khởi tạo |
| Cài thêm Đa Năng 4.22.1, giữ cả ba | 66/66, hub khởi tạo, không ghi nhận pageerror khi nạp |

Ở lần thử đầu, bảng Trợ Lý đang mở che nút xác nhận **Cài** của game. Bấm **✕ Thu gọn** trên bảng Trợ Lý rồi cài tiếp đã thành công. Có đủ ID trong registry xác nhận phần nội dung được nạp ở lần thử này. Nếu người chơi thấy **0/66**, cần phân biệt số đếm trong bảng chẩn đoán, registry và túi đồ. Ghi phiên bản game, thứ tự mod, ảnh bảng và Nhật ký Mods trước khi sửa. Chưa xác minh bốn đường Song Tu trên một save đang chơi cùng cả ba mod hoặc toàn bộ giao diện trên điện thoại thật.

**Bảng CSV dùng để kiểm.** ZIP bảng 0.3.1 người dùng gửi đã chứa các ID của Tiên Duyên. Validator báo 126 ID trùng khi dùng bảng này làm dữ liệu gốc. Từ hồ sơ game sạch, chọn **Mods → Làm mod → Tải bảng dữ liệu**, giải nén rồi chạy `python3 integration/kiem_tinh_noi_dung.py <thư-mục-CSV>`. Kết quả kiểm với bảng sạch là **126 mục, 0 lỗi, 0 cảnh báo**. Không đổi ID hoặc thêm overrides vì kết quả từ bảng đã trộn mod.

**Kiểm độc lập trong gói.** Dựng lại bằng `python3 integration/build.py` cho main.js trùng byte bản gốc, đạt `node --check main.js`. Các bộ Node test.cjs, test_rc34, test_rc35, test_rc36, test_rc37, test_treasury_rc34 đạt. Test_rc38 đạt phần nội dung chính, bỏ qua đối chiếu 23 ID trong gói compat rời vì lần này không có gói đó. Test_rc41_ui.py đạt trong Chromium với game giả lập. Kết quả các lượt cũ nằm trong KET_QUA_RC41.md.

## Tính năng tham khảo từ Chân Dung NPC & Yêu Tộc

Đã đọc mod.yaml và main.js. Tên ZIP ghi v10.2, manifest khai phiên bản 10.1.0. Người dùng chỉ muốn tham khảo tính năng và thích giữ tranh của Tiên Duyên. Các ý sau là lựa chọn cho chat tiếp theo, chưa được triển khai.

1. **Tìm người để gắn ảnh.** Mod tham khảo có ô nhập tên, bộ chọn ưu tiên Đạo Lữ, sư phụ, bằng hữu rồi xếp theo hảo cảm. RC41 đã có bảng Ảnh riêng cho NPC và Ngự Linh, có tải ảnh, đọc lại và khôi phục mặc định. Nếu chọn phát triển, chỉ cần thêm tìm kiếm và nhãn quan hệ vào bộ chọn hiện có. Khi trùng tên, hiện thêm thông tin phân biệt và dùng ID để lưu lựa chọn.
2. **Kho ảnh riêng theo nhóm.** Người dùng có thể chọn nhiều tệp từ máy cho một nhóm, xem danh sách và bỏ từng tệp. Ý tưởng cho Tiên Duyên là dùng tranh người chơi tự cung cấp, ưu tiên tranh gắn đích danh. Với tranh tương tác, phải khớp loài, dạng và hành động. Đừng ghép ngẫu nhiên tranh Ôm vào Gối đùi.
3. **Giữ cùng một lựa chọn qua nhiều màn hình.** Mod tham khảo dùng tên NPC và tên tệp gốc làm khóa chọn ổn định. RC41 đã dùng khóa loại + ID cho ảnh riêng trong IndexedDB. Nếu mở rộng sang nhiều kiếp, hãy thử hai NPC cùng tên và trường hợp ID lặp giữa hai save trước khi quyết định thay khóa. Giữ khả năng đọc các bản ghi ảnh cũ.
4. **Công tắc hiển thị độc lập.** Mod có công tắc cho thay mặt NPC, hiệu ứng hướng tu, Yêu tộc và biến thể. Chỉ cân nhắc công tắc ứng với tính năng người dùng thật sự chọn. Mã tham khảo dò văn bản và quét DOM toàn trang. Nhận diện sai người là rủi ro nếu lấy tên làm định danh. RC41 đã có tùy chọn thay ảnh Hóa Hình trong cửa sổ Ngự Linh gốc; cần kiểm xung đột trước khi mở phạm vi ra Nhân Mạch gốc.

## Mở đúng mã khi có việc mới

- `integration/base.js.part` chứa nhận diện loài, nhãn Hóa Hình và tác vụ linh thú. `integration/rc36_custom_art.js.part` chứa bảng ảnh riêng và IndexedDB.
- `integration/rc39_hub.js.part` điều khiển trung tâm RC41, cuộn và nút nổi. `integration/compose.js.part` định tuyến action, gồm bốn action Song Tu đóng trung tâm trước khi gọi game. Sửa ở nguồn rồi dựng lại main.js.
- Đọc BAT_DAU_RC41.md cho cách thử bốn lỗi RC41, HUONG_DAN_ANH_RIENG_RC36.md cho ảnh cá nhân và tài liệu RC38 khi liên quan Ẩm Thực. Giữ gói compat rời nếu save đang dùng. Không cần đưa save cá nhân vào ZIP bàn giao.

Game và mod mẫu có thể cập nhật giữa hai lượt chat. Lưu lại bundle, bản mod, dữ liệu thử, bước tái hiện, kết quả và phần còn hở vào tệp bàn giao sau mỗi lần thay đổi.
