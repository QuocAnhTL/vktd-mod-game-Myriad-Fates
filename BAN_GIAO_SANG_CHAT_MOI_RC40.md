# Bàn giao Tiên Duyên RC40 Beta

## Prompt cho chat tiếp theo

> Tiếp tục phát triển Vạn Kiếp · Tiên Duyên từ RC40 Beta. Đọc `BAT_DAU_RC40.md`, `BAN_GIAO_SANG_CHAT_MOI_RC40.md`, `KET_QUA_RC40.md` và các tài liệu RC38/RC39. RC40 đã nhúng các bảng chức năng cũ trực tiếp vào trung tâm, có chủ đề/cỡ giao diện, làm mờ, phóng rộng, nút nổi và phím Alt+Shift+T. Giữ save, ID vật phẩm, namespace, và các hành động gốc. Trước khi phát triển tiếp, ưu tiên kiểm thử trực tiếp website với Đa Năng/Trợ Lý, xác nhận đủ 66 vật phẩm, xác nhận native modal/confirm, ảnh và các tab sau chuyển trang. Không tuyên bố đã sửa lỗi nếu chưa kiểm chứng.

## Kiến trúc và điểm đã thay đổi

- `integration/build.py` sinh `main.js`; không chỉnh riêng main.js. Version RC40 trong `mod.yaml` và build.py. Tất cả code gameplay nền từ RC39; chỉ thay UI adapter và một số đường mở cửa sổ gốc.
- `integration/rc39_hub.js.part` giữ tên nội bộ lịch sử để hạn chế đổi cấu trúc; đây là mã RC40. Shadow DOM riêng `#vkt-tien-duyen-hub-rc39`. 13 đích điều hướng dùng 9 panel `mount` đã đăng ký thật. Panel Tiên Tài có đường chọn tab và mở fold chính, không sao chép logic giao dịch. Giữ panel gốc; có fallback nếu mount lỗi. Mỗi lần rời trang hoặc đóng, gọi hàm cleanup/unsubscribe của panel. Không cache form tùy ý để tránh lệnh lỗi thời.
- `integration/compose.js.part`: `vkt40UiAdapter` chỉ bọc handle UI mà Tiên Duyên nhận, ghi lại panel declarations khi addPanel, vẫn đăng ký bản gốc. Khi trung tâm đang mở, openPanel đã biết chuyển trang trong hub; panel ngoài hoặc kit.modal đóng hub. `tt.ui.confirm` tạm ẩn hub, sau Promise khôi phục. Không sửa game UI global hay mod khác. Adapter chỉ áp dụng ready; boot/action/hook logic giữ nguyên.
- `khai_tong.js.part`: đóng hub trước mở HUD quản trị thật; `module_menu.js.part`: đóng trước mở cấu hình game. Các giao dịch cũ không thay đổi.
- Thiết lập UI có khóa riêng `vkt-tien-duyen:hub-ui:v1`; đọc/ghi localStorage có try/catch. Phím Alt+Shift+T không trùng Ctrl+Q của Đa Năng. Nút nổi mặc định phải, có thể chuyển trái hoặc tắt. Cỡ 50–200%, giới hạn cỡ thực theo viewport.
- Tham khảo bố cục/toolbar từ Vạn Kiếp Đa Năng 4.22.1 (Kdarksness, Vĩnh Sinh Giả), Vạn Kiếp Tu Tiên Tool 8.15.2 (Minhndt3, Shgphuoc). Không sao chép logic hoặc ảnh của họ.

## Kiểm thử

Chạy `python integration/build.py`, `node --check main.js`, `python integration/test_rc40_ui.py`, `python integration/kiem_tinh_noi_dung.py <thư mục CSV 0.3.1>`. Test logic Node: test.cjs, test_rc34.cjs, test_rc35.cjs, test_rc36.cjs, test_rc37.cjs, test_rc38.cjs (VKT_COMPAT_DIR trỏ gói tương thích đã giải nén), test_treasury_rc34.cjs. Test DOM Python: test_ui_smoke.py, test_rc37_ui.py, test_rc38_war_ui.py. Test `test_rc39_ui.py` chuyển sang gọi test RC40; bản cũ lưu tại `integration/archive/test_rc39_ui_original.py` để tham khảo, cần ZIP RC39 nếu chạy nguyên bản.

## Ưu tiên sau RC40

1. Kiểm game thật: nút nổi, các mod UI chạy chung, focus/scroll, theme, native popup, xác nhận chiến tranh, chọn NPC và linh thú, thao tác Bếp Linh/Phi Thăng, đóng mở lại nhiều lần. Nếu xung đột, tắt nút nổi hoặc dùng bảng gốc. Không tự gọi action để kiểm khi dùng save chính.
2. Xác nhận lỗi nạp vật phẩm 0/66 (validator, Nhật ký Mods, registry, sau cài lại); không tự cấp lại item chưa đăng ký hoặc restore bằng suy đoán. Gói tương thích Ẩm Thực giữ 23 ID cũ, cài độc lập nếu cần.
3. Dọn nốt các phần dài ở Ngự Thú, Nhân Mạch, Gia thất và Khai Tông, ưu tiên giao diện ngắn, tránh viết lại action. Có thể thiết kế lại từng panel sau khi test thật. Bổ sung lưu nháp an toàn theo từng trường nếu thật sự cần; hiện không giữ nháp khi remount.
4. Tiếp tục lộ trình RC38: chiến tranh, cửa hàng, Từ Đường, Thần Hồn Hộ Mệnh, Huyết Tế, Tà Mạch, cảnh giới Phi Thăng; xử lý API và cân bằng từng bước.

## Tương thích

Giữ `van_kiep_tien_tai`, `vkt_ta_mach`, `van_kiep_khai_tong_lap_thanh`, `vkt_am_thuc`, `van_kiep_phi_thang`. Không đổi 66 ID chính, 23 ID tương thích, schema cũ. Quay lui RC39 nếu có lỗi UI bằng save dự phòng. Không gỡ giữa chừng khi save đã vượt cảnh giới gốc hoặc có đồ mod. Các tài liệu RC38/RC39 vẫn là lịch sử, RC40 là bản mới nhất trong gói.
