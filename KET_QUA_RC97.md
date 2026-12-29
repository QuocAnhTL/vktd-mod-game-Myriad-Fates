# RC97: link khảo sát trong mod, chạy được trên game 0.3.6a

Ngày 29/12/2026 · game 0.3.6a · mod `2.0.0-beta.2-rc.97`

## Thay đổi
- **Góp ý cho mod:** trang Tổng quan của Trung tâm Tiên Duyên có nút **Mở phiếu khảo sát** và **Sao chép link** (bản APK không mở được tab mới thì sao chép rồi dán vào trình duyệt). Mod chỉ mở trang phiếu, không gửi kèm dữ liệu nào. README và trang tải cũng có link.
- **Sửa báo mất đồ nhầm:** dùng hết một món của mod (ví dụ viên Tẩy Huyết Đan cuối) rồi tải lại sớm thì mod báo "Game đã gỡ đồ của mod khỏi save này" và khuyên khôi phục save cũ, dù không mất gì. Nay túi giảm là mod ghi lại ngay, và lúc vào game mà túi vẫn còn đồ của mod thì không kết luận là bị gỡ. Bị gỡ thật thì vẫn báo như trước.

Không đổi mã vật phẩm, không đổi cấu trúc save.

## Đã kiểm
- **Game thật 0.3.6a, Chrome máy tính, trang thử tách riêng:** save 114 linh thú mở được, 69 vật phẩm của mod đủ, 21 trang hiện đủ, ba nút trong Ngự Linh còn nguyên; vuốt ve, Tẩy Huyết, song tu ghi đúng và còn sau khi tải lại; lặp lại đúng tình huống báo nhầm thì không còn báo. Chi tiết: `docs/phat_trien/DOI_TEN_TIENG_ANH.md`.
- **Phiếu khảo sát:** bấm nút trong game thì mở đúng phiếu ở tab mới; phiếu mở được mà không cần đăng nhập Google.
- **Mô phỏng:** toàn bộ bộ kiểm thử, thêm `test_rc97_khao_sat.py` và `test_rc97_bao_mat_nham.cjs`.

**Chưa kiểm:** điện thoại và bản APK thật; bản tiếng Anh, tiếng Trung trên 0.3.6a; chạy cùng mod khác.

## Nên biết
Màn Mods của game ghi mod là "Đổi luật: còn bật thì Tỉ thí tạm khóa". Đây là luật của game cho mod đổi cơ chế, không phải lỗi.
