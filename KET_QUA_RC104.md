# RC104: quà linh thú cho mod con, trang Tự làm mod con, sửa tên loài tiếng Anh, báo đúng khi game bỏ vật phẩm

Ngày 01/01/2027 · mod `2.0.0-beta.2-rc.104` · gồm cả RC102 và RC103 (chưa phát hành riêng)

## Hai trang web tham khảo
| Trang | Làm được gì | Dùng cho mod con |
|---|---|---|
| [Item Forge](https://item-forge.somnanglong.workers.dev/) | Bấm chọn để làm pháp khí, bảo vật, công pháp, bộ trang bị; xuất mod `.zip` có `mod.yaml`, YAML khóa tiếng Anh, `main.js` | **Được.** Thêm dòng `requires` và một đoạn 2 dòng. Hướng dẫn ở mục 9 của `LAM_MOD_CON.md` |
| [Xưởng Chiêu Thức](https://makeff.aeoc.cloud/) | Làm hiệu ứng chiêu cho mod Quỷ Cốc Dị Dung, đăng lên bảng chờ duyệt | **Chưa.** Chỉ nhận 110 chiêu gốc phẩm 7 và 8, không xuất mod, 6 chiêu của Tiên Duyên không có trong bảng |

**Lưu ý:** Item Forge có thẻ "Kiểm tra mod có sẵn", mặc định đưa số vượt giới hạn về mức của nó. Đừng cho Tiên Duyên qua đó rồi phát hành, chỉ số sẽ bị đổi.

## Có gì mới
- **`gifts`: quà linh thú cho mod con, không phải viết mã.** Mod con khai món đồ và độ thân cần có. Tiên Duyên dựng trang nhận, kiểm điều kiện, mỗi kiếp cho một lần. Cổng mod con lên 1.4.0.
- **Mod con mẫu thứ hai: Quà Linh Thú**, dùng đúng kiểu tệp Item Forge xuất ra.
- **Trang "Tự làm mod con"** trong Trung tâm, nhóm Cài đặt: ô viết ý tưởng rồi chép thành lời nhờ AI, và link bốn công cụ, mỗi link có nút mở và nút chép như phiếu bình chọn. Trang của người khác có ghi rõ.

## Lỗi đã sửa
**Tên loài bằng tiếng Việt khi chơi tiếng Anh** (phiếu khảo sát, bản ngày 30/12)
- Mod gọi "Ly Long" trong khi game gọi "Chi Dragon"; nhiều loài khác chưa có trong từ điển. Nay mod lấy tên đang hiện trong game cho cả 460 loài yêu thú, game đổi bản dịch thì mod tự theo.
- Dịch thêm khoảng 60 câu còn sót: Nựng má, Gãi cằm, Xoa bụng, Trêu chọc, các câu khi thả người bị giữ, khẩu vị, sơn tặc…
- Mod không còn đè lên bản dịch chính thức của game ở 33 chữ trùng nhau ("Sect Lord" từng bị đổi thành "Sect Master").

**Tàng Phương Các trống trơn** (Mynkk, Discord 30/12, bản RC101)
- Game thật 0.3.7d chỉ cài Tiên Duyên: đủ 16/16 cuốn. Máy người chơi mất cả 16 cuốn cùng lúc, tức là **game đã không nạp phần vật phẩm của mod**. Tài liệu game ghi: nội dung mod có lỗi hoặc trùng mã thì bị bỏ, phần giao diện vẫn chạy.
- Trước đây mod báo sai là "Không có cuốn nào khớp bộ lọc". Nay mod so 71 vật phẩm phải có với vật phẩm game đã nạp, báo đúng và chỉ cách xử lý ở Tàng Phương Các và Tổng quan. Báo lỗi sao chép ra có thêm dòng này.
- **Chưa biết chắc mod nào gây ra trên máy bạn ấy.** Cần bạn ấy gửi bản sao chép báo lỗi của RC104.

## Save
- Thêm một ô mới `modConQuaV1` (biên nhận quà mod con). Không đổi ô cũ. Gỡ mod con thì biên nhận nằm yên, vô hại.

## Đã kiểm
**Game thật 0.3.7d, Chrome máy tính, trang thử tách riêng:**
- Cài Tiên Duyên và hai mod con mẫu cùng lúc: cả ba chạy, 0 lỗi, đủ 71/71 vật phẩm. Vật phẩm viết khóa tiếng Anh kiểu Item Forge nạp được.
- Nhận quà: vào túi đúng một món, có biên nhận, nút khóa lại.
- Tiếng Anh: tên loài và nhật ký đúng tên game. Trang Tự làm mod con hiện đúng.

**Mô phỏng:** toàn bộ bộ kiểm thử. Bài mới `test_rc104_ten_va_link.cjs`; trường hợp game bỏ vật phẩm mới thử mô phỏng.

**Chưa thử:** điện thoại thật; tệp `.zip` xuất thẳng từ Item Forge (mới dựng theo đúng định dạng nó hiện ra); tên nhóm "CÀI ĐẶT" tiếng Anh sửa sau lần thử cuối.
