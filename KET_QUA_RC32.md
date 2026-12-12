# Bật/tắt mod phụ · RC32 BETA

Tiếp nối RC31 trên Vạn Kiếp Tu Tiên 0.3.1, API 1, bản web index-CLJQ2RFO.js. Đã đối chiếu nhãn và cách nhóm điều khiển trong Trợ lý Vạn Kiếp 8.42.3 và Vạn Kiếp Tu Tiên Tool · Trợ Lý 8.7.0. Đa Duyên Đạo Lữ 1.2.0 và Vạn Bảo Các 3.5.8 là tài liệu tham khảo.

## Cách dùng

Mở Mod → Bật/tắt mod phụ, hoặc bấm Bật/tắt mod phụ ngay trên bốn thẻ đầu bảng Tiên Tài. Đổi một hoặc cả hai công tắc rồi bấm Áp dụng và tải lại. Nút Mở bảng truy cập phần đang hoạt động. Đóng bảng trước khi áp dụng để bỏ lựa chọn nháp. Khi từ RC31 lên, cài RC32 đè cùng ID và tải lại. Hai bản Tà Mạch và Khai Tông rời vẫn cần tắt. Muốn quay về giao diện cũ, cài lại RC31 và tải lại.

## Tệp thay đổi

- mod.yaml, main.js và integration/build.py cập nhật phiên bản, thêm lối tắt trong bảng chính và cho bốn thẻ tự xếp theo chiều rộng thực của bảng. Ba snapshot nguồn giữ nguyên.
- integration/compose.js.part đăng ký cùng ID bảng mod_phu với tiêu đề mới. integration/module_menu.js.part dựng bảng, giữ lựa chọn nháp trong bộ nhớ và ghi hai cờ vào tùy chọn chung của game khi bấm áp dụng. Tên khóa và cấu trúc tu-tien:mods được đối chiếu trong game/mod/settings của mod mẫu 0.3.1. Mỗi lần áp dụng đọc lại tùy chọn mới nhất, chỉ thay các công tắc người chơi vừa đổi. Nếu flushSave báo lỗi, thao tác dừng trước khi ghi tùy chọn.
- integration/test_menu.cjs kiểm trường hợp cấu hình hỏng, lối vào cấu hình gốc và lỗi khi lưu. DOC_TRUOC_KHI_TIEP_TUC.md lưu mốc cho chat sau.

## Kiểm tra và phần còn mở

Đã kiểm cú pháp, chạy lại integration/test.cjs cho bốn tổ hợp bật/tắt, chạy integration/test_menu.cjs với Playwright và Chromium. Đã thử lối vào trong Tiên Tài, mở từ nút Mod, bàn phím, đổi rồi hoàn tác, lưu cùng cấu hình gốc, tải lại, đóng/mở Khai Tông trên bản game chạy bằng Chromium cô lập. Đối chiếu NPC, Gia Phả, liên kết linh thú, lãnh địa, các tùy chọn của mod khác trên bản sao save kiếp 36. Bốn nhãn thẻ Tiên Tài hiện trọn ở chiều rộng 363 px. Bản này giữ nguyên ID, tranh, nội dung và bộ xử lý lối chơi của RC31.

Chưa thử điện thoại vật lý hoặc cài chung cả bốn mod tham khảo. Vẫn cần chơi dài qua chuyển kiếp khi có Dịch Ước hay công vụ. Khi game thay đổi kho tùy chọn, kiểm lại với mod mẫu trước khi nâng phiên bản và dùng nút Cấu hình Mods của game nếu cần.
