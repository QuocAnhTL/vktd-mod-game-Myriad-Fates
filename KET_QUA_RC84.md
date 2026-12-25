# KẾT QUẢ RC84 — chạy thử mod trong game thật, sửa những gì lộ ra

Các bản trước chỉ kiểm bằng game giả lập. Từ RC84, mod được chạy trong game thật (0.3.5 tới 0.3.5e, Chrome trên máy tính, save thử tách riêng). Nhiều tính năng đạt trong giả lập nhưng vào game thật không hề có tác dụng.

## 1. "Mod bị reset" khi game cập nhật hoặc tải lại trang
**Nguyên nhân.** Trước khi nạp mod, game đặt một cờ (`tu-tien:mods.booting`) và chỉ gỡ khi đã vào xong, khoảng 2 giây. Trang bị tải lại, bị đóng, bị điện thoại dọn, hoặc tải hỏng một tệp vì game vừa ra bản mới đúng lúc đó thì cờ còn nguyên. Lần mở sau game chạy **không có mod** và hiện hộp "Thiếu mod":
- "Bỏ nội dung mod và vào tiếp": đồ, NPC của mod bị gỡ khỏi save.
- "Đã bật lại mod, tải lại": quay lại đúng hộp ấy, vì game không gỡ cờ.

**Đã sửa.**
- Trang đóng bình thường giữa lúc nạp thì mod tự gỡ cờ. Mod treo thật thì cờ vẫn còn, chế độ an toàn của game vẫn chạy; 3 lượt liền không vào được thì mod cũng để yên. Tắt được ở Cấu hình → Mods → "Không coi tải lại trang là lỗi mod".
- Mod thấy đồ của mình vừa bị gỡ thì hiện hộp chỉ cách lấy lại, một lần cho mỗi lượt mất.
- Còn khoảng 0,2–0,3 giây đầu, lúc mod chưa kịp chạy, thì mod không chặn được. Muốn hết hẳn phải sửa trong game.

**Cách lấy lại trọn vẹn** (đã làm thử: vật phẩm, NPC do mod tạo, thể chất của con đều về đủ):
1. Ở hộp "Thiếu mod", bấm "Bỏ nội dung mod và vào tiếp".
2. Cấu hình → Mods → "Tải lại có mod".
3. Cấu hình → Mods → **Backup save** → **Khôi phục** ở dòng "Trước khi bỏ phần van_kiep_tien_tai" mới nhất.

Game chỉ giữ 3 bản chụp và khôi phục thì mất phần chơi sau đó, nên làm càng sớm càng tốt.

## 2. Trước đây không chạy trong game thật, nay chạy
- **Tâm pháp cộng hưởng Đạo Lữ và Song Sinh Trường Mệnh Đăng**: mod đọc sai chỗ game lưu người đồng hành nên chưa bao giờ có hiệu lực. Nay đúng mô tả: khí huyết tối đa, thân pháp, thần thức trong trận ×1,35 / ×1,4 / ×1,5; sát thương ×1,35 / ×1,4 / ×1,65. **Người chơi dùng chúng sẽ mạnh lên rõ rệt.**
- **Việc tính theo năm**: năm của game có phần lẻ và game chỉ gõ nhịp cho mod 5 năm một lần. Vì vậy chương truyện linh thú, Trà Hội, Hóa Oán, Đoạt Xá hay bị từ chối, nghị sự bị trưởng lão quyết trước khi kịp thấy, Bệnh Kiều bỏ đi không báo trước. Nay mod có nhịp mỗi năm.
- **Người nhà**: mod không nhận ra cha mẹ, con cái, anh chị em. Từng lập được Dịch Ước với mẹ ruột, còn Gia yến báo không có người nhà.
- **14 thể chất hậu duệ** chưa hề được game nạp.
- **Đồ có hạng** (từ bản game 23/12): pháp bảo Vạn Linh tự luyện không cộng hưởng, món ăn hạng Hạ / Thượng "không có trong túi".
- **Học nhanh bí phương**: một cuốn chưa đủ tay nghề làm hỏng cả lượt. Nay học những cuốn học được, giữ lại cuốn còn lại.
- Việc bị game từ chối không còn báo là thành công. Bảng mod mở từ hộp thoại của game không còn nằm khuất bên dưới.
- Theo luật mới của game, mọi việc tình cảm đòi **cả hai từ 18 tuổi**.

## 3. Giao diện
- Nút chưa làm được thì khóa và ghi lý do. Nút kết duyên theo đúng bước của game: Kết giao, Tỏ lòng, Ngỏ ý.
- Người chơi mới chưa có linh thú, chưa chọn NPC thì không còn cả màn nút bấm vào chỉ để bị từ chối.
- Nạp save khác không còn bật lại cảnh linh thú cũ. Chuyển trang vẫn nhớ người đang chọn. Danh sách Ảnh riêng xếp Đạo Lữ, người nhà lên đầu.
- Bản Anh / Trung: tên người giống tên game đang hiện, gõ tên ấy vào ô tìm NPC là ra. Quét cả 21 trang chỉ còn một tên NPC mà chính game cũng chưa dịch.

## 4. Kiểm thử
- **Trong game thật:** bấm tự động hầu hết nút ở các trang (0.3.5d), không có lỗi, mod không bị tắt; Đại hôn, sinh con, Thức Tỉnh, cộng hưởng trong trận; tắt cả ba mod phụ rồi bật lại. Trên 0.3.5e: nạp mod, mở 21 trang với save nhiều đồ và với nhân vật mới, cắt ngang lúc nạp, khôi phục backup, khung rộng 390 px.
- **Giả lập:** toàn bộ bộ kiểm cũ và 5 bộ mới của RC84 đều đạt.
- **Nâng cấp từ RC83 (giả lập):** 5 save do RC83 tạo, mỗi save hơn một nghìn lượt bấm ngẫu nhiên. RC84 mở lên không mất, không đổi dữ liệu nào, chơi tiếp 11 tới 28 năm không lỗi.
- **Chưa thử:** nâng cấp từ RC83 trong game thật; điện thoại thật; bước cuối của việc bắt giữ sau trận thắng (mới giả lập); chạy cùng nhiều mod khác.

## 5. Còn chờ
- 6 ảnh Ôm / Gối đùi / xoa đầu của Kim Mao Thử chưa có trên kho ảnh (xem `docs/phat_trien/TD120_ANH_CHUA_CO_URL.md`). Nút tương ứng đang khóa, có ảnh là mở.
- Lưu ý cho người viết mã: `docs/phat_trien/GAME_THAT_LUU_Y.md`.
