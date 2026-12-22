# TD120 · 60 cảnh của Claude: tên ảnh chưa có URL

Code đã gọi đúng các tên file dưới đây qua `window.vktTienDuyenPortraits.art(file)`. Ảnh chỉ hiện khi tên được thêm vào bảng `CLOUDINARY_ART` (file `integration/base.js.part`); thiếu ảnh thì lời kể vẫn chạy bình thường.

**Khi có URL:** thêm từng dòng `'tên.webp':'https://res.cloudinary.com/y9t6jwmc/image/upload/vNNN/<thư_mục>/tên.webp'` vào `CLOUDINARY_ART`. Nếu ảnh nằm trong thư mục mới (khác `tien_duyen_mo_rong_112/`), phải nới thêm tên thư mục đó trong biểu thức `VKT_ART_URL_OK`, nếu không ảnh sẽ bị bỏ qua.

| Mã | Tên tệp | Hiện ở đâu | Kịch bản |
|---|---|---|---|
| DU01 | `td120_du_ve_que_nam.webp` | Tà Mạch → Dịch Ước → Hồ sơ Dịch Ước cũ (tranh sự kiện vừa chọn) | Người mãn ước bước qua cổng làng, tay ôm bọc hành lý. |
| DU02 | `td120_du_ve_que_nu.webp` | Tà Mạch → Dịch Ước → Hồ sơ Dịch Ước cũ (tranh sự kiện vừa chọn) | Người mãn ước bước qua cổng làng, tay ôm bọc hành lý. |
| DU03 | `td120_du_tra_quan_nam.webp` | Tà Mạch → Dịch Ước → Hồ sơ Dịch Ước cũ (tranh sự kiện vừa chọn) | Cố nhân khai trương trà quán, tự pha chén trà đầu tiên. |
| DU04 | `td120_du_tra_quan_nu.webp` | Tà Mạch → Dịch Ước → Hồ sơ Dịch Ước cũ (tranh sự kiện vừa chọn) | Cố nhân khai trương trà quán, tự pha chén trà đầu tiên. |
| DU05 | `td120_du_khach_khanh_nam.webp` | Tà Mạch → Dịch Ước → Hồ sơ Dịch Ước cũ (tranh sự kiện vừa chọn) | Chủ động nhận thẻ khách khanh trong buổi gặp tại sơn môn. |
| DU06 | `td120_du_khach_khanh_nu.webp` | Tà Mạch → Dịch Ước → Hồ sơ Dịch Ước cũ (tranh sự kiện vừa chọn) | Chủ động nhận thẻ khách khanh trong buổi gặp tại sơn môn. |
| DU07 | `td120_du_that_hua_nam.webp` | Tà Mạch → Dịch Ước → Hồ sơ Dịch Ước cũ (tranh sự kiện vừa chọn) | Trả lại phong thư niêm kín rồi rời đi vì lời hứa bị quên. |
| DU08 | `td120_du_that_hua_nu.webp` | Tà Mạch → Dịch Ước → Hồ sơ Dịch Ước cũ (tranh sự kiện vừa chọn) | Trả lại phong thư niêm kín rồi rời đi vì lời hứa bị quên. |
| DU09 | `td120_du_doi_thu_nam.webp` | Tà Mạch → Dịch Ước → Hồ sơ Dịch Ước cũ (tranh sự kiện vừa chọn) | Gặp lại người cũ nay là đại diện thương hội đối thủ. |
| DU10 | `td120_du_doi_thu_nu.webp` | Tà Mạch → Dịch Ước → Hồ sơ Dịch Ước cũ (tranh sự kiện vừa chọn) | Gặp lại người cũ nay là đại diện thương hội đối thủ. |
| DU11 | `td120_du_bao_tin_nam.webp` | Tà Mạch → Dịch Ước → Hồ sơ Dịch Ước cũ (tranh sự kiện vừa chọn) | Đội mưa tới báo tin một đoàn buôn của thành đang gặp nạn. |
| DU12 | `td120_du_bao_tin_nu.webp` | Tà Mạch → Dịch Ước → Hồ sơ Dịch Ước cũ (tranh sự kiện vừa chọn) | Đội mưa tới báo tin một đoàn buôn của thành đang gặp nạn. |
| TM01 | `td120_tm_chanh_dao_van_toi_nam.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Đại diện Chính Đạo trình chứng vật trước hội đồng tông môn. |
| TM02 | `td120_tm_chanh_dao_van_toi_nu.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Đại diện Chính Đạo trình chứng vật trước hội đồng tông môn. |
| TM03 | `td120_tm_chanh_dao_bao_oan_nam.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Hẹn một trận phân định ân oán trên đỉnh tuyết, kiếm còn trong vỏ. |
| TM04 | `td120_tm_chanh_dao_bao_oan_nu.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Hẹn một trận phân định ân oán trên đỉnh tuyết, kiếm còn trong vỏ. |
| TM05 | `td120_tm_chanh_dao_luong_thanh_nam.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Trả lại tín vật và khép sổ nợ trước cổng chùa. |
| TM06 | `td120_tm_chanh_dao_luong_thanh_nu.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Trả lại tín vật và khép sổ nợ trước cổng chùa. |
| TM07 | `td120_tm_chanh_dao_hop_tac_nam.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Cùng giữ trận pháp bảo vệ thôn dân dưới mưa đá. |
| TM08 | `td120_tm_chanh_dao_hop_tac_nu.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Cùng giữ trận pháp bảo vệ thôn dân dưới mưa đá. |
| TM09 | `td120_tm_ma_mon_van_toi_nam.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Sứ giả Ma Môn đặt lệnh bài đòi giải thích dưới đèn đỏ. |
| TM10 | `td120_tm_ma_mon_van_toi_nu.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Sứ giả Ma Môn đặt lệnh bài đòi giải thích dưới đèn đỏ. |
| TM11 | `td120_tm_ma_mon_bao_oan_nam.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Cố nhân áo đen chặn đường ở rừng phong, đặt chiến thư xuống đá. |
| TM12 | `td120_tm_ma_mon_bao_oan_nu.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Cố nhân áo đen chặn đường ở rừng phong, đặt chiến thư xuống đá. |
| TM13 | `td120_tm_ma_mon_luong_thanh_nam.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Đốt khế thư cũ trong đỉnh đồng rồi quay lưng rời điện. |
| TM14 | `td120_tm_ma_mon_luong_thanh_nu.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Đốt khế thư cũ trong đỉnh đồng rồi quay lưng rời điện. |
| TM15 | `td120_tm_ma_mon_hop_tac_nam.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Cùng phong ấn vết nứt ma khí dưới chân cổ tháp. |
| TM16 | `td120_tm_ma_mon_hop_tac_nu.webp` | Tà Mạch → Giam Giữ → dưới Hồ sơ người từng bị giữ | Cùng phong ấn vết nứt ma khí dưới chân cổ tháp. |
| DH01 | `td120_dh_cau_hon_nam.webp` | Lễ hội · Đại hôn → Đại hôn | Dâng tín vật cầu hôn trong đình ngắm trăng. |
| DH02 | `td120_dh_cau_hon_nu.webp` | Lễ hội · Đại hôn → Đại hôn | Dâng tín vật cầu hôn trong đình ngắm trăng. |
| DH03 | `td120_dh_chuan_bi_nam.webp` | Lễ hội · Đại hôn → Đại hôn | Chọn vải may hỉ phục bên cửa sổ, thước lụa vắt ngang bàn. |
| DH04 | `td120_dh_chuan_bi_nu.webp` | Lễ hội · Đại hôn → Đại hôn | Chọn vải may hỉ phục bên cửa sổ, thước lụa vắt ngang bàn. |
| DH05 | `td120_dh_bien_hoa_nam.webp` | Lễ hội · Đại hôn → Đại hôn | Cử hành hôn lễ giữa biển hoa xuân. |
| DH06 | `td120_dh_bien_hoa_nu.webp` | Lễ hội · Đại hôn → Đại hôn | Cử hành hôn lễ giữa biển hoa xuân. |
| DH07 | `td120_dh_bi_mat_nam.webp` | Lễ hội · Đại hôn → Đại hôn | Hai người tự nguyện thành hôn bên một ngọn nến trong am núi. |
| DH08 | `td120_dh_bi_mat_nu.webp` | Lễ hội · Đại hôn → Đại hôn | Hai người tự nguyện thành hôn bên một ngọn nến trong am núi. |
| DH09 | `td120_dh_tan_hon_nam.webp` | Lễ hội · Đại hôn → Đại hôn | Cùng dạo thuyền sớm mai sau lễ cưới. |
| DH10 | `td120_dh_tan_hon_nu.webp` | Lễ hội · Đại hôn → Đại hôn | Cùng dạo thuyền sớm mai sau lễ cưới. |
| DH11 | `td120_dh_muoi_nam_nam.webp` | Lễ hội · Đại hôn → Đại hôn | Sau mười năm cùng mở vò rượu đã chôn dưới gốc đào. |
| DH12 | `td120_dh_muoi_nam_nu.webp` | Lễ hội · Đại hôn → Đại hôn | Sau mười năm cùng mở vò rượu đã chôn dưới gốc đào. |
| DH13 | `td120_dh_tram_nam_nam.webp` | Lễ hội · Đại hôn → Đại hôn | Sau trăm năm cùng sửa lại mái đình nơi từng cầu hôn. |
| DH14 | `td120_dh_tram_nam_nu.webp` | Lễ hội · Đại hôn → Đại hôn | Sau trăm năm cùng sửa lại mái đình nơi từng cầu hôn. |
| DH15 | `td120_dh_nghin_nam_nam.webp` | Lễ hội · Đại hôn → Đại hôn | Sau nghìn năm nhìn sơn môn đã đổi thay, tín vật còn nguyên. |
| DH16 | `td120_dh_nghin_nam_nu.webp` | Lễ hội · Đại hôn → Đại hôn | Sau nghìn năm nhìn sơn môn đã đổi thay, tín vật còn nguyên. |
| NT01 | `td120_nt_thu_vi.webp` | Bếp Linh → tab Yến tiệc | Bàn nếm thử gồm các món ngọt, cay và thanh đạm, góc nhìn từ trên cao. |
| NT02 | `td120_nt_mon_cu.webp` | Bếp Linh → tab Yến tiệc | Bát cơm quê trong căn bếp cổ gợi ký ức thời còn phàm nhân. |
| NT03 | `td120_nt_dap_le.webp` | Bếp Linh → tab Yến tiệc | Hộp bánh đáp lễ đặt bên cửa, kèm một nhành hoa. |
| NT04 | `td120_nt_gia_yen.webp` | Bếp Linh → tab Yến tiệc | Mâm cơm gia đình quây quần bên bếp lửa, ánh đèn ấm. |
| NT05 | `td120_nt_hon_yen.webp` | Bếp Linh → tab Yến tiệc | Bàn tiệc cưới với đôi chén hợp cẩn, rèm lụa đỏ son. |
| NT06 | `td120_nt_tong_yen.webp` | Bếp Linh → tab Yến tiệc | Yến tiệc mừng lập tông ở sân chính điện, bàn dài nhiều tầng. |
| NT07 | `td120_nt_dau_bep.webp` | Bếp Linh → tab Yến tiệc | Đại hội trù nghệ với ba bếp và khán đài nhìn từ xa. |
| NT08 | `td120_nt_tuu_lau.webp` | Bếp Linh → tab Yến tiệc | Tửu Lâu đông khách, làn hơi từ xửng hấp bay qua quầy gỗ. |
| KT01 | `td120_kt_ke_vi.webp` | Khai Tông → Tông → Nghị sự nội bộ | Trưởng lão đặt ấn tông chủ trước ghế chủ tọa trống. |
| KT02 | `td120_kt_chieu_mo.webp` | Khai Tông → Tông → Nghị sự nội bộ | Hai đoàn sứ giả cùng mời một đệ tử trưởng thành xuất sắc. |
| KT03 | `td120_kt_thuong_hoi.webp` | Khai Tông → Tông → Nghị sự nội bộ | Thương nhân đối chiếu giá dược liệu trước kho hàng sắp cạn. |
| KT04 | `td120_kt_doc_lap.webp` | Khai Tông → Tông → Nghị sự nội bộ | Đại diện gia tộc phụ thuộc xin tự lập trước hội đồng. |
| KT05 | `td120_kt_be_quan.webp` | Khai Tông → Tông → Nghị sự nội bộ | Đại trưởng lão chủ trì cuộc họp khi tông chủ bế quan. |
| KT06 | `td120_kt_lien_minh.webp` | Khai Tông → Tông → Nghị sự nội bộ | Hai đoàn tông môn trao tín vật liên minh trên cầu đá. |
| KT07 | `td120_kt_co_do.webp` | Khai Tông → Tông → Nghị sự nội bộ | Đệ tử cũ trở về với tư cách tông chủ một phái khác. |
| KT08 | `td120_kt_quyet_nghi.webp` | Khai Tông → Tông → Nghị sự nội bộ | Năm phe đặt thẻ biểu quyết quanh sa bàn lãnh địa. |
