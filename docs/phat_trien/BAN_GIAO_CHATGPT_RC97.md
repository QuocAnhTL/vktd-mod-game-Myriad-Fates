# Bàn giao cho ChatGPT · nền RC108 (02/01/2027, game 0.3.7f)

Gói này là mã nguồn đầy đủ của mod **Vạn Kiếp · Tiên Duyên** (`van_kiep_tien_tai`), bản RC108. **Lấy gói này làm nền, không lấy `main` trên GitHub**: `main` có thể còn là RC101. ChatGPT làm các việc ở mục 2, gửi lại phần đã đổi, Claude ghép, tối ưu, thử trong game thật rồi phát hành.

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

## 2. Việc đang có
Dạy dỗ, Bầu bạn, 21 tranh RC105 và **123 tranh RC107 đã ghép, đừng làm lại**. Xem `KET_QUA_RC107.md`.

### Việc A · Vẽ lại 22 tranh linh thú nhỏ, mờ
Danh sách và link tranh cũ: đợt 3 trong `docs/phat_trien/GIAO_ANH_RC106.md`. Giữ đúng người, trang phục, tư thế. Giữ nguyên tên tệp. Chưa cần sửa mã: Claude đổi địa chỉ khi ghép.

### Việc B · Mộng Ảnh cho sáu loài của đợt 4
Liệt Sơn Hùng, Bàn Sơn Viên, Thanh Vũ Tiên Hạc, Vân Ảnh Báo, Phụ Nhạc Quy, Vạn Độc Hạt. Dạng thú đã có tranh, chỉ cần **6 tranh mỗi loài** (2 chân dung, 2 Xoa đầu, 2 Ôm). Mã khuôn ở cuối `GIAO_ANH_RC106.md`. Làm mã đúng kiểu sáu loài RC107: `MONG_ANH_SPECIES`, `MONG_ANH_PAT`, `PET_AFFECTION_APPROVED`, `CLOUDINARY_ART`.

### Chỗ để ảnh
RC108: **không bỏ tranh vào `ui/` nữa**. ChatGPT gửi ảnh gốc, Claude thu cỡ, đưa lên Cloudinary rồi điền địa chỉ. Trong mã cứ khai `CLOUDINARY_ART` dạng `https://res.cloudinary.com/y9t6jwmc/image/upload/<tên tệp>`. Ảnh để thử đặt ở `docs/anh_goc_cloud/`.

### Cỡ ảnh
Claude sẽ thu lại khi ghép: cảnh Mộng Ảnh rộng 1280, tranh Bầu bạn rộng 960, chân dung rộng 900. ChatGPT gửi bản gốc đủ nét như lần này là tốt nhất. Bài thử đừng đòi đúng 1672×941.

Ngọc Tủy Tinh, Sâm Tinh, Tuyết Liên Tinh: **không thêm vào Mộng Ảnh**, chỉ Bầu bạn.

Chỗ Claude đã thêm vào gói của ChatGPT, giữ khi sửa tiếp:
- `tao_hoa_dan.js.part`: `snap`, `putBack`, `onlyGrade`. Nâng phẩm hỏng hay đụng thứ ngoài phẩm chất thì trả cả kiếp về như cũ. Khung giả trong bài thử không được ghi ô lạ vào `nhanVat`.
- Nút ở màn Ngự Linh là "🐾 Bầu bạn" (ngắn để khỏi rớt dòng), tiêu đề khung vẫn là "🐾 Bầu bạn ngự linh".
- RC106: nút `#vkt-ban-long-duyen` trong khung Bầu bạn là **đường duy nhất** vào màn Long Duyên của Ly Long. Đừng bỏ khi thêm ô tranh.
- Tranh mới nằm trong `ui/`, địa chỉ ở `CLOUDINARY_ART` dạng `/mods/van_kiep_tien_tai/ui/…`. Loài mới phải nối đủ: `PET_AFFECTION_APPROVED`, `petSceneArtFile`, `petPortraitArtFile`.
- Cổng mod con 1.5.0: `pets().trust` đọc `nguLinhBanV1` cho bốn loại không phải linh thú, ngự thú.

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

`GHI_CHU_GPT.md` ghi: làm việc nào, sửa tệp và hàm nào, câu mới cần dịch (tiếng Việt, kèm EN/ZH nếu có, dạng `[vi, en, zh, 0 hoặc 1]`, 1 là câu có `{biến}`), đã chạy kiểm thử nào, chỗ chưa chắc.

## 4. Lệnh
```
python3 integration/build.py && node --check main.js
npm i jsdom                                  # một lần, để chạy các bài thử .cjs
export VKT_JSDOM_DIR=$PWD/node_modules/jsdom/lib/api.js
node integration/test_rc76_tai_san.cjs       # ví dụ một bài thử; các bài khác: integration/test_*.cjs
```
Chưa sửa gì mà dựng lại thì `main.js` phải giữ nguyên từng byte. Nếu khác là môi trường có vấn đề, báo lại trước khi làm tiếp.
