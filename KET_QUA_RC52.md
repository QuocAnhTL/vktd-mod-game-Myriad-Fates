# KẾT QUẢ RC52

Mã: `2.0.0-beta.2-rc.52`. Học theo bản fan "Mod Đồng Hành của Hà" nhưng chỉ dùng chỉ số riêng của mod: không sửa tu vi, hảo cảm hay tư chất NPC gốc. Save cũ giữ nguyên; chỉ thêm trường mới.

## 1. Tâm sự có lựa chọn
- **Dịch Ước (Tà Mạch):** dưới mỗi người phục dịch có một câu tâm sự và 3 cách trả lời. 5 chủ đề: nhớ quê, mệt mỏi, nghi ngờ tà tu, ước mơ, sợ hãi. Mỗi lựa chọn đổi trung thành (−6 đến +6), có lựa chọn thêm truy xét hoặc nghiệp. 1 lần/năm/người (`lastTalkYear`).
- **Ly Long:** trong mục Tri giác của hộp Tương tác Ngự thú. 4 chủ đề (Long Đàm, vảy bạc, giấc mơ dòng sông, mưa hay nắng), Tín Nhiệm Tâm Giao −1 đến +3. 1 lần/năm (`lyLongTamSuRc52`).
- Chủ đề cố định theo (người, năm): mở lại bảng không đổi được câu hỏi.

## 2. Hoạt động định kỳ
- **Tụ hội Dịch Ước:** cần ≥2 người phục dịch, 40 linh thạch/người, trung thành mỗi người +5, truy xét +1. Mỗi 3 năm.
- **Khai Tông · Tông môn:** "Giảng pháp cho đệ tử", 20 linh khí. Đệ tử tín nhiệm +8; ai đạt ≥80 thêm 1 công trạng. Mỗi 10 năm.
- **Khai Tông · Gia tộc:** "Sum họp gia tộc", 20 lương thực. Mỗi hộ +1 phục vụ, lòng dân +5. Mỗi 3 năm.
- Tất cả ghi vào Duyên Ký hoặc biên niên.

## 3. Menu gắn cạnh (máy tính)
- Nút ◧ "Gắn cạnh phải (máy tính)" trên thanh công cụ menu Tiên Duyên.
- Màn hình ≥1000 px: menu thành cột bên phải (khoảng 36% chiều ngang, 420–640 px), cao hết màn hình, bỏ nền mờ; vẫn bấm được bản đồ game bên trái. Màn nhỏ hơn tự về kiểu cửa sổ cũ, nút ẩn. Lựa chọn được nhớ.

## Đã thử (Chromium + mock game, KHÔNG phải game thật)
- `test_rc52.cjs`: tâm sự (chủ đề sai, lựa chọn sai, người không phải phục dịch, 1 lần/năm), tụ hội (≥2 người, trừ tiền, +5, chu kỳ 3 năm), Ly Long tâm sự (giữ dữ liệu Tâm Giao cũ), giảng pháp và sum họp (tài nguyên, chỉ số, chu kỳ).
- `test_rc52_ui.py`: gắn cạnh ở 1440 px (cột phải, không nền mờ, bấm được bên trái), tự tắt ở 900 px; tâm sự Ly Long ở 1280/390 px.
- Toàn bộ test cũ đạt. Lời thoại có bản EN/ZH.

## Chưa thử
- Trong game thật / điện thoại thật.
- Khai Tông dùng sổ đệ tử và hộ gia đình của mod, không phải đệ tử hay con cháu gốc của game.
