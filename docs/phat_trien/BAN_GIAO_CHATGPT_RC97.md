# Bàn giao cho ChatGPT · nền RC104 (01/01/2027, game 0.3.7d)

Gói này là mã nguồn đầy đủ của mod **Vạn Kiếp · Tiên Duyên** (`van_kiep_tien_tai`), trùng nhánh `main` trên GitHub `QuocAnhTL/vktd-mod-game-Myriad-Fates`. ChatGPT làm một số phần, gửi lại phần đã đổi, Claude ghép, tối ưu, thử trong game thật rồi phát hành.

## 1. Quy tắc bắt buộc
1. **Không sửa `main.js`**, nó được sinh ra. Sửa trong `integration/` rồi chạy `python3 integration/build.py` và `node --check main.js`.
2. Tệp đang dùng: `base`, `ta_mach`, `khai_tong`, `am_thuc`, `compose`, `rc39_hub`, `rc37_extensions`, `module_menu`, `nghi_su`, `tang_phuong`, `notice`, `i18n`, `update_check`, `familiar_tabs`, `goi_y_cong_phap`, `tao_hoa_dan`, `tranh_ca_nhan`, `polls` (đuôi `.js.part`). **Ba tệp `rc36_*.js.part` là bản cũ, không vào bản dựng**: mã thật của chúng nằm trong `base.js.part`.
3. Giữ nguyên ID mod, ID vật phẩm, tên hành động (`mod.addAction`), cấu trúc save. Chỉ được **thêm** ô mới trong `modData`, luôn kèm `scope` như các ô khác.
4. Không khai cảnh giới (`addRealm`).
5. Tên hàm và ô dữ liệu của game: dùng tên cũ như mã hiện có. 0.3.6a có thêm tên tiếng Anh nhưng tên cũ vẫn chạy; đừng trộn hai kiểu.
6. Đọc `docs/phat_trien/GAME_THAT_LUU_Y.md` trước khi viết mã. Đó là những chỗ game thật khác với suy đoán (ví dụ `modAction` luôn trả `undefined`, năm có phần lẻ, trả giá trị sai ở `modify` là game tắt cả mod).
7. Nội dung: không cảnh tình dục. Ấu thú không có tương tác thân mật (`vktYoungPet`). Chuyện tình cảm chỉ từ 18 tuổi (`vktAdultOnly`). Tranh hở, ôm, gối đùi phải nằm trong `VKT_COVER_RULES`.
8. Bạch Hồ là biểu tượng của mod: luôn giữ phần thưởng và lời kể phong phú nhất.
9. Không ghi "đã thử trong game" nếu chỉ chạy mô phỏng.

## 2. Các phần có thể nhận
Chủ mod chọn phần nào thì làm phần đó. Xếp theo phiếu khảo sát 20 người (29/12).

> **Đã xong (RC104):** `gifts` trong cổng mod con 1.4.0, trang Tự làm mod con (`tu_lam_mod.js.part`), tên loài lấy từ game (`useSpecies` trong `i18n.js.part`), báo khi game bỏ vật phẩm (`vktContent` trong `notice.js.part`). Thêm câu hiện cho người chơi thì thêm dòng dịch EN, ZH vào `docs/dich_thuat/bo_sung_rcNN.json`; câu mẫu không để hai biến sát nhau và không để câu quá chung (`{x} tháng {n}` từng dịch nhầm nhật ký của game).
>
> **Đã xong (RC103):** cổng mod con 1.3.0 (`registerMod`, trang riêng trong Trung tâm, `pets()`), ghi chú cho AI ở đầu `main.js`, `AGENTS.md`, `LAM_MOD_CON.md`. Các ghi chú đó dành cho người làm mod con, không áp dụng khi sửa chính Tiên Duyên. Sửa chữ ở `integration/ghi_chu_mod_con.txt` và `integration/LAM_MOD_CON.mau.md`, không sửa thẳng tệp dựng ra. Đóng gói cài phải kèm `LAM_MOD_CON.md` và `AGENTS.md`. Đừng bỏ hay đổi tên hàm trong `window.vktTienTaiFramework`: mod con của người khác đang gọi.
>
> **Đã xong (RC102):** xóa hẳn bốn truyện truyền thừa cũ (Hỏa Lân, Huyền Quy, Hỏa Loan, Thanh Loan), đừng thêm lại. Quà nhận theo Tín Nhiệm 60, xem `VKT_LEGACY_BEASTS` trong `base.js.part`. Khóa save `…StoryV1` vẫn giữ để đọc save cũ. Xóa tính năng thì ghi câu dịch cần bỏ vào `docs/dich_thuat/bo_rcNN.json`.
>
> **Đã xong (RC101):** Ngự Trù là thẻ trong cửa sổ Luyện chế, một giao diện bếp dùng chung (`mountKitchen` trong `am_thuc.js.part`). Muốn sửa bếp thì sửa ở đó, cả ba nơi đổi theo. Không gọi hàm có thể ném lỗi ở cấp module (lúc nạp mod): hỏng cả mod.
>
> **Đã xong (RC100):** Ngự Trù ở Nhân Vật, Tà Mạch tại chỗ, Bình Chọn, Tùy Chỉnh Tranh, Âm Dương Tạo Hóa Đan. **Lấy RC104 làm nền.** Claude đã sửa vài chỗ của gói này, đọc bảng ở mục 2 và 3 trong `KET_QUA_RC100.md` để khỏi lặp lại:
> - Đừng so thẳng mã bản đồ `run.banDo`: dùng `vktMap.same(a,b,slot)`.
> - Nguyên liệu công thức phải có chỗ mua hoặc trồng. Tra `tag` và nơi xuất hiện trong gói mod mẫu trước khi chọn.
> - Hỏi lại người chơi bằng `mod.ui.confirm`, không dùng `confirm()` của trình duyệt.
> - Luật có sẵn của game (ví dụ `conceiveBlock`) thì hỏi game, đừng viết thêm điều kiện riêng.
> - Còn thiếu: ảnh vật phẩm cho Âm Dương Tạo Hóa Đan và đan phương (hiện chưa có ảnh, giống nhiều đan khác của mod).
>
> **Đã xong (RC99):** phần A và B dưới đây, Tế Ma Thần có tâm trạng, thưởng tự chọn. Đừng làm lại. Tranh mới theo `docs/phat_trien/QUY_TAC_TRANH.md`.
> - Thưởng tu vi phải xét trường hợp tu vi đã đầy: game không cộng gì và không báo lỗi. Dùng `rc37Ritual.full(tt,nv)` như hai nghi thức hiện có.
> - Nút bị khóa thì ghi lý do, không giấu lặng lẽ.
>
> **Đã xong (RC98):** tương tác và Song Tu không giới hạn với Đạo Lữ. Từ RC98, `processPetInteraction` tách lời kể sang `describePetInteraction`; phần A viết mã thì sửa ở đó. **Lấy `main` mới nhất trên GitHub làm nền**, đừng dùng lại gói RC97.

### A. Bốn tương tác mới cho linh thú: nựng má, gãi cằm, xoa bụng, trêu chọc
- **Phần hợp nhất với ChatGPT: lời kể.** Mỗi hành động cần lời riêng cho dạng thú và dạng người, theo 6 tính nết trong `PET_TEMPERAMENTS` (`gentle` Hiền hòa, `playful` Tinh nghịch, `proud` Kiêu hãnh, `calm` Điềm tĩnh, `curious` Hiếu kỳ, `loyal` Trung thành); Bạch Hồ nhiều hơn. Mỗi câu 1–2 dòng, tiếng Việt tự nhiên, không lặp khuôn.
- Nộp ở dạng dữ liệu, ví dụ `integration/loi_ke_tuong_tac_moi.json`: `{hanh_dong: {thu: {tinh_net: [câu…]}, nguoi: {tinh_net: [câu…]}, loai_rieng: {thien_ho: […]}}}`. Dùng `{ten}` cho tên linh thú. Mã loài lấy từ `petArtSpeciesDirect` (cả dòng Bạch Hồ là `thien_ho`).
- Nếu viết luôn mã: dùng chung hạn mức **2 lượt Tri Giác mỗi tháng** với các hành động cũ. Xem `processPetInteraction`, `petInteractionMonthly`, `requestedPetKinds`, `PET_MEMORY_ACTION_LABELS`, `petMoodReaction` trong `base.js.part`. Chưa có tranh thì hiện lời kể, không để khung trống.

### B. Gợi ý công pháp, đồ theo linh căn
- Trang chỉ đọc: xem linh căn (`run.nhanVat.linhCan.he`), ô Kinh Mạch (`run.nhanVat.kinhMach`, màu ô ở `mau`, công pháp đã đặt ở `manh`), rồi liệt kê công pháp trong `tuTien.content.items` có `loai: cong_phap`, hợp `he`, đủ `canh_gioi`. Nói rõ vì sao gợi ý và kiếm ở đâu nếu biết.
- Không tự học, không tự đặt, không tặng đồ. Mẫu trường công pháp: `content/items/van_kiep_tien_tai_ta_cong.yaml`.

### C. Tương tác cho Ngự Quỷ, Luyện Thi (sau đó Khôi Lỗi, Luyện Trùng)
- Làm theo hành động `ngu_thu_tuong_tac_rc36` của Ngự Thú: mỗi con 1 lượt/tháng, +2 Tín Nhiệm, tối đa 100, lưu ô mới theo `scope`.
- Mỗi loại 4 hành động hợp chất của nó (Ngự Quỷ: thắp hương, nghe tâm sự…; Luyện Thi: lau bụi, chỉnh phù…). Không máu me quá đà.
- Mod mới biết ba mã loại: `linh_thu`, `thu` (Ngự Thú), `trung` (Luyện Trùng). Mã của Ngự Quỷ, Luyện Thi, Khôi Lỗi phải tra trong gói mod mẫu (Mods → Mod Tools → Tải mod mẫu), **đừng đoán**. Không chắc thì ghi vào phần "chưa chắc".

### D. Tranh
- 15 tranh Linh Miêu: tên tệp và ngoại hình ở `docs/phat_trien/LINH_MIEU_15_TRANH.md`.
- 6 tranh Kim Mao Thử: `docs/phat_trien/TD120_ANH_CHUA_CO_URL.md`.
- Tranh mặc kín, người trưởng thành rõ ràng. Tải lên Cloudinary thì gửi kèm địa chỉ có số `v…`.

### Chưa làm
Hợp thể linh thú khi đánh: đổi sức mạnh trong trận, cần bàn với chủ mod trước.

## 3. Cách gửi lại
Một trong hai cách:
- **ZIP chỉ gồm tệp đã đổi**, giữ nguyên đường dẫn (ví dụ `integration/base.js.part`), kèm `GHI_CHU_GPT.md`. Không cần gửi `main.js`, `ui/`, `dist/`.
- **Nhánh GitHub** tên `codex/<ten-viec>`, tách từ `main`. Không đẩy thẳng vào `main`, không đổi `dist/`, `mod.yaml`.

`GHI_CHU_GPT.md` ghi: làm phần nào (A/B/C/D), sửa tệp và hàm nào, câu mới cần dịch (tiếng Việt, kèm EN/ZH nếu có, dạng `[vi, en, zh, 0 hoặc 1]`, 1 là câu có `{biến}`), đã chạy kiểm thử nào, chỗ chưa chắc.

## 4. Lệnh
```
python3 integration/build.py && node --check main.js
npm i jsdom                                  # một lần, để chạy các bài thử .cjs
export VKT_JSDOM_DIR=$PWD/node_modules/jsdom/lib/api.js
node integration/test_rc76_tai_san.cjs       # ví dụ một bài thử; các bài khác: integration/test_*.cjs
```
Chưa sửa gì mà dựng lại thì `main.js` phải giữ nguyên từng byte. Nếu khác là môi trường có vấn đề, báo lại trước khi làm tiếp.
