# Tiên Duyên RC34 BETA · 29/11/2026

Gói nâng từ RC33 bàn giao ngày 29/11, ID van_kiep_tien_tai, phiên bản 2.0.0-beta.2-rc.34. Cài một ZIP qua Cấu hình → Mods và tải lại. Tà Mạch và Khai Tông dùng công tắc cũ. Đa Duyên là mod tùy chọn cài riêng.

## Thao tác mới

- Trong Tà Mạch, chọn Nhập Tà Mạch rồi vào Duyên sư môn. Cũng có nút Cầu duyên trên thẻ NPC phù hợp. Áp dụng cho sư phụ, đệ tử, ân sư và cựu đệ tử còn ở quan hệ quen biết, bằng hữu hoặc tri kỷ. Cần gặp người còn sống ở cùng địa điểm, cả hai đủ 18 tuổi, khác giới, từ 75 hảo cảm và đang ở kiếp Thế giới sống. Game kiểm luật kết duyên, thân tộc và hôn phối NPC.
- Quy tắc riêng của lời cầu duyên này là xác suất nhận lời bằng số hảo cảm tính theo phần trăm, trần 95%. Mỗi người được hỏi một lần mỗi năm. Từ chối giữ quan hệ hiện tại. Khi chấp thuận, danh phận hiện tại chuyển thành Đạo Lữ. Vai truyền dạy chủ động kết thúc. Dấu ân sư/cựu đệ tử và biên niên được giữ trên cùng ID. Việc xuất sư thông thường tiếp tục do game xử lý. Lời cầu duyên không cấp hảo cảm hay thưởng song tu.
- Trong Khai Tông · Lập Thành, chọn Thôn → Tiên thành hoặc Tông → Thánh địa, mở Kho nhà/tông của game, nhập số LT và xác nhận. Bảng hiển thị thế lực, ghế, số dư, thu chi, số tiền trong túi và lý do khóa do game cung cấp. Tông chủ, Gia chủ và Lão Tổ theo quyền của game. Nộp kho không yêu cầu kế thừa cơ nghiệp. Thao tác chuyển tiền dùng adminDeposit. Chức năng nội vụ và kho riêng của mod vẫn theo cơ nghiệp cũ.
- Nhân Yêu Đồng Sinh Đan trong kiếp Thế giới sống lấy xác suất NPC từ conceiveChance rồi nhân 2, tối đa 95%. Linh thú Hóa Hình có liên kết hợp lệ dùng 75%. Giữ hồi 5 năm, thai kỳ 1 năm và cơ chế Đồng Sinh Ấn của kiếp cũ. Save chưa có bảng family có thể dùng đan cho lần đầu. Chỉ khi đậu thai mới tạo cấu trúc members/pending của game. Dữ liệu Gia đình có cấu trúc lỗi sẽ chặn trước khi tiêu đan. Hộp xác nhận ghi tên Đạo Lữ và kiểm lại đối tượng khi bấm.

## Mã và dữ liệu

- integration/ta_mach.js.part bổ sung schoolTie, proposeSchoolBond, schoolButton và action vkt_ta_mach_duyen_su_mon. Hạn ngỏ lời nằm trong modData của Tà Mạch, theo kiếp/năm. Game xử lý thay đổi danh phận và hook khi cưới trong một giao dịch.
- integration/khai_tong.js.part bổ sung nativeTreasury ở renderKind. Kiểm lại tiền, ghế, thế lực, địa điểm và kiếp khi xác nhận.
- integration/base.js.part cập nhật nativeDongSinhEligibility, dong_sinh_cau_tu_2016, mô tả vật phẩm và nút fertility. content/items/van_kiep_tien_tai_gia_that.yaml đồng bộ mô tả.
- integration/build.py, mod.yaml và main.js mang bản RC34. Chạy build.py để sinh main.js. Ghi chú nằm ở tệp này và DOC_TRUOC_KHI_TIEP_TUC.md.
- Tài nguyên ảnh và nội dung NPC của RC33 được giữ nguyên từng byte. Không gộp tranh ngoài. ZIP tham khảo “31 - Đạo Lữ” vượt giới hạn đọc tệp 32 MiB của môi trường. Đã đọc trực tiếp main.js và mod.yaml của Đa Duyên 1.3.0. Mod đó có cơ chế nhiều Đạo Lữ, cầu duyên và chỉnh giới hạn tuổi sinh nở riêng. RC34 không đăng ký lại các hiệu ứng, thay đổi hằng số toàn game hay ghi vào namespace của Đa Duyên.

## Kiểm chứng và bàn giao

Bundle công khai ngày 29/11 là index-NvuI1XHd.js, SHA-256 db9346b589d1e79f31737d88e2f42edd741e5b9a502a2fbab124391f0c73e4dd. Đã dùng Chromium với bản sao web cùng bundle, game 0.3.1/API 1. File save dùng để nhập vào hồ sơ trình duyệt thử nghiệm riêng.

Từ thư mục mod, chạy các lệnh sau.

~~~sh
python3 integration/build.py
node --check main.js
node integration/test.cjs
node integration/test_menu.cjs
node integration/test_familiar_tabs.cjs
node integration/test_rc34.cjs
node integration/test_treasury_rc34.cjs
node integration/test_rc34_game.cjs "$GAME_URL" "$MOD_ZIP" "$SAVE_COPY"
node integration/test_rc34_game.cjs "$GAME_URL" "$MOD_ZIP" "$SAVE_COPY" "$DA_DUYEN_ZIP"
~~~

Bộ thử logic kiểm bốn loại quan hệ sư môn, chấp thuận, từ chối, gửi lặp, kiếp đổi và các trường hợp cấm. Kiểm biên tỷ lệ NPC 60% và 95%, thú 75%, số viên tiêu, thai kỳ, hồi lượt, Gia đình chưa khởi tạo và Gia Phả đang có dữ liệu. Bộ thử kho có 20 ca cho tông và nhà, gồm hủy, sai số tiền, quyền/địa điểm/số dư thay đổi. Bộ thử cũ kiểm bốn tổ hợp bật/tắt, menu và tám ca nhận cửa sổ Ngự Linh.

Ca trình duyệt dùng bản sao kiếp 36, đặt vai sư phụ, đệ tử và Lão Tổ để thử. Kiểm hai lần cài (riêng và chung với Đa Duyên), yêu cầu cũ, giao dịch đổi danh phận khi bị chặn, lưu/tải sau kết duyên, đối chiếu ID NPC và dữ liệu gia đình trước/sau; nộp 10 LT cho kho nhà qua giao diện và dùng Đồng Sinh Đan qua action game. Test không kiểm mọi sự kiện của Đa Duyên. Phần kho tông được kiểm bằng mô phỏng, chưa thử với một save Tông chủ thật. Chưa theo dõi trọn đời sau khi xuất sư hoặc toàn bộ quá trình sinh con qua nhiều năm.

Trước khi cài, xuất save dự phòng. Nếu cần quay lui, cài lại RC33 và tải lại. Muốn quay lại cả danh phận, số tiền và thai kỳ trước khi thử, nhập bản sao save đã xuất. Sang chat mới, gửi ZIP này và đọc DOC_TRUOC_KHI_TIEP_TUC.md trước.
