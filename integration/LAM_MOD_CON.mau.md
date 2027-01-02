# Làm mod con cho Vạn Kiếp · Tiên Duyên

> Tệp này đi kèm Tiên Duyên `{{VERSION}}`. Cổng mod con: `vkt-framework/1`, bản {{FW}}.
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

**Thêm lời kể ở Linh Cư:** `residence: [{ template: 'enemy.mod_cua_toi_tuyet_ho', zone: 'truc_lam', text: '{name} cùng {friend} dạo quanh {zone}.' }]`. Hiện khi khu đó có từ hai cư dân. Khu: {{ZONES}}.

## 5. Vật phẩm của Tiên Duyên dùng lại được
Dùng mã này trong YAML của mod con (phần thưởng, điều kiện, nguyên liệu). Đừng khai lại mục trùng mã.

{{ITEMS}}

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
{{MAU_YAML}}
```

`main.js`
```js
{{MAU_JS}}
```

### Mẫu thứ hai: Quà Linh Thú
Một món đồ, linh thú thân thiết 60 thì tặng. Khóa YAML viết tiếng Anh, giống tệp Item Forge xuất ra.

`mod.yaml`
```yaml
{{MAU2_YAML}}
```

`content/items/nguyet_nha_boi.yaml`
```yaml
{{MAU2_ITEM}}
```

`main.js`
```js
{{MAU2_JS}}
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
