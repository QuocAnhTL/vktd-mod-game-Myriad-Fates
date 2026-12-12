# Thiết kế · Bệnh Kiều và lối chơi "Bị giam giữ" (đề xuất RC50, CHƯA làm)

Ngày: 2026-12-10. Yêu cầu của chủ mod: xem xét thêm Bệnh Kiều và lối chơi khi bị NPC Bệnh Kiều bắt giữ, gồm **cách thoát**, **cách phản công**, **chấp nhận yêu tiếp để NPC dần buông lỏng cảnh giác rồi thả ra**.

Hướng này là bản **dung hòa** (đã nêu ở `BAO_CAO_PHAN_TICH_RC48.md` mục B2): bị giam là một chuỗi lựa chọn có lối ra, không khóa cứng và không có kết cục chết người chơi. Cần bạn xác nhận ở cuối tài liệu trước khi viết mã.

## 1. Nguyên tắc
- Không có nội dung tình dục. Cảnh thân mật đều dừng ở mức lời thoại, ánh nhìn, chăm sóc ("mờ cảnh"). Không mô tả chi tiết hành hạ hay máu me.
- Luôn có lối ra ở mọi thời điểm; không soft-lock. Giam giữ có **hạn tối đa** (đề xuất 4 "mùa"); hết hạn thì NPC tự thả kèm hậu quả nhẹ.
- Luôn **báo trước** 2 bước (dấu hiệu) trước khi bị bắt, người chơi có thể can thiệp (dỗ dành, tặng quà, tránh mặt).
- Chỉ có NPC là Bệnh Kiều của mod; mỗi kiếp tối đa 1–2 người; mỗi NPC tối đa 1 sự kiện mỗi năm.
- Dữ liệu nằm trong `modData` của mod (không sửa đặc tính, hảo cảm hay danh phận gốc của game). Save cũ đọc ra "không có Bệnh Kiều".

## 2. Bệnh Kiều (NPC)
Mỗi NPC có đặc tính lưu ở mod: `variant`, `possess` (Chiếm hữu 0–100), `anxiety` (Bất an 0–100), `trust` (Tin tưởng 0–100), `stage`.
- Nguồn: Đạo Lữ có từ Dịch Ước ~20%; NPC hảo cảm ≥ 80 mà người chơi lạnh nhạt lâu: tỉ lệ thấp.
- Biến thể: **Si tình** (hiền, ít bắt giữ), **Ghen tuông**, **Kiểm soát**, **Tự hủy** (dọa tự làm khổ mình; luôn có lựa chọn trấn an).
- Tăng Chiếm hữu/Bất an: người chơi có Đạo Lữ hoặc bạn thân mới, lạnh nhạt, vắng mặt lâu. Giảm: ở bên, tặng quà, **linh thiện** (xem mục 5), nói chuyện thật lòng.
- Ghen tuông thể hiện qua sự kiện có lựa chọn, **không tự hại NPC khác** (không dùng `dieAt`).

## 3. Chuỗi bị giam giữ ("Giam Cầm")
Điều kiện bắt đầu: Tà Mạch bật **và** Chiếm hữu + Bất an vượt ngưỡng **và** đã qua đủ bước báo trước. Có tùy chọn tắt toàn bộ phần giam giữ ("Bệnh Kiều: chỉ sự kiện thường").

Trạng thái giam: `captive = {npc, season, guard, trust, bind, resolve}`
- **Cảnh giác** `guard` (NPC canh phòng, 0–100), **Tin tưởng** `trust`, **Khống chế** `bind` (Nhẹ / Vừa / Chặt), **Ý chí** `resolve` của người chơi (cạn thì khó chống cự).
- Mỗi "mùa" (4 mùa = hết hạn), người chơi chọn **một** hướng:

| Hướng | Cách làm | Thành công | Thất bại / giá phải trả |
|---|---|---|---|
| **Thoát** | Tìm sơ hở; cần Thần thức/Thân pháp, chênh cảnh giới, vật phẩm (Phá Cấm Phù…) | Trốn được: giam kết thúc, NPC Bất an ↑, có thể bị truy; hảo cảm gốc không đổi | `guard` ↑, `trust` ↓, `bind` chặt hơn một bậc |
| **Phản công** | So sức: cảnh giới, thương tích, tà công; một vòng quyết định | Phá vòng khống chế: tổn tu vi tạm thời / thương, NPC bị thương nhẹ, `trust` ↓ mạnh; quan hệ rạn nứt (có đường hòa giải sau) | Bị chế ngự: `bind` ↑, mất Ý chí. **Không ai chết**, không phá hủy NPC |
| **Chấp nhận · dỗ dành** | Ở lại, nói chuyện, nghe kể, chăm sóc, dùng **linh thiện** | `trust` ↑, `guard` ↓, `anxiety` ↓ dần; đủ ngưỡng thì **NPC tự thả** (kết cục "Buông tay"), Bệnh Kiều có thể thuyên giảm | Dỗ sai lúc (NPC đang ghen) thì `anxiety` tăng; chọn lại ở mùa sau |
| **Nhẫn nại** | Giữ im lặng, bảo toàn Ý chí | `resolve` giữ nguyên, mùa trôi | Không tiến triển; hết 4 mùa thì NPC tự thả kèm "dấu vết" (Bất an cao) |

Kết cục: **Trốn thoát**, **Phản công thoát ra**, **Được thả (buông tay)**, **Hết hạn**. Mỗi kết cục để lại ghi chú trong Duyên Ký và một chỉ số dư (ví dụ `trust` cao ⇒ NPC thân thiết hơn; phản công ⇒ cần hòa giải).

Ý "chấp nhận yêu tiếp": được thể hiện bằng chuỗi lựa chọn trấn an có tiến độ rõ (thanh Tin tưởng/Cảnh giác), mỗi lựa chọn cho thấy kết quả dự kiến trước khi xác nhận; không hình ảnh hay câu thoại tình dục.

## 4. Giao diện
- Bảng **Bệnh Kiều** trong hub (nhóm Thế lực & Tà đạo): danh sách NPC có đặc tính (chỉ số, dấu hiệu đã thấy), và khi đang bị giam là màn **Giam Cầm** với 4 nút hướng, thanh `guard/trust/resolve`, nhật ký.
- Banner nhỏ khi bị giam; các hành động của mod (Dịch Ước, Khai Tông…) bị khóa với lý do rõ ràng. **Hành động gốc của game không bị chặn** ở mức mặc định (xem câu hỏi 2).
- Toàn bộ chữ đi qua bộ dịch EN/ZH; thử bố cục điện thoại.

## 5. Kết hợp với phần đã làm ở RC49
- **Linh thiện xoa dịu**: món Ngự Trù (đã có hành động Ban linh thiện cho người phục dịch) mở rộng thành "Mời dùng món" với Bệnh Kiều: giảm `anxiety` và `guard` theo phẩm cấp; mỗi người một món mỗi năm.
- **Tặng quà gốc** vẫn qua hộp tặng quà của game (hảo cảm do game tính).
- **Dịch Ước**: NPC từng phục dịch có tỉ lệ Bệnh Kiều; người chơi thả/ban thưởng làm đổi `trust`.

## 6. Khả thi kỹ thuật (API game 0.3.2)
| Phần | Mức |
|---|---|
| Đặc tính, chỉ số, biến thể, sự kiện có lựa chọn, hòa giải, giam giữ trong phạm vi hành động của mod | **Trực tiếp** (modData + `modAction`) |
| Chặn cả hành động gốc của game khi bị giam | Thay thế `mod.patch`, không ổn định |
| NPC giết NPC khác | `dieAt` nội bộ, không khuyến nghị; **đề xuất bỏ** |
| Người chơi chết | Không có API; **đề xuất bỏ** |
| Phản công bằng trận đấu thật của game | `startEncounter`, không ổn định; đề xuất so sức bằng công thức của mod |
| Đổi danh phận / hảo cảm gốc | Không làm (mod chỉ ghi, game quyết); kết cục "yêu" nếu muốn đổi danh phận thì mở **sự kiện kết giao gốc** |

## 7. Việc làm và kiểm thử (khoảng 1 RC)
1. Nền dữ liệu `modData.benh_kieu` + chuyển đổi save + test save cũ.
2. Đặc tính, tăng/giảm chỉ số theo năm, 8 sự kiện có lựa chọn (gồm 2 bước báo trước).
3. Chuỗi Giam Cầm (4 hướng, 4 mùa, 4 kết cục), tùy chọn tắt.
4. Giao diện hub + bảng + dịch EN/ZH.
5. Test Node (logic, giới hạn, hết hạn, không soft-lock), Playwright (điện thoại), kiểm save cũ, thử game thật.

## Cần bạn xác nhận
1. Chốt **bản dung hòa** ở trên (bị giam có lối ra, không chết người chơi, không cảnh tình dục)? 
2. Khi bị giam, chỉ khóa **hành động của mod** (an toàn, đề xuất) hay thử cả chặn hành động gốc bằng `mod.patch` (có thể xung đột)?
3. Phản công: so sức bằng **công thức của mod** (đề xuất) hay thử mở trận đấu thật của game?
4. Có giữ "NPC hại NPC khác" không? (đề xuất **bỏ**).
5. Giới hạn **4 mùa** và tối đa 1–2 Bệnh Kiều mỗi kiếp ổn chưa?
