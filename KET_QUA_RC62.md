# KẾT QUẢ RC62 — Dịch phần còn thiếu (English / 简体中文)

- Quét lại toàn bộ chữ tiếng Việt trong `main.js` (trích bằng AST) và trong HTML dựng sẵn: còn **~80 câu/đoạn mới từ RC52–RC61 chưa có bản dịch** (Tâm sự & Tri giác Ly Long, Tụ hội Dịch Ước, Ban linh thiện, Bảo khố Khai Tông, Mời dùng linh thiện, chú thích vật phẩm Bếp Linh, Tàng Phương Các, sổ lỗi, Gia Phả, Họa Quyển…). Đã dịch hết: `docs/dich_thuat/bo_sung_rc61.json`.
- Sửa thuật ngữ các bản bổ sung RC58–RC59 cho khớp bảng chốt: Ly Long = Chi Dragon / 螭龙, Tâm sự = Heart-to-heart / 谈心, Dịch Ước = Servitude Pact / 役约, Bếp Linh = Spirit Stove / 灵灶, Bảo khố = Vault / 宝库, Tà Mạch = Heterodox Lineage, Đoạt Xá = Soul Seizure, Thương Phường = Merchant Quarter.
- Nhãn "Giao diện RCxx" ở cả 3 ngôn ngữ giờ tự lấy theo `mod.yaml` (trước đó bản EN/ZH kẹt ở RC57).
- Còn lại chưa dịch chỉ là: CSS, nhật ký console cho nhà phát triển, và chữ "Tiếng Việt" (tên ngôn ngữ). Nội dung YAML (392 trường) và món Bếp Linh đã đủ từ trước.
- Kiểm: biến `{…}` khớp ở mọi dòng bổ sung; test i18n có thêm 5 câu mới (EN, ZH) → đạt. Toàn bộ test: đạt. Bản dịch do AI, chưa có người bản ngữ đọc lại; chưa chạy trong game thật.
