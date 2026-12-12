# Hướng phát triển sau RC36 — ưu tiên giữ save

| Đợt | Nội dung | Điều kiện triển khai |
| --- | --- | --- |
| RC37 | Kiểm thử/ngăn xung đột Ngự Thú và ảnh riêng trên bản game live; thêm tên bản địa hóa cho nút mod, hạn chế tạo UI mới. | Người chơi test 3 khung màn hình, Ngự Linh với/không Họa Đồ Giám, 2 kiếp. |
| RC38 | Gia Tộc: **Từ Đường** cầu khí vận ngắn hạn; Tông Môn: **Đăng Tiên Đài** cầu công đức; Thành Trấn: **Miếu Thành Hoàng** cầu bình an/thịnh vượng. Cùng ngân sách tài nguyên/cooldown để cân bằng 3 hướng. | Có hook khí vận thực hoặc hiệu ứng stat hợp lệ, dữ liệu căn cơ đúng quyền cai quản. |
| RC39 | **Thần Hồn Hộ Mệnh** làm vật phẩm/hộ phù dùng một lần, chi phí tu vi/thần hồn khi tặng NPC. Ưu tiên game hook sát tử/trốn thoát; không hứa 100% chạy trốn nếu API không hỗ trợ. | Xác minh API chiến đấu và hành vi `h` hợp lệ, kiểm không mất đồ khi bỏ chạy. |
| RC40 | Tà Mạch mở rộng: chủ động tấn công/giết NPC nếu API cho phép; giam giữ, trốn thoát, trả thù, thải bổ khí huyết/tu vi; động phủ và danh vọng/hận thù. Liên động với Khai Tông chỉ khi bật cả hai. | Xác nhận NPC identity, quyền lãnh địa và hành vi chiến đấu có thể commit/save; tránh đồng hóa giam giữ thành tình cảm tự nguyện. |
| Phi Thăng 0.2 | Quái, map, vật phẩm, công pháp, sự kiện cho cảnh giới 6–8; sửa công thức đột phá và thưởng để không bị lặp gameplay Hóa Thần. | Thử game trực tiếp với `mod.addRealm`; cần xác nhận thứ tự mod và cân bằng. |

**Quy tắc:** không ghi đè ID mod, không sửa save ngoài `modData` nếu game chưa có API, không sửa NPC ngoài hook chính thức. Giữ mod con độc lập và phối hợp có điều kiện. Sau khi có bản chạy thực tế mới tiến hành tối ưu mã toàn bộ bằng Codex.
