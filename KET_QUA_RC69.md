# KẾT QUẢ RC69 — 19 ảnh RC68 chuyển sang Cloudinary

- 15 ảnh đã có sẵn trên Cloudinary (y9t6jwmc); tải bổ sung 4 ảnh còn thiếu: `chanh_dao_nam`, `chanh_dao_nu`, `ta_dao_nam`, `ta_dao_nu` (bản `ta_dao_nu` đã sửa tay).
- So khớp SHA-256: cả 19 ảnh trên cloud giống từng byte bản trong mod.
- Mod đọc 19 ảnh này từ Cloudinary như các ảnh linh thú khác; bản gốc chuyển sang `docs/anh_goc_cloud/` (không nằm trong gói cài). Gói cài nhẹ hơn khoảng 3 MB.
- Logic, save, ID, ảnh riêng không đổi. Toàn bộ test (có mock Cloudinary): đạt. Chưa chạy trong game thật.
