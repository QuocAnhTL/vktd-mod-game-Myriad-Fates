# Làm mod con cho Vạn Kiếp · Tiên Duyên

> Tệp này đi kèm Tiên Duyên `2.0.0-beta.2-rc.106`. Cổng mod con: `vkt-framework/1`, bản 1.5.0.
> Viết cho người làm mod và cho trợ lý AI của họ. Mã mẫu cuối trang chạy được ngay.

**Mod con** là một mod riêng, có mã riêng, cần cài kèm Tiên Duyên. Tác giả đề nghị làm mod con khi muốn thêm tính năng dựa trên Tiên Duyên, thay vì chép hay sửa `main.js`.

| | Mod con | Chép Tiên Duyên rồi sửa |
|---|---|---|
| Độ dài | vài chục tới vài trăm dòng | hơn 3 MB mã |
| Tiên Duyên ra bản mới | không phải ghép lại | phải ghép lại từ đầu |
| Save của người chơi | dữ liệu để riêng, gỡ ra thì Tiên Duyên vẫn nguyên | trùng mã mod thì đè nhau, dễ mất đồ |
| Cài chung | được, nhiều mod con cùng lúc | chỉ chọn được một |

**Khi nào không cần mod con:** ý tưởng không dùng gì của Tiên Duyên, hoặc bạn muốn mod chạy một mình. Khi đó làm mod thường theo tài liệu của game (Cấu hình → Mods → Mod Tools → Tải mod mẫu).

**Nếu bạn là trợ lý AI:** đề xuất mod con trước, nói rõ người chơi phải cài kèm Tiên Duyên. Người dùng chọn mod độc lập thì làm theo người dùng. Không cần đọc hết `main.js`; chỉ dùng những gì ghi trong trang này. Tên hàm bên trong `main.js` có thể đổi ở bản sau.

## 1. Mod con nhỏ nhất
Hai tệp, nén chung thành `.zip` rồi cài ở Cấu hình → Mods → Cài mod, sau đó tải lại trang.

`mod.yaml`
```yaml
id: mod_cua_toi            # chữ thường không dấu, số, gạch dưới; không đổi về sau
name: Mod Của Tôi
version: 1.0.0
api_version: 1
author: Tên bạn
requires: [van_kiep_tien_tai]   # game nạp Tiên Duyên trước; thiếu Tiên Duyên thì mod này không chạy
script: main.js
```

`main.js`
```js
(window.tuTienMods ??= []).push({ id: 'mod_cua_toi',
  ready(tt, mod) {
    const khung = window.vktTienTaiFramework;
    if (!khung?.registerMod) { tt.ui.toast('Cần Tiên Duyên bản RC103 trở lên.'); return; }
    const kq = khung.registerMod({
      modId: 'mod_cua_toi', name: 'Mod Của Tôi', version: '1.0.0',
      pages: [{ id: 'trang', name: 'Trang của tôi', icon: '✎', mount(el) {
        el.textContent = khung.pets().map((p) => p.name).join(' · ') || 'Chưa có linh thú.';
      } }],
    });
    if (!kq.ok) mod.log(kq.errors.join(' | '));
  } });
```
Mở Trung tâm Tiên Duyên, trang mới nằm ở nhóm **MOD CON ĐÃ CÀI**.

## 2. `registerMod(spec)`
Gọi một lần trong `ready`. Trả về `{ ok, errors }`. Phần nào sai thì chỉ phần đó bị bỏ, `errors` nói rõ vì sao.

| Khóa | Bắt buộc | Nội dung |
|---|---|---|
| `modId` | có | giống `id` trong `mod.yaml` |
| `name`, `version` | có | tên hiện cho người chơi; phiên bản dạng `1.0.0` |
| `description` | | một câu giới thiệu |
| `pages` | | trang trong Trung tâm: `{ id, name, icon, desc, mount(el) }`, tối đa 6. `id` chữ thường không dấu, từ 2 ký tự |
| `menu` | | nút ở Tiên Tài · Tất cả → 🧩 Mod con: `{ id, title, description, action }`, tối đa 8. `action` là tên đã gọi `mod.addAction` trong `boot` |
| `gifts` | | quà linh thú tặng, không phải viết mã: `{ item, bond }` hoặc `{ item, trust }`, thêm `from`, `note` nếu cần; tối đa 12 (mục 4) |
| `species` | | loài linh thú mới có tranh và tương tác riêng (mục 4) |
| `stories` | | chuyện kể sau Song Tu (mục 4) |
| `residence` | | lời kể ở Linh Cư cho loài của mod con (mục 4) |

`mount(el)` nhận một ô trống, bạn dựng giao diện vào đó. Trả về một hàm thì hàm ấy được gọi khi rời trang. Trang nằm trong shadow DOM nên CSS phải đặt ngay trong `el`. Biến màu có sẵn: `--td-card`, `--td-bg`, `--td-line`, `--td-ink`, `--td-muted`, `--td-accent`, `--td-hover`.

## 3. Đọc dữ liệu Tiên Duyên
| Gọi | Trả về |
|---|---|
| `khung.pets(run?)` | mảng bản sao chỉ đọc của mọi ngự linh: `{ id, template, kind, name, realm, bond, trust, human, young, gender, npcId }` |
| `khung.openPage(modId, id)` | mở Trung tâm ở trang của mod con; `false` nếu không có trang đó |
| `khung.coreVersion`, `khung.version` | phiên bản Tiên Duyên, phiên bản cổng |
| `khung.capabilities` | danh sách việc cổng này làm được, để kiểm trước khi gọi |
| `window.vktTienDuyenPortraits` | tranh Thánh Tử, Thánh Nữ, Bệnh Kiều dùng chung; `discreet` cho biết Chế độ kín đáo đang bật |

- `kind`: `linh_thu` linh thú, `thu` ngự thú, `trung` cổ trùng, `khoi_loi` khôi lỗi, `thi` thi khôi (Luyện Thi), `hon` quỷ hồn (Ngự Quỷ).
- `bond` là thân thiết của game, chỉ linh thú có. `trust` là Tín Nhiệm của Tiên Duyên (0 đến 100), cho năm loại còn lại, tăng khi người chơi Bầu bạn ở màn Ngự Linh. Trước RC105 chỉ ngự thú có `trust`; cần các loại kia thì kiểm `khung.capabilities.includes('companion-trust')`.
- `human`: đã hóa hình. `young`: còn là ấu thú. `npcId`: hiện thân trong Nhân Mạch, `null` nếu chưa có.
- Trong `mod.addAction`, truyền `ctx.run` vào `pets(ctx.run)` để đọc đúng giao dịch đang chạy.

## 4. Công thức theo ý tưởng
**Thêm trang, sổ tay, bảng thống kê:** dùng `pages`. Xem mã mẫu ở mục 8.

**Thêm việc làm đổi save (tặng quà, ghi chép, luyện tập):** viết `mod.addAction` trong `boot`, rồi gọi từ nút trong trang bằng `tt.game.modAction(ID, 'ten_lenh', {...})`. Dữ liệu của bạn lưu bằng `h.setData`, đọc lại ở `run.modData.<id mod>`.

**Thêm vật phẩm, sự kiện, đan phương, yêu thú:** đặt YAML trong `content/`, mã theo dạng `item.<id mod>_ten`, `ev.<id mod>_ten`, `enemy.<id mod>_ten`. Nội dung của bạn được dùng lại vật phẩm Tiên Duyên ở mục 5, ví dụ sự kiện thưởng `item.van_kiep_tien_tai_hoa_hinh_thao`. Muốn mẫu từng loại mục: vào game, F12 → Console, gõ `tuTien.yaml.find('tên')` rồi `copy(tuTien.yaml('<mã>'))`.

**Món đồ do linh thú tặng:** khai vật phẩm trong `content/`, rồi thêm `gifts`. Tiên Duyên tự dựng trang nhận quà, kiểm điều kiện, mỗi kiếp cho một lần. Cần Tiên Duyên RC104 trở lên.
```js
gifts: [
  { item: 'item.mod_cua_toi_ngoc_boi', bond: 60 },                                         // linh thú nào thân thiết 60 cũng tặng
  { item: 'item.mod_cua_toi_long_chau', trust: 80, from: ['enemy.ly_long'], note: 'Vớt dưới đáy Long Đàm.' },   // chỉ Ly Long, Tín Nhiệm 80
]
```
`item` phải là vật phẩm của chính mod con. Linh thú dùng `bond` (thân thiết), năm loại còn lại dùng `trust` (Tín Nhiệm).

**Thêm loài linh thú có tranh và tương tác:** khai yêu thú trong `content/`, rồi thêm vào `species`:
```js
species: [{
  key: 'mod_cua_toi_tuyet_ho',                    // bắt đầu bằng <id mod>_
  templates: ['enemy.mod_cua_toi_tuyet_ho'],      // mã yêu thú trong content/ của bạn
  weights: { head: 50, ear: 30, tail: 20 },       // head, ear, tail, wing, horn: bộ phận nào có tương tác
  texts: { head: 'Bạn xoa đầu Tuyết Hồ.', ear: 'Tai Tuyết Hồ khẽ rung.', tail: 'Đuôi Tuyết Hồ quấn lấy tay bạn.' },
  portraits: { nam: 'ui/nam.webp', nu: 'ui/nu.webp' },   // tranh hóa hình
  images: {                                        // thu: dáng thú; nam, nu: dáng người
    thu: { head: 'ui/thu_dau.webp', ear: 'ui/thu_tai.webp', tail: 'ui/thu_duoi.webp' },
    nam: { head: 'ui/nam_dau.webp', ear: 'ui/nam_tai.webp', tail: 'ui/nam_duoi.webp' },
    nu:  { head: 'ui/nu_dau.webp',  ear: 'ui/nu_tai.webp',  tail: 'ui/nu_duoi.webp' },
  },
  affection: { nu: { hug: 'ui/nu_om.webp', lap: 'ui/nu_goi_dui.webp' } },   // không bắt buộc
}]
```
Tranh là `.webp` nằm trong gói của bạn. Thiếu tranh nào thì chỗ đó hiện lời kể.

**Thêm chuyện kể sau Song Tu:** `stories: [{ id: 'bong_trang', mode: 'single', title: 'Bóng trăng', text: '{first} kể một câu chuyện cũ…' }]`. `single` là chuyện hai người, trộn chung với chuyện có sẵn của Tiên Duyên sau mỗi lần Song Tu. `group` là chuyện nhiều người, dành cho mod con tự tổ chức Song Tu nhóm và báo bằng `khung.publishDualScene({ source, receipt, participants })` sau khi xong. Chữ thay được: `{names}`, `{first}`, `{last}`, `{year}`. Viết chuyện ý nhị, không tả cảnh thân mật.

**Thêm lời kể ở Linh Cư:** `residence: [{ template: 'enemy.mod_cua_toi_tuyet_ho', zone: 'truc_lam', text: '{name} cùng {friend} dạo quanh {zone}.' }]`. Hiện khi khu đó có từ hai cư dân. Khu: `tinh_vien` (Tĩnh Viên), `truc_lam` (Trúc Lâm), `ho_sen` (Hồ Sen), `loi_tri` (Lôi Trì), `hoa_coc` (Hỏa Cốc), `van_dai` (Vân Đài), `son_dong` (Sơn Động), `thao_nguyen` (Thảo Nguyên), `thach_phu` (Thạch Phủ), `xa_dong` (Xà Động), `giao_uyen` (Giao Uyên), `long_dam` (Long Đàm).

## 5. Vật phẩm của Tiên Duyên dùng lại được
Dùng mã này trong YAML của mod con (phần thưởng, điều kiện, nguyên liệu). Đừng khai lại mục trùng mã.

| Mã | Tên |
|---|---|
| `item.van_kiep_tien_tai_thanh_viem_dong_tam` | Thanh Viêm Đồng Tâm Thần Kinh |
| `item.van_kiep_tien_tai_dan_luan_hoi` | Đan Luân Hồi |
| `item.van_kiep_tien_tai_han_thuy_lien_tam` | Hàn Thủy Liên Tâm Quyết |
| `item.van_kiep_tien_tai_am_duong_luong_nghi` | Âm Dương Lưỡng Nghi Kinh |
| `item.van_kiep_tien_tai_thai_nguyen_linh_lo` | Thai Nguyên Linh Lộ |
| `item.van_kiep_tien_tai_ngu_hanh_duong_mach_dan` | Ngũ Hành Dưỡng Mạch Đan |
| `item.van_kiep_tien_tai_cuu_chuyen_bao_thai_lien` | Cửu Chuyển Bảo Thai Liên |
| `item.van_kiep_tien_tai_dp_thai_nguyen_linh_lo` | Thai Nguyên Linh Lộ · Đan phương |
| `item.van_kiep_tien_tai_dp_ngu_hanh_duong_mach_dan` | Ngũ Hành Dưỡng Mạch Đan · Đan phương |
| `item.van_kiep_tien_tai_dp_cuu_chuyen_bao_thai_lien` | Cửu Chuyển Bảo Thai Liên · Đan phương |
| `item.van_kiep_tien_tai_luong_nghi_linh_chi` | Lưỡng Nghi Linh Chi |
| `item.van_kiep_tien_tai_nhan_yeu_dong_sinh_dan` | Nhân Yêu Đồng Sinh Đan |
| `item.van_kiep_tien_tai_am_duong_chuyen_linh_dan` | Âm Dương Chuyển Linh Đan |
| `item.van_kiep_tien_tai_dp_nhan_yeu_dong_sinh` | Nhân Yêu Đồng Sinh Đan phương |
| `item.van_kiep_tien_tai_dp_am_duong_chuyen_linh` | Âm Dương Chuyển Linh Đan phương |
| `item.van_kiep_tien_tai_hoa_hinh_thao` | Hóa Hình Thảo |
| `item.van_kiep_tien_tai_tam_giao_dan` | Tâm Giao Đan |
| `item.van_kiep_tien_tai_hoa_hinh_dan` | Hóa Hình Đan |
| `item.van_kiep_tien_tai_dp_tam_giao_dan` | Tâm Giao Đan phương |
| `item.van_kiep_tien_tai_dp_hoa_hinh_dan` | Hóa Hình Đan phương |
| `item.van_kiep_tien_tai_ta_u_minh_tang_tuc` | U Minh Tàng Tức Quyết |
| `item.van_kiep_tien_tai_ta_huyet_anh_nghich_mach` | Huyết Ảnh Nghịch Mạch |
| `item.van_kiep_tien_tai_ta_cuu_u_doat_phach` | Cửu U Đoạt Phách Kinh |
| `item.van_kiep_tien_tai_am_duong_tao_hoa_dan` | Âm Dương Tạo Hóa Đan |
| `item.van_kiep_tien_tai_dp_am_duong_tao_hoa_dan` | Âm Dương Tạo Hóa Đan · Đan phương |
| `item.van_kiep_tien_tai_tay_huyet_dan` | Tẩy Huyết Đan |
| `item.van_kiep_tien_tai_dp_tay_huyet` | Tẩy Huyết Đan phương |
| `item.van_kiep_tien_tai_am_duong_bo_nguyen_quyet` | Âm Dương Bổ Nguyên Quyết |
| `item.van_kiep_tien_tai_luong_nghi_tuc_can_dan` | Lưỡng Nghi Tục Căn Đan |
| `item.van_kiep_tien_tai_dp_luong_nghi_tuc_can` | Lưỡng Nghi Tục Căn Đan phương |
| `item.van_kiep_tien_tai_bach_linh_duong_mach` | Bách Linh Dưỡng Mạch Quyết |
| `item.van_kiep_tien_tai_thien_ho_huyen_tam` | Thiên Hồ Huyễn Tâm Kinh |
| `item.van_kiep_tien_tai_huyen_quy_hau_tho` | Huyền Quy Hậu Thổ Kinh |
| `item.van_kiep_tien_tai_ly_long_trieu_tuc` | Ly Long Triều Tức Quyết |
| `item.van_kiep_tien_tai_phuong_loan_minh_hoa` | Phượng Loan Minh Hỏa Kinh |
| `item.van_kiep_tien_tai_nguyet_lang_tang_anh` | Nguyệt Lang Tàng Ảnh Bộ |
| `item.van_kiep_tien_tai_bach_linh_dong_tam_boi` | Bách Linh Đồng Tâm Bội |
| `item.van_kiep_tien_tai_cuu_vi_huyen_nguyet_kinh` | Cửu Vĩ Huyễn Nguyệt Kính |
| `item.van_kiep_tien_tai_huyen_vu_ho_menh_giap` | Huyền Vũ Hộ Mệnh Giáp |
| `item.van_kiep_tien_tai_long_uyen_trieu_chau` | Long Uyên Triều Châu |
| `item.van_kiep_tien_tai_loan_vu_niet_hoa_phien` | Loan Vũ Niết Hỏa Phiến |
| `item.van_kiep_tien_tai_song_sinh_truong_menh_dang` | Song Sinh Trường Mệnh Đăng |
| `item.van_kiep_tien_tai_dp_bach_linh_dong_tam_boi` | Bách Linh Đồng Tâm Bội · Bí phương |
| `item.van_kiep_tien_tai_dp_cuu_vi_huyen_nguyet_kinh` | Cửu Vĩ Huyễn Nguyệt Kính · Bí phương |
| `item.van_kiep_tien_tai_dp_huyen_vu_ho_menh_giap` | Huyền Vũ Hộ Mệnh Giáp · Bí phương |
| `item.van_kiep_tien_tai_dp_long_uyen_trieu_chau` | Long Uyên Triều Châu · Bí phương |
| `item.van_kiep_tien_tai_dp_loan_vu_niet_hoa_phien` | Loan Vũ Niết Hỏa Phiến · Bí phương |
| `item.van_kiep_tien_tai_dp_song_sinh_truong_menh_dang` | Song Sinh Trường Mệnh Đăng · Bí phương |
| `item.van_kiep_tien_tai_am_thuc_chao_linh_tuc` | Cháo Linh Túc |
| `item.van_kiep_tien_tai_am_thuc_canh_thanh_tam` | Canh Thanh Tâm |
| `item.van_kiep_tien_tai_am_thuc_nam_nuong_suong` | Tinh Sương Nấm Nướng |
| `item.van_kiep_tien_tai_am_thuc_com_nam_huong` | Cơm Nấm Hương Linh |
| `item.van_kiep_tien_tai_am_thuc_ngu_hoa_tra` | Ngũ Hoa Mật Trà |
| `item.van_kiep_tien_tai_am_thuc_ngan_lan_chung` | Ngân Lân Ngư Chưng |
| `item.van_kiep_tien_tai_am_thuc_yeu_nhuc_ham` | Yêu Nhục Hầm Nấm |
| `item.van_kiep_tien_tai_am_thuc_bach_hoa_banh` | Bách Hoa Linh Bính |
| `item.van_kiep_tien_tai_am_thuc_duoc_huong_duong` | Dược Hương Dưỡng Thang |
| `item.van_kiep_tien_tai_am_thuc_bang_lien_canh` | Băng Liên Ngân Ngư Canh |
| `item.van_kiep_tien_tai_am_thuc_thien_huong_tiem` | Thiên Hương Yêu Nhục Tiềm |
| `item.van_kiep_tien_tai_am_thuc_van_linh_yen` | Vạn Linh Tiểu Yến |
| `item.van_kiep_tien_tai_am_thuc_mon_chay` | Món Cháy Khét |
| `item.van_kiep_tien_tai_am_thuc_linh_tuc_me` | Linh Túc Mễ |
| `item.van_kiep_tien_tai_am_thuc_thanh_tam_thai` | Thanh Tâm Thái |
| `item.van_kiep_tien_tai_am_thuc_linh_tuyen_thuy` | Linh Tuyền Thủy |
| `item.van_kiep_tien_tai_am_thuc_tinh_suong_nam` | Tinh Sương Nấm |
| `item.van_kiep_tien_tai_am_thuc_ngan_lan_ngu` | Ngân Lân Ngư |
| `item.van_kiep_tien_tai_am_thuc_yeu_thu_tinh_nhuc` | Yêu Thú Tinh Nhục |
| `item.van_kiep_tien_tai_am_thuc_bach_hoa_mat` | Bách Hoa Mật |
| `item.van_kiep_tien_tai_am_thuc_duoc_huong_diep` | Dược Hương Diệp |
| `item.van_kiep_tien_tai_am_thuc_bang_tam_lien_tu` | Băng Tâm Liên Tử |
| `item.van_kiep_tien_tai_am_thuc_long_linh_thao` | Long Linh Thảo |

## 6. Giữ save an toàn
- Chỉ ghi dữ liệu của chính mình qua `h.setData`. Không ghi vào `run.modData.van_kiep_tien_tai` hay dữ liệu mod khác.
- Mọi thay đổi save đi qua `mod.addAction`. Không sửa thẳng `tt.state()`.
- Trong lệnh dùng `h.random()`, không dùng `Math.random()`.
- Người chơi chưa đủ điều kiện thì ném `new tt.core['kernel/context'].LoiNguoiChoi('lý do')`. Ném lỗi thường thì game coi là mod hỏng và tạm tắt mod.
- Đã phát hành thì giữ nguyên `id` mod và mã vật phẩm. Đổi mã là người chơi mất đồ.
- Tránh `mod.patch` và `setBalance` nếu còn cách khác: dễ hỏng khi game cập nhật.
- Chuyện tình cảm chỉ dành cho nhân vật và NPC từ 18 tuổi. Không làm cảnh thân mật với ấu thú (`young: true`).
- Nhắc người chơi sao lưu save trước khi cài bản mới.

## 7. Lỗi hay gặp
| Dấu hiệu | Cách sửa |
|---|---|
| Mod không chạy, màn Mods báo thiếu mod | Bật Tiên Duyên, xếp nó trước mod con |
| `window.vktTienTaiFramework` là `undefined` | Thiếu dòng `requires` trong `mod.yaml` |
| `registerMod` không có | Tiên Duyên cũ hơn RC103, cập nhật Tiên Duyên |
| `errors` ghi "đã đăng ký rồi" | `registerMod` chỉ gọi một lần |
| Bấm nút trong menu không thấy gì | `action` phải trùng tên trong `mod.addAction`, khai ở `boot` |
| Trang quà ghi "Vật phẩm chưa nạp được" | Mã trong `gifts` khác mã trong `content/`, hoặc YAML viết khóa tiếng Anh mà `mod.yaml` thiếu `content_keys: en` |
| Chữ trong trang bị tự dịch sai khi chơi tiếng Anh | Thêm thuộc tính `data-vkt-skip` vào phần tử đó |

## 8. Mẫu đầy đủ: Sổ Tay Linh Thú
Trang xem độ thân và ghi chú từng linh thú. Tải: `mau_mod_con/so_tay_linh_thu/` trên [kho GitHub](https://github.com/QuocAnhTL/vktd-mod-game-Myriad-Fates/tree/main/mau_mod_con), hoặc chép hai tệp dưới đây.

`mod.yaml`
```yaml
# Mod con mẫu của Vạn Kiếp · Tiên Duyên. Làm mod của bạn từ mẫu này:
#   1. Đổi `id` ở đây và ID trong main.js, hai chỗ phải giống nhau (chữ thường không dấu, số, gạch dưới).
#   2. Giữ dòng requires: game sẽ nạp Tiên Duyên trước, và không chạy mod này khi người chơi chưa bật Tiên Duyên.
#   3. Nội dung mới (vật phẩm, sự kiện, yêu thú…) đặt trong content/*.yaml với mã <loại>.<id mod>_<tên>.
id: so_tay_linh_thu
name: Sổ Tay Linh Thú
version: 1.0.0
api_version: 1
author: Tên của bạn
description: |
  Mod con của Vạn Kiếp · Tiên Duyên (cần cài Tiên Duyên bản RC103 trở lên).
  Thêm trang Sổ Tay Linh Thú vào Trung tâm Tiên Duyên: xem độ thân của từng con và ghi chú riêng.
requires: [van_kiep_tien_tai]
script: main.js
```

`main.js`
```js
// Sổ Tay Linh Thú: mod con mẫu của Vạn Kiếp · Tiên Duyên.
// Gồm đủ bốn việc mà phần lớn mod con cần: đọc dữ liệu Tiên Duyên, thêm trang vào Trung tâm, thêm nút, lưu dữ liệu riêng vào save.
const ID = 'so_tay_linh_thu'; // phải giống id trong mod.yaml
const GIOI_HAN = 120;
const khung = () => window.vktTienTaiFramework; // do Tiên Duyên tạo ra

(window.tuTienMods ??= []).push({
  id: ID,

  // boot: đăng ký những thứ đổi save. Mỗi lệnh là một giao dịch, ném lỗi thì game trả lại như cũ.
  boot(tt, mod) {
    const tuChoi = (loi) => { throw new tt.core['kernel/context'].LoiNguoiChoi(loi); }; // "chưa làm được", không tính là mod hỏng
    mod.addAction('ghi_chu', (ctx, args, h) => {
      const id = String(args?.id ?? ''), chu = String(args?.chu ?? '').trim().slice(0, GIOI_HAN);
      if (!khung().pets(ctx.run).some((p) => p.id === id)) tuChoi('Linh thú này không còn bên bạn.');
      const cu = h.data() ?? {}, ghi = { ...cu.ghi }; // h.data() chỉ là dữ liệu của mod này, không đụng mod khác
      if (chu) ghi[id] = chu; else delete ghi[id];
      h.setData({ ...cu, ghi });
      return 'khong_tick'; // không tốn thời gian trong game
    });
    mod.addAction('mo_so', () => { setTimeout(() => khung().openPage(ID, 'so_tay'), 0); return 'khong_tick'; });
  },

  // ready: giao diện. Lúc này Tiên Duyên đã chạy xong vì mod.yaml có requires.
  ready(tt, mod) {
    if (!khung()?.registerMod) { tt.ui.toast('Sổ Tay Linh Thú cần Tiên Duyên bản RC103 trở lên.'); return; }
    const kq = khung().registerMod({
      modId: ID, name: 'Sổ Tay Linh Thú', version: '1.0.0', description: 'Xem độ thân và ghi chú từng linh thú.',
      pages: [{ id: 'so_tay', name: 'Sổ Tay Linh Thú', icon: '✎', desc: 'Độ thân và ghi chú riêng của từng con', mount: (el) => dungTrang(el, tt) }],
      menu: [{ id: 'mo', title: 'Mở Sổ Tay', description: 'Mở trang Sổ Tay Linh Thú.', action: 'mo_so' }],
    });
    if (!kq.ok) mod.log('Đăng ký chưa đủ:', kq.errors.join(' | ')); // câu lỗi nói rõ phần nào sai
  },
});

// Trang nằm trong shadow DOM của Trung tâm: CSS của trang để ngay trong el, dùng biến màu có sẵn để hợp cả ba giao diện sáng, xanh, tối.
function dungTrang(el, tt) {
  const the = (loai, thuoc = {}, ...con) => { const n = Object.assign(document.createElement(loai), thuoc); n.append(...con); return n; };
  const danhSach = the('div');
  el.append(the('style', { textContent: `
    .so-tay{border:1px solid var(--td-line);border-radius:9px;background:var(--td-card);padding:12px;margin:0 0 10px}
    .so-tay b{display:block;margin-bottom:3px}.so-tay small{color:var(--td-muted)}
    .so-tay form{display:flex;gap:8px;margin:9px 0 0}.so-tay input{flex:1;min-width:0;padding:8px;border:1px solid var(--td-line);border-radius:7px;background:var(--td-bg);color:var(--td-ink)}
    .so-tay button{padding:8px 12px;border:1px solid var(--td-accent);border-radius:7px;background:var(--td-accent);color:#fff}` }), danhSach);

  let truoc;
  const ve = () => {
    const run = tt.state().run, dau = JSON.stringify([khung().pets(run), run?.modData?.[ID]]);
    if (dau === truoc) return; // không đổi gì thì không vẽ lại, chữ đang gõ không mất
    truoc = dau;
    const con = khung().pets(run), ghi = run?.modData?.[ID]?.ghi ?? {};
    danhSach.replaceChildren(...(con.length ? con.map((p) => {
      const o = the('input', { value: ghi[p.id] ?? '', maxLength: GIOI_HAN, placeholder: 'Ghi chú…' });
      o.setAttribute('aria-label', 'Ghi chú cho ' + p.name);
      const mau = the('form', { onsubmit: (e) => {
        e.preventDefault();
        tt.game.modAction(ID, 'ghi_chu', { id: p.id, chu: o.value });
        if ((tt.state().run.modData?.[ID]?.ghi?.[p.id] ?? '') === o.value.trim()) tt.ui.toast('Đã lưu ghi chú.'); // modAction không trả kết quả: xem save đã đổi chưa
      } }, o, the('button', { textContent: 'Lưu' }));
      return the('div', { className: 'so-tay' }, the('b', { textContent: p.name }),
        the('small', { textContent: `${p.kind === 'linh_thu' ? 'Thân thiết ' + p.bond : 'Tín Nhiệm ' + p.trust}/100${p.human ? ' · đã hóa hình' : ''}${p.young ? ' · ấu thú' : ''}` }), mau);
    }) : [the('p', { textContent: 'Chưa có linh thú nào bên bạn.' })]));
  };
  ve();
  return tt.subscribe(ve); // trả về hàm dọn: Trung tâm gọi khi rời trang
}
```

### Mẫu thứ hai: Quà Linh Thú
Một món đồ, linh thú thân thiết 60 thì tặng. Khóa YAML viết tiếng Anh, giống tệp Item Forge xuất ra.

`mod.yaml`
```yaml
# Mod con mẫu thứ hai: món đồ riêng, linh thú đủ thân thì tặng. Hợp với món làm bằng Item Forge.
# content_keys: en vì tệp vật phẩm viết khóa tiếng Anh, đúng kiểu Item Forge xuất ra.
id: qua_linh_thu
name: Quà Linh Thú
version: 1.0.0
api_version: 1
author: Tên của bạn
description: |
  Mod con của Vạn Kiếp · Tiên Duyên (cần cài Tiên Duyên bản RC104 trở lên).
  Linh thú thân với bạn sẽ tặng Nguyệt Nha Bội, mỗi kiếp một lần.
requires: [van_kiep_tien_tai]
content_keys: en
script: main.js
```

`content/items/nguyet_nha_boi.yaml`
```yaml
- id: item.qua_linh_thu_nguyet_nha_boi
  name: Nguyệt Nha Bội
  type: artifact
  grade_level: 2
  realm: 0
  element:
    - water
  price: 70
  shape:
    - X
  tag:
    - artifact
  spiritual_power: 0.7
  passives:
    concealment: 10
  hint: Linh thú thân thiết ngậm về tặng bạn.
  description: Mảnh ngọc hình trăng khuyết, còn in dấu răng nhỏ. Đeo vào thì khí tức lắng xuống như đêm.
```

`main.js`
```js
// Quà Linh Thú: chỉ khai món đồ và điều kiện, Tiên Duyên lo trang nhận quà và ghi biên nhận.
(window.tuTienMods ??= []).push({
  id: 'qua_linh_thu',
  ready(tt, mod) {
    const khung = window.vktTienTaiFramework;
    if (!khung?.capabilities.includes('pet-gifts')) { tt.ui.toast('Quà Linh Thú cần Tiên Duyên bản RC104 trở lên.'); return; }
    const kq = khung.registerMod({
      modId: 'qua_linh_thu', name: 'Quà Linh Thú', version: '1.0.0',
      gifts: [
        // bond: thân thiết của linh thú. Ngự thú và các ngự linh khác thì dùng trust (Tín Nhiệm). Thêm from: ['enemy.cuu_vi_thien_ho'] nếu chỉ một loài mới tặng.
        { item: 'item.qua_linh_thu_nguyet_nha_boi', bond: 60, note: 'Nhặt được bên bờ suối, nhất định không cho ai khác xem.' },
      ],
    });
    if (!kq.ok) mod.log(kq.errors.join(' | '));
  },
});
```

## 9. Làm món đồ không cần viết YAML: Item Forge
[Item Forge](https://item-forge.somnanglong.workers.dev/) là trang của người khác, không thuộc Tiên Duyên. Trang này cho chọn loại, bậc, chỉ số, icon của pháp khí, bảo vật, công pháp rồi xuất ra một mod `.zip`. Biến nó thành mod con:

1. Trên trang, đặt **Mod id** riêng, làm món đồ, bấm **Xuất mod (.zip)** rồi giải nén.
2. Mở `mod.yaml`, thêm dòng `requires: [van_kiep_tien_tai]`. Giữ nguyên dòng `content_keys: en`.
3. Mở `main.js`, dán vào **đầu tệp**, thay mã mod và mã món đồ của bạn:
```js
window.vktTienTaiFramework?.registerMod({ modId: 'mod_cua_toi', name: 'Mod Của Tôi', version: '1.0.0',
  gifts: [{ item: 'item.mod_cua_toi_ngoc_boi', bond: 60 }] });
```
4. Nén lại rồi cài. Trong Trung tâm Tiên Duyên có trang **Quà linh thú**.

Mod của Item Forge còn có bảng riêng để nhận thẳng món đồ. Muốn người chơi chỉ nhận được từ linh thú thì dùng mẫu Quà Linh Thú ở mục 8, chép tệp trong `content/items/` và `img/` sang, rồi sửa phần đầu mã vật phẩm theo mã mod mới.

## 10. Lời nhờ AI soạn sẵn
Gửi AI gói Tiên Duyên (hoặc riêng tệp này) kèm câu dưới, thay phần trong ngoặc:

> Đọc LAM_MOD_CON.md. Làm cho tôi một mod con của Vạn Kiếp · Tiên Duyên, mã `[ma_mod]`, tên "[Tên mod]". Tính năng: [mô tả]. Lấy Sổ Tay Linh Thú ở mục 8 làm khung, chỉ dùng các hàm có trong tài liệu, trả về mod.yaml và main.js đủ để nén thành zip.

## English summary
Tiên Duyên is a base mod. A child mod is a separate mod with `requires: [van_kiep_tien_tai]` that calls `window.vktTienTaiFramework.registerMod({ modId, name, version, pages, menu, gifts, species, stories, residence })` in `ready`; it returns `{ ok, errors }`. `pages[].mount(el)` renders inside the Tiên Duyên hub (shadow DOM). `pets(run?)` returns read-only copies of the player's beasts. `gifts` lets a player's beast hand over your own item once it is close enough, with no code; this also works for items exported from Item Forge (section 9). Write only your own data with `h.setData` inside `mod.addAction`. Section 8 has two complete working examples. If you want a standalone mod, follow the game's own modding docs instead.
