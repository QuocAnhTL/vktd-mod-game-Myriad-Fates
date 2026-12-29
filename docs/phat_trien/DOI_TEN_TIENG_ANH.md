# Game sắp đổi tên hàm, biến, content sang tiếng Anh

## Kết quả: 0.3.6a đã ra (29/12/2026, khoảng 11 giờ), mod chạy được, không phải sửa tên nào
Đo trên game thật, trang thử tách riêng, save 114 linh thú, RC96 rồi RC97 (`index-C6ZGH6Jd.js`).

| Kiểm | Kết quả |
|---|---|
| Mô-đun lõi | 804/804 tên cũ còn gọi được, game thêm tên mới bên cạnh |
| Mục xuất | 21.292/21.310 còn. 18 mục không thấy đều là biến tạm bên trong game, mod không dùng |
| Ô trong save (`run`, `nhanVat`, `kinhMach`, NPC, linh thú) và vật phẩm | Không mất, không đổi tên ô nào |
| `tuTien.content` | Đủ 56 nhóm cũ, thêm `gateLocks`, `endings`, `epilogues` |
| Nội dung của mod | 69 vật phẩm, 14 thể chất, 50 NPC, 15 đan phương |
| Ghi rồi tải lại trang | Vuốt ve, Tẩy Huyết, song tu Cửu Vĩ Thiên Hồ, linh thạch: giữ đủ |
| 21 trang của trung tâm, ba nút trong Ngự Linh | Hiện đủ, 0 lỗi |
| Hàm duy nhất mod bọc lại (`npcBusyReason`) | Game có sửa hàm này nên hiện cảnh báo ⚠ ở bản cài từ trước. Đo 7.240 lượt: mã lý do vẫn như cũ, lớp bọc vẫn đúng. Cài lại mod trên 0.3.6a thì cảnh báo tự mất |

**Điểm mới cần biết:** màn Mods ghi mod là **"Đổi luật: còn bật thì Tỉ thí tạm khóa"**. Muốn đấu Tỉ thí thì tắt mod trước (nhớ sao lưu save, vì vào game không có mod là đồ của mod bị gỡ).

**Chưa thử trên 0.3.6a:** bản tiếng Anh, tiếng Trung; cốt truyện chính mới; điện thoại; chạy cùng mod khác.

Viết mã mới: vẫn dùng tên cũ như mã hiện có, đừng trộn hai kiểu tên trong một chỗ. Danh sách tên cũ, tên mới nằm trong gói mod mẫu (Mods → Mod Tools → Tải mod mẫu).

## Ghi chú trước khi 0.3.6a ra (giữ làm lịch sử)
Hải Quân, Discord 29/12, 9:15: thêm cốt truyện chính, mã game đổi nhiều tên sang tiếng Anh. Save cũ chơi tiếp được. **Tên cũ vẫn gọi được, chưa cần sửa mod.** Dễ hỏng nhất là mod dò chữ trong `index-*.js` hoặc thay nguyên một hàm. Anh ấy chưa thử với mod thật. Danh sách tên cũ, tên mới sẽ nằm trong gói mod mẫu (màn Mods).

Lúc 9:50 máy chủ vẫn là 0.3.5o (`index-D0dpn3VP.js`).

**Rà RC96 theo cảnh báo đó:**
| Điểm | Kết quả |
|---|---|
| Dò chữ trong `index-*.js` | Không có chỗ nào |
| Thay nguyên một hàm | Không. Chỉ bọc một hàm: `core/character/npc_busy` → `npcBusyReason` (hiện thân linh thú không bị "bế quan"). Vẫn gọi hàm gốc; gắn không được thì bỏ qua, mod vẫn chạy |
| Gọi hàm lõi bằng tên cũ | Khoảng 40 mô-đun. An toàn nếu tên cũ còn gọi được đúng như thông báo |
| Đọc và ghi ô trong save bằng tên cũ | Gần 2.000 chỗ, trong đó có ghi `linhThach`, `tuVi`, `canhGioi`, `dualYear`, `bond`… **Thông báo không nói rõ phần này, phải thử đầu tiên** |
| Dò chữ trên màn hình | Một chỗ: tìm thẻ "Dưỡng / Tấn giai / Tri giác" để đặt nút trong Ngự Linh. Đổi chữ thẻ thì ba nút ✧ 🐾 🩸 biến mất |

**Mốc so sánh:** đã lưu tên của 804 mô-đun, 21.310 mục xuất và các ô của `run`, nhân vật, NPC, linh thú, vật phẩm ở 0.3.5o vào `localStorage['kq_moc_ten_cu']` của trang thử (địa chỉ có dấu chấm cuối).

**Khi 0.3.6a lên, thử theo thứ tự:**
1. Mở trang thử: mod còn chạy, `vktNotice.errors` trống, save cũ mở được, đủ linh thú.
2. So với mốc trên: tên nào mất, tên nào trong đó mod đang dùng.
3. 66 vật phẩm YAML + 3 tà công còn đủ trong `tuTien.content` và trong túi.
4. Ghi thử rồi tải lại trang: trừ linh thạch, song tu, Tẩy Huyết Đan, nhận bí tịch, đặt tà công.
5. Ba nút trong Ngự Linh; mời đồng hành hiện thân linh thú.
6. Mở lần lượt 21 trang của mod, ba thứ tiếng.
7. Lấy danh sách tên cũ / mới trong gói mod mẫu, chép vào đây.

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
