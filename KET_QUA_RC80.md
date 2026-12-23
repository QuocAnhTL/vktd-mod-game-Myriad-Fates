# KẾT QUẢ RC80 — tự rà lỗi và tối ưu

Bản này không thêm nội dung mới. Mã định danh mod, vật phẩm và cấu trúc save giữ nguyên.

## 1. Lỗi đã sửa
- **Một lỗi nhỏ làm game tắt cả mod.** Theo tài liệu API của game, khi mod ném lỗi thường trong một hành động, nhịp năm hay sự kiện thì game tắt toàn bộ mod tới lần tải lại. Nạp save lúc mod đang tắt thì game dọn đồ của mod. Đây là một nguyên nhân **có thể** của chuyện mất hảo cảm / công pháp sau khi tải lại, chưa xác nhận được trên game thật.
  Khi giả lập cho mọi móc gặp lỗi, RC79 có 125 móc làm game tắt mod, RC80 còn 0. Giờ thao tác lỗi được hoàn tác và báo người chơi, lỗi ghi vào sổ ở Trung tâm Tiên Duyên, mod chạy tiếp.
- **Song tu với linh thú không cộng chỉ số.** Mod gọi hàm `changeStat` sai chỗ nên chỉ hiện "chưa có API thay đổi". Đã trỏ đúng `character/stats`; tỉ lệ giữ như thiết kế cũ (0,1–0,5% mỗi lần).
- **Đồng bộ tu vi linh thú sang NPC luôn bị từ chối** vì tìm `tuViCan` sai chỗ. Đã trỏ đúng `kernel/realms`.
- Hai hàm `mainConsort` (Đạo Lữ chính) và `isTransformed` (hóa hình) cũng gọi sai chỗ, trước đây chạy bằng đường dự phòng. Giờ dùng hàm của game.
- **Nạp save báo lại "Kết thành Đạo Lữ"** cho mọi Đạo Lữ cũ, kể cả người đã mất. Giờ chỉ báo khi thật sự vừa kết.
- Bệnh Kiều: chặn mã nhân vật lạ (`__proto__`). Tà Mạch: bỏ dòng ghi chú cũ nói chưa có giam giữ.
- Một phần của mod khởi động lỗi thì các phần còn lại vẫn mở được.

## 2. Tối ưu
| Việc | RC79 | RC80 |
|---|---|---|
| Ghi lại cả save sau 6 lần nhặt đồ thường | 6 lần | 0 lần |
| Cập nhật bảng Ảnh riêng (800 NPC) | 38 ms | dưới 1 ms |
| Cập nhật bảng Tà Mạch khi kiếp không đổi | 7–16 ms | khoảng 1 ms |

Hai bảng trên cũng không còn đóng mất ô chọn đang mở. Số đo lấy trên trình duyệt giả lập, máy thật sẽ khác.

## 3. Kiểm thử (giả lập, KHÔNG phải game thật)
- Bấm ngẫu nhiên 41.196 lần trên mọi bảng và gọi thẳng 178.800 lần vào 149 hành động, với 5 kiểu save (mới, thiếu dữ liệu, đầy, thế giới sống, hỏng): không còn lỗi thường nào.
- Chỉ 39 trên 149 hành động chạy tới cùng khi gọi thẳng ngẫu nhiên (52 khi bấm trên bảng), 110 hành động còn lại dừng ở điều kiện của người chơi. Phần này dựa vào các test riêng.
- Mới: `test_rc80_chan_loi.cjs` (trượt với RC79, đạt với RC80) và khung giả lập dùng chung `khung_gia_lap.cjs`. Cần `jsdom`; đặt `VKT_JSDOM_DIR` nếu cài ở chỗ khác.
- Toàn bộ test cũ: đạt. `test_rc43_ui.py` được sửa để thay `run` mới như game thật thay vì sửa thẳng object cũ.

## 4. Còn để ngỏ
- 60 ảnh TD120 chưa có URL.
- Khai Tông đăng ký chức sự bằng mã mod con; chưa rõ game có coi những người đó là đang bận hay không, nên chưa sửa.
