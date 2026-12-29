# RC98: tương tác và Song Tu không giới hạn với Đạo Lữ

Ngày 29/12/2026 · game 0.3.6a · mod `2.0.0-beta.2-rc.98` · phần chính do ChatGPT viết, Claude ghép, chỉnh và thử trong game

## Luật
| | Lượt có thưởng (giữ như cũ) | Lượt thêm khi đã là Đạo Lữ |
|---|---|---|
| Tri Giác với linh thú | 2 lượt mỗi tháng | Không giới hạn, chỉ tranh và lời kể |
| Song Tu với linh thú | 1 lượt mỗi năm | Không giới hạn, chỉ tranh và lời kể |
| Song Tu với NPC | Theo thời gian chờ của game | Không giới hạn, chỉ tranh và lời kể |
| Nói chuyện với NPC thường | Không có thưởng từ trước | Thêm Ngắm trăng, Dạo Linh Cư, Gối đùi |

- Lượt thêm **không ghi gì vào save**: không thân thiết, hảo cảm, tu vi, linh thạch, quà, thai kỳ, không tốn thời gian.
- Cần **đang là Đạo Lữ**, còn sống, cả hai từ 18 tuổi, linh thú đã Hóa Hình và không phải ấu thú. Tâm Khế 100/100 mà chưa kết Đạo Lữ thì vẫn theo hạn cũ.
- Nói chuyện thì hai người phải ở cùng nơi. Song Tu vẫn chỉ cho cặp khác giới.
- Chế độ kín đáo vẫn che tranh ôm, gối đùi, song tu.
- Nút Tri Giác gốc của game có thể vẫn báo hết lượt. Lượt thêm bấm ở **Trung tâm Tiên Duyên → Ngự Thú & Họa Quyển → Tương tác Đạo Lữ ∞** (hoặc Ngự Linh → 🐾 Tiên Tài), hoặc nút Ôm, Gối đùi, Song Tu của Tiên Duyên.

## Claude chỉnh so với gói ChatGPT
- Đổi câu ghi chú sang đúng từ của mod ("thân thiết"), nói rõ lượt thêm chỉ để ngắm.
- Dòng trạng thái Song Tu ghi rõ năm nay đã nhận thưởng.
- Trả lại câu gợi ý "Dùng Xem thử ảnh" cho người chưa kết Đạo Lữ.

## Đã kiểm
- **Game thật 0.3.6a, Chrome máy tính, trang thử tách riêng, save 114 linh thú:** Đạo Lữ linh thú (Cửu Vĩ Thiên Hồ) và Đạo Lữ NPC. Hai lượt Tri Giác đầu cộng thân thiết 80 → 83 → 86, lượt sau đứng yên. Song Tu lượt thêm ba đường (nút linh thú, nút NPC cho cả hai người): mỗi lần mở đúng một tranh, so toàn bộ save trước và sau không khác ô nào. Sang năm mới nhận thưởng lại bình thường. Chưa là Đạo Lữ thì bị từ chối như cũ. 0 lỗi.
- **Mô phỏng:** toàn bộ bộ kiểm thử, thêm `test_rc98_dao_lu_vo_han.cjs` của ChatGPT.

**Chưa kiểm:** sửa câu chữ sau lần thử cuối chỉ chạy mô phỏng; lựa chọn Song Tu ∞ trong sự kiện gốc của game mới xác nhận là có hiện trong danh sách, chưa bấm; điện thoại; bản tiếng Anh, tiếng Trung; chạy cùng mod khác.

## Báo lỗi "2 mục nội dung lỗi" (29/12, Discord)
Ảnh ghi `Mod Vạn Kiếp Tiên Tài`, `[VKT 1.7.7]`: đó là mod bản cũ. Trên bản mới, game 0.3.6a nhận đủ 69/69 vật phẩm, gồm cả hai món trong ảnh (Hàn Thủy Liên Tâm Quyết, Âm Dương Lưỡng Nghi Kinh). Người chơi cài đè bản mới là được.
