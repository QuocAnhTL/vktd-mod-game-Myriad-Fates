# KẾT QUẢ RC61 — Sửa lỗi khởi động trên game thật (khẩn)

## Lỗi
RC56–RC60 báo "Mod Vạn Kiếp · Tiên Duyên gặp lỗi khi khởi động: 'get' on proxy: property 'log' is a read-only and non-configurable data property…", sau đó mọi nút của mod báo "không có hành động …" (vd. `linh_thu_bao_ve_nhan_mach`).

## Nguyên nhân
Sổ lỗi RC56 bọc đối tượng `mod` của game bằng `Proxy` trực tiếp. Game thật đưa `mod` có thuộc tính chỉ đọc, không cấu hình được (`log`); Proxy trả bản `bind` của hàm thay vì đúng hàm gốc → JavaScript chặn (bất biến Proxy) → mod dừng ở pha khởi động. Bộ test giả lập dùng đối tượng thường nên không lộ.

## Sửa
- Proxy giờ đặt trên đối tượng rỗng, đọc thuộc tính từ `mod` thật.
- Test mới `test_rc61_frozen_mod.cjs` dựng `mod` đóng băng giống game: RC60 tái hiện đúng lỗi, RC61 qua (129 hành động đăng ký đủ).
- Toàn bộ bộ test cũ: đạt. Chưa chạy RC61 trong game thật.

Save không bị ảnh hưởng: lỗi xảy ra trước khi mod đọc/ghi save.
