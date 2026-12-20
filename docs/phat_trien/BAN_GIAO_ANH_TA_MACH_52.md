# Vạn Kiếp · Tiên Duyên — Bàn giao ảnh Tà Mạch cho Claude
Ngày 20/12/2026 · Cloudinary `y9t6jwmc`.

## Trạng thái
- 52 ảnh Tà Mạch mới đã upload đủ: 44 ảnh nhân vật và 8 ảnh nền. Ảnh 35 đã sửa bàn tay.
- 12 ảnh Tà Mạch cũ cũng có URL hoạt động (8 ảnh thân mật đã có sẵn, 4 ảnh mới bắt về / tra khảo đã được bổ sung giữ nguyên mã).
- 19 ảnh Ngự linh, chân dung Thánh tử/Thánh nữ và Bệnh Kiều đã có sẵn. Không upload lại.
- Đã kiểm tra HTTP 200 và nội dung WebP cho cả 83 URL. 56 ảnh vừa upload được đối chiếu SHA-256 với WebP nguồn, hoàn toàn trùng khớp. Các URL dùng phiên bản thực trả về từ Cloudinary.
- File này chỉ chứa link và quy tắc chọn ảnh. Không cần nhúng hoặc tải ảnh vào ZIP mod. Chưa sửa mod hoặc chạy thử trong game.

## Yêu cầu tích hợp

Dùng bản Tiên Duyên mới nhất đang phát triển. Bản RC67 trong tài liệu cũ chỉ dùng để đối chiếu. Giữ nguyên ID mod `van_kiep_tien_tai`, dữ liệu lưu, lựa chọn ảnh riêng của người chơi và chức năng Ngự linh đang hoạt động.

1. Trong RC67, `CLOUDINARY_ART` là bảng tên file → URL tại main.js (khoảng dòng 664) và `artSource(filename)` tra cứu bảng này (khoảng dòng 893). Bổ sung hoặc cập nhật đúng các tên file dưới đây vào bảng hiện hành, giữ nguyên các ánh xạ có sẵn. Ưu tiên sử dụng URL HTTPS có phiên bản trong bảng để tránh cache ảnh cũ. Không đổi public ID hay tự đặt mã mới.
2. Chọn ảnh Thánh nữ/Thánh tử theo phe gốc và giới tính của NPC, không theo phe người chơi. Chỉ áp vào luồng NPC tương ứng. Bốn hậu tố cố định: `chanh_dao_nu`, `chanh_dao_nam`, `ta_dao_nu`, `ta_dao_nam`. Nếu không rõ phe hoặc giới tính, giữ chân dung đang dùng.
3. Các ảnh sự kiện (chữa thương, đút ăn, xoa đầu, ôm, gối đùi, đào thoát, phản kích, trả tự do, tự nguyện ở lại) chỉ hiện khi sự kiện tương ứng thực sự xảy ra. Tương tác thân mật cần điều kiện tự nguyện và mức thân mật theo logic hiện có của mod. Trả tự do/ở lại là ảnh kết quả sự kiện riêng, hiển thị xong chuyển về trạng thái phù hợp. Nếu đã thoát hoặc được thả, không tiếp tục hiển thị ảnh bị giam.
4. Tại màn Tà Mạch có trạng thái giam giữ, ưu tiên ảnh riêng do người chơi chọn và ảnh sự kiện hiện tại. Khi bắt thành công/áp giải dùng cảnh thân mật thấp. Sau khi đưa về hoặc trong tra khảo dùng `bat_coc`. Ngoài sự kiện, thù hận cực cao dùng bộ thù hận. Khi cả hai chiều thân mật đều cao dùng bộ thân mật cao; khi mức thấp dùng bộ thân mật thấp; khi trung bình dùng bộ thân mật trung bình. Dùng ngưỡng / trường trạng thái đã có trong phiên bản hiện hành, không tự bịa ngưỡng, không chỉ xét một bên hoặc tính trung bình hai chiều. Nếu thiếu dữ liệu hoặc ảnh lỗi thì quay về chân dung thường. Các ảnh thân mật cao chỉ mô tả quan hệ tự nguyện.
5. Tám ảnh nền dùng chung theo địa điểm hoặc sự kiện đã xác định, không dùng làm avatar. Có thể hiển thị nền riêng nếu UI hỗ trợ, không ép ghép với ảnh sự kiện vốn đã có nền. Chân dung 576×768 dùng khung 3:4; ảnh ngang 1280×720 dùng khung 16:9; giữ mặt, tránh kéo giãn và cắt mất nhân vật.
6. RC67 có dòng thông báo chưa hỗ trợ bắt giam sau trận, ấn phong giam giữ, truy sát tự động và tranh theo nhánh (khoảng dòng 15083). Kiểm tra tính năng tương ứng đã được làm trong bản mới nhất chưa. Nếu chưa có, giữ ánh xạ và báo phần còn phải nối, không tự kích hoạt điều kiện sự kiện hoặc thay đổi save.
7. Kiểm tra lỗi URL và fallback, mapping bốn nhân vật, từng sự kiện, độ thân mật hai chiều, thoát giam và thả tự do. Kiểm tra Ngự linh cũ vẫn hiển thị, chạy kiểm tra cú pháp và đóng gói ZIP cài đặt. Báo rõ phần nào chưa thử trong game.

## A. 52 ảnh mới

### 1–8 · Thân mật trung bình và thù hận cực cao

| Cảnh / nhân vật | Tên ảnh | Kích thước | URL HTTPS |
|---|---|---:|---|
| 1 · Thân mật trung bình · Thánh nữ Chính đạo | `ta_mach_than_mat_trung_binh_chanh_dao_nu.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760186/ta_mach_than_mat_trung_binh_chanh_dao_nu.webp |
| 2 · Thân mật trung bình · Thánh tử Chính đạo | `ta_mach_than_mat_trung_binh_chanh_dao_nam.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760208/ta_mach_than_mat_trung_binh_chanh_dao_nam.webp |
| 3 · Thân mật trung bình · Thánh nữ Ma môn | `ta_mach_than_mat_trung_binh_ta_dao_nu.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760213/ta_mach_than_mat_trung_binh_ta_dao_nu.webp |
| 4 · Thân mật trung bình · Thánh tử Ma môn | `ta_mach_than_mat_trung_binh_ta_dao_nam.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760218/ta_mach_than_mat_trung_binh_ta_dao_nam.webp |
| 5 · Thù hận cực cao · Thánh nữ Chính đạo | `ta_mach_thu_han_cuc_cao_chanh_dao_nu.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760203/ta_mach_thu_han_cuc_cao_chanh_dao_nu.webp |
| 6 · Thù hận cực cao · Thánh tử Chính đạo | `ta_mach_thu_han_cuc_cao_chanh_dao_nam.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760228/ta_mach_thu_han_cuc_cao_chanh_dao_nam.webp |
| 7 · Thù hận cực cao · Thánh nữ Ma môn | `ta_mach_thu_han_cuc_cao_ta_dao_nu.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760239/ta_mach_thu_han_cuc_cao_ta_dao_nu.webp |
| 8 · Thù hận cực cao · Thánh tử Ma môn | `ta_mach_thu_han_cuc_cao_ta_dao_nam.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760223/ta_mach_thu_han_cuc_cao_ta_dao_nam.webp |

### 9–16 · Chữa thương và đút ăn

| Cảnh / nhân vật | Tên ảnh | Kích thước | URL HTTPS |
|---|---|---:|---|
| 9 · Chữa thương · Thánh nữ Chính đạo | `ta_mach_chua_thuong_chanh_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760232/ta_mach_chua_thuong_chanh_dao_nu.webp |
| 10 · Chữa thương · Thánh tử Chính đạo | `ta_mach_chua_thuong_chanh_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760249/ta_mach_chua_thuong_chanh_dao_nam.webp |
| 11 · Chữa thương · Thánh nữ Ma môn | `ta_mach_chua_thuong_ta_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760255/ta_mach_chua_thuong_ta_dao_nu.webp |
| 12 · Chữa thương · Thánh tử Ma môn | `ta_mach_chua_thuong_ta_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760259/ta_mach_chua_thuong_ta_dao_nam.webp |
| 13 · Đút ăn · Thánh nữ Chính đạo | `ta_mach_dut_an_chanh_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760245/ta_mach_dut_an_chanh_dao_nu.webp |
| 14 · Đút ăn · Thánh tử Chính đạo | `ta_mach_dut_an_chanh_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760279/ta_mach_dut_an_chanh_dao_nam.webp |
| 15 · Đút ăn · Thánh nữ Ma môn | `ta_mach_dut_an_ta_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760269/ta_mach_dut_an_ta_dao_nu.webp |
| 16 · Đút ăn · Thánh tử Ma môn | `ta_mach_dut_an_ta_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760265/ta_mach_dut_an_ta_dao_nam.webp |

### 17–28 · Xoa đầu, ôm và gối đùi

| Cảnh / nhân vật | Tên ảnh | Kích thước | URL HTTPS |
|---|---|---:|---|
| 17 · Xoa đầu · Thánh nữ Chính đạo | `ta_mach_xoa_dau_chanh_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760273/ta_mach_xoa_dau_chanh_dao_nu.webp |
| 18 · Xoa đầu · Thánh tử Chính đạo | `ta_mach_xoa_dau_chanh_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760290/ta_mach_xoa_dau_chanh_dao_nam.webp |
| 19 · Xoa đầu · Thánh nữ Ma môn | `ta_mach_xoa_dau_ta_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760286/ta_mach_xoa_dau_ta_dao_nu.webp |
| 20 · Xoa đầu · Thánh tử Ma môn | `ta_mach_xoa_dau_ta_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760297/ta_mach_xoa_dau_ta_dao_nam.webp |
| 21 · Ôm · Thánh nữ Chính đạo | `ta_mach_om_chanh_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760302/ta_mach_om_chanh_dao_nu.webp |
| 22 · Ôm · Thánh tử Chính đạo | `ta_mach_om_chanh_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760324/ta_mach_om_chanh_dao_nam.webp |
| 23 · Ôm · Thánh nữ Ma môn | `ta_mach_om_ta_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760307/ta_mach_om_ta_dao_nu.webp |
| 24 · Ôm · Thánh tử Ma môn | `ta_mach_om_ta_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760313/ta_mach_om_ta_dao_nam.webp |
| 25 · Gối đùi · Thánh nữ Chính đạo | `ta_mach_goi_dui_chanh_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760319/ta_mach_goi_dui_chanh_dao_nu.webp |
| 26 · Gối đùi · Thánh tử Chính đạo | `ta_mach_goi_dui_chanh_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760348/ta_mach_goi_dui_chanh_dao_nam.webp |
| 27 · Gối đùi · Thánh nữ Ma môn | `ta_mach_goi_dui_ta_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760340/ta_mach_goi_dui_ta_dao_nu.webp |
| 28 · Gối đùi · Thánh tử Ma môn | `ta_mach_goi_dui_ta_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760336/ta_mach_goi_dui_ta_dao_nam.webp |

### 29–36 · Đào thoát và phản kích

| Cảnh / nhân vật | Tên ảnh | Kích thước | URL HTTPS |
|---|---|---:|---|
| 29 · Đào thoát · Thánh nữ Chính đạo | `ta_mach_dao_thoat_chanh_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760330/ta_mach_dao_thoat_chanh_dao_nu.webp |
| 30 · Đào thoát · Thánh tử Chính đạo | `ta_mach_dao_thoat_chanh_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760355/ta_mach_dao_thoat_chanh_dao_nam.webp |
| 31 · Đào thoát · Thánh nữ Ma môn | `ta_mach_dao_thoat_ta_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760374/ta_mach_dao_thoat_ta_dao_nu.webp |
| 32 · Đào thoát · Thánh tử Ma môn | `ta_mach_dao_thoat_ta_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760360/ta_mach_dao_thoat_ta_dao_nam.webp |
| 33 · Phản kích · Thánh nữ Chính đạo | `ta_mach_phan_kich_chanh_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760369/ta_mach_phan_kich_chanh_dao_nu.webp |
| 34 · Phản kích · Thánh tử Chính đạo | `ta_mach_phan_kich_chanh_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760380/ta_mach_phan_kich_chanh_dao_nam.webp |
| 35 · Phản kích · Thánh nữ Ma môn | `ta_mach_phan_kich_ta_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760393/ta_mach_phan_kich_ta_dao_nu.webp |
| 36 · Phản kích · Thánh tử Ma môn | `ta_mach_phan_kich_ta_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760389/ta_mach_phan_kich_ta_dao_nam.webp |

### 37–44 · Trả tự do và tự nguyện ở lại

| Cảnh / nhân vật | Tên ảnh | Kích thước | URL HTTPS |
|---|---|---:|---|
| 37 · Trả tự do · Thánh nữ Chính đạo | `ta_mach_tra_tu_do_chanh_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760384/ta_mach_tra_tu_do_chanh_dao_nu.webp |
| 38 · Trả tự do · Thánh tử Chính đạo | `ta_mach_tra_tu_do_chanh_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760400/ta_mach_tra_tu_do_chanh_dao_nam.webp |
| 39 · Trả tự do · Thánh nữ Ma môn | `ta_mach_tra_tu_do_ta_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760404/ta_mach_tra_tu_do_ta_dao_nu.webp |
| 40 · Trả tự do · Thánh tử Ma môn | `ta_mach_tra_tu_do_ta_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760416/ta_mach_tra_tu_do_ta_dao_nam.webp |
| 41 · Tự nguyện ở lại · Thánh nữ Chính đạo | `ta_mach_tu_nguyen_o_lai_chanh_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760409/ta_mach_tu_nguyen_o_lai_chanh_dao_nu.webp |
| 42 · Tự nguyện ở lại · Thánh tử Chính đạo | `ta_mach_tu_nguyen_o_lai_chanh_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760427/ta_mach_tu_nguyen_o_lai_chanh_dao_nam.webp |
| 43 · Tự nguyện ở lại · Thánh nữ Ma môn | `ta_mach_tu_nguyen_o_lai_ta_dao_nu.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760432/ta_mach_tu_nguyen_o_lai_ta_dao_nu.webp |
| 44 · Tự nguyện ở lại · Thánh tử Ma môn | `ta_mach_tu_nguyen_o_lai_ta_dao_nam.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760437/ta_mach_tu_nguyen_o_lai_ta_dao_nam.webp |

### 45–52 · Bối cảnh

| Cảnh / nhân vật | Tên ảnh | Kích thước | URL HTTPS |
|---|---|---:|---|
| 45 · Địa lao | `ta_mach_nen_dia_lao.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760422/ta_mach_nen_dia_lao.webp |
| 46 · Mật thất | `ta_mach_nen_mat_that.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760458/ta_mach_nen_mat_that.webp |
| 47 · Phòng giam cao cấp | `ta_mach_nen_phong_giam_cao_cap.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760443/ta_mach_nen_phong_giam_cao_cap.webp |
| 48 · Biệt viện | `ta_mach_nen_biet_vien.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760454/ta_mach_nen_biet_vien.webp |
| 49 · Ôn tuyền | `ta_mach_nen_on_tuyen.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760448/ta_mach_nen_on_tuyen.webp |
| 50 · Đình Viễn Trăng | `ta_mach_nen_dinh_vien_trang.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760468/ta_mach_nen_dinh_vien_trang.webp |
| 51 · Đại điện | `ta_mach_nen_dai_dien.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760464/ta_mach_nen_dai_dien.webp |
| 52 · Đại trận hộ sơn | `ta_mach_nen_dai_tran_ho_son.webp` | 1280×720 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760473/ta_mach_nen_dai_tran_ho_son.webp |

## B. 12 ảnh Tà Mạch cũ — dùng lại mã đã có

| Cảnh / nhân vật | Tên ảnh | Kích thước | URL HTTPS |
|---|---|---:|---|
| Thân mật thấp / áp giải · Thánh nữ Chính đạo | `ta_mach_than_mat_thap_chanh_dao_nu.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797740538/ta_mach_than_mat_thap_chanh_dao_nu.webp |
| Thân mật thấp / áp giải · Thánh tử Chính đạo | `ta_mach_than_mat_thap_chanh_dao_nam.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797740535/ta_mach_than_mat_thap_chanh_dao_nam.webp |
| Thân mật thấp / áp giải · Thánh nữ Ma môn | `ta_mach_than_mat_thap_ta_dao_nu.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797740535/ta_mach_than_mat_thap_ta_dao_nu.webp |
| Thân mật thấp / áp giải · Thánh tử Ma môn | `ta_mach_than_mat_thap_ta_dao_nam.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797740536/ta_mach_than_mat_thap_ta_dao_nam.webp |
| Mới bắt về / tra khảo · Thánh nữ Chính đạo | `ta_mach_bat_coc_chanh_dao_nu.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760534/ta_mach_bat_coc_chanh_dao_nu.webp |
| Mới bắt về / tra khảo · Thánh tử Chính đạo | `ta_mach_bat_coc_chanh_dao_nam.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760529/ta_mach_bat_coc_chanh_dao_nam.webp |
| Mới bắt về / tra khảo · Thánh nữ Ma môn | `ta_mach_bat_coc_ta_dao_nu.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760539/ta_mach_bat_coc_ta_dao_nu.webp |
| Mới bắt về / tra khảo · Thánh tử Ma môn | `ta_mach_bat_coc_ta_dao_nam.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797760524/ta_mach_bat_coc_ta_dao_nam.webp |
| Thân mật cao cả hai chiều · Thánh nữ Chính đạo | `ta_mach_than_mat_cao_chanh_dao_nu.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797740534/ta_mach_than_mat_cao_chanh_dao_nu.webp |
| Thân mật cao cả hai chiều · Thánh tử Chính đạo | `ta_mach_than_mat_cao_chanh_dao_nam.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797740534/ta_mach_than_mat_cao_chanh_dao_nam.webp |
| Thân mật cao cả hai chiều · Thánh nữ Ma môn | `ta_mach_than_mat_cao_ta_dao_nu.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797740535/ta_mach_than_mat_cao_ta_dao_nu.webp |
| Thân mật cao cả hai chiều · Thánh tử Ma môn | `ta_mach_than_mat_cao_ta_dao_nam.webp` | 576×768 | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797740534/ta_mach_than_mat_cao_ta_dao_nam.webp |

## C. 19 ảnh đã có — Ngự linh, chân dung, Bệnh Kiều

Giữ nguyên liên kết ở mod nếu đã đúng. Các link bên dưới đã kiểm tra để Claude đối chiếu khi cần.

| Nhóm | Tên ảnh | URL HTTPS |
|---|---|---|
| Bạch Hạc nữ · gối đùi | `bach_hac_nu_lap.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797737668/bach_hac_nu_lap.webp |
| Ngân Giác Lộc nam · ôm | `ngan_giac_loc_nam_hug.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797737668/ngan_giac_loc_nam_hug.webp |
| Ngân Giác Lộc nữ · ôm | `ngan_giac_loc_nu_hug.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797737668/ngan_giac_loc_nu_hug.webp |
| Ngân Nguyệt Lang nam · gối đùi | `ngan_nguyet_lang_nam_lap.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797737668/ngan_nguyet_lang_nam_lap.webp |
| Ngọc Thố nữ · gối đùi | `ngoc_tho_nu_lap.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797737668/ngoc_tho_nu_lap.webp |
| Thực Thiết Thú nữ · ôm | `thuc_thiet_thu_nu_hug.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797737671/thuc_thiet_thu_nu_hug.webp |
| Thực Thiết Thú nữ · gối đùi | `thuc_thiet_thu_nu_lap.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797737667/thuc_thiet_thu_nu_lap.webp |
| Thánh nữ Chính đạo | `chanh_dao_nu.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797739692/chanh_dao_nu.webp |
| Thánh tử Chính đạo | `chanh_dao_nam.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797739648/chanh_dao_nam.webp |
| Thánh nữ Ma môn | `ta_dao_nu.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797739726/ta_dao_nu.webp |
| Thánh tử Ma môn | `ta_dao_nam.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797739715/ta_dao_nam.webp |
| Bệnh Kiều | `benh_kieu_ghen_tuong_nam.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797738224/benh_kieu_ghen_tuong_nam.webp |
| Bệnh Kiều | `benh_kieu_ghen_tuong_nu.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797738223/benh_kieu_ghen_tuong_nu.webp |
| Bệnh Kiều | `benh_kieu_kiem_soat_nam.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797738223/benh_kieu_kiem_soat_nam.webp |
| Bệnh Kiều | `benh_kieu_kiem_soat_nu.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797738223/benh_kieu_kiem_soat_nu.webp |
| Bệnh Kiều | `benh_kieu_si_tinh_nam.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797738223/benh_kieu_si_tinh_nam.webp |
| Bệnh Kiều | `benh_kieu_si_tinh_nu.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797738223/benh_kieu_si_tinh_nu.webp |
| Bệnh Kiều | `benh_kieu_tu_huy_nam.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797738227/benh_kieu_tu_huy_nam.webp |
| Bệnh Kiều | `benh_kieu_tu_huy_nu.webp` | https://res.cloudinary.com/y9t6jwmc/image/upload/v1797738224/benh_kieu_tu_huy_nu.webp |

Các ảnh Ngự linh dùng đúng khóa loài / giới tính / loại tương tác của `PET_AFFECTION_APPROVED` (hug = ôm, lap = gối đùi). Giữ các khóa cũ. Chân dung thường và Bệnh Kiều dùng theo dữ liệu NPC hiện hành.
