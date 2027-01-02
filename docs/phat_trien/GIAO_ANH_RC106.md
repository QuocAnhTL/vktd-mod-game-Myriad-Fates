# Giao tranh cho ChatGPT · RC106 (02/01/2027)

Đọc `docs/phat_trien/QUY_TAC_TRANH.md` trước khi vẽ. Xem `mau_phong_cach.jpg` trong gói ảnh mẫu: đó là tranh của sáu loài Ngự Thú đã có, tranh mới phải đi cùng một bộ.

## Đang thiếu gì
Đã kiểm trên danh sách Ngự Thú của game 0.3.7d: 57 khuôn, gộp theo đường tiến hóa thành 27 loài.

| Nhóm | Số loài | Tình trạng |
|---|---|---|
| Liệt Không Ưng, Phần Sơn Hổ, Bích Lân Mãng, Huyền Quy, Hỏa Loan, Ly Long | 6 | Đã có tranh Mộng Ảnh |
| 18 loài ở đợt 2, 4 và 5 bên dưới | 18 | **Chưa có tranh nào** |
| Ngọc Tủy Tinh, Sâm Tinh, Tuyết Liên Tinh | 3 | **Không vẽ Mộng Ảnh.** Lời giới thiệu của game tả hình đứa trẻ, thiếu nữ |

Quỷ hồn, thi khôi, khôi lỗi, cổ trùng cũng chưa có tranh: khung Bầu bạn của chúng chỉ có chữ. Linh thú (20 loài) đủ cảnh, không thiếu.

## Cỡ và tên tệp
- Chân dung: dọc 3:4, **1086×1448**. Cảnh: ngang 16:9, **1672×941**. WEBP, nên dưới 600 KB.
- Tên tệp phải đúng từng chữ, không thêm số hay ngày. `{loài}` là mã ở bảng dưới.
- Mỗi loài một bộ **7 tranh**:

| Tệp | Tỉ lệ | Nội dung |
|---|---|---|
| `{loài}_thu_xoa_dau.webp` | 16:9 | Dạng thú trưởng thành được xoa đầu |
| `{loài}_hoa_hinh_nu.webp` | 3:4 | Chân dung nữ |
| `{loài}_hoa_hinh_nam.webp` | 3:4 | Chân dung nam |
| `{loài}_hoa_hinh_nu_xoa_dau.webp` | 16:9 | Nữ được xoa đầu |
| `{loài}_nu_hug.webp` | 16:9 | Ôm, nhân vật nữ |
| `{loài}_hoa_hinh_nam_xoa_dau.webp` | 16:9 | Nam được xoa đầu |
| `{loài}_nam_hug.webp` | 16:9 | Ôm, nhân vật nam |

Mọi nhân vật là người trưởng thành, quần áo nhiều lớp kín đáo. Người chơi chỉ thấy tay, vai hoặc lưng, áo xám mực. Nữ và nam cùng loài dùng chung màu nhấn và đặc điểm loài. **Không vẽ dạng ấu thú.**

## Đợt 1 · Bầu bạn (10 tranh, 16:9) — làm trước
Người chơi đang mở các khung này và chỉ thấy chữ.

| Tệp | Nội dung |
|---|---|
| `bau_ban_hon.webp` | Quỷ hồn áo trắng mờ như khói, ngồi cạnh ngọn đèn nhỏ nghe tu sĩ kể chuyện. Buồn và yên, không rùng rợn |
| `bau_ban_thi.webp` | Thi khôi giáp cũ đứng lặng dưới mái hiên, tu sĩ lau bụi trên vai giáp. Không máu, không thịt rữa |
| `bau_ban_khoi_loi.webp` | Khôi lỗi gỗ và đồng ngồi trên bàn thợ, tu sĩ chỉnh khớp tay; mắt linh thạch sáng nhẹ |
| `bau_ban_trung.webp` | Cổ trùng cánh vàng nhạt đậu trên đầu ngón tay, cạnh hũ sứ và lá dâu |
| `liet_khong_ung_thu_xoa_dau.webp` | Ưng đen bạc lớn cúi đầu trên vách núi |
| `phan_son_ho_thu_xoa_dau.webp` | Hổ vằn lửa nằm phủ phục, nhắm mắt |
| `bich_lan_mang_thu_xoa_dau.webp` | Mãng xà vảy lục ngọc cuộn quanh tảng đá, gác đầu lên tay |
| `huyen_quy_thu_xoa_dau.webp` | Rùa đen đuôi rắn, mai to có chấm tinh tú, bên hồ |
| `hoa_loan_thu_xoa_dau.webp` | Loan điểu đỏ đen dưới cây ngô đồng |
| `ly_long_v2_thu_xoa_dau.webp` | Ly Long vảy lam bạc, sừng bạc giống tranh dạng người của mod, nhô đầu khỏi mặt đầm đêm trăng |

## Đợt 2 · Sáu loài mới (42 tranh) — làm xong loài nào gửi loài đó

| Thứ tự | Mã `{loài}` | Dạng thú | Gợi ý dạng người | Màu nhấn |
|---|---|---|---|---|
| 1 | `hoa_lan` (Hỏa Lân) | Kỳ lân vảy đỏ, bước qua cỏ không gãy ngọn | Hiền và nghiêm, sừng lân nhỏ, vảy đỏ mờ ở thái dương | đỏ chu sa |
| 2 | `thanh_loan` (Thanh Loan) | Loan điểu lông xanh, tiếng hót làm cây khô ra lộc | Dịu dàng, lông vũ xanh cài tóc, tay áo như cánh | xanh thiên thanh |
| 3 | `phe_nguyet_lang` (Phệ Nguyệt Lang) | Sói đen to như trâu, hú làm mờ trăng | Trầm, ít nói, tai sói đen, áo choàng lông | xám trăng |
| 4 | `thien_huyen_ho` (Thiên Huyễn Hồ) | Cáo lửa, xòe đuôi thành khu rừng ảo | Tinh nghịch, tai và đuôi cáo đỏ. **Phải khác hẳn Bạch Linh Hồ trắng:** tóc nâu đỏ, lá phong ảo ảnh | cam lá phong |
| 5 | `phien_giang_giao` (Phiên Giang Giao) | Giao già vảy đen như sắt nguội | Uy nghi, tóc đen xanh, vảy sẫm ở cổ tay. **Khác Ly Long:** không sừng bạc, nền sông dữ | lam thép |
| 6 | `han_thien_bang` (Hàn Thiên Bằng) | Chim bằng sải cánh che nửa trời, bay qua là băng rơi | Lạnh mà ân cần, cánh trắng lam, sương trên mi | trắng băng |

## Đợt 3 · Vẽ lại tranh nhỏ, mờ (22 tranh)
Giữ đúng người, trang phục và tư thế của tranh cũ, chỉ nâng độ nét. Mở link để lấy tranh cũ làm mẫu. Chân dung 1086×1448, cảnh 1672×941 (bốn tranh gối đùi cũ tỉ lệ 4:3, vẽ rộng thêm nền hai bên).

- [`thien_ho_hoa_hinh_nam.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/thien_ho_hoa_hinh_nam.webp)
- [`thien_ho_hoa_hinh_chan_dung.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/thien_ho_hoa_hinh_chan_dung.webp)
- [`ngan_nguyet_lang_hoa_hinh_nam.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/ngan_nguyet_lang_hoa_hinh_nam.webp)
- [`ngan_nguyet_lang_hoa_hinh_nu.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/ngan_nguyet_lang_hoa_hinh_nu.webp)
- [`bach_hac_hoa_hinh_nam.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/bach_hac_hoa_hinh_nam.webp)
- [`bach_hac_hoa_hinh_nu.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/bach_hac_hoa_hinh_nu.webp)
- [`bach_trach_hoa_hinh_nu.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/bach_trach_hoa_hinh_nu.webp)
- [`ngan_giac_loc_hoa_hinh_nam.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/ngan_giac_loc_hoa_hinh_nam.webp)
- [`ngan_giac_loc_hoa_hinh_nu.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/ngan_giac_loc_hoa_hinh_nu.webp)
- [`ngoc_tho_hoa_hinh_nam.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/ngoc_tho_hoa_hinh_nam.webp)
- [`ngoc_tho_hoa_hinh_nu.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/ngoc_tho_hoa_hinh_nu.webp)
- [`thanh_ngoc_linh_xa_hoa_hinh_nam.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/thanh_ngoc_linh_xa_hoa_hinh_nam.webp)
- [`thanh_ngoc_linh_xa_hoa_hinh_nu.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/thanh_ngoc_linh_xa_hoa_hinh_nu.webp)
- [`thuc_thiet_thu_hoa_hinh_nam.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/thuc_thiet_thu_hoa_hinh_nam.webp)
- [`thuc_thiet_thu_hoa_hinh_nu.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/thuc_thiet_thu_hoa_hinh_nu.webp)
- [`ngan_nguyet_lang_nam_lap.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/ngan_nguyet_lang_nam_lap.webp)
- [`bach_hac_nu_lap.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/bach_hac_nu_lap.webp)
- [`ngoc_tho_nu_lap.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/ngoc_tho_nu_lap.webp)
- [`thuc_thiet_thu_nu_lap.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/thuc_thiet_thu_nu_lap.webp)
- [`ngan_giac_loc_nam_hug.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/ngan_giac_loc_nam_hug.webp)
- [`ngan_giac_loc_nu_hug.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/ngan_giac_loc_nu_hug.webp)
- [`thuc_thiet_thu_nu_hug.webp`](https://res.cloudinary.com/y9t6jwmc/image/upload/thuc_thiet_thu_nu_hug.webp)

## Đợt 4 · Sáu loài nữa (42 tranh, mỗi loài 7 tranh như đợt 2)
| Mã | Dạng thú | Màu nhấn |
|---|---|---|
| `liet_son_hung` (Liệt Sơn Hùng) | Gấu lưng sắt cao như tháp | nâu sắt |
| `ban_son_vien` (Bàn Sơn Viên) | Vượn già tay sắt, đeo tràng hạt to, từng nghe kinh ba trăm năm | vàng đất |
| `thanh_vu_hac` (Thanh Vũ Tiên Hạc) | Hạc lông xanh xám đuôi dài, đạp mây. Khác Bạch Hạc trắng | xanh xám |
| `van_anh_bao` (Vân Ảnh Báo) | Báo lông xám đốm mây | xám khói |
| `phu_nhac_quy` (Phụ Nhạc Quy) | Rùa mai như hòn đảo, trên mai có miếu. Khác Huyền Quy | xanh rêu |
| `van_doc_hat` (Vạn Độc Hạt) | Bọ cạp tím lớn. Dạng người chỉ giữ trâm đuôi bọ cạp, không vẽ thân côn trùng | tím sẫm |

## Đợt 5 · Để sau
- Ba loài đủ dáng để vẽ bộ 7: `truy_phong_ung` (ưng xám, chân buộc ống tre), `thanh_van_quy` (mai xanh rêu vân bàn cờ), `hoa_vu_ke`.
- Chỉ cần một tranh dạng thú: `bach_ngac`, `sa_tich`, `thuy_hau`.
- Sáu loài cũ còn lệch: nữ thiếu Ôm và Gối đầu, nam thiếu Xoa đầu; Huyền Quy, Hỏa Loan, Ly Long nam thiếu Ôm.

## Trước khi gửi lại
- Mở từng tranh: đủ năm ngón, không chữ, không triện, không khung, đúng loài.
- Gửi tranh trong một ZIP, thư mục theo loài, kèm bảng tên tệp. Nếu đã đưa lên Cloudinary thì kèm link có số phiên bản.
- Loài chưa vẽ đủ 7 tranh thì ghi rõ thiếu tệp nào, **đừng đăng ký vào mã**.

## Mã khuôn trong game (0.3.7d)
Dùng khi viết mã cho đợt 4 và 5. Khuôn đợt 2 nằm ở `BAN_GIAO` mục 2.

| Loài | Khuôn `enemy.…` |
|---|---|
| `liet_son_hung` | `thiet_boi_au_hung`, `thiet_boi_hung`, `liet_son_hung` |
| `ban_son_vien` | `da_vien`, `thiet_ty_vien`, `ban_son_vien` |
| `thanh_vu_hac` | `thanh_vu_au_hac`, `thanh_vu_hac`, `thanh_vu_tien_hac` |
| `van_anh_bao` | `hac_phong_bao`, `van_anh_bao` |
| `phu_nhac_quy` | `boi_son_au_quy`, `boi_son_quy`, `phu_nhac_quy` |
| `van_doc_hat` | `tu_giap_au_hat`, `tu_giap_hat`, `van_doc_hat` |
| `thanh_van_quy` | `thanh_van_au_quy`, `thanh_van_quy` |
| Một khuôn | `truy_phong_ung`, `bach_ngac`, `sa_tich`, `hoa_vu_ke`, `thuy_hau` |
| Chỉ Bầu bạn | `ngoc_tuy_tinh`, `sam_tinh`, `tuyet_lien_tinh` |
