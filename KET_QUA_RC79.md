# KẾT QUẢ RC79 — gộp bản sửa của ChatGPT, bổ sung bản dịch, dọn dữ liệu ảnh

## 1. Bản sửa của ChatGPT (PR #1)
Bảng Động Phủ · Duyên mộng: các dòng hướng dẫn và trạng thái trống ở ba thẻ không còn dính liền nhau. File nguồn và `main.js` khớp nhau. PR chỉ sửa mã, **chưa đóng gói lại bộ cài**; RC79 là bộ cài đầu tiên có bản sửa này.

## 2. Bản dịch Anh / Trung
Rà lại phần RC78: **138 trên 288 chuỗi mới chưa có bản dịch**, điều mà báo cáo RC78 không nêu. Đã bổ sung 233 mục cho Dịch Ước, Tà Mạch, Đại Hôn, Ngự Trù và Khai Tông, gồm cả câu ghép (nhật ký, giá, hạn chót, lý do thiếu điều kiện).

## 3. Sửa và dọn
- Hôn yến không còn nhận nhầm lễ cưới của kiếp trước.
- Sổ tranh dùng chung bảng `CLOUDINARY_ART`, bỏ 112 URL chép hai lần. Khi có 60 ảnh mới chỉ cần thêm URL một chỗ.

## Kiểm thử (giả lập, KHÔNG phải game thật)
- Mới: `test_rc79_dich_toc_do.cjs`. Nhịp năm trung bình dưới 1 ms với 600 NPC, 24 hồ sơ Dịch Ước và 40 hồ sơ Tà Mạch.
- Toàn bộ test cũ và test của ChatGPT: đạt.
- Bản dịch do AI viết, chưa có người bản ngữ soát.
