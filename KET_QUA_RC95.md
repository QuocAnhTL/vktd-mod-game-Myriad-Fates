# RC95: tà công của Tà Mạch đặt được lên Kinh Mạch

Ngày 29/12/2026 · game 0.3.5o · mod `2.0.0-beta.2-rc.95`

## Thay đổi
Ba môn tà công trước đây chỉ là lựa chọn trong bảng Tà Mạch. Nay là công pháp thật, đặt lên lưới Kinh Mạch như Âm Dương Bổ Nguyên Quyết. Cả ba là tâm pháp Vô sắc nên đặt được ở mọi ô.

| Môn | Phẩm | Dùng từ | Số ô | Linh lực | Tu luyện | Chỉ số khác | Sát thương | Đột phá |
|---|---|---|---|---|---|---|---|---|
| U Minh Tàng Tức Quyết | Huyền | Luyện Khí | 1 | 1,75 | +21% | thân pháp +1, liễm tức +15 | +4% | −1,5 điểm % |
| Huyết Ảnh Nghịch Mạch | Địa | Trúc Cơ | 2 | 2,75 | +33% | thân pháp +2, khí huyết +4% | +8% | −3,5 điểm % |
| Cửu U Đoạt Phách Kinh | Thiên | Kết Đan | 3 | 4 | +48% | thần thức +3, khí huyết +3%, liễm tức +10 | +12% | −6 điểm % |

- Linh lực, tu luyện, chỉ số, thuần thục, nối mạch do game tính. Vô sắc bị game giảm 15% linh lực.
- **Sát thương và đột phá** do mod cộng, giữ mức cũ. Chỉ tính khi nhân vật đang ở Tà Mạch. Đặt nhiều môn thì chỉ tính môn nặng nhất.
- Game coi là tà công: có nhãn Tà đạo, tỏa ma khí theo tỉ phần ô. Từ 1/3 số ô là đồ tà thì sau vài năm nhân vật chuyển sang tà tu, theo luật gốc.

## Cách có bí tịch
- **Bảng Tà Mạch → II · Ma Đạo Công Pháp:** lần đầu giữ giá, Ma ấn, truy xét và nghiệp như cũ (220 / 850 / 2.300 linh thạch). Mỗi ba năm một bí tịch.
- Lỡ bán hoặc mất thì **chép lại** (570 / 1.650 / 4.800), không thêm nghiệp.
- Có thể gặp ở **hắc thị tà phái** hoặc trên người tà tu, theo luật kệ hàng và bảng rơi của game.

## Save cũ
Ai đã tu một môn ở bảng cũ thì khi thời gian trôi, hoặc bấm **Lấy bí tịch đã tu**, bí tịch vào túi, không mất tiền lại. Trước lúc đổi, sát ý cũ vẫn còn. Đổi xong thì phải đặt lên Kinh Mạch mới có tác dụng.

U Minh Tàng Tức Quyết nay cần từ Luyện Khí (trước là Phàm Nhân), vì Phàm Nhân chưa dùng được công pháp phẩm này.

## Tham khảo hai mod
- **Di Hồn Hoán Xá 1.3.5:** cách gắn bí pháp ma đạo vào vật phẩm, bảo khố và chợ vùng tà. Không cần thêm móc bày hàng như mod đó: gắn nhãn phái tà thì game tự xếp vào kệ tà.
- **Vạn Lý Thương Hành 1.0.12:** mod này đọc kệ hàng của game, nên về nguyên tắc sẽ thấy bí tịch khi có tiệm bày. Chưa chạy chung để thử.
- Chỉ đọc cách làm, không chép mã.

## Đã kiểm
**Game thật 0.3.5o, Chrome máy tính, trang thử tách riêng, trên bản sao save Hóa Thần:**
- Bộ kiểm nội dung của game không cảnh báo gì về ba vật phẩm.
- Save đã tu U Minh từ trước: bí tịch tự vào túi, ghi trong Nhật Ký.
- Nhận Cửu U bằng nút trong bảng: trừ đúng 2.300 linh thạch.
- Kéo U Minh và Cửu U từ túi lên lưới: cả hai nối mạch, linh lực mỗi lượt 203,7 → 206,5 → 212,4 (mới đặt, 50% hiệu lực).
- Đo qua điểm móc của game: không tà công 1.000, U Minh 1.040, thêm Cửu U 1.120; đột phá 50% → 48,5% → 44%. Đòn của địch không đổi. Về Chính Đạo thì hết cả hai.
- Hắc thị tà phái và tiệm quan tài nhận các bí tịch này vào kho hàng.

**Mô phỏng:** toàn bộ bộ kiểm thử, thêm `test_rc95_ta_cong.cjs`.

**Chưa kiểm:** điện thoại thật; đánh trọn một trận; Huyết Ảnh trên lưới thật (cùng cách khai, mới kiểm bằng mô phỏng); chạy chung với hai mod trên; câu hướng dẫn trong bảng vừa đổi chữ sau lần thử cuối.
