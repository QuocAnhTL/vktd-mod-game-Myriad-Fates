# Game sắp đổi tên hàm, biến, content sang tiếng Anh

Nguồn: Hải Quân, Discord `@Modder`, 25/12/2026: "Sắp tới có thể game sẽ update các hàm biến, content, content key qua tiếng anh". Chưa có ngày. Bản 0.3.5k (27/12) chưa đổi.

## Tài liệu 0.3.5k đang nói gì (Mods → Mod Tools → Tải mod mẫu)
- YAML viết khóa tiếng Anh được từ bây giờ: thêm `content_keys: en` vào `mod.yaml`; bảng tên ở `docs/api/keys.md`. Không có dòng ấy thì game hiểu là tên gốc tiếng Việt.
- Phía JS (`tuTien.state()`, `tuTien.content`, `tuTien.game`) vẫn là tên gốc.
- Đổi tên ô trong save thì game tự chuyển save và ghi vào `docs/api-changes.md`. `tuTien.core`, `mod.patch` đổi không báo trước; so bằng `docs/surface.txt`.

## Tiên Duyên phụ thuộc tới đâu (đếm trên RC91)
| Phần | Số lượng | Nếu đổi tên mà mod chưa theo |
|---|---|---|
| Content YAML | 23 tệp, 66 khóa, 1.141 dòng | **Nguy hiểm nhất:** mục nào game không đọc được thì bị bỏ, và vật phẩm ấy bị gỡ khỏi save |
| Ô trong save (`run.nhanVat`, `danhPhan`, `haoCam`…) | Chỉ riêng 30 tên hay dùng nhất: gần 2.000 chỗ | Bảng trống, nút báo "Chưa vào kiếp"; ghi nhầm ô cũ thì save lệch dần |
| Hàm lõi (`core[...]`) | 39 mô-đun | Tính năng liên quan tự khóa hoặc báo thiếu API |

## Việc cần làm
1. **Làm trước được:** đổi 23 tệp YAML sang khóa tiếng Anh kèm `content_keys: en`. Content khai báo trong `main.js` (`patchContent`, `vkt22QueueContent`) cũng phải đổi cùng lúc. Cần tệp mod mẫu 0.3.5k (có `keys.md`). Xong bước này thì phần nguy hiểm nhất không còn phụ thuộc tên cũ.
2. **Khi có danh sách tên mới:** thêm một lớp đọc tên cũ / tên mới ở một chỗ, chạy được cả hai đời game, rồi thử nâng save.
3. Hỏi Hải Quân: có giữ tên cũ song song một thời gian không, `content_keys: vi` có được hỗ trợ không, id vật phẩm của mod (`item.van_kiep_tien_tai_…`) có bị đổi không.
