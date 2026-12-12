# Bàn giao RC41 Hotfix

Bản mới nhất: `2.0.0-beta.2-rc.41`, ID `van_kiep_tien_tai`. Không quay về RC40/RC38 nếu tiếp tục sửa. Đọc KET_QUA_RC41.md (kết quả, giới hạn), BAT_DAU_RC41.md (hướng dẫn), BAN_GIAO_SANG_CHAT_MOI_RC40.md (kiến trúc trước hotfix), các tài liệu RC38 (nội dung, compat) và hướng dẫn ảnh trong ZIP.

## Mã nguồn
- `integration/base.js.part`: phần nền, `tuHungSpecies`, `petArtSpecies`, `familiarDisplayName`, `drawFamiliars`, action linh thú.
- `integration/rc39_hub.js.part`: hub RC41, wheel handler capture, drag launcher và lưu prefs. Tên file/HOST_ID cũ giữ để tương thích. Không copy code của mod tham khảo.
- `integration/compose.js.part`: routeGame và UI adapter. Danh sách `nativeDialogActions` là fix cho 4 action Song Tu; không mở rộng tùy tiện sang action nền/tick. Nếu muốn tự trở lại hub sau popup, cần API xác nhận popup đóng, không dùng timer đoán.
- `integration/build.py`: dựng main.js. Không chỉ sửa main.js. Chạy `python integration/build.py` rồi `node --check main.js`.
- `integration/test_rc41_ui.py`, `test_rc40_ui.py` và các test Node trước đây. Cần Python Playwright + Chromium để chạy test UI. `VKT_COMPAT_DIR` trỏ thư mục giải nén gói compat Ẩm Thực RC38 để kiểm đủ 23 ID cũ. `kiem_tinh_noi_dung.py <thư mục CSV game 0.3.1>` kiểm validator tĩnh.

## Ưu tiên tiếp theo
1. Nhận kết quả thử RC41 trên game thật: 4 lỗi, popup native khác, 0/66, chạy cùng mod giao diện. Sửa từ bằng chứng cụ thể.
2. Tinh giản nội dung các trang Ngự Thú/Nhân Mạch/Gia thất/Khai Tông, tránh lặp tabs, giữ dữ liệu cũ, không xóa nội dung nếu chưa có migration.
3. Tiếp tục roadmap RC38–RC40 sau khi ổn định. Không đổi ID mod, ID đồ, namespace save; sao lưu trước khi thử; giữ ảnh, không ghi đè dữ liệu mod khác. Không tuyên bố kiểm thử live nếu chỉ có giả lập.
