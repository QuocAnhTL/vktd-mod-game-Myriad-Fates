# BÀN GIAO CHO CLAUDE · VẠN KIẾP – TIÊN DUYÊN RC44 BETA

> **Tài liệu ưu tiên khi mở gói này bằng Claude.** Hãy đọc toàn bộ tệp này trước khi sửa mã. Sau đó đọc `BAN_GIAO_SANG_CHAT_MOI_RC44.md` để nắm lịch sử và phạm vi RC44. Nếu hai tài liệu có khác biệt về phần donate, ưu tiên nội dung cập nhật trong tài liệu này và mã nguồn hiện tại.

## 1. Trạng thái gói

- Tên: **Vạn Kiếp · Tiên Duyên RC44 Beta**
- Mod ID: `van_kiep_tien_tai` — tuyệt đối không tự ý đổi.
- Phiên bản trong `mod.yaml`: `2.0.0-beta.2-rc.44`.
- Đây là gói chứa cả mã nguồn phát triển, tài nguyên, kiểm thử và `main.js` đã dựng.
- Nền phát triển: RC43 Beta; các tính năng trước RC44 cần được giữ nguyên trừ khi người dùng yêu cầu thay đổi cụ thể.

## 2. Thay đổi hiện có ở RC44

1. Thêm mục **✦ Ủng hộ phát triển mod** ở cuối thanh menu bên trái của Trung tâm Tiên Duyên. Mục này dùng `details/summary`, mặc định đóng; ảnh QR chỉ được nạp khi người chơi chủ động mở mục.
2. Dùng QR VietQR do người dùng cung cấp. Không thay QR, số tài khoản, tên người nhận hoặc ngân hàng nếu chưa được người dùng yêu cầu.
3. Nội dung trong mục donate hiện có:
   - Nêu rõ đây là QR donate trực tiếp cho người phát triển mod.
   - Mục đích là hỗ trợ chi phí mua và duy trì các gói AI để tiếp tục phát triển/cập nhật mod.
   - Khoản ủng hộ không dành cho Ad hoặc ban quản trị cộng đồng.
   - Việc đặt QR đã được xin phép Ad trước đó.
   - Donate tự nguyện, không ảnh hưởng quyền truy cập hay tính năng.
4. Biểu trưng nút nổi và huy hiệu tiêu đề là biểu trưng kiếm ngọc–liên hoa riêng cho Tiên Duyên; biểu tượng Tà Mạch trong danh sách dùng `⚚` thay âm dương.
5. Phần ghi chú donate đã được đồng bộ ở cả `main.js` và nguồn `integration/rc39_hub.js.part`.

## 3. Lưu ý về phần donate

Đoạn cảnh báo cần được giữ rõ nghĩa, không được rút gọn thành donate chung cho mod hoặc donate cho Ad:

> **Lưu ý trước khi chuyển khoản:** Đây là QR donate trực tiếp cho người phát triển mod, nhằm hỗ trợ chi phí mua và duy trì các gói AI để tiếp tục phát triển, cập nhật mod. Khoản ủng hộ này không dành cho Ad hoặc ban quản trị cộng đồng. Nội dung và việc đặt QR đã được xin phép Ad trước đó.

Sau cảnh báo có thể giữ phần giới thiệu donate tự nguyện và câu xác nhận không ảnh hưởng quyền truy cập/tính năng. Không được diễn đạt như thể Ad/ban quản trị đứng ra thu tiền hoặc bảo chứng giao dịch.

## 4. Quy tắc sửa mã bắt buộc

- **Không chỉ sửa `main.js`.** `main.js` là tệp được sinh tự động; sửa nguồn trong `integration/*.js.part` rồi dựng lại.
- Lệnh dựng:
  ```bash
  python3 integration/build.py
  ```
- Kiểm tra cú pháp:
  ```bash
  node --check main.js
  ```
- Giữ đồng bộ nội dung giữa nguồn và `main.js`.
- Không tự ý đổi mod ID, namespace dữ liệu, ID vật phẩm, action giao dịch, schema save, cấu trúc tương thích hoặc xóa tài nguyên cũ.
- Không đưa save cá nhân của người dùng vào ZIP bàn giao.
- Không tự tiện tối ưu hoặc tái cấu trúc diện rộng khi người dùng chỉ yêu cầu sửa một chi tiết. Làm thay đổi nhỏ, có phạm vi và kiểm tra hồi quy.
- Nếu cần sửa giao diện Trung tâm Tiên Duyên, xem `integration/rc39_hub.js.part`; nếu sửa phần nền/nhận diện hoặc khởi tạo chung, xác định đúng nguồn liên quan trước khi thay đổi.

## 5. Các tệp nên đọc / vai trò

- `mod.yaml`: ID, phiên bản, API và tùy chọn mod.
- `main.js`: mã thực thi cuối cùng được dựng từ nguồn.
- `integration/build.py`: quy trình ghép các phần nguồn thành `main.js`.
- `integration/rc39_hub.js.part`: Trung tâm Tiên Duyên, menu, giao diện và mục donate.
- `integration/compose.js.part`: ghép/định tuyến các action.
- `integration/base.js.part`: phần nền và tích hợp chung.
- `integration/ta_mach.js.part`: tính năng Tà Mạch.
- `BAN_GIAO_SANG_CHAT_MOI_RC44.md`: tổng quan bàn giao RC44 trước phần cập nhật cảnh báo donate mới nhất.
- `BAN_GIAO_SANG_CHAT_MOI_RC43.md`: chi tiết kỹ thuật RC43, nhận diện NPC, Tông Môn Kiêu Tử và các giới hạn đã biết.
- Các tệp `KET_QUA_*.md`, `BAT_DAU_*.md`: kết quả kiểm thử và lịch sử thay đổi theo từng phiên bản.

## 6. Kiểm tra đã thực hiện trên gói bàn giao này

> **Cập nhật 06/12/2026:** kết quả kiểm thật (dựng trùng byte, 8 bộ Node đạt, kiểm tĩnh 0 lỗi; test Chromium chưa chạy) nằm ở `KET_QUA_RC44.md`; việc còn mở ở `BAN_GIAO_HOAN_TAT_RC44.md`. Mục này thay cho câu 'chưa chạy lại toàn bộ' bên dưới đối với các bộ Node.

- Đã chỉnh nội dung cảnh báo donate trong cả `main.js` và `integration/rc39_hub.js.part`.
- `node --check main.js`: đạt.
- Chạy `python3 integration/build.py` trên bản giải nén: thành công; `main.js` sau khi dựng lại trùng byte với `main.js` đóng gói.
- Kiểm tra ZIP: giải nén/đọc được, không phát hiện lỗi CRC.
- Các kiểm thử hồi quy RC43 được lưu trong gói nhưng **chưa chạy lại toàn bộ** trong lần chỉ bổ sung tài liệu/cảnh báo donate này. Không được ghi rằng đã chạy lại toàn bộ test nếu chưa thực hiện.

## 7. Việc cần làm khi tiếp tục

1. Trước tiên xác nhận đã đọc tài liệu này và `BAN_GIAO_SANG_CHAT_MOI_RC44.md`.
2. Khi người dùng đưa yêu cầu mới, xác định đúng tệp nguồn và tác động đến save/API/ID trước khi sửa.
3. Trước khi đóng gói, dựng lại `main.js`, chạy `node --check main.js`, chạy các test liên quan trực tiếp và kiểm tra ZIP.
4. Cập nhật tài liệu bàn giao sau mỗi thay đổi có ý nghĩa: nêu rõ tệp đã sửa, hành vi thay đổi, kiểm thử thực sự đã chạy và phần chưa kiểm chứng.
5. Không tự suy diễn yêu cầu tiếp theo. Chờ người dùng giao nhiệm vụ cụ thể.

---

## Tin nhắn khởi động đề xuất cho Claude

Tôi gửi gói phát triển Vạn Kiếp · Tiên Duyên RC44 Beta. Hãy đọc `BAN_GIAO_CHO_CLAUDE_RC44.md` trước, sau đó đọc `BAN_GIAO_SANG_CHAT_MOI_RC44.md` và các tài liệu được chỉ dẫn khi cần. Đây là dự án đang phát triển, vì vậy hãy giữ nguyên mod ID, namespace, ID vật phẩm, schema save, tài nguyên và các tính năng hiện có. Không chỉ sửa `main.js`; hãy sửa đúng tệp nguồn trong `integration/` rồi chạy `python3 integration/build.py`. Trước khi kết luận, kiểm tra cú pháp và chạy test liên quan. Không tự ý tái cấu trúc hoặc thêm tính năng ngoài yêu cầu. Hãy xác nhận đã nắm cấu trúc và chờ yêu cầu tiếp theo.
