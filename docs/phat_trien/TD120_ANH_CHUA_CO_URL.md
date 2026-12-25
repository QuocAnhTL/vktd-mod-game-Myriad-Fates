# TD120 · 88/120 cảnh còn chờ ảnh

> RC86: DP01–DP16 và BK01–BK16 đã có tranh, nằm trong `ui/` của gói cài.

> Sửa ở RC81: bản trước chỉ liệt kê 60 cảnh của Claude. 60 cảnh của ChatGPT (DP, BK, LH) cũng chưa có URL. Prompt vẽ và thứ tự ưu tiên: Claude Doc "Bộ prompt GPT vẽ tranh Tiên Duyên".

Code đã gọi đúng các tên file dưới đây. Thiếu ảnh thì lời kể vẫn chạy bình thường. Có ảnh thì chọn một trong hai cách:

1. **Kèm trong gói (đang dùng):** thu về 1440 × 810 WebP, chất lượng 80 (khoảng 170 KB mỗi ảnh), chép vào `ui/` đúng tên, chạy `python3 integration/build.py`. Bản dựng tự đăng ký mọi tệp `ui/td120_*.webp`. Rồi xóa dòng tương ứng ở bảng dưới.
2. **Qua Cloudinary:** thêm dòng `'tên.webp':'https://res.cloudinary.com/y9t6jwmc/image/upload/vNNN/<thư_mục>/tên.webp'` vào `CLOUDINARY_ART` (file `integration/base.js.part`). Thư mục mới (khác `tien_duyen_mo_rong_112/`) thì nới thêm tên thư mục trong biểu thức `VKT_ART_URL_OK`. Khi đó xóa tệp trong `ui/` cho nhẹ gói.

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
| BK17 | `td120_bk_an_nhan_chua_gui_nam.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Giấu phong thư chưa gửi dưới đáy hộp quạt. |
| BK18 | `td120_bk_an_nhan_chua_gui_nu.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Giấu phong thư chưa gửi dưới đáy hộp quạt. |
| BK19 | `td120_bk_an_nhan_mua_tim_nam.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Đứng trú mưa dưới giàn tử đằng, quạt khép che khóe mắt. |
| BK20 | `td120_bk_an_nhan_mua_tim_nu.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Đứng trú mưa dưới giàn tử đằng, quạt khép che khóe mắt. |
| BK21 | `td120_bk_an_nhan_mo_long_nam.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Chủ động trao thư cho người chơi, hai tay còn vương mực. |
| BK22 | `td120_bk_an_nhan_mo_long_nu.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Chủ động trao thư cho người chơi, hai tay còn vương mực. |
| BK23 | `td120_bk_an_nhan_dong_hanh_nam.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Cùng đi dưới một tán ô, lần đầu cười không dùng quạt che mặt. |
| BK24 | `td120_bk_an_nhan_dong_hanh_nu.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Cùng đi dưới một tán ô, lần đầu cười không dùng quạt che mặt. |
| BK25 | `td120_bk_dien_cuong_ac_mong_nam.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Tỉnh sau ác mộng, ngọc nứt phản chiếu trăng qua rèm. |
| BK26 | `td120_bk_dien_cuong_ac_mong_nu.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Tỉnh sau ác mộng, ngọc nứt phản chiếu trăng qua rèm. |
| BK27 | `td120_bk_dien_cuong_tam_canh_nam.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Đối diện bóng phản chiếu méo trên mặt hồ, thần sắc giằng xé. |
| BK28 | `td120_bk_dien_cuong_tam_canh_nu.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Đối diện bóng phản chiếu méo trên mặt hồ, thần sắc giằng xé. |
| BK29 | `td120_bk_dien_cuong_tu_cuu_nam.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Tự ngồi tĩnh tâm bên suối khi làn ma khí cuối cùng tan đi. |
| BK30 | `td120_bk_dien_cuong_tu_cuu_nu.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Tự ngồi tĩnh tâm bên suối khi làn ma khí cuối cùng tan đi. |
| BK31 | `td120_bk_dien_cuong_han_ngoc_nam.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Đặt ngọc đã nối bằng đường vàng lên lòng bàn tay, thở phào. |
| BK32 | `td120_bk_dien_cuong_han_ngoc_nu.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (chương Bệnh Kiều) | Đặt ngọc đã nối bằng đường vàng lên lòng bàn tay, thở phào. |
| LH01 | `td120_lh_quen_thuoc_nam.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (Duyên mộng) | Gặp một người xa lạ nhưng nhận ra điệu sáo bên bến đò. |
| LH02 | `td120_lh_quen_thuoc_nu.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (Duyên mộng) | Gặp một người xa lạ nhưng nhận ra điệu sáo bên bến đò. |
| LH03 | `td120_lh_mong_vo_nam.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (Duyên mộng) | Bóng cố nhân sau tấm bình phong loang mực trong mộng. |
| LH04 | `td120_lh_mong_vo_nu.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (Duyên mộng) | Bóng cố nhân sau tấm bình phong loang mực trong mộng. |
| LH05 | `td120_lh_di_vat_nam.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (Duyên mộng) | Ghép nửa chiếc khóa đồng với nửa còn lại tại phế tích. |
| LH06 | `td120_lh_di_vat_nu.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (Duyên mộng) | Ghép nửa chiếc khóa đồng với nửa còn lại tại phế tích. |
| LH07 | `td120_lh_ky_uc_nam.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (Duyên mộng) | Nhìn bóng một cội đào năm xưa hiện lên trong gương nước. |
| LH08 | `td120_lh_ky_uc_nu.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (Duyên mộng) | Nhìn bóng một cội đào năm xưa hiện lên trong gương nước. |
| LH09 | `td120_lh_tiep_duyen_nam.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (Duyên mộng) | Hai người tự nguyện thắp lại đèn bên bến cũ. |
| LH10 | `td120_lh_tiep_duyen_nu.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (Duyên mộng) | Hai người tự nguyện thắp lại đèn bên bến cũ. |
| LH11 | `td120_lh_buong_bo_nam.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (Duyên mộng) | Thả chiếc đèn theo dòng nước, mỉm cười chào nhau rồi rẽ lối. |
| LH12 | `td120_lh_buong_bo_nu.webp` | Trung tâm Tiên Duyên → Động Phủ · Duyên mộng (Duyên mộng) | Thả chiếc đèn theo dòng nước, mỉm cười chào nhau rồi rẽ lối. |

## Kim Mao Thử: 6 ảnh khai tên nhưng chưa có trên Cloudinary (đo 24/12/2026: 404)

Nút Ôm / Gối đùi của Kim Mao Thử đang khóa; xoa đầu, sờ đuôi vẫn chạy bằng lời kể. Có ảnh thì tải lên cùng thư mục với ảnh Kim Mao Thử khác, rồi xóa tên ảnh khỏi `PET_ART_PENDING` trong `integration/base.js.part`.

| Tên tệp | Cảnh |
|---|---|
| `kim_mao_thu_thu_xoa_dau.webp` | Dạng thú, được xoa đầu |
| `kim_mao_thu_thu_so_duoi.webp` | Dạng thú, được vuốt đuôi |
| `kim_mao_thu_nu_hug.webp` | Hóa Hình nữ, ôm |
| `kim_mao_thu_nam_hug.webp` | Hóa Hình nam, ôm |
| `kim_mao_thu_nu_lap.webp` | Hóa Hình nữ, gối đùi |
| `kim_mao_thu_nam_lap.webp` | Hóa Hình nam, gối đùi |
