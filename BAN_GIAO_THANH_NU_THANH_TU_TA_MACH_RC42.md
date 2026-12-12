# BÀN GIAO Ý TƯỞNG: THÁNH NỮ / THÁNH TỬ CÁC TÔNG MÔN

**Dự án:** Vạn Kiếp · Tiên Duyên 2.0 — mod con **Tà Mạch**  
**Mốc mã nguồn cần dùng:** `tien_duyen_rc42_claude_day_du.zip` — `2.0.0-beta.2-rc.42`, mod ID gói mẹ `van_kiep_tien_tai`; namespace Tà Mạch `vkt_ta_mach`.  
**Trạng thái:** bản bàn giao **đề xuất**, CHƯA triển khai tính năng, CHƯA tạo thêm ảnh.

## 1. Mục tiêu

Bổ sung giao diện/chuỗi tương tác với các nhân vật nổi bật thuộc tông môn (thánh nữ, thánh tử, thiếu chủ, chân truyền nếu game có NPC hợp lệ). Cho người chơi **chính đạo** làm quen, luận đạo, tặng lễ, kết giao, kết minh; người chơi **tà đạo** có thể theo tuyến đối địch/bắt giữ/giữ dịch ước **trong phạm vi API thật của game**. Hai lộ trình cùng sử dụng một NPC, không sinh bản sao. Không coi việc giam giữ/cưỡng ép là đồng thuận tình cảm; không tự mở khóa thân mật/đạo lữ do bị bắt.

### Không cần phủ đủ 73 tông môn ngay

Danh sách giao diện game cho biết có nhiều tông môn (ảnh chụp hiện có hiển thị **73**), nhưng không thể suy ra tất cả đều có NPC giữ danh hiệu thánh nữ/thánh tử, cũng không thể đoán ID NPC từ tên tông. **Chỉ gắn vai trò cho NPC thực tồn tại và được xác thực quan hệ với tông môn qua dữ liệu/API game.** Nếu không có NPC hợp lệ, hiển thị thông báo/để trạng thái dự kiến, không tự ghi một NPC giả vào save.

## 2. Hiện trạng RC42 đã xác minh trong ZIP

1. `mod.yaml` của RC42 bật/tắt nhánh `ta_mach`; Tà Mạch được gói chung với Tiên Duyên.
2. `integration/ta_mach.js.part` đã có `npcCanContract`, action `vkt_ta_mach_ky_uoc`, các kiểm tra tuổi trưởng thành, quan hệ được bảo vệ, NPC thuộc mod khác và `modJob`.
3. RC42 đã sửa nhận NPC do Tiên Duyên tạo và sửa cách đánh dấu cờ công việc: dùng ID gói mẹ `van_kiep_tien_tai` kèm nhãn `Dịch ước Tà Mạch`. Vẫn phải giữ tương thích cờ cũ trên save RC37–RC41.
4. **Dịch Ước** hiện có là cơ chế cưỡng ép *phục dịch theo API `reserveNpc`*, **không đồng nghĩa đã có API bắt cóc sau giao chiến / nhà giam vật lý / bắt NPC tùy ý**. Không quảng bá cơ chế chưa được game hỗ trợ là đã có.
5. `integration/rc36_custom_art.js.part` đã có gán ảnh riêng cho `npc` và `pet`, lưu **IndexedDB cục bộ** (không thêm vào save/modData), và quá trình nhập ảnh nén về canvas 512×512 với WebP chất lượng 0.84. Nên tái sử dụng cho chế độ thử nghiệm.
6. RC42 ghi rõ chưa thử đầy đủ trên website thật/save thật; giữ kế hoạch kiểm thử tách biệt.

## 3. Kiến trúc đề xuất — làm hệ thống trước, ảnh sau

- **Đợt 0 — KHÔNG cần tạo ảnh mới:** thêm mục *Tông Môn Kiêu Tử* trong giao diện Tà Mạch hoặc Nhân Mạch có sẵn, chỉ đọc danh sách NPC hợp lệ, lọc theo tông môn, cảnh giới, danh phận, quan hệ, trạng thái. Nếu không có trường liên kết tông môn được API xác nhận, không giả lập.
- **Hai tuyến tương tác:** chính đạo ưu tiên nói chuyện, luận đạo, tặng lễ, hỗ trợ, tạo thiện cảm bằng cơ chế gốc; tà đạo ưu tiên theo dõi, khiêu chiến/địch đối và Dịch Ước sẵn có **nếu đủ điều kiện**. Chức năng “bắt cóc/giam giữ” riêng chỉ ghi backlog cho đến khi xác nhận API và hậu quả gameplay.
- **Trạng thái minh bạch:** `chưa gặp`, `đã gặp`, `kết giao`, `địch đối`, `đang dịch ước` (khi có cờ thật). Không sáng tạo trạng thái “thuần phục = yêu” hoặc tự sửa hảo cảm/quan hệ.
- **Tái sử dụng:** đọc và hiển thị NPC gốc, dùng action game/mod có sẵn. Lưu thêm tiến độ, nếu cần, trong namespace dữ liệu Tà Mạch, có phiên bản schema và default an toàn; không đổi trực tiếp ID/danh phận của NPC.
- **Không xung đột:** tránh NPC đang có `modJob`/đang đồng hành từ mod khác; giữ các điều kiện bảo vệ đạo lữ, thân nhân, tuổi và quyền sở hữu mod.
- **Nhân vật đặc biệt:** chỉ chọn thánh nữ/thánh tử khi dữ liệu xác minh; các nhãn *Ma Nữ*, *Huyết Đạo Chân Truyền*, *Băng Cung Thánh Nữ*, *Thiếu Tông Chủ* là gợi ý **thể loại mỹ thuật**, không phải nhân vật/tông môn chính thức.

## 4. Chiến lược ảnh: rất ít file, tiết kiệm dung lượng và lượt tạo

| Thời điểm | Số ảnh mới | Nội dung |
|---|---:|---|
| Thử nghiệm chức năng | **0** | Tái dùng ảnh tím hiện có như **minh họa ma đạo** (chỉ khi chủ mod xác nhận có quyền dùng) và fallback chân dung có sẵn |
| Chạy thử diện rộng | **Tối đa 4** | 2 mẫu chính đạo (nam/nữ), 2 mẫu tà đạo (nam/nữ), dùng lại theo *nhóm khí chất* |
| Khi tính năng ổn định | Theo yêu cầu | Một ảnh riêng cho NPC thật sự nổi bật; không tự động mỗi tông/mỗi trạng thái 1 tranh |

- Ban đầu **1 NPC chỉ 1 chân dung**, không cần vẽ 4 ảnh trạng thái bắt giữ, dịu dàng, phản tông, đạo lữ. Biểu cảm/trạng thái biểu diễn bằng chữ/badge UI thay vì tạo thêm file.
- **Một file ảnh dùng cho nhiều NPC có cùng archetype**: `chanh_dao_nu`, `chanh_dao_nam`, `ta_dao_nu`, `ta_dao_nam`. Chân dung riêng, nếu có, ưu tiên theo ID NPC thật. Không gắn mặc định ảnh nữ cho thánh tử hoặc ngược lại.
- Nếu chủ mod muốn xuất file, khuyến nghị **WebP** ở 512–768 px cho avatar/giao diện (khoảng 80–200 KB/ảnh nếu còn nét); giữ bản nguồn chất lượng cao **bên ngoài gói cài**, không đẩy PNG gốc vào mod.
- Dùng tải ảnh khi cần (`lazy loading`), có fallback chữ/ảnh mặc định khi lỗi; không nhúng Base64 lớn vào `main.js` hoặc save. Nếu có hệ ảnh gán cá nhân cục bộ RC36, ưu tiên dùng thử trước khi xây bộ đăng ký ảnh mới.
- Không tự động tải 73 ảnh theo danh sách, không dựng ảnh lặp theo mỗi lần render.

## 5. KHÓA PHONG CÁCH MỸ THUẬT — bám bộ ảnh NGỰ LINH/NGỰ THÚ của Tiên Duyên

**Tham chiếu bắt buộc:** quy chuẩn trong bản Tiên Duyên cũ `van_kiep_tien_tai/tai_lieu_ai_tao_anh/01_QUY_CHUAN_MY_THUAT.md` và hình Ngự Linh đã có. **Không lấy ảnh Vivian/anime gothic tím làm phong cách chủ đạo của toàn bộ tông môn.** Ảnh ma nữ tím đã tạo chỉ dùng làm ngoại lệ minh họa tà/huyễn tông, hoặc điều chỉnh tông để hòa bộ.

- Mỹ thuật **thủy mặc Sumi-e + tiên hiệp Trung Hoa**, minh họa game 2D cao cấp; nét mềm mà rõ nhân vật, vải lụa nhiều lớp, phụ kiện cổ phong tinh tế.
- Màu chính **đen, trắng ngà, xám mực, bạc**, nhấn **màu hệ phái rất tiết chế**: lam bạc băng hệ, đỏ thẫm huyết hệ, tím khói huyễn đạo, lục ngọc mộc hệ.
- Nhân vật trưởng thành, thần thái cao quý và có cá tính; khuôn mặt rõ, tỉ lệ cân đối, tay đúng giải phẫu. Tránh tạo nữ nhân mặc cùng một mẫu váy chỉ thay màu tóc.
- Đối tượng **tu sĩ người** không tự có tai thú, sừng, cánh, đuôi; chỉ thêm đặc trưng phi nhân khi đúng chủng tộc có xác nhận.
- Hậu cảnh sương mờ, mây, núi/đình/trúc, trăng, mực loang ít; **không rối, không lấn chân dung**.
- **Chân dung:** ưu tiên 3:4 hoặc 4:5 với vùng an toàn để cắt avatar vuông; **tranh sự kiện:** 16:9. Mỗi file một nhân vật/cảnh, không ghép lưới và không chữ/watermark.
- Tranh ma đạo có thể tinh nghịch, mê hoặc, nguy hiểm, nhưng không neon quá gắt, không CGI/3D, không chuyển sang gothic phương Tây.

**Mốc ảnh Ngự Linh đã có trong RC42:** phần `CLOUDINARY_ART` của `integration/base.js.part` trỏ tới các ảnh như `ngan_giac_loc_hoa_hinh_nu.webp` và `ngan_nguyet_lang_hoa_hinh_nu.webp`. Khi bắt đầu tạo tranh, **mở xem ảnh thực tế từ những URL đã khai báo trong mã** để đối chiếu nét vẽ, không chỉ dựa vào prompt chữ. Bản ảnh tím ma nữ do người dùng đã duyệt được dùng làm **tham khảo thiết kế một nhân vật tà phái**, không làm chuẩn bảng màu chung.

**Prompt mỹ thuật mẫu (chỉ dùng khi được yêu cầu tạo ảnh):**

> Chân dung một [thánh nữ/thánh tử] **trưởng thành** thuộc nhóm [chính đạo/tà đạo], tính cách [mô tả ngắn], trang phục tiên hiệp cổ phong Trung Hoa nhiều lớp với phụ kiện đúng hệ [x]. Phong cách đồng nhất bộ **Ngự Linh — Vạn Kiếp · Tiên Duyên**: thủy mặc Sumi-e xianxia 2D cao cấp, đen trắng/xám bạc chủ đạo, nhấn [màu] nhẹ, nét thanh tinh xảo, tóc lụa mềm, mặt rõ, ánh mắt có hồn, sương mỏng và kiến trúc tiên môn lùi xa, không rối nền. Nhân vật chiếm 75–85% bố cục, tỷ lệ 3:4, an toàn khi crop avatar, không chữ, không watermark, không CGI/3D, tay và tỉ lệ chính xác.

## 6. Các bước nên yêu cầu đoạn chat làm mod

1. **Đọc ZIP RC42**, `KET_QUA_RC42.md`, `BAN_GIAO_SANG_CHAT_MOI_RC42.md`, các file `integration/ta_mach.js.part`, `integration/rc36_custom_art.js.part`, `integration/compose.js.part`.
2. Kiểm tra API game về NPC, hội tông/quan hệ tông môn và danh hiệu; báo rõ trường nào có thật, phần nào chưa hỗ trợ.
3. Lập thiết kế dữ liệu tối thiểu và UI *đọc trước*; không tạo NPC mới, không tăng save vô hạn.
4. Nếu API phù hợp, triển khai **bản thử không ảnh mới**, dùng ảnh mặc định/ảnh gán cục bộ. Chỉ dùng action đã được bảo đảm, không động thẳng `run.npc` tùy tiện.
5. Kiểm thử: save cũ RC37–RC42; nhiều mod con cùng bật; NPC ngoài mod; NPC chưa trưởng thành; NPC đã có việc; NPC không thuộc tông; xóa/lỗi ảnh; đổi giới tính/danh phận không tự xảy ra; fallback và tải ảnh trên mobile.
6. Chạy build/test RC42 có sẵn, sau đó kiểm tra web/save thật nếu môi trường cho phép. Báo mục chưa kiểm thử, **chưa yêu cầu vẽ thêm ảnh** cho đến khi được chủ mod duyệt.

## 7. Tiêu chí hoàn thành bản đầu

- Có UI danh sách NPC ứng viên đúng dữ liệu; hai lộ trình chính/tà không lẫn điều kiện.
- Tà Mạch giữ các giới hạn/guard của RC42 và không phá Dịch Ước hoặc cờ `modJob`.
- Không thay đổi ngoài ý muốn hảo cảm, danh phận, giới tính, tông môn và save cũ.
- 0–4 ảnh bổ sung tối đa trong giai đoạn đầu; không bắt buộc ảnh mới để hoàn thành bản thử.
- Tính năng nào thiếu API phải ghi **backlog**; không mô tả là đã hoạt động.

**YÊU CẦU CUỐI:** Ưu tiên giữ tương thích và tính năng hoạt động trước. Giữ phong cách Ngự Linh cũ; không phát sinh tranh hàng loạt và không tích hợp ảnh chưa được duyệt.
