# Lưu ý đo trên game thật (0.3.5 – 0.3.5k, 24–27/12/2026)

Những chỗ khung giả lập từng làm sai nên mod "đạt test" mà vào game không chạy. Ai sửa mã (người hay AI) đọc trước.

| Chủ đề | Thực tế trong game |
|---|---|
| Gọi hành động | `tt.game.modAction(...)` chạy đồng bộ và **luôn trả `undefined`**, kể cả khi bị từ chối (game tự hiện hộp thoại). Muốn biết có thành công không thì so state trước / sau. |
| Nút `kit.button` | Trả `<span>` bọc `<button>`, và vẽ trễ một nhịp. Gán `.disabled` lên kết quả không khóa được gì; truyền `disabled` lúc tạo. |
| Năm | `run.nam` có phần lẻ (1013,02). Dùng `vktYear()` khi so "mỗi năm một lần". |
| Nhịp thời gian | `addTickHook` chỉ chạy khi lịch qua năm chia hết cho 5. Nhịp mỗi năm của mod nằm ở `vktBeat` (compose). |
| Người đồng hành | `run.companions = [{npc, den}]`. `run.dongHanh` không còn. Dùng `vktCompanions(run)`. |
| Danh phận | Mã thật: `dao_lu`, `concubine`, `con`, `chau`, `father`, `mother`, `elder_sibling`, `younger_sibling`, `mentor`, `hiem_khich`, `ke_thu`, `tu_thu`… Dùng `vktBond`, `vktNames.bond()`. |
| Mã vật phẩm | Đồ chế tạo, mua ở tiệm có đuôi hạng (`item.x~low`, `~top`…). Đếm / trừ bằng `vktBag`. Đồ giả là `item.do_gia~of_…`, không tính là đồ thật. |
| `statFactor` | Là lượng cộng / trừ một chỉ số gốc, không phải hệ số nhân. Nhân chỉ số trong trận thì dùng `playerSheet`. |
| Thể chất | Phải nằm trong `content/the_chat/*.yaml` mới được nạp. |
| Bán yêu | Trường `bloodline` của NPC là mã tộc (`ho`, `lang`…), danh sách ở `tt.content.tocYeu` (`toc.<mã>`), thú có `toc` trong khuôn. Game dựng huyết mạch chỉ từ `bloodline`; thể chất `the_chat.huyet_<mã>` đi kèm nhưng không bắt buộc. RC85: `vktPetTribe`, `vktGiveBlood`. |
| Yêu tộc và con lai | NPC yêu tộc thật có trường `race` (`giao`, `ho`…), thẻ ghi "Giao tộc · hóa hình". Cha hoặc mẹ có `race` thì con chắc chắn có `bloodline` của tộc ấy, nhưng con không có `race`, về luật vẫn là người. Cầu tự với người tộc ×0,5; huyết mạch tỉnh từ 16 tuổi; thọ ×1,25; đời sau: hai bên cùng huyết mạch thì chắc chắn, còn lại 25%. Người có `race` thọ ×1,5, đánh trận bằng yêu thân, không dùng pháp khí. NPC do mod tạo từ linh thú trước RC87 không có `race`; từ RC87 nhận tộc lúc tạo (`vktBornTribe`) hoặc bằng nút trên thẻ (`linh_thu_yeu_toc_rc87`). Hộp `mod.ui.confirm` của game gộp các dòng `\n` thành một đoạn. Đã thử trong game 0.3.5e. |
| Dựng kiếp thử | `core['kernel/run'].createRun(tuTien.game.env, tuTien.game.store.getState().meta, {seed, ten, gioiTinh})` rồi `store.setState({run})`. Chỉ làm ở trang thử tách riêng, không làm trên save thật. Cài bản thử nhanh nhất là dán link ZIP ở Mods → Cài mod. |
| Hóa Hình | Cờ `transformed`, bật khi độ kiếp lên Nguyên Anh. |
| Chuyện tình cảm | Game đòi cả hai từ 18 tuổi; mỗi kiếp bắt đầu lúc 12 tuổi. Mod chốt ở `vktAdultOnly` (compose). |
| Tên người ở bản EN/ZH | Người có sẵn: `tt.content.npc.get(id).ten`. Người sinh trong kiếp: `core['character/person_name'].personName(n)`. Dùng `vktI18n.nameOf()`. |
| Chữ tiếng Việt của game ở bản EN/ZH | Nhật ký cập nhật (`section.nhat-ky-muc`) và thông báo có lúc chưa được game dịch, còn nguyên tiếng Việt. Bộ dịch của mod không được đụng vào: `SKIP` trong `i18n.js.part`, và `tx()` trả nguyên văn khi câu ghép xong còn từ 8 chữ có dấu trở lên và quá nửa là tiếng Việt (RC90, `test_rc90_dich_khong_lai.cjs`). |
| Tên bảng ở bản EN | Nhân Mạch là **Connections** (thẻ Web / Family Tree…), Ngự Linh là **Familiars**. Mở thẻ một người: `tt.hud.setState({focusNpc: id})` rồi mở bảng `nhanMach` nếu chưa mở (`vktOpenNpcCard`, RC88). |
| Điều khoản của game (cập nhật 25/12/2026, bản 0.3.5g) | Áp dụng cả cho mod: không tuyên truyền chính trị ngoài đời, không thù ghét, không khiêu dâm và mọi nội dung tình dục có người dưới 18, không cổ vũ cờ bạc / ma túy / lừa đảo, không làm điều luật cấm. Mod vi phạm bị gỡ khỏi cộng đồng. Đọc lại trước khi thêm tranh hoặc cảnh mới. Tranh mới nào hở, ôm / gối đùi hoặc có người bị giữ thì thêm vào `VKT_COVER_RULES` (Chế độ kín đáo, RC89) và chạy `test_rc89_kin_dao.cjs`. |
| Tùy chọn mod | Chế độ kín đáo đọc `mod.options.kin_dao` một lần lúc boot, nên đổi xong phải tải lại trang (đã ghi trong lời nhắc của tùy chọn). |
| Bảng mod | Hộp thoại của game phủ lên bảng mod. Mở từ thẻ NPC / màn Nhân vật thì qua `vktTienDuyenHub.showPanel()`. |
| Cờ nạp mod | `localStorage['tu-tien:mods.booting']` có từ trước khi nạp mod tới lúc vào xong (~2 giây). Còn cờ thì lần sau game chạy không có mod. Xem `vktBootGuard` (notice). |
| Game tắt cả mod khi nào (đo trên 0.3.5k) | **Có:** `modify` trả giá trị sai, **kể cả trả lại nguyên vẹn số gốc đã hỏng**; hàm `mod.patch` của mod tự ném lỗi; hàm nghe `subscribe` / `on` ném lỗi (kể cả `host.subscribe` game đưa cho ô trên thẻ). **Không:** bảng, nút `kit.button`, ô `npcCard` ném lỗi (chỉ hiện "Mod lỗi"); hàm gốc dưới `mod.patch` ném lỗi; ghi `modData` quá 256 KB (thao tác bị hoàn tác); mod khác nghe thẳng `game.store` rồi ném lỗi. |
| Giá trị trả cho `modify` | Móc kiểu số phải trả số hữu hạn trong khoảng, `undefined` cũng bị tính lỗi. Bảng chỉ số (`playerSheet`, `enemySheet`) thiếu ô nào game giữ ô ấy, nên chỉ trả ô đã đổi, không đổi thì `{}`. Lớp chặn ở `guardMod` lo việc này (RC91, `test_rc91_tat_mod.cjs`). |
| Lý do game tắt mod | Cấu hình → Mods → bấm tên mod → Nhật ký mod, dòng đỏ "Lỗi ở …". Console: `[mod <id>] lỗi ở <chỗ>: …`; mod tự chép vào báo lỗi từ RC91. |
| Tài liệu API đúng phiên bản | Mods → Mod Tools → Tải mod mẫu (`/mod/template.zip`): `docs/api/*.md`, `keys.md`, `surface.txt`, `tu-tien.d.ts`. |
| Trận đấu | `combatEnd` phát `{result, enemies}` lúc sự kiện vẫn đang mở; `enemies` chứa id NPC nếu đánh người thật. |

Khung giả lập `integration/khung_gia_lap.cjs` đã sửa theo bảng này. Thấy game khác khung thì sửa khung trước, rồi mới sửa mod.

## RC92 (0.3.5n, 28/12/2026)
- Thương thế là bậc nguyên 0, 1, 2…; linh lực tối đa gốc chỉ 3 → 48 theo cảnh giới, nên cộng từng điểm chứ không cộng %.
- Bảng rơi `roi` của họ quái chia theo bậc linh thú: có loài trống từ bậc 5 trở lên. Dùng `familiarGiftPool`, đừng đọc thẳng.
- Tạo linh thú thử bằng `core['familiar/familiar'].createFamiliar(ctx,{template,kind,realm})` (ctx cần `rngFor`).
- Nhân vật thử dựng tay (nhảy tuổi, cảnh giới) khi tải lại trang sẽ hiện hộp "Dữ liệu lưu có lỗi" dù mod không chạy lệnh nào: đó là do dữ liệu thử, không phải lỗi mod.

## RC97 (0.3.6a, 29/12/2026)
- Tên cũ (hàm lõi, ô save, content) vẫn dùng được hết: xem bảng đo ở `DOI_TEN_TIENG_ANH.md`.
- Game không phát `itemUsed` khi đồ bị trừ trong lệnh của chính mod (`mod.addAction`). Việc gì cần biết "túi vừa đổi" thì so túi trong `tt.subscribe`, đừng chỉ nghe sự kiện.
- `npcBusyReason(ctx, …)` cần `ctx.world`; gọi thử từ console thì trải `tuTien.game.env` vào ctx.

## RC99 (0.3.6a, 29/12/2026)
- `core['character/character'].addTuVi(ctx,n)` không làm gì khi nhân vật ở tầng cuối (`tieuCanhGioi` = 3) và tu vi đã bằng `tuViCan(canhGioi,3)`: không cộng, không chuyển sang bình cảnh, không báo lỗi. Gần đầy thì chỉ cộng tới trần. Thưởng tu vi của mod phải tính trước trường hợp này (`rc37Ritual.full`), đừng coi "tu vi không tăng" là lỗi.

## RC100 (0.3.6f, 30/12/2026)
- **`run.banDo` là mã của cả bản đồ thế giới** (`<số địa điểm>-<mã>`, ví dụ `1677-9o29bl`), không đổi khi đi lại, **nhưng đổi khi game cập nhật bản đồ** (`1678-fkz91w`). Mã ô (`slot.0604`) giữ nguyên. So nơi chốn thì dùng `vktMap.same(a,b,slot)`.
- `progress/grade.changeGrade(ctx, bậc, 'duong_pham')`: đổi `phamChat[cảnh giới hiện tại]`, `kimDan` ở Kết Đan, dị anh ở Nguyên Anh, lên `hoan_my` thì `huyetThem` +1. Không đụng `nurturedRealms`, `reforgedRealms`, thời gian, tu vi. Ghi câu "Ôn dưỡng 0 năm, …".
- Đang trong sự kiện, câu nhật ký nằm ở `run.active.transcript`; hết sự kiện game mới chép sang `run.log`. Muốn sửa câu vừa ghi phải xem cả hai.
- `character/family.conceiveBlock(ctx,id)` trả lý do chặn hoặc `undefined`. Cầu Tự của game ghi `conceiveYear`, trúng thì xóa `conceiveFails` và thêm `family.pending {partner, due: năm + 1}`. Song Tu của game không roll thai.
- Đan luyện ra không có đuôi hạng, tay nghề chỉ đổi số lượng.
- `core['progress/crafting'].runCraft(ctx,{dp,phu:[],hoa:'on',soMe},nơi)` luyện thử được trên bản sao từ `tuTien.game.readCtx({live:true})`.
- Hộp cài mod mới: Mods → Cài mod mở hộp riêng, dán link vào ô thứ hai. `mod.ui.confirm` xếp chồng lên hộp `kit.modal` đang mở, không đóng nó.

## RC101 (0.3.6f, 30/12/2026)
- Mở Luyện chế là mở sự kiện: `run.active = {id:'ev.luyen_che', waiting:{kind:'luyen_che'}}`. Lệnh của mod chặn theo `run.active` sẽ bị chặn trong cửa sổ này; dùng `atCraft(run)` để cho qua.
- Khuôn cửa sổ: `.luyen-che > .hud-popup-than > (.lc-dau, .lc-tab, .lc-than)` và `.luyen-che > .lc-hanh-dong`. Thẻ đang mở có lớp `dang-mo`, nút Thôi / Xong là `.lc-hanh-dong .btn-phu`. `.lc-ds` có `contain:size` nên cao theo phần chi tiết, muốn cao hơn phải đặt `min-height`.
- Thêm phần tử vào vùng React của game thì được, miễn không xóa hay di chuyển phần tử của React, và chỉ đánh dấu bằng `data-*` (React ghi đè `class`).
- Ảnh vật phẩm: `tt.assets.get('item', id)` (có từ pha ready). Tên phẩm: `core['character/pham'].phamAt(n).ten`.

## RC103 (0.3.7d, 01/01/2027)
- Game nghe phím tắt ở `window` và chỉ bỏ qua khi đích là ô nhập. Ô nhập trong shadow DOM bị đổi đích thành phần tử chủ, nên game tưởng là phím tắt. Giao diện shadow DOM nào có ô nhập đều phải `stopPropagation` cho `keydown`, `keypress`, `keyup` khi đang gõ.
- Gói mod có thêm tệp `.md` ở gốc vẫn cài bình thường.
- `requires` chạy đúng: mod con nạp sau Tiên Duyên, gọi `window.vktTienTaiFramework` được ngay trong `ready`.
- Cài mod mới bằng link thì game hỏi xác nhận một lần; cập nhật mod đã có thì không hỏi.

## RC104 (0.3.7d, 01/01/2027)
- `tuTien.yaml(mã)` luôn trả tên gốc tiếng Việt ở mọi ngôn ngữ; `tuTien.content` trả tên đang hiện. Ghép hai cái là có bảng tên. Đọc cả 725 mục mất khoảng 145 ms.
- `localStorage['tu-tien:mods.check']` = `{key, broken, entries}`: game ghi kết quả kiểm nội dung cho bộ mod đang bật, không kiểm lại tới khi đổi bộ mod hoặc bản game. Chỉ đọc.
- `?lang=en|zh|vi` ở địa chỉ đổi ngôn ngữ cho lần mở đó. `?nomods` hiện hộp Thiếu mod: **đừng bấm gỡ nội dung**.
- Chữ giao diện chính thức nằm ở `assets/lang-en-*.json`, khóa `/content/_ui.yaml`. Mod gửi `addUiStrings` trùng khóa thì đè lên chữ của game.
- Vật phẩm của mod con viết khóa tiếng Anh với `content_keys: en` nạp được.

## RC105 (0.3.7d, 02/01/2027)
- Loại ngự linh: `linh_thu`, `thu`, `trung`, `khoi_loi`, `thi`, `hon` (`FAMILIAR_KINDS`). Khuôn khai ở `ngu_linh.loai`: 57, 57, 20, 35, 18, 21 khuôn.
- `mod.ui.toast` tự thêm "<tên mod>: " trước câu. Bộ dịch phải tách phần đó ra mới khớp câu mẫu.
- `kernel/time.passTime(ctx, năm)` trôi thời gian thật, kể cả sinh con. Thai sinh đúng ở năm `due` (có phần lẻ), không chờ nhịp 5 năm.
- `kernel/effects.addStones(ctx, n)` cộng đúng `n`, trả `undefined`. Theo tài liệu game, trong hang nhiều tầng thì gom lại, ra khỏi hang mới tính (chưa đo).
- Nhật ký có trần số dòng: thêm câu mới thì câu cũ rơi ra, độ dài mảng không đổi. Tìm câu vừa thêm bằng đối tượng cuối cũ, đừng so độ dài.
- Thử một kết quả hiếm trên bản sao kiếp: lấy `tuTien.game.readCtx({live:true})`, thay `ctx.rngFor` cho đúng tên luồng ngẫu nhiên của mod.

## RC106 (0.3.7d, 02/01/2027)
- Mã 57 khuôn Ngự Thú đọc trực tiếp trong game nằm ở `MONG_ANH_SPECIES`, `BAN_GIAO_CHATGPT_RC97.md` mục 2 và `GIAO_ANH_RC106.md`. Tên không phải lúc nào cũng có chữ "Ấu" (`enemy.bang_so` là chim non).
- Đổi nút mở một màn thì tìm xem màn cũ còn đường vào không: màn Long Duyên từng mất nút từ RC36 tới RC105 mà không bài thử nào báo.

## RC107 (0.3.7f, 02/01/2027)
- Địa chỉ ảnh trong gói: dùng `artSource(tên)` hoặc `vktLocalUrl(đường)`. Đừng ghép `/mods/<mã>/…` rồi gán thẳng vào `img.src`: app Windows và Android không có đường đó.
- Tài liệu và mẫu mod mới nhất tải ở `/mod/template.zip` ngay trên trang game (có `docs/api/battle.md`, `screens.md`, `base-content.md`).
- 0.3.7f thêm `mod.setBattle`, `mod.addScreen`, `mod.addToolbarButton` (tối đa 2 nút), `mod.hideButtons`, `lands:`, `base_content:`, `terms:`. Mod chưa dùng cái nào.
- `realm` của đơn vị trong móc trận là cảnh giới thật, không cộng Phá áp nữa.
- Màn Cài mod có thêm mod của game ("Nuôi cổ") nên các ô dịch chỗ so với trước.

## RC108 (0.3.7f, 02/01/2027)
- Đưa nhiều ảnh lên Cloudinary: đặt ảnh ở nhánh thử trên GitHub, mở Media Library, lấy ảnh về bằng `fetch` rồi thả (`drop`) vào lưới ảnh. Tên tệp thành public ID. Xong thì tải ngược lại và so SHA-256.
- Tranh mới: bản gốc để ở `docs/anh_goc_cloud/`, địa chỉ khai trong `CLOUDINARY_ART`. Đừng bỏ vào `ui/`.
