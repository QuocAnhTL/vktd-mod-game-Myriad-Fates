# Bàn giao cho ChatGPT · nền RC104 (01/01/2027, game 0.3.7d)

Gói này là mã nguồn đầy đủ của mod **Vạn Kiếp · Tiên Duyên** (`van_kiep_tien_tai`), bản RC104. **Lấy gói này làm nền, không lấy `main` trên GitHub**: `main` có thể còn là RC101. ChatGPT làm các việc ở mục 2, gửi lại phần đã đổi, Claude ghép, tối ưu, thử trong game thật rồi phát hành.

## 1. Quy tắc bắt buộc
1. **Không sửa `main.js`**, nó được sinh ra. Sửa trong `integration/` rồi chạy `python3 integration/build.py` và `node --check main.js`.
2. Tệp đang dùng: `base`, `ta_mach`, `khai_tong`, `am_thuc`, `compose`, `rc39_hub`, `rc37_extensions`, `module_menu`, `nghi_su`, `tang_phuong`, `notice`, `i18n`, `update_check`, `familiar_tabs`, `goi_y_cong_phap`, `tao_hoa_dan`, `tranh_ca_nhan`, `polls`, `tu_lam_mod` (đuôi `.js.part`). **Ba tệp `rc36_*.js.part` là bản cũ, không vào bản dựng**: mã thật của chúng nằm trong `base.js.part`.
3. Giữ nguyên ID mod, ID vật phẩm, tên hành động (`mod.addAction`), cấu trúc save. Chỉ được **thêm** ô mới trong `modData`, luôn kèm `scope` như các ô khác.
4. Không khai cảnh giới (`addRealm`).
5. Tên hàm và ô dữ liệu của game: dùng tên cũ như mã hiện có. 0.3.6a có thêm tên tiếng Anh nhưng tên cũ vẫn chạy; đừng trộn hai kiểu.
6. Đọc `docs/phat_trien/GAME_THAT_LUU_Y.md` trước khi viết mã. Đó là những chỗ game thật khác với suy đoán (ví dụ `modAction` luôn trả `undefined`, năm có phần lẻ, trả giá trị sai ở `modify` là game tắt cả mod).
7. Nội dung: không cảnh tình dục. Ấu thú không có tương tác thân mật (`vktYoungPet`). Chuyện tình cảm chỉ từ 18 tuổi (`vktAdultOnly`). Tranh hở, ôm, gối đùi phải nằm trong `VKT_COVER_RULES`.
8. Bạch Hồ là biểu tượng của mod: luôn giữ phần thưởng và lời kể phong phú nhất.
9. Không ghi "đã thử trong game" nếu chỉ chạy mô phỏng.

## 2. Việc giao lần này
Chọn theo 26 phiếu khảo sát (01/01/2027). Làm theo thứ tự, xong việc nào gửi việc đó cũng được. Ba việc không đụng tệp của nhau.

| | Việc | Vì sao | Cỡ |
|---|---|---|---|
| 1 | Tương tác **Dạy dỗ** cho linh thú | 3/4 người chọn "trêu chọc, dạy dỗ"; trêu chọc đã có | nhỏ, gần như chỉ viết lời |
| 2 | **Bầu bạn** với Ngự Quỷ, Luyện Thi, Khôi Lỗi, Luyện Trùng; thêm lời kể cho Ngự Thú | Ngự Thú 16 phiếu, Ngự Quỷ 11, Luyện Thi 9, Khôi Lỗi 8, Luyện Trùng 6 | vừa |
| 3 | Tranh còn thiếu: 15 Linh Miêu, 6 Kim Mao Thử, 2 biểu tượng đan | nút đang khóa hoặc thiếu hình | chỉ tranh |

### Việc 1. Dạy dỗ
Claude đã thử trên bản sao: thêm một khóa vào `integration/loi_ke_tuong_tac_moi.json` là nút tự hiện ở Ngự Linh, Trung tâm và Đạo Lữ, dùng chung 2 lượt Tri Giác mỗi tháng. **Không cần sửa `.js.part` nào.**

1. Thêm khóa `teach` sau `tease`, cùng cấu trúc: `label` là `["Dạy dỗ","Teach","教导"]`, rồi 6 dạng `thu`, `nguoi`, `ho_thu`, `ho_nguoi`, `vay_thu`, `canh_thu`, mỗi dạng 6 tính nết `gentle`, `playful`, `proud`, `calm`, `curious`, `loyal`, mỗi ô là `[vi, en, zh]`. Tổng 36 câu × 3 ngôn ngữ.
2. Nội dung: dạy một trò nhỏ, một chữ, một thế tay, một phép thở, phép lịch sự. Linh thú có phản ứng riêng theo tính nết (kẻ kiêu hãnh dạy ngược lại, kẻ tinh nghịch học sai cố ý). Không phạt đòn, không hạ nhục, không ra lệnh phục tùng. `vay_thu` không có chân, `canh_thu` có mỏ và cánh: cử chỉ phải đúng thân hình. `ho_thu`, `ho_nguoi` là dòng Bạch Hồ, viết kỹ nhất.
3. Mỗi câu tiếng Việt 65–125 ký tự, `{ten}` đúng một lần, không trùng câu nào trong tệp. Bản Anh không còn chữ Việt.
4. Sửa số đếm trong hai bài thử, vì có thêm hành động thứ năm:
   - `integration/test_tuong_tac_linh_thu.cjs`: thêm `'teach'` vào `kinds` (dòng 6), `unique.size` 144 → 180, số nút 4 → 5 (dòng 240), dòng PASS.
   - `integration/test_tuong_tac_linh_thu_ui.py`: số nút 4 → 5 (dòng 90).

### Việc 2. Bầu bạn với năm loại ngự linh còn lại
Hiện Ngự Thú có bốn nút nhưng bấm xong chỉ hiện một dòng thông báo, còn bốn loại kia chưa có gì.

**Mã loại** (theo `tu-tien.d.ts` trong gói mod mẫu của game, khai báo `FAMILIAR_KINDS`): `linh_thu` linh thú · `thu` ngự thú · `trung` trùng, cổ · `khoi_loi` khôi lỗi · `thi` thi khôi (Luyện Thi) · `hon` quỷ hồn (Ngự Quỷ). `bond`, `temper`, `lastPetAt` chỉ linh thú có, năm loại này không có: đừng đọc, đừng ghi vào con vật.

**Bốn hành động mỗi loại** (Ngự Thú giữ mã đang có):

| Loại | Hành động |
|---|---|
| `thu` | `vuot_ve` Vuốt ve · `dao_choi` Dạo chơi · `tinh_toa` Tĩnh tọa · `quan_sat` Quan sát |
| `hon` | `thap_huong` Thắp hương · `nghe_ke` Nghe chuyện xưa · `tung_kinh` Tụng kinh · `tha_den` Thả hoa đăng |
| `thi` | `lau_bui` Lau bụi · `chinh_phu` Chỉnh phù · `va_ao` Vá áo · `tap_buoc` Tập bước |
| `khoi_loi` | `tra_dau` Tra dầu khớp · `khac_van` Khắc lại trận văn · `day_viec` Dạy việc nhỏ · `son_lai` Sơn lại |
| `trung` | `cho_mat` Cho nếm mật · `nghe_keu` Nghe tiếng kêu · `lot_o` Lót lại ổ · `soi_den` Soi đèn ngắm cánh |

**Lời kể:** tệp mới `integration/loi_ke_ngu_linh.json`:
```json
{"hon": {"label": ["Ngự Quỷ","Ghost","御鬼"],
  "acts": {"thap_huong": {"label": ["Thắp hương","Light incense","上香"],
    "lines": [["…{ten}…","…","…"], "6 câu: 2 câu lúc còn lạ, 2 câu lúc quen, 2 câu lúc thân"]}},
  "moments": {"30": ["…","…","…"], "60": ["…"], "100": ["…"]}}}
```
- 5 loại × 4 hành động × 6 câu, thêm 3 đoạn kỷ niệm mỗi loại (2–4 câu, lúc Tín Nhiệm chạm 30, 60, 100). Câu 1–2 dùng khi Tín Nhiệm dưới 40, câu 3–4 từ 40, câu 5–6 từ 80.
- Giọng: ấm, hơi buồn hoặc hơi buồn cười. Quỷ hồn và thi khôi từng là người hoặc thú, kể có lòng tôn trọng. Không máu me, không tả xác, không thân mật, không nhắc cách họ chết chi tiết.

**Mã:**
- Tệp mới `integration/ngu_linh_bau_ban.js.part`, chèn vào `base` như `tao_hoa_dan` (xem danh sách `tag, filename` đầu `build.py`). Lời kể đóng vào mã lúc dựng, như `__VKT_PET_STORIES__`.
- Hành động mới `ngu_linh_bau_ban` cho bốn loại `hon`, `thi`, `khoi_loi`, `trung`, tham số `{id, template, act, expectedSeed, expectedKiep}`. Chép các bước kiểm tra của `ngu_thu_tuong_tac_rc36` trong `base.js.part`: đang chiến đấu hoặc có sự kiện thì từ chối, mỗi con 1 lượt/tháng, +2 Tín Nhiệm, tối đa 100, giữ 8 dòng lịch sử.
- Ô save mới `nguLinhBanV1`: `{[id]: {scope, month, trust, history}}`. **Ngự Thú giữ nguyên** hành động `ngu_thu_tuong_tac_rc36` và ô `beastCompanionRc36`: truyền thừa, Ly Long và mod con đang đọc.
- **Quà mốc** cho cả năm loại: lần đầu một con chạm 30, 60, 100 thì kể đoạn kỷ niệm và tặng linh thạch `200 × (cảnh giới người chơi + 1)`, nhân 1, 2, 4 theo mốc. Mỗi mốc một lần **mỗi loại** mỗi kiếp, không phải mỗi con, vì khôi lỗi luyện được hàng loạt. Ghi ở `nguLinhMocV1: {scope, claims}`. Trao bằng `tt.core['kernel/effects'].addStones(ctx, n)`, mẫu trong `rc37_extensions.js.part`: trao không được thì ném lỗi, không ghi mốc.
- Bấm xong hiện lời kể ngay trong khung, không mở cửa sổ mới. `modAction` luôn trả `undefined`: so save trước và sau để biết có thành công.

**Giao diện:** dùng lại nút và khung `vkt36-beast-compact`, không thêm nút thứ hai (màn điện thoại đã chật). Đổi tên thành "🐾 Bầu bạn ngự linh", ô chọn liệt kê cả năm loại, nhóm theo loại (`optgroup`), bốn nút đổi theo loại của con đang chọn. Hai phần Ly Long và Mộng Ảnh (`vkt51Tg`, `vkt77`) chỉ hiện khi `kind==='thu'`: chúng nhận loài theo khuôn, nên thi khôi luyện từ sói sẽ hiện nhầm Mộng Ảnh. Câu chữ dùng `td120Text(vi, en, zh)`.

**Bài thử mới** `integration/test_ngu_linh_bau_ban.cjs` (khung `khung_gia_lap.cjs`, thêm con bằng `run.nhanVat.familiars.push`): đủ năm loại, hai lần cùng tháng bị từ chối, sang kiếp tính lại, mốc chỉ trả một lần dù có hai con cùng loại, `addStones` lỗi thì không mất mốc, ba ngôn ngữ không lẫn chữ Việt.

**Claude làm khi ghép:** cho `pets().trust` và `gifts` của cổng mod con đọc Tín Nhiệm mới, sửa `LAM_MOD_CON`, thử trong game thật.

### Việc 3. Tranh
Theo `docs/phat_trien/QUY_TAC_TRANH.md`. Tranh mặc kín, người trưởng thành rõ ràng. Tải lên Cloudinary thì gửi kèm địa chỉ có số `v…`.
- 15 tranh Linh Miêu: `docs/phat_trien/LINH_MIEU_15_TRANH.md`.
- 6 tranh Kim Mao Thử: `docs/phat_trien/TD120_ANH_CHUA_CO_URL.md`.
- 2 biểu tượng vuông 192 × 192, nền trong: `van_kiep_tien_tai_am_duong_tao_hoa_dan.webp` (viên đan hai màu trắng ngà và đỏ son xoáy âm dương), `van_kiep_tien_tai_dp_am_duong_tao_hoa_dan.webp` (cuộn đan phương có ấn hai màu đó). Đặt trong `img/vat/`, hợp bộ với các hình ở đó.

### Chưa giao, đừng làm
- **Hợp thể linh thú:** đổi sức mạnh trong trận, cần chủ mod chốt trước.
- **Không gian riêng cho chủ tông, chủ tộc:** một người xin, dễ trùng Động Phủ, Linh Cư và phần tông môn của game.
- **Huyết Tế chín bậc:** đã bàn ở RC99, quá phức tạp so với lợi ích.
- Cảnh 18+.

### Những chỗ từng vấp, đọc trước khi viết mã
- Không bỏ hay đổi tên hàm trong `window.vktTienTaiFramework`: mod con của người khác đang gọi. `AGENTS.md`, `LAM_MOD_CON.md` viết cho người làm mod con, không áp dụng khi sửa chính Tiên Duyên.
- Không gọi hàm có thể ném lỗi ở cấp mô-đun (lúc nạp mod): hỏng cả mod.
- Câu hiện cho người chơi không dùng `td120Text` thì thêm dòng dịch vào `docs/dich_thuat/bo_sung_rcNN.json`. Câu mẫu không để hai biến sát nhau, không để quá chung (`{x} tháng {n}` từng dịch nhầm nhật ký của game).
- Không so thẳng mã bản đồ `run.banDo`: dùng `vktMap.same(a,b,slot)`. Hỏi lại người chơi bằng `mod.ui.confirm`. Luật có sẵn của game thì hỏi game, không viết thêm điều kiện riêng.
- Nguyên liệu công thức phải có chỗ mua hoặc trồng. Thưởng tu vi phải xét lúc tu vi đã đầy (`rc37Ritual.full`).
- Nút bị khóa thì ghi lý do. Trang chỉ vẽ lại khi dữ liệu liên quan đổi.
- Bốn truyện truyền thừa cũ đã xóa ở RC102, đừng thêm lại. Khóa save `…StoryV1` vẫn giữ để đọc save cũ.
- Bếp Ngự Trù chỉ sửa ở `mountKitchen` (`am_thuc.js.part`), cả ba nơi đổi theo.

## 3. Cách gửi lại
Một trong hai cách:
- **ZIP chỉ gồm tệp đã đổi**, giữ nguyên đường dẫn (ví dụ `integration/base.js.part`), kèm `GHI_CHU_GPT.md`. Không cần gửi `main.js`, `ui/`, `dist/`.
- **Nhánh GitHub** tên `codex/<ten-viec>`, tách từ gói này. Không đẩy thẳng vào `main`, không đổi `dist/`, `mod.yaml`.

`GHI_CHU_GPT.md` ghi: làm việc nào (1/2/3), sửa tệp và hàm nào, câu mới cần dịch (tiếng Việt, kèm EN/ZH nếu có, dạng `[vi, en, zh, 0 hoặc 1]`, 1 là câu có `{biến}`), đã chạy kiểm thử nào, chỗ chưa chắc.

## 4. Lệnh
```
python3 integration/build.py && node --check main.js
npm i jsdom                                  # một lần, để chạy các bài thử .cjs
export VKT_JSDOM_DIR=$PWD/node_modules/jsdom/lib/api.js
node integration/test_rc76_tai_san.cjs       # ví dụ một bài thử; các bài khác: integration/test_*.cjs
```
Chưa sửa gì mà dựng lại thì `main.js` phải giữ nguyên từng byte. Nếu khác là môi trường có vấn đề, báo lại trước khi làm tiếp.
