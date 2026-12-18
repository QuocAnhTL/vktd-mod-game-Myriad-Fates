# KẾT QUẢ RC65 — Khai Tông với game 0.3.4 (cập nhật Thế lực / gia tộc, 18/12/2026)

## Đã kiểm trên game thật 0.3.4 (chỉ đọc, không đụng save)
- Mọi API Khai Tông dùng vẫn còn: `adminView`, `adminDeposit`, `diplomacyView`, `declarePreview`, `adminDeclareWar`, `adminWarSpoils`, `adminOpenBranch`, `world/faction.factionHome`, HUD `adminOpen`.
- `adminView` vẫn trả `key, role, name, tierName, seat, council, treasury{stones, net, purse, depositBlock}` như mod đọc.
- Động phủ trụ sở mới của game lưu ở `run.admin[key].seatCave`, không nằm trong `noiChon[].dongPhu` mà Khai Tông dùng → không lẫn với "động phủ của ta" của mod, không tự cho lập cơ nghiệp mod chồng lên trụ sở.
- Khai Tông không ghi vào `run.admin`, kho, chức vụ hay thế lực gốc → không xung đột dữ liệu với các tính năng 0.3.4.

## Trùng tính năng đã xử lý
- **Bảo khố · nhiệm vụ tìm đồ (RC57)** trùng "Sai người · Sai đi tìm vật" của 0.3.4. Với cơ nghiệp gắn tông/nhà gốc: mod ngừng tự tìm đồ (không nhân đôi nguồn đồ), ẩn ô giao nhiệm vụ, có nút mở thẳng thẻ Sai người. Đồ đã có vẫn rút / tặng được. Cơ nghiệp tự lập của mod (không có tông gốc) vẫn tìm như cũ.
- Bảng mod thêm hàng **"Game đã có sẵn"**: Sai người, Sổ công, Đi sứ / kết minh / chư hầu, Truyền thừa — bấm là mở **đúng thẻ** trong bảng Tông/Nhà gốc (dùng `adminTab` mới của 0.3.4).

## Giữ nguyên (chưa thấy trùng hẳn)
- Sổ đệ tử tiêu biểu, điền viên, thương đội, chức vụ / quyết sách nội vụ của mod: dữ liệu riêng của mod, chạy song song. Game 0.3.4 có Sổ công, Sơn trang… cùng ý tưởng; nếu muốn bỏ hẳn phần của mod thì cần chốt trước vì có dữ liệu save.

## Kiểm thử
- `test_rc65_khai_tong_034.cjs` mới + toàn bộ bộ cũ: đạt (mock). Chưa chạy RC65 trong game thật.
