# Kết quả RC42 — 2.0.0-beta.2-rc.42

Nền RC41. ID mod, content, ảnh, khóa save, 66 ID vật phẩm và các mod con giữ nguyên.

## Lỗi sửa (tìm bằng đối chiếu `tu-tien.d.ts` game 0.3.1)
1. **Tà Mạch từ chối NPC do Tiên Duyên tạo** (gồm NPC từ Linh thú hóa hình). `npcCanContract` chỉ cho qua `byMod === 'vkt_ta_mach'`, trong khi NPC của Tiên Duyên mang `byMod = 'van_kiep_tien_tai'`. Nay cho qua cả ID gói mẹ; NPC của mod ngoài gói vẫn bị chặn.
2. **Cờ giữ việc Dịch Ước ghi ID mod con.** Game chỉ coi cờ `modJob` là hiệu lực khi mod ghi trong đó đang chạy (`isModActive`); `vkt_ta_mach` không phải mod thật nên cờ bị bỏ qua (NPC vẫn có thể bị giao việc/đồng hành chồng lên, HUD không hiện "Đang lo việc"). Nay `compose.js.part` ghi cờ bằng ID gói mẹ kèm nhãn `Dịch ước Tà Mạch`; Tà Mạch nhận ra cờ của mình qua `jobIsMine` (ID mới + nhãn, hoặc ID cũ).
3. **Tương thích save RC37–RC41:** hợp đồng cũ mang cờ `vkt_ta_mach` vẫn nhận ra, giải ước gỡ được cả hai loại cờ (cờ ID gói mẹ chỉ gỡ khi đúng nhãn). Mỗi nhịp năm, cờ cũ tự được chuyển sang ID gói mẹ (giữ nhãn, hạn); nếu game từ chối thì giữ cờ cũ và thử lại.
4. `vktCoexistenceAudit` đếm cờ Tà Mạch kiểu mới.

## Dịch Ước là cưỡng ép (yêu cầu người chơi)
- Bỏ điều kiện hảo cảm ≥35. Hảo cảm 0 hoặc âm vẫn ép được; vẫn chặn đạo lữ, thân nhân, kẻ thù, NPC chưa trưởng thành, NPC của mod ngoài gói, NPC đang có việc chưa hết hạn.
- Thành bại theo chênh lệch cảnh giới (bạn − đối phương, kẹp −3…+3): xác suất 0.65 + 0.07×chênh, kẹp 0.40–0.90; trung thành khởi đầu 50 + 5×chênh, kẹp 40–70 (trên ngưỡng bỏ đi 22). Số này là chọn tạm, chỉnh trong `ta_mach.js.part` (`ky_uoc`).
- Ép thất bại: không mất phí, không đổi hảo cảm/danh phận, chờ 2 năm.
- Sửa thứ tự: giữ người (`reserveNpc`) trước, trừ phí sau; game từ chối giữ (đang đồng hành/thám hiểm) thì báo lỗi và không mất phí. Trước đây trừ phí trước rồi mới giữ.
- Danh sách chọn NPC xếp theo tên (không còn theo hảo cảm, tránh cắt mất người hảo cảm thấp), tối đa 200, hiện `CG <cảnh giới>` thay `HC`. Chữ nút/ghi chú đổi sang "cưỡng ép".

## Tối ưu gói
- `tien_duyen_rc42_cai_dat.zip`: chỉ mod.yaml, main.js, content, img, ui (bỏ mã nguồn, test, ảnh chụp, tài liệu). Bản đầy đủ để phát triển giữ nguyên.
- 43 ảnh trong `ui/` đều được main.js dùng; không nén lại để khỏi đổi nét tranh. Không minify main.js (khó dò lỗi, lợi ít).

## Chưa sửa (cùng kiểu lỗi)
- **Khai Tông** vẫn ghi cờ `modJob` bằng `van_kiep_khai_tong_lap_thanh` (quản sự thành, chấp sự sơn môn…), nên game cũng không coi là hiệu lực. Chưa đổi vì còn ~12 chỗ kiểm `modJob.mod === ID` và NPC do Khai Tông tạo mang `byMod` riêng; cần quyết định riêng.

## Kiểm thử
- `test_rc42_ta_mach_npc.cjs` (mới): NPC Tiên Duyên ký được và game thấy cờ hiệu lực; NPC mod ngoài bị chặn; giải ước gỡ đúng cờ, không đụng cờ khác nhãn; cờ cũ gỡ được; nhịp năm di trú cờ cũ. Chạy trên main.js RC41 gốc thì **lỗi** ngay ở bước ký NPC Tiên Duyên.
- 7 bộ Node cũ + `kiem_tinh_noi_dung.py` (0 lỗi) đạt; chỉ sửa chuỗi version trong test_rc35/36/38.
- Chưa chạy: test UI Playwright (môi trường không có Chromium), website game, save thật. `isModActive` được suy từ mô tả `.d.ts`, chưa thử trên game thật.
