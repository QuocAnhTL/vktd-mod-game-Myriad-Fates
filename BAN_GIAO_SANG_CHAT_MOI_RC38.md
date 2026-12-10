# BÀN GIAO VẠN KIẾP · TIÊN DUYÊN RC38 BETA

**Ngày:** 02/12/2026 · **mod ID chính:** `van_kiep_tien_tai` · **version:** `2.0.0-beta.2-rc.38`.

## Mở đầu đoạn chat mới

> Tiếp tục phát triển Vạn Kiếp · Tiên Duyên từ ZIP `van_kiep_tien_duyen_rc38_beta.zip`. Hãy đọc `BAN_GIAO_SANG_CHAT_MOI_RC38.md`, `BAT_DAU_RC38.md`, `KET_QUA_RC38.md`, file mã `integration/*.js.part`, `integration/build.py`, `mod.yaml` và API game mẫu 0.3.1. Giữ save RC37 và namespace con. Sửa theo từng bản nhỏ, không giả lập thao tác game gốc khi API thật đã hỗ trợ. Kiểm thử offline và ghi rõ giới hạn chưa thử trong website thật.

## Cấu trúc mã

- `main.js` được sinh từ `integration/build.py` (không sửa trực tiếp `main.js` khi muốn nâng cấp lâu dài).
- `integration/base.js.part`: Tiên Duyên, vật phẩm, thêm đồ, hảo cảm, gia thất, ngự thú.
- `integration/khai_tong.js.part`: cơ nghiệp thôn/thành/tông; UI mở chiến dịch gốc từ API Game trong RC38.
- `integration/ta_mach.js.part`: Tà Mạch nền; `integration/rc37_extensions.js.part`: đoạt xá, huyết tế, cửa hàng RC37.
- `integration/am_thuc.js.part`: nấu ăn; `integration/phi_thang.js.part`: cảnh giới sau Hóa Thần.
- `integration/compose.js.part`: gộp mô-đun và giữ dữ liệu tách namespace.
- `content/items/vkt_am_thuc_*.yaml`: **đã đổi item ID** sang `item.van_kiep_tien_tai_am_thuc_*` vì game chỉ chấp nhận `item.<mod_id>_*`. Dữ liệu tay nghề vẫn ở `modData.vkt_am_thuc`.
- Gói độc lập `vkt_am_thuc_legacy_compat_rc38.zip` dùng khi phải giữ **item ID cũ** `item.vkt_am_thuc_*`, không phải tính năng bếp mới.

## Thay đổi RC38

1. Sửa một nguyên nhân validator nội dung: RC37 có 23 món ID `item.vkt_am_thuc_*` nằm trong ZIP mod `van_kiep_tien_tai`; các ID này không tuân thủ yêu cầu namespace. RC38 đăng ký mới dưới tiền tố chính, giữ các ID Tiên Duyên cũ và tạo gói tương thích ID cũ.
2. Danh sách chẩn đoán Tiên Tài kiểm 66 ID (43 nguyên gốc + 23 Ẩm Thực), chỉ cấp ID hiện diện trong `ctx.content.items`. Không tự phát lại món khi mở game.
3. Khai Tông có mục **Chinh phạt · chiếm đất · chư hầu · chi nhánh** dùng `tt.game.diplomacyView`, `declarePreview`, `adminDeclareWar`, `adminWarSpoils`, `adminOpenBranch` theo API chính thức. Các chiến dịch sử dụng hệ thống chiến tranh thật, kho gốc, sự kiện gốc, kết cục đất đai thật. Không thay `run.factionLive`/`run.factionSeats` thủ công, không viết dữ liệu giả.
4. Lãnh địa chỉ tồn tại trong `modData.van_kiep_khai_tong_lap_thanh` (chưa gắn quyền tông/nhà gốc) **không thể** dùng game native war. UI phải nói rõ yêu cầu trở thành Tông Chủ/Gia Chủ của game.

## Vấn đề cần xác nhận khi test thật (quan trọng)

- Ở RC37 người chơi báo `Tiên Duyên: 0/43 vật phẩm đã nạp · mod khác 0 · tổng registry 2090`, kiểm thử vẫn cần kiểm tra **Nhật ký Mods / validator** sau cài RC38. Đổi ID có cơ sở theo API; chưa có bằng chứng trực tiếp website rằng nguyên nhân duy nhất là ID ngoại namespace.
- Nếu vẫn `0/66`, KHÔNG bỏ bước tìm lỗi: chụp Nhật ký Mods, đối chiếu validator YAML từng tệp. Không giả vờ vật phẩm đã nạp; không thêm ID thủ công vào save. Kiểm tra xem lỗi của một YAML làm game từ chối toàn bộ phần content hay không.
- Đặc biệt thử nội dung `npc/`, `recipes/`, `meta/` và các file YAML mới vì validator cũng có thể bác cả mod.
- Bản mod **chưa kiểm thử trực tiếp web game cập nhật ngày 02/12/2026**; API 0.3.1 là nguồn kiểu/hành động.
- Cơ chế chiến tranh chỉ có UI/thao tác mở chiến dịch + nhận chiến lợi phẩm gốc. Không tự thêm tài nguyên/thưởng phụ riêng của Khai Tông khi game chưa cung cấp biên nhận đủ tin cậy.
- Khi nâng cấp RC37 → RC38, món ăn mới tạo sẽ mang ID mới; những món cũ chỉ giữ nhờ gói compat cài trước khi nạp save. Không tự chuyển tên ID qua game (cần kỹ thuật migration *trước* bước prune).
- Mẫu save cần kiểm: có item Tiên Duyên, item Ẩm Thực cũ, cảnh giới Phi Thăng > Hóa Thần, dữ liệu Tà Mạch, Khai Tông, Ngự Thú; không lưu save lúc thiếu mod.

## Quy chuẩn ảnh

- Tiên hiệp thủy mặc cổ phong cao cấp, màu đen-trắng/xám bạc phối sắc nhấn theo linh thú, tranh rõ mặt/tay; pháp bảo và vật phẩm độc lập 1:1 tối thiểu 1024x1024; ảnh nhân vật dọc 3:4. Dùng tài nguyên trong `ui/` và `img/vat/`; không tự lấy ảnh của mod Chân Dung NPC/Họa Đồ Giám. Giữ tùy chọn thay ảnh từ người chơi tách ngoài save.

## Lộ trình đề xuất

1. Xác minh toàn bộ YAML với validator online, sửa thông báo `0/66` nếu còn.
2. Kiểm thử trực tiếp trên save sao chép: thêm vật phẩm và trang bị, cất/lấy, tắt bật Bếp Linh; tránh test lần đầu trên save gốc.
3. Kiểm thử Khai Tông khi có Tông chủ/Gia chủ thật: thông tin đối thủ, phí chiến, chốt kết cục, tranh chấp lãnh địa; thử tính năng chi nhánh nhà.
4. Khi đã có biên nhận chiến thắng hợp lệ, bổ sung tương tác hậu chiến cho lãnh địa mod: chiến lợi phẩm mod/địa bàn/chi nhánh bổ trợ (tránh thưởng trùng game gốc).
5. Sau ổn định tiếp Tà Mạch, Từ Đường, Thần Hồn Hộ Mệnh, chính sách thế lực, tối ưu đa ngôn ngữ.

## Lệnh kiểm thử ngoại tuyến

```sh
python integration/build.py
node --check main.js
node integration/test_rc38.cjs
node integration/test_rc37.cjs
node integration/test_rc36.cjs
node integration/test_rc35.cjs
node integration/test_rc34.cjs
node integration/test_treasury_rc34.cjs
```

**Quan trọng:** Nếu gói compat có vấn đề, không tự ý xóa các vật phẩm cũ khỏi save hay tự phát lại. Luôn có save thô dự phòng.
