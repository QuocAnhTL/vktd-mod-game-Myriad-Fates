# Tương thích với các mod khác (đối chiếu RC56, 2026-12-12)

| Mod | Phiên bản | Tác giả | Xung đột với Tiên Duyên | Ghi chú |
|---|---|---|---|---|
| Đa Duyên Đạo Lữ | 1.3.0 | Thiên Huyên | Không | Thay luật ghen (`afterBond`), bỏ giới hạn 1 đạo lữ (`CHI_MOT`); 2 MutationObserver toàn trang khá nặng (xem `BAO_CAO_DA_DUYEN_VA_API_BENH_KIEU_RC54.md`). |
| Vạn Kiếp Bình Yên | 1.5.0 | jackk_5m | Không | Viết sẵn để chạy chung: dùng biên nhận song tu `vkt-dual/1`, cờ `vktFamilyConceptionHook`, công bố `interopV1` (`vkt-lovers/1`). Khóa cân bằng khác nhau (`crafting.NAM_CHO_THI_LAI`). |
| Tông Môn Mở Rộng | 0.7.7 | "ChatGPT" | Không | `mod.patch` 9 hàm nội bộ (`admin/goods`, `admin/view`, `admin/stats`, `progress/sect_storage`, `progress/sect_law`) cho tông môn gốc; Khai Tông của Tiên Duyên không đụng các hàm này. Dễ hỏng khi game cập nhật (tự ghi chưa thử runtime). |
| Vạn Bảo Các | 3.5.9 | Thiên Huyên | Không | Cửa hàng/chi nhánh/đấu giá. Không `mod.patch`. Dùng chỗ cắm `mapLayer`, `placeInfo`, `npcCard`, `characterTab`; `modify` `encounterWeight`, `itemTooltip`, `statTooltip` (đều nối chuỗi, không đè). Gọi `readCtx` khi vẽ thẻ NPC/nơi chốn (tốn với save lớn). |

## Học theo trong RC56
- Thông báo nhanh cho kết quả lặt vặt (Bình Yên): tùy chọn `thong_bao_nho`.
- Chú thích vật phẩm qua `modify('itemTooltip')` (Bình Yên, Vạn Bảo Các): nối thêm dòng, giữ dòng của game và mod khác.
- Thao tác ngay trên thẻ NPC (`npcCard`) (Bình Yên, Vạn Bảo Các).
- Sổ lỗi chỉ hiện khi có lỗi, có nút sao chép (Bình Yên).
- Dùng chung bản sao `readCtx` khi vẽ giao diện (Bình Yên).

## Chưa làm (để sau)
- Kho đồ và nhiệm vụ tìm đồ cho tông môn do Khai Tông lập (ý từ Tông Môn Mở Rộng), chỉ dùng dữ liệu của mod.
- Trần hảo cảm mỗi người mỗi năm (khi Bệnh Kiều cần cộng hảo cảm).
