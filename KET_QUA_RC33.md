# RC33 BETA · Đối chiếu game ngày 28/11/2026

Bản web tải mới từ https://van-kiep-tu-tien.vuhaiquan2k1.workers.dev/ dùng index-BTx9gC67.js, SHA-256 ee16be9a5b1c0dc80e473a469eb8d36a58930406ab269f7ce946c9d56af91c1a, game 0.3.1 và API 1. Trong cùng lần kiểm tra, URL trang chủ cũng từng trả index-Dw1A_6Q1.js. Đã kiểm tra CRC của mod mẫu từ /mod/template.zip. Bản mẫu tải mới mô tả cả mod ngôn ngữ, bản đồ riêng và bảy modifier mới.

## Lỗi đã sửa

RC32 phụ thuộc chữ “Dưỡng”, “Tri giác” và “Ngự linh” để tìm bảng. Trong cùng một save, nút Tiên Tài hiện khi chơi tiếng Việt và biến mất khi chuyển sang tiếng Anh hoặc tiếng Trung. RC33 nhận diện thanh tác vụ trong đúng cửa sổ Ngự Linh theo cấu trúc hai bố cục hiện tại. Có kiểm tra thanh đang hiển thị và vị trí thẻ dành cho linh thú. Đường nhận diện cũ vẫn hỗ trợ bố cục tiếng Việt trước đây. Nội dung chữ của Tiên Duyên tiếp tục dùng tiếng Việt.

Các tệp cập nhật gồm mod.yaml, main.js, integration/build.py và DOC_TRUOC_KHI_TIEP_TUC.md. Tệp mới gồm integration/familiar_tabs.js.part (phần đầu của nativeTabs trong installFamiliarNativeBridge), integration/test_familiar_tabs.cjs và báo cáo này. Ba snapshot nguồn của các mod được giữ nguyên. Cài RC33 đè RC32 rồi tải lại. Muốn quay lại, cài lại RC32. Giữ bản sao save khi thử phiên bản game mới.

## Kiểm thử

- Chromium, bản phân phối game tải từ web và chạy tại máy thử, bản sao save kiếp 36. Trên RC33, mở Ngự Linh, mở được menu Tiên Tài rồi đóng trong tiếng Việt, Anh, Trung (363 px) và gói tiếng Nga thử nghiệm có fallback tiếng Anh (1280 px). Ở thử nghiệm Nga nút cũng ẩn khi sang Ấp · Luyện. Đã chạy node --check main.js, integration/test.cjs, integration/test_menu.cjs và 8 ca kiểm cấu trúc trong integration/test_familiar_tabs.cjs.
- Màn Mods mới vẫn cài được ZIP. Nút Làm mod mở mục Tải mod mẫu. Hai công tắc RC32 vẫn lưu/tải lại đúng trong ca bật/tắt Khai Tông.
- Từ cùng một bản sao save, so sánh game gốc với game có RC32 và RC33. Cả ba giữ 260 ID NPC, Gia Phả và lãnh địa. Cả ba cho đúng cùng 8 thay đổi ở trường phamChat so với save cũ. Kiểm đủ 44 khuôn cùng fixture vật phẩm, đan phương, mở khóa. 14 ca tạo lặp và tải lại hồ sơ linh thú giữ nguyên ID, khuôn và giới tính.
- Dữ liệu game chứa Khốn Yêu Tác, Thu Yêu Võng và Ngự Thú Ấn. Đưa kết quả bắt Nguyệt Ảnh Lang mô phỏng vào hàm xử lý kết quả chiến đấu của game thì số ngự linh tăng từ 2 lên 3 với đúng enemy.nguyet_anh_lang. RC33 giữ nhận diện dòng ảnh Ngân Nguyệt Lang. Chưa kiểm tỉ lệ bắt trùm và rơi đồ qua trận đánh hoàn chỉnh.
- Với bản sao dữ liệu gia tộc, chuyển vai trò thử thành ancestor và về đúng phủ. Lệnh game nộp 10 linh thạch giảm ví 10, tăng kho 10. Lệnh rút 5 bị chặn. Khai Tông từ chối gắn quyền nội vụ Tông chủ/Gia chủ cho Lão Tổ và giữ nguyên dữ liệu lãnh địa.
- RC33 không đăng ký bản đồ riêng. Cài chung một mod thử dùng travelBlock: game trả đúng lý do ở ô bị chặn và không chặn ô đối chứng. Chưa thử một chiến dịch trên bộ tile, địa danh và tuyến thuyền thay toàn bộ bản đồ, hoặc máy điện thoại thật.

## Lần kiểm tiếp theo

Nếu game đổi bố cục Ngự Linh, so sánh role và class của thanh tác vụ trên cả hai kích thước, cả linh thú và ngự linh khác. Kiểm tải tranh với mạng thực và chơi qua chuyển kiếp khi còn công vụ/Dịch Ước. Nếu dùng bản đồ của mod khác để chơi dài, lưu ID bản đồ, địa danh và kiểm vị trí lãnh địa trước khi gắn cơ nghiệp.

## Bàn giao tiếp ngày 29/11/2026

Đã xác nhận nhật ký nâng từ RC32 lên ZIP RC33 của ngày 28/11 đạt, gồm lựa chọn Tà Mạch đã tắt, Khai Tông đang bật, NPC, liên kết linh thú, Gia Phả và lãnh địa. Runtime, manifest, nội dung, ảnh và ID vẫn như RC33 ngày 28/11. Gói bàn giao ngày 29/11 cập nhật hai tài liệu.

Đã tải lại trang game và mod mẫu. Bản web thử lần này là index-NvuI1XHd.js (game 0.3.1, API 1). Hai tệp tham khảo đổi so với mẫu ngày 28/11 là vi_du/tu-tien.d.ts và vi_du/balance.md. Kiểm tra bằng Chromium cô lập trên bản sao save kiếp 36:

- Mở được nút Tiên Tài trong Ngự Linh và mở menu ở tiếng Việt, Anh, Trung tại 363 px, cùng gói thử tiếng Nga tại 1280 px. Nga có cả chữ dịch riêng và chữ dự phòng tiếng Anh. Menu của Tiên Duyên tiếp tục dùng tiếng Việt.
- Lần thử bấm Cài mod bằng tự động hóa ngay ở màn giới thiệu tại 363 px cho kết quả nút nằm ngoài vùng nhìn. Sau khi vào một kiếp, cùng kích thước đã cài được ZIP bằng nút gốc. Điện thoại vật lý vẫn cần kiểm tra.
- Game nhận 44 khuôn. Hai lần yêu cầu tạo cho mỗi linh thú trong 14 ca thử chỉ tạo một hồ sơ; lưu và tải lại giữ đủ 14 liên kết. Game gốc và RC33 cho cùng kết quả 260 ID NPC sau khi nhập, với 8 trường phamChat thay đổi giống hệt. Gia Phả và lãnh địa khớp dữ liệu gốc.
- Hàm xử lý kết quả bắt thú của game nhận Nguyệt Ảnh Lang mô phỏng, thêm đúng một linh thú. Lệnh nộp kho của gia tộc chuyển đúng 10 linh thạch với vai trò Lão Tổ; rút 5 bị chặn. Dữ liệu lãnh địa của Khai Tông giữ nguyên khi thử gắn quyền nội vụ bằng vai trò này.
- Công vụ Thủy lợi của Khai Tông được thử thêm trong cùng kiếp. Trên bản sao lãnh địa, dùng hộ dân và vật tư thử nghiệm, giao việc bằng action quan_ly, cho thời gian trôi và gọi lượt xử lý của game bằng kernel/time.passTime và runTickHooks. Hết năm đầu tiến độ là 1/3; lưu, tải lại rồi so sánh toàn bộ bản ghi công vụ. Tới năm thứ ba công vụ sẵn sàng, nhận đúng 45 lương và tăng một lần công trạng. Gửi lệnh nhận lần hai giữ nguyên lãnh địa. Đây là mô phỏng bằng API trong game. Chỉ gọi passTime trong giao dịch thử không kích hoạt bước xử lý công vụ, nên khi tái chạy cần dùng cả hai bước. Chơi dài bằng nút của HUD và chuyển kiếp khi còn công vụ/Dịch Ước vẫn là ca mở.
