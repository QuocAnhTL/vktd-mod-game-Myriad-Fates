# KẾT QUẢ RC57 · Bảo khố tông môn + đo tối ưu

Mã: `2.0.0-beta.2-rc.57`. Không đổi save cũ (thêm trường `vault57` trong dữ liệu Khai Tông, `gift57` ở đệ tử).

## Bảo khố & nhiệm vụ tìm đồ (Khai Tông, học theo Tông Môn Mở Rộng)
- Mỗi năm, đệ tử tín nhiệm ≥ 60 (tông môn) hoặc người nhà (gia tộc) có 20%/người mang **vật phẩm thường của game** về Bảo khố, tối đa 3 món/năm, phẩm ≤ cấp cơ nghiệp + 1 và không vượt cảnh giới người chơi. Phẩm thấp dễ gặp hơn.
- Không lấy đồ trấn phái (`thuoc`), đồ theo kiếp, đồ không giá, đồ của Tiên Duyên.
- **Giao nhiệm vụ**: ưu tiên Tất cả / Thảo dược / Khoáng liệu · yêu tài / Đan dược / Phù lục.
- **Rút 1 / Rút hết** về túi (API túi đồ của game). **Thưởng** đệ tử bằng vật phẩm: tín nhiệm +2 + 2×phẩm (tối đa +12), mỗi đệ tử một lần/năm.
- Kho tối đa 120 loại × 999 cái. Là kho riêng của mod: không sửa kho tông gốc, không `mod.patch` (khác Tông Môn Mở Rộng), nên chạy chung được.

## Tối ưu (đo trên Chromium/Node + mock game)
- 100 lần game đổi trạng thái với 800 NPC: bảng đóng 0,34 ms/lần; mở Tiên Tài 1,2 ms/lần; mở Đạo Lữ & Nhân Mạch 0,9 ms/lần. Không còn điểm nóng.
- 5 nhịp thời gian của mod với 3.000 NPC + 3.000 vật phẩm: dưới 0,02 ms/nhịp. Danh sách vật phẩm cho Bảo khố chỉ dựng một lần cho mỗi bộ dữ liệu game.
- Các tối ưu trước vẫn giữ: gom tin Thế giới sống (RC54), bỏ quét save khi tạo NPC (RC55), dùng chung bản sao `readCtx` (RC56).

## Đã thử
- `test_rc57.cjs` (tìm đồ theo nhiệm vụ, lọc phẩm/đồ trấn phái/đồ của mod, rút, thưởng, giới hạn năm) và toàn bộ test cũ đạt.

## Chưa thử
- Trong game thật.
