# RC108 · Đưa 206 tranh lên Cloudinary, gói cài còn 2 MB (02/01/2027)

## Đã làm
- **206 tranh trong gói chuyển lên Cloudinary** (`y9t6jwmc`, thư mục Home): 123 tranh của RC107, 21 tranh Linh Miêu và Kim Mao Thử, 62 tranh cũ (Động Phủ, Bệnh Kiều, Duyên Ký, truyện Ly Long, Linh Cư). Tải ngược lại khớp từng byte 206/206, không đè ảnh nào có sẵn.
- **Gói cài từ 39 MB còn 2,1 MB.** Trong game mod chiếm 4,4 MB thay vì 39,3 MB. Người chơi cập nhật nhanh hơn, tranh chỉ tải khi mở tới.
- Trong gói chỉ còn biểu tượng vật phẩm và hai bìa Kín đáo. Sáu biểu tượng pháp khí thu từ 1254 px xuống 384 px.
- **Khung Bầu bạn trên màn thấp** (điện thoại nằm ngang): trước chỉ còn một khe chừng 110 px, không thấy tranh. Nay đặt bên trái hàng nút, cao gần hết màn.

## Cần nhớ
- Mất mạng thì 206 tranh này không hiện. Chữ, nút và phần thưởng vẫn chạy.
- Cloudinary gói miễn phí: 25 tín dụng mỗi 30 ngày. Trước khi thêm đợt này đã dùng 6,16 (25%), trong đó băng thông 5,4 GB, lưu trữ 157 MB. Nên ngó lại sau khi phát hành, vượt mức thì mọi tranh có thể tạm ngưng.
- Bản gốc của tranh nằm ở `docs/anh_goc_cloud/`.
- Google Drive và Google Photos không dùng làm kho ảnh cho mod: link Photos hết hạn sau khoảng một giờ, link Drive không dành để nhúng vào trang web và dễ bị chặn khi nhiều người xem.

## Kiểm thử
- Toàn bộ bài thử: đạt. Các bài đọc ảnh trong gói đổi sang đọc bản gốc ở `docs/anh_goc_cloud/`. `test_rc107_dia_chi_anh.cjs` nay giữ luật: không tranh nào nằm trong gói, `ui/` dưới 1 MB. `test_ngu_linh_bau_ban_ui.py` thêm cỡ 800×351.
- **Trong game thật 0.3.7f** (trình duyệt máy tính, bản chơi thử tách riêng): 224 tranh gọi thử đều tải được. Khung Bầu bạn ở cửa sổ 907×351 hiện đúng.
- Chưa thử: điện thoại thật, app Windows và Android.
