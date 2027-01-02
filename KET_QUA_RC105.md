# KẾT QUẢ RC105: Dạy dỗ, Bầu bạn ngự linh, 21 tranh mới, kiểm đan Tạo Hóa và thai kỳ

Nền RC104, game 0.3.7d, 02/01/2027. Ghép gói `Tien_Duyen_RC104_Bau_Ban_Claude.zip` của ChatGPT.

## 1. Mới cho người chơi
- **Dạy dỗ linh thú:** nút thứ năm cạnh Nựng má, Gãi cằm, Xoa bụng, Trêu chọc. 36 lời theo tính nết, đủ ba ngôn ngữ. Dùng chung hai lượt Tri Giác mỗi tháng.
- **Bầu bạn ngự linh:** nút "🐾 Bầu bạn" ở màn Ngự Linh, thay nút Tương tác Ngự thú. Năm nhóm Ngự Thú, Ngự Quỷ, Luyện Thi, Khôi Lỗi, Luyện Trùng, mỗi nhóm bốn hành động có lời kể. Mỗi con một lượt mỗi tháng, +2 Tín Nhiệm.
- **Mốc Tín Nhiệm 30, 60, 100:** kể một đoạn kỷ niệm, tặng linh thạch `200 × (cảnh giới + 1)`, nhân 1, 2, 4. Mỗi loại một lần mỗi kiếp. Ngự Thú đã vượt mốc từ trước thì không trả bù.
- **Tranh:** 15 tranh Linh Miêu (bốn khuôn mèo của game) và 6 tranh Kim Mao Thử. Nút Ôm, Gối đùi của hai loài đã mở. Hai biểu tượng cho Âm Dương Tạo Hóa Đan và đan phương.
- **Mod con:** `pets().trust` và quà `gifts` đọc được Tín Nhiệm của cả năm loại. Cổng bản 1.5.0, kiểm bằng `companion-trust`.

## 2. Lỗi tìm thấy và đã sửa
| Lỗi | Cách thấy lại | Sửa |
|---|---|---|
| Thông báo nhanh có số liệu chỉ dịch được nửa chừng khi chơi tiếng Anh, tiếng Trung | `?lang=zh`, Song Tu với Đạo Lữ có linh thú: hiện "仙缘 Song Tu: +3772 tu vi bổ sung (境界350% × công pháp 120%)" | Game tự thêm tên mod trước câu nên không khớp bản dịch. Nay tách tên mod ra dịch riêng (`OWN_PREFIX`, `i18n.js.part`). Lỗi có từ trước RC105 |
| Nâng phẩm chưa hoàn tác hết khi hàm của game hỏng giữa chừng | Giả lập `changeGrade` đổi sai bậc, đổi thêm tu vi, hay ném lỗi sau khi ghi sổ: bản cũ để lại phần đã đổi | Chụp cả kiếp trước khi gọi; sai bậc, ném lỗi hoặc đụng thứ ngoài phẩm chất thì trả về y như cũ. Hai hiệu ứng kia vẫn chạy. Chưa thấy xảy ra trong game thật |
| Mod con luôn đọc Tín Nhiệm 0 với Ngự Quỷ, Luyện Thi, Khôi Lỗi, Cổ Trùng | `vktTienTaiFramework.pets()` | Đọc `nguLinhBanV1` đúng kiếp |
| Nút ở màn Ngự Linh rớt thành hai dòng | Màn máy tính 1568 px | Rút nhãn còn "🐾 Bầu bạn" |

Gói của ChatGPT không có lỗi nào cần sửa trong phần lời kể, lượt, mốc và hoàn tác.

## 3. Nâng phẩm chất: giữ bật, đã kiểm trên 0.3.7d
- Gọi `changeGrade` thật trên bản sao kiếp, 4 cảnh giới × 3 bậc: 12/12 lên đúng một bậc. Chỉ đổi phẩm của cảnh giới đang ở, kim đan (Kết Đan), dị tượng và huyệt mở thêm (khi lên Hoàn Mỹ), nhật ký, biên niên.
- Dùng đan thật với số ngẫu nhiên ép sẵn: 0,0000999 thì lên bậc, 0,0001 thì không. Đang Hoàn Mỹ thì giữ nguyên. Cảnh giới, tầng, tu vi, lượt ôn dưỡng, tái luyện không đổi. Tải lại trang: phẩm và số huyệt giữ nguyên.

## 4. Thai kỳ: đúng luật game
- Mod ghi giống hệt Cầu Tự của game 0.3.7d (so từng ô): năm cầu tự, số lần hụt, một thai sinh sau một năm.
- Theo dõi một thai thật: dùng đan chọn Cầu Tự, có tin vui năm 1471,245, tải lại trang vẫn còn. Năm 1472,195 chưa sinh, qua 1472,245 sinh đúng một con, cha mẹ đúng, vào gia phả. Năm năm sau không sinh thêm.
- Gọi lặp sau khi đã hết lượt: không đổi đan, thai, tu vi, thiện cảm, phẩm chất. Đan đang chờ vẫn còn sau nhiều năm.

## 5. Kiểm thử
**Game thật** (0.3.7d, Chrome máy tính, trang thử tách riêng, nhân vật thử do máy dựng):
- Bầu bạn: bốn loại mới, mốc 30, 60, 100, con thứ hai cùng loại không nhận lại, bấm đúp chỉ tính một lượt, Mộng Ảnh 29 → 30 nhận quà. Khung Bầu bạn bản tiếng Trung không sót chữ Việt, câu thông báo Song Tu đưa qua bộ dịch trong game ra trọn câu tiếng Trung.
- Dạy dỗ với Cửu Mệnh Huyền Miêu. 21/21 tranh nạp được, xem tận nơi tranh Ôm của Linh Miêu.
- Mục 3 và 4 ở trên.

**Giả lập:** toàn bộ bộ thử cũ và mới. Thêm `test_rc105_tranh_mod_con.cjs`; `test_rc100_ban_do_dan.cjs` thêm 10 kiểu hỏng khi nâng phẩm và hai bên ngưỡng 0,0001. Sửa `test_rc99_tao_hoa.cjs`: bộ đếm của khung giả chuyển ra ngoài save, vì mod nay hoàn tác nếu có ô lạ bị đổi. Chế độ kín đáo che 8 tranh Ôm, Gối đùi mới.

**Chưa thử:** điện thoại thật; save thật của người chơi; chạy cùng nhiều mod khác; người chơi nữ mang thai; ba đan dưỡng thai trong game thật lần này (không đổi mã); nhìn tận nơi hai biểu tượng đan trong túi (game đã nạp cả hai).

## 6. Ghi chú
- 21 tranh nằm trong gói (`ui/`), thu về 1280 px, thêm khoảng 3 MB. Xem được khi mất mạng. Muốn chuyển lên Cloudinary thì chỉ đổi địa chỉ trong `CLOUDINARY_ART`.
- Tranh Linh Miêu dạng người mặc kín nên không che khi bật Chế độ kín đáo, trừ Ôm và Gối đùi.
