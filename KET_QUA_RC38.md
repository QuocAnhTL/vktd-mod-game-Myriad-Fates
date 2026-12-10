# RC38 Beta — kết quả thay đổi

- **Sửa namespace Ẩm Thực:** remap 23 ID món/nguyên liệu từ `item.vkt_am_thuc_*` sang `item.van_kiep_tien_tai_am_thuc_*` khi đăng ký nội dung trong mod chính; 23 icon đổi tên tương ứng. Các item Tiên Duyên vốn có giữ ID.
- **Gói giữ ID cũ:** mod dữ liệu `vkt_am_thuc` tương thích cần bật cùng gói chính trước khi nạp save đã có món cũ. Không thực hiện tự cấp phát hoặc chuyển đổi qua lại, không giả tạo số lượng.
- **Thêm vật phẩm:** danh sách đánh giá registry kiểm 66 ID của gói chính; giao dịch vẫn gọi `core.giveItem` sau khi xác minh `ctx.content.items.has(id)`. Chỉ tìm món đã được game nạp, tránh cấp ID rác.
- **Chiến tranh thật:** danh sách kẻ địch, preview phí và hậu quả từ `tt.game.diplomacyView`/`declarePreview`, `adminDeclareWar` qua Game.act, `adminWarSpoils` sau thắng, `adminOpenBranch` cho gia tộc. Không sửa kho/đất/NPC gốc bằng thao tác tự tạo.
- **Save:** Không đổi namespace `modData.van_kiep_tien_tai`, `modData.vkt_am_thuc`, `modData.van_kiep_phi_thang`, `modData.vkt_ta_mach`, `modData.van_kiep_khai_tong_lap_thanh`.
- **Giới hạn:** không thể chứng minh đã sửa hết lỗi `0/43` trên game trực tuyến; cần Nhật ký Mods để xác định liệu validator còn bác định nghĩa khác.

## Kiểm tra thực tế trước phát hành

- `node --check main.js`: PASS.
- `node integration/test.cjs`: PASS (4 tổ hợp bật/tắt Tà Mạch và Khai Tông; cập nhật số tick/modifier từ RC37).
- `node integration/test_rc34.cjs`: PASS (NPC/save).
- `node integration/test_rc35.cjs`: PASS (tùy chọn chân dung).
- `node integration/test_rc36.cjs`: PASS (Ngự Thú và save).
- `node integration/test_rc37.cjs`: PASS (Đoạt Xá, Huyết Tế, cửa hàng, Ẩm Thực, Phi Thăng).
- `node integration/test_rc38.cjs`: PASS (66 ID hợp lệ, 23 icon/ID cũ, giao dịch thêm vật phẩm và API chinh phạt).
- `node integration/test_treasury_rc34.cjs`: PASS (20 tình huống kho gốc).
- `python integration/test_ui_smoke.py`, `test_rc37_ui.py`: PASS (giao diện giả lập).
- `python integration/test_rc38_war_ui.py`: PASS (thế lực chưa đủ quyền, Tuyên chiến, chặn địch không hợp lệ, cắt đất, mở chi nhánh).
- `test_rc34_game.cjs`, `test_familiar_tabs.cjs`, `test_menu.cjs` cần module Node `playwright` hoặc save/website thực; chưa chạy trong môi trường này. Đã có các kiểm thử Python Chromium ngoại tuyến thay thế cho UI cốt lõi.

**Chưa được xác nhận:** validator mod trực tiếp trên website game và giao dịch chiến tranh trên một save thật. Nếu Tiên Tài vẫn `0/66`, cần Nhật ký Mods và xử lý từng lỗi YAML, không khẳng định đã sửa triệt để.
