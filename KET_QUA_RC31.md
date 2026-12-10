# Tiên Duyên RC31 BETA · Kiểm tra ngày 27/11/2026

## Nguồn và thay đổi

Bản cài dùng Tiên Duyên RC30, Tà Mạch 0.2.0 và Khai Tông Lập Thành 0.14.0. ID chính là `van_kiep_tien_tai`. Manifest đăng ký hai công tắc mặc định bật và khai báo xung đột với hai bản rời. Bảng “Tiên Duyên · Mod phụ” dẫn đến hai bảng con và cấu hình Mods.

`mod.yaml`, `main.js` và `integration/compose.js.part` chứa thay đổi tích hợp. Ba tệp snapshot trong `integration` khớp từng byte với ba nguồn đầu vào. Script `build.py` ghép lại entry. Hai phần con tiếp tục dùng khóa save và quyền sở hữu NPC cũ. 19 tệp nội dung và 43 ảnh cục bộ khớp từng byte với RC30. Runtime có 222 URL Cloudinary khác nhau. Tài liệu và bộ test nguồn được lưu trong `integration/tai_lieu_va_test_goc.zip`.

## Đối chiếu game

Trang chính ngày 27/11 phục vụ `/assets/index-CLJQ2RFO.js`, SHA-256 `b38e160c6432dd33251640641f9893d85b1f648e612606ad14d46acedec565eb`. Game tự báo 0.3.1 và API 1. Môi trường thử dùng Chromium mới, bản phân phối web lấy từ trang chính, chạy cục bộ để cô lập save. Hai ZIP tham khảo 0.3.1 đọc và kiểm CRC thành công.

So với bộ đối chiếu 0.3.0, bảng mới có thêm `chuong.csv` và `danh_hieu.csv`. Mod mẫu ghi nhận cơ duyên phá bình cảnh, đạo chướng, minigame, biến thể vật phẩm, móc sau khi dùng chiêu và hiển thị vật phẩm. Hai hằng QM_AUTO_LEVEL_SURE/HARD đã bỏ đều có 0 tham chiếu trong runtime RC31. Các API NPC, modAction và tick đang dùng vẫn có trong tài liệu mới. Chưa thay đổi luật chiến đấu, thưởng, Đạo Lữ hoặc Ngự thú Ly Long trong đợt gộp này.

## Kiểm thử đã đạt

- Kiểm cú pháp Node, một entry đăng ký và bốn cách kết hợp công tắc. Khi một phần tắt, số tick, modifier và action đã đăng ký giảm đúng theo phần đó. Kiểm riêng ghi dữ liệu Tà Mạch vào khóa cũ. Lệnh có thể chạy trong thư mục mod là `node --check main.js` và `node integration/test.cjs`.
- 24 script kiểm thử upstream, gồm 23 của Khai Tông và 1 của Tà Mạch.
- Nhập bản sao save kiếp 36 và mở hai bảng con. Thao tác hai công tắc trong màn Mods, tải lại giữa các lần thử. So sánh toàn bộ 260 hồ sơ NPC, Gia Phả và lãnh địa với dữ liệu trước thử. Bổ nhiệm rồi miễn nhiệm quản sự giữ NPC trong Nhân Mạch và dùng đúng ID chủ quản cũ.
- Game nhận 44 khuôn NPC của Tiên Duyên cùng toàn bộ ID vật phẩm, đan phương và mở khóa trong fixture. Với 14 trường hợp linh thú Hóa Hình bổ sung từ RC30, gọi action tạo hồ sơ hai lần vẫn chỉ có một NPC cho mỗi linh thú, đúng khuôn và giới tính. Cả 14 liên kết giữ đúng ID sau khi lưu và tải lại.

- Nâng cấp bằng giao diện game từ RC30 + Tà Mạch 0.2.0 + Khai Tông 0.14.0, với NPC đã nhận chức và nhân vật đã chọn đường. Sau khi tắt hai bản rời, cài RC31 và tải lại, toàn bộ NPC, Gia Phả, liên kết linh thú, tiến trình Tà Mạch và lãnh địa bằng dữ liệu trước khi đổi. Miễn nhiệm trong RC31 thành công với đúng NPC cũ.
- Ở khung hình cảm ứng mô phỏng 390 × 844, đã cài gói, mở được hai bảng con và tùy chọn Mods.

## Phần còn mở

Chưa thử trên điện thoại thật, chơi qua nhiều kiếp với công vụ hoặc Dịch Ước đang chạy, tải trực tuyến từng tranh, hoặc chạy cùng toàn bộ tổ hợp mod cộng đồng trên 0.3.1. Mô tả ý tưởng Tà Mạch trong ảnh Discord là đề xuất tương lai. Bản này giữ cơ chế từ 0.2.0.

Nếu phát hiện lỗi, ghi lại phiên bản game, hai công tắc, mod cài chung, thao tác, kết quả và khả năng tái hiện trên bản sao save. Giữ bản save xuất trước cập nhật để quay lại RC30. Đọc DOC_TRUOC_KHI_TIEP_TUC.md khi chuyển cuộc trò chuyện.
