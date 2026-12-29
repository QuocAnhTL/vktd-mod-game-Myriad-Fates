# RC99: tương tác linh thú mới, Tế Ma Thần có tâm trạng, gợi ý công pháp

Ngày 29/12/2026 · game 0.3.6a · mod `2.0.0-beta.2-rc.99` · phần chính do ChatGPT viết, Claude ghép, sửa và thử trong game

## Có gì mới
**Bốn tương tác linh thú:** Nựng má, Gãi cằm, Xoa bụng, Trêu chọc.
- 144 lời kể, đủ Việt, Anh, Trung, khác nhau theo tâm tính, dạng thú hay dạng người, loài có vảy hoặc cánh.
- Dùng chung 2 lượt Tri Giác mỗi tháng. Ấu thú không dùng được. Chưa có tranh, chỉ có lời kể.

**Tế Ma Thần và Huyết Tế** (Tà Mạch → Đoạt Xá & Huyết Tế)
- Mốc Huyết Tế: 1, 3, 5, 10, 20, 30, 50 lượt. Mốc Tế Ma Thần: 1, 3, 5, 10, 20, 30, 50, 75, 100 lượt. Mỗi mốc nhận một lần trong một kiếp, có nút Nhận tất cả.
- Tế Ma Thần thêm một phần thưởng tự chọn: tu vi, tài nguyên, đan dược hoặc linh thạch.
- Ma Thần có tâm trạng từ 20 đến 100, càng vui thưởng thêm càng nhiều. Tế linh thạch +4 (đến 70), tế Vạn Linh Tiểu Yến +12 (đến 100), mỗi năm nghỉ trọn −6.
- Lượt tế trong save cũ được tính, các mốc đã qua nhận theo giá gốc.

**Gợi ý công pháp** (nhóm Tu luyện & Ngự Trù): liệt kê công pháp hợp linh căn, cho biết đã có trong túi chưa, còn chỗ đặt trên Kinh Mạch không, và ai hay mang. Chỉ xem, không đổi save.

## Claude sửa so với gói ChatGPT
- **Tu vi đã đầy:** game 0.3.6a không cộng thêm tu vi khi đã đầy ở tầng cuối. Gói gốc khi đó báo lỗi mãi ở mốc Tế Ma Thần có tu vi, còn mốc Huyết Tế thì mất trắng phần tu vi. Nay phần tu vi đổi thành linh thạch theo tỷ giá sẵn có (1 tu vi = 10 linh thạch), bảng ghi rõ trước khi bấm. Gần đầy thì vẫn theo luật game: chỉ cộng tới trần.
- **Bốn nút tương tác bị khóa thì nói lý do** (ấu thú, hiện thân NPC đã mất...). Gói gốc giấu cả nhóm nên dễ tưởng thiếu nút.
- Hai bài kiểm cập nhật dùng số "rc.99" làm bản giả, nay trùng số thật nên đổi sang "rc.999", thêm kiểm rc.100 mới hơn rc.99.

## Đã kiểm
- **Game thật 0.3.6a, Chrome máy tính, trang thử tách riêng, save 114 linh thú, tiếng Việt:**
  - Nhận thưởng bằng nút thật ở mốc 10 lượt. Tu vi đầy: +6.900 rồi +3.200 linh thạch. Chưa đầy: +589 tu vi và 810 linh thạch, rồi +280 tu vi. Đan dược, Ma ấn, Tà ô đều khớp phép tính, phần cố định đã nhận trước đó không trả lần hai.
  - Bốn tương tác trên 8 loài: 6 con nhận đúng 2 lượt rồi dừng, 2 ấu thú bị từ chối.
  - Gợi ý công pháp mở 69 môn cho linh căn Băng, làm mới mất khoảng 0,1 giây.
  - Bốn nút hiện đúng ở trang Ngự Thú & Họa Quyển. Dòng lý do hiện đúng cho ấu thú (trang đó) và con mất hiện thân (Ngự Linh → 🐾 Tiên Tài).
  - Mod báo 0 lỗi.
- **Mô phỏng:** toàn bộ bộ kiểm thử, gồm 6 bài mới của ChatGPT và `test_rc99_tu_vi_day.cjs`.

**Chưa kiểm trong game thật:** lượt tế mới và đổi tâm trạng qua nhiều năm, thưởng tài nguyên và đan dược, mốc trên 10 lượt, điện thoại, bản tiếng Anh và tiếng Trung, chạy cùng mod khác.

Bản đề xuất "chín bậc Huyết Tế" của ChatGPT chưa làm, vẫn chờ chủ mod quyết.
