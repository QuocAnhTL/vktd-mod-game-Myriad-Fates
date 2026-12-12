# Bàn giao RC46
Đọc: `KET_QUA_RC46.md` → `KET_QUA_RC45.md` + `HUONG_DAN_PHAT_HANH_CAP_NHAT_RC45.md` → `THIET_KE_SAU_RC44.md` → `BAN_GIAO_HOAN_TAT_RC44.md`.
Giữ mod ID `van_kiep_tien_tai`, ID vật phẩm, schema save. Sửa nguồn trong `integration/`, `python3 integration/build.py`, `node --check main.js`; version đọc từ `mod.yaml`.
Việc còn mở: (1) thử trong game thật RC45 + RC46 (bảng Cập nhật, Điện Nghị Sự); (2) khai `integration/update_config.json` + khóa ký khi có kho GitHub; (3) RC46b: sổ báo cáo tin bản môn, kiểm đường đi của vụ giết người/trộm cắp; (4) RC47 Bệnh Kiều (chờ chủ mod xác nhận kết cục giết NPC/người chơi, xem `THIET_KE_SAU_RC44.md` mục 4); (5) RC48 trích chữ để dịch; (6) cờ giữ việc của Khai Tông (cùng lỗi Tà Mạch đã sửa ở RC42).
Test: `node integration/test_rc46_nghi_su.cjs` và `test_rc45_*.cjs` cần `VKT_JSDOM_DIR=<…/node_modules/jsdom>` (cài jsdom ngoài dự án).
