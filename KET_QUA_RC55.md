# KẾT QUẢ RC55 · Sửa lỗi tạo hiện thân NPC cho linh thú

Mã: `2.0.0-beta.2-rc.55`. Không đổi save hay ID.

## Lỗi (người chơi báo trên Discord)
"Save vượt giới hạn kiểm tra quan hệ. Chưa thể xác nhận ID trống để tạo NPC." khi bấm Tạo hiện thân NPC cho linh thú đã Hóa Hình.

- Nguyên nhân: trước khi tạo NPC, mod quét toàn bộ save (tối đa 100.000 nút) tìm tham chiếu tới ID dự kiến. Save chơi lâu vượt giới hạn nên luôn bị chặn. Ở kiếp Thế giới sống, NPC được tạo bằng API `createNpc` chính thức: game tự cấp ID mới, ID dự kiến không hề được dùng, nên phép quét vừa thừa vừa nặng.
- Sửa: bỏ quét khi dùng `createNpc` chính thức. Đường tạo NPC cũ (kiếp trước Thế giới sống) vẫn kiểm tra; nếu quét bị giới hạn thì kiểm bằng chuỗi JSON của save thay vì chặn luôn.
- Cùng loại: nút **Cứu hộ NPC** (giữ nguyên ID cũ) chặn mọi save lớn hơn 8.000 nút dù kết quả quét không được dùng. Đã bỏ chặn.
- Test `test_rc55_tao_npc.cjs`: save 120.000+ nút, RC54 báo đúng lỗi trên, RC55 tạo được 1 NPC.

## Bản cập nhật game (kiểm 2026-12-12)
- Chuỗi phiên bản vẫn `0.3.2`, nhưng bản dựng mới có thêm khoảng 120 mô-đun nội bộ (chiến đấu, bản đồ, bí cảnh, tin nhắn…), không mô-đun nào bị bỏ.
- Bộ hàm mod (`addAction`, `modify`, `addTickHook`, `addFinishHook`, `setMap`, `patch`…) và 32 điểm `modify` (có `travelBlock`, `placeActivities`, `itemUseBlock`) giống bộ tài liệu 0.3.2.
- Cơ chế ghen (`family_jealousy`: `rollJealousy`, `applyJealousy`) vẫn còn; mảng `afterBond` có 6 móc. Chưa có sự kiện `playerBond` hay hook phản ứng ghen mới (các API trong báo cáo RC54 vẫn cần xin).
- Mod (bản RC51 đang cài trên trình duyệt) nạp không lỗi trên bản game mới; các hàm nội bộ mod dùng vẫn còn.

## Đã thử
- Toàn bộ test Node/Chromium + mock game. Chưa thử trên save thật của người báo lỗi.
