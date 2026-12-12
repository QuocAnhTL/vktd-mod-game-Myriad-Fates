# KẾT QUẢ RC47 (sửa lỗi RC45/RC46 báo từ điện thoại)

## Lỗi người dùng báo
1. Nhật ký: `Lỗi ở modifier breakthroughChance: tuTien.game chỉ có từ pha ready`.
   - Nguyên nhân: `childHandle.modify().data()` trong `compose.js.part` đọc `tt.game` ngay; modifier có thể chạy trước pha ready nên game ném lỗi.
   - Sửa: đọc trong try/catch, thiếu dữ liệu thì trả `undefined` (mọi nơi gọi đã xử lý `undefined`) => modifier trả giá trị gốc.
2. Mục "Ủng hộ phát triển mod" đè lên menu trên điện thoại (cả khi xoay ngang).
   - Nguyên nhân: mục nằm trong thanh bên có `max-height:185px`; nội dung + QR tràn ra đè nội dung/menu.
   - Sửa: mục Ủng hộ luôn nằm cuối khung nội dung (cuộn được), thanh bên chỉ còn tìm kiếm + menu.

## Kiểm thử
- `test_rc47_layout.py`: Chrome thật, 390x844, 360x640, 844x390, 1280x860; mở Ủng hộ, không đè nav, menu vẫn bấm được. Trước sửa: FAIL (tái hiện lỗi), sau sửa: PASS.
- `test_rc47_modifier.cjs`: mọi modifier chạy trước ready không ném lỗi; thử đột biến (khôi phục code cũ) => test đỏ.
- Toàn bộ test node/Python khác PASS (test_rc40_ui cập nhật số mount 9 -> 11 do thêm bảng Cập nhật và Điện Nghị Sự). `test_rc34_game`/`test_rc43_game` cần URL game thật nên không chạy ở đây.
- CHƯA thử trong game thật / APK điện thoại.

## Gói
- tien_duyen_rc47_cai_dat.zip, latest.json (không chữ ký), giữ rc46 và rc44 trong `previous` để quay lui.
