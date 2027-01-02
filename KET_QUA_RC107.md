# RC107 · 123 tranh mới, ảnh chạy được trên app, soát game 0.3.7f (02/01/2027)

## Thêm mới (ChatGPT vẽ và viết mã, Claude ghép)
- **Khung 🐾 Bầu bạn có tranh.** 83 tranh riêng theo từng con: 36 ngự thú, 20 cổ trùng, 10 khôi lỗi, 10 thi khôi, 7 quỷ hồn. Con chưa có tranh riêng trong bốn loại sau dùng tranh chung của loại đó. Ấu thú không hiện tranh.
- **Sáu loài ngự thú mới mở Mộng Ảnh:** Hỏa Lân, Thanh Loan, Phệ Nguyệt Lang, Thiên Huyễn Hồ, Phiên Giang Giao, Hàn Thiên Bằng. Mỗi loài có nam và nữ, Xoa đầu (Tín Nhiệm 0) và Ôm (Tín Nhiệm 50), lời kể đủ ba thứ tiếng.

## Claude sửa thêm khi ghép
- **Ảnh trong gói không hiện trên app Windows và Android.** Mod ghi cứng đường `/mods/…`, đường này chỉ có trên web. Nay hỏi game địa chỉ dùng được (`mod.assetUrl`), cho mọi ảnh trong gói: Linh Miêu, Kim Mao Thử, bìa Kín đáo, Động Phủ và 123 tranh mới.
- **Gói cài nhẹ bớt.** Tranh gốc nặng 46 MB, thu theo đúng chỗ hiện còn 15 MB. Gói cài từ 23 MB lên 39 MB thay vì gần 70 MB.
- **Khung Bầu bạn cao hơn** (tối đa 500 px, trước 320 px) để không phải cuộn mới thấy Mộng Ảnh.

## Game 0.3.7f
- Ba thứ game đổi không đụng tới mod: mod không thay ảnh `nen.t4_*`, `nen.t5_*`, `nen.d3_*`, không đọc `realm` của đơn vị trong trận, không dùng tên API đã bỏ.
- 36 hàm của game mà mod gọi đều còn.

## Kiểm thử
- Toàn bộ bài thử: đạt. Thêm `test_rc107_dia_chi_anh.cjs` (144 ảnh trong gói đều có tệp, web và app). Hai bài giao diện của ChatGPT đổi cỡ ảnh mong đợi sang 960×540 vì ảnh đã thu.
- **Trong game thật 0.3.7f** (Chrome máy tính, bản chơi thử tách riêng): 62 ngự linh, 41 tranh hiện, không tranh nào lỗi, 17 ấu thú ẩn tranh. 47 mã cổ trùng, khôi lỗi, thi, hồn đều có trong game. Hỏa Lân chọn Mộng Ảnh nữ, Xoa đầu hiện tranh và lời kể.
- **Nâng phẩm của Âm Dương Tạo Hóa Đan trên 0.3.7f:** gọi hàm thật trên bản sao kiếp, 4 cảnh giới × 3 bậc, 12/12 lên đúng một bậc và chỉ đổi những ô được phép. Kiếp đang chơi không đổi.
- Chưa thử: app Windows và Android thật (mới giả lập địa chỉ `blob:`), điện thoại thật. Cầu Tự và sinh con chưa chạy lại trên 0.3.7f: mã không đổi, lần thử trong game gần nhất là 0.3.7d.
