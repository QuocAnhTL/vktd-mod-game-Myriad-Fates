# Báo cáo phân tích trước khi phát triển: Vạn Kiếp · Tiên Duyên (sau RC47)

Phạm vi:
- Đối chiếu bản "Prompt phát triển content" với mã RC47 (`integration/*.js.part`).
- Đối chiếu với tài liệu và kiểu dữ liệu chính thức của game 0.3.2 (`tu-tien.d.ts`, `docs/api/*`, `balance.md`).
- Chưa sửa mã. Mọi thay đổi lớn chờ xác nhận.

Ký hiệu khả thi:
- **[Trực tiếp]**: dùng hook, sự kiện hoặc dữ liệu mod ổn định của game.
- **[Thay thế]**: làm được nhưng qua đường vòng, hoặc dùng hàm nội bộ của game (`tuTien.core`) không được cam kết giữ qua các phiên bản.
- **[Chưa thể]**: API hiện tại không cho phép.

---

## 0. Bản dịch đợt 3 (Gemini/GPT)
- Đã nhận c0001–c0060 (en + zh). `dot_03_*.json` trùng khớp với bản lũy kế.
- Kiểm tra bằng `kiem_tra_ban_dich.py`:
  - Không có lỗi biến `{…}`, thẻ hay xuống dòng.
  - 24 cảnh báo nhẹ về thuật ngữ, phần lớn do bảng tự động quá rộng ("Tối đa" → "Max").
- Một điểm cần chốt: Gemini dịch **Hóa Hình = Shapeshifting** trong khi bảng gợi ý ghi *Transformation*. Bản Gemini nghe tự nhiên hơn. Đề xuất chốt **Shapeshifting / 化形** và sửa bảng.
- Tiến độ: 60/4.905 mục (1,2%). Nhịp 20 mục mỗi lô thì cần khoảng 240 lô mỗi ngôn ngữ.
  - Cách 1: giữ nhịp này cho phần nội dung (392 mục), còn phần giao diện để Claude dịch theo lô lớn rồi chạy cùng script kiểm tra.
  - Cách 2: tăng lô Gemini lên 200 mục hoặc 9.000 ký tự, như gói đã chia sẵn.

---

## A. Hiện trạng

### Tà Mạch / Dịch Ước: đã có, chạy được
- Chọn đạo lộ Chính/Tà, công pháp, nghiệp, truy xét, mực ấn.
- 4 mạch truyện, mỗi mạch 5 cảnh có lựa chọn.
- Dịch Ước cưỡng ép:
  - Tối đa 3 người, có thời hạn, đặt NPC bận việc bằng `reserveNpc`.
  - Không cần hảo cảm (theo RC42).
  - Trả lương 1 năm/lần; thiếu linh thạch thì trung thành −19.
- 4 nhiệm vụ: Trấn giữ cửa động, Dò tin tức, Che giấu tung tích, Chuộc lỗi.
- Mỗi nhiệm vụ có 1 biến cố (17%/năm) với 2 lựa chọn có hậu quả về trung thành, truy xét, nghiệp và linh thạch.
- Thưởng công (+12 trung thành), giải ước, bồi hoàn, tâm thư oan gia.
- Trung thành ≤22: công khai bất mãn, 38% bỏ đi mỗi lần quyết toán.

### Tà Mạch / Dịch Ước: dang dở hoặc chưa có
- Chỉ có một loại khế ước (cưỡng chế).
- Không có điều khoản riêng, không có chuyển giao khế ước. Tôi không tìm thấy trong mã, dù bản yêu cầu ghi là đã có.
- NPC không chủ động: không xin giải ước, không đòi đổi điều khoản, không điều tra chủ nhân.
- Mỗi nhiệm vụ chỉ có 1 biến cố, nên lặp lại nhanh.
- Thái độ chưa phụ thuộc tính cách hoặc tâm tính của NPC.

### Bệnh Kiều
Chưa có dòng mã nào. Mới có thiết kế cũ RC47 trên giấy, đang chờ chốt.

### Khai Tông Lập Thành: đã có, hệ thống lớn nhất
- Lập tông hoặc gia tộc, hoặc nhận quản trị tông/gia có sẵn của game mà không ghi đè dữ liệu gốc.
- Công trình, kho bạc, vật liệu, lương thực.
- Đệ tử: nhận, thăng, thưởng, cảnh cáo; có chỉ số trung thành và sĩ khí.
- Bổ nhiệm quản sự và chức vụ, chính sách, nghị sự, biến cố, thương đội, tiếp tế, điểm khai thác, vườn, thử luyện, gia thất (hộ).
- Thương Phường có Tửu Lâu (bảng `thuong_phuong_rc37`).
- Lỗi còn tồn: cờ `modJob` dùng sai ID gốc ở khoảng 12 chỗ (cùng loại lỗi đã sửa ở Tà Mạch).

### Khai Tông: dang dở
- Đệ tử chưa có tính cách hay quan hệ với nhau.
- Chưa có tranh quyền.
- Tửu Lâu chưa nối với Ngự Trù.

### Ngự Trù / Ẩm Thực
- Đã có: mua nguyên liệu, hái lượm, nấu theo bậc bếp, ghi món đã nếm, hiệu ứng no bụng.
- Chưa có: món tăng hảo cảm, sở thích ăn uống, yến tiệc.

### API và giới hạn liên quan (game 0.3.2)

**Có sẵn, ổn định:**
- `addAction` + `modData`, `addTickHook`, `reserveNpc`/`releaseNpc`, `ui.addPanel`, `patchContent`.
- Nội dung YAML: vật phẩm, sự kiện `ev.*`, câu thoại `talk.*`.
- Sự kiện để lắng nghe: `npcDied`, `npcBond`, `timePass`, `itemUsed`, `choiceMade`, `encounterEnd`.

**Hệ quà tặng gốc của game (rất quan trọng cho Ngự Trù):**
- Đã có sẵn:
  - Hảo cảm = giá bán ÷ 10, nhân hệ số sở thích: trúng gu ×1,5, kỵ ×0,3, kẻ thù ×0,5, người đang lạnh nhạt ×0,5.
  - Trần 20 hảo cảm từ quà cho mỗi người mỗi năm; người chưa thân chỉ đẩy được tới 40.
  - Nhãn "Ưa: …" hiện sau lần tặng trúng.
- Sở thích gốc dựa theo **phái** và **tâm tính** (`trong_nghia` / `trong_loi` / `hiem`). Chưa có món ăn yêu thích riêng.
- Không có hook để sửa giá trị quà. Muốn đổi phải dùng `mod.patch` vào `giftValue`, là đường không ổn định.

**Có nhưng là hàm nội bộ (không cam kết, game cập nhật có thể làm hỏng):**
- NPC chết: `core/character/npc_life.dieAt(ctx, id, cause, year)` và `killByNpc(...)`.
- Mở một sự kiện cụ thể cho người chơi: `core/encounter/encounter.startEncounter(ctx, id, slot, preset)`.
- Sự kiện quan hệ gốc: `place_bond.startBondEvent` với 4 loại: kết bạn, tỏ lòng, cầu thân, đoạn tuyệt.

**Chưa thể:**
- Không có API giết người chơi hay kết thúc kiếp chơi dành cho mod.
- Không có cơ chế giam người chơi. Phải tự giả lập bằng cờ của mod và chặn hành động qua `mod.patch`, tức là đường không ổn định.

---

## B. Đề xuất

### B1. Dịch Ước hai chiều
- **Loại khế ước** (lưu `kind` trong `contracts[id]`):

  | Loại | Điều kiện | Đặc điểm |
  |---|---|---|
  | Cưỡng chế (hiện có) | — | trung thành khởi điểm thấp |
  | Tự nguyện | hảo cảm ≥ 60 | trung thành cao, lương thấp |
  | Trao đổi lợi ích | — | trả trước linh thạch hoặc đan dược; mãn hạn thì NPC nhận phần thưởng |
  | Chủ tớ đặc biệt | Tà Đạo, nghiệp cao | thời hạn dài, nhiệm vụ mạnh hơn, truy xét tăng mạnh, NPC phản kháng mạnh hơn |

- **Điều khoản**: mỗi khế ước có 1–2 điều khoản chọn lúc ký, mỗi điều khoản đổi chi phí lấy rủi ro. Ví dụ: "Không rời động phủ", "Được giữ 1/3 chiến lợi", "Cấm tiết lộ".
- **Thái độ ban đầu** tính theo tâm tính gốc của NPC, chênh lệch cảnh giới, danh phận và nghiệp của người chơi.
  - Trọng lợi: dễ chịu với khế ước trao đổi.
  - Trọng nghĩa: phản kháng mạnh với khế ước cưỡng chế.
- **Thêm chỉ số Bất mãn (0–100)** bên cạnh Trung thành. Bất mãn tăng khi bị trừng phạt hoặc nợ lương, và tăng nhanh hơn nếu khế ước cưỡng chế. Khi vượt ngưỡng, NPC chuyển sang các bước chủ động:
  1. Xin đổi điều khoản.
  2. Xin giải ước hoặc chuộc tự do (trả linh thạch).
  3. Âm thầm điều tra chủ nhân (tăng truy xét).
  4. Bỏ trốn hoặc phản bội (mất người và tăng truy xét). Phản bội được báo trước bằng dấu hiệu trong nhật ký để người chơi kịp xử lý.
- **Ban thưởng / trừng phạt**:
  - Thưởng: linh thạch (hiện có), linh thiện từ Ngự Trù, trao quyền.
  - Trừng phạt: tăng trung thành ngắn hạn nhưng tăng bất mãn dài hạn.
- **Sự kiện**: mở rộng từ 4 lên khoảng 12 biến cố. Mỗi biến cố có 2–3 lựa chọn với hậu quả rõ ràng; một số là chuỗi 2 bước. Danh sách: lập công, vi phạm, bất mãn, phát hiện sơ hở, xin giải ước, chuộc tự do, phản bội/trốn, trao quyền, âm mưu nội bộ (khi có từ 2 người).
- Giới hạn tần suất: tối đa 1 sự kiện chủ động cho mỗi khế ước mỗi 2 năm.
- **Hiển thị**: giữ trong bảng Tà Mạch như hiện nay, vì cách này ổn định. Thử thêm bản hiện trong màn sự kiện của game qua `startEncounter` (đường không ổn định), có tùy chọn bật/tắt.

### B2. Bệnh Kiều

**⚠ Cần chốt trước.** Bản yêu cầu mới ghi "Không biến Bệnh Kiều thành cơ chế tự động cưỡng ép người chơi" và ưu tiên lựa chọn, có thể xây quan hệ lành mạnh hơn. Ý bạn trước đây là:
- Khi bật Tà Mạch, NPC Bệnh Kiều giam người chơi.
- Khi không bật, NPC đó có thể giết NPC khác có hảo cảm cao với người chơi, hoặc giết người chơi.
- Đạo lữ có từ Dịch Ước có khoảng 20% thành Bệnh Kiều.

**Đề xuất dung hòa:**
- **Đặc tính**: lưu ở `modData` của mod (không sửa đặc tính gốc của game). Nguồn có đặc tính:
  - Đạo lữ có từ Dịch Ước: 20%.
  - NPC hảo cảm ≥ 80 mà người chơi lạnh nhạt lâu: tỉ lệ thấp.
  - Tối đa 1–2 NPC Bệnh Kiều mỗi kiếp.
- **Chỉ số**: dùng hảo cảm gốc của game, cộng 3 chỉ số của mod: Chiếm hữu, Bất an, Tin tưởng. Ghen tuông được tính từ Chiếm hữu và Bất an, không thành chỉ số riêng.
- **Biến thể**: Si tình (ít nguy hiểm), Ghen tuông, Kiểm soát, Tự hủy. Mỗi biến thể có ngưỡng và câu thoại khác nhau.
- **Sự kiện, đều có lựa chọn**: gặp tình cờ, tặng quà, ghen khi người chơi có đạo lữ hoặc bạn thân mới, hiểu lầm, đòi thời gian, mâu thuẫn tin tưởng, hòa giải, kể quá khứ.
  - Hướng "lành mạnh": tăng Tin tưởng và giảm Bất an. Có thể dần chữa khỏi đặc tính.
- **Kết cục nặng, sau một tùy chọn "Bệnh Kiều cực đoan", mặc định tắt**:
  - *Giam cầm* (khi có Tà Mạch): một chuỗi sự kiện có lựa chọn (thuyết phục, trốn thoát, chấp nhận ở lại vài năm) chứ không khóa cứng. Trong thời gian bị giam, mod chỉ hạn chế các hành động của chính mod. Muốn chặn hành động gốc của game thì phải dùng đường không ổn định.
  - *NPC khác chết*: luôn có cảnh báo trước 1–2 sự kiện để người chơi can thiệp. Dùng hàm nội bộ `dieAt` (không ổn định).
  - *Người chơi chết*: không có API. Phương án thay thế là một trận đấu bằng combat của game, thua thì theo luật chết gốc của game. Cần kiểm tra khả năng mở trận qua sự kiện YAML.
- **Chống phiền**: mỗi NPC tối đa 1 sự kiện mỗi năm, và chỉ khi người chơi ở gần hoặc vừa có thay đổi quan hệ.

### B3. Ngự Trù và quan hệ (ưu tiên theo bản yêu cầu)
- **Linh thiện quà tặng**: món nấu được trở thành vật phẩm tặng được qua **hộp tặng quà gốc của game**.
  - Nhờ vậy tự có trần 20 hảo cảm mỗi năm, hệ số sở thích và câu đáp của NPC. Không spam được, không cần tự viết lại.
- 3 bậc món:

  | Bậc | Nguyên liệu | Giá bán |
  |---|---|---|
  | Phổ thông | dễ kiếm | ≈ 50–100 LT (5–10 hảo cảm) |
  | Cao cấp | hiếm | ≈ 150–200 LT |
  | Đặc biệt | cần công thức riêng | — |

- **Sở thích ăn uống của mod**:
  - Phân nhóm theo tâm tính gốc của game và phái: Trọng nghĩa thích món thanh đạm, Trọng lợi thích món quý, Hiểm thích món lạ.
  - Một số linh thú hóa hình hoặc yêu tộc có khẩu vị riêng.
  - Mời ăn qua hành động của mod "Mời dùng linh thiện": trúng khẩu vị cộng thêm hảo cảm nhỏ, kỵ món thì có câu thoại hài hước.
  - Giới hạn: 1 lần mỗi NPC mỗi năm, tính chung với trần quà của game.
  - Người chơi biết khẩu vị NPC sau lần mời trúng, hoặc qua sự kiện.
- **Yến tiệc**:
  - Tổ chức tại động phủ hoặc Tửu Lâu (Khai Tông). Tốn linh thiện và linh thạch.
  - Mời tối đa 3–5 NPC đang ở cùng nơi; mỗi người cộng hảo cảm theo khẩu vị.
  - Có 1 sự kiện ngẫu nhiên trong tiệc: hòa giải, ghen tuông nếu có Bệnh Kiều, kết giao.
  - Mỗi năm 1 lần.
- **Liên kết**:
  - Tửu Lâu bán linh thiện, đem lại thu nhập cho kho Khai Tông.
  - Linh thiện làm phần thưởng trong Dịch Ước.
  - Món riêng để xoa dịu Bệnh Kiều.

### B4. Khai Tông
- **Trước hết sửa lỗi `modJob`.**
- Đệ tử có thêm:
  - *Tính cách*: suy từ tâm tính gốc nếu là NPC thật; nếu là đệ tử ảo thì bốc ngẫu nhiên.
  - *Sở trường*: hợp với vị trí nào.
- Chính sách và phúc lợi tác động đến trung thành theo tính cách.
- Sự kiện tranh quyền giữa 2 quản sự, hoặc đệ tử lập công.
- Quan hệ giữa các đệ tử: chỉ ở mức đơn giản (thân / ghét giữa 2 người), lưu riêng của mod.

### Dữ liệu cần lưu
Tất cả nằm trong `modData` theo từng mod con; schema hiện có được nâng phiên bản, có hàm chuyển đổi.
- `vkt_ta_mach.contracts[id]`: thêm `kind`, `terms[]`, `discontent`, `trust`, `lastProactiveYear`, `knows[]`. Save cũ đọc ra mặc định là cưỡng chế, bất mãn 0.
- `vkt_ta_mach.yandere[id]` (hoặc mod con riêng `vkt_benh_kieu`): `variant`, `possess`, `anxiety`, `trust`, `stage`, `lastEventYear`, `pending`.
- `vkt_am_thuc`: `tastes{npcId: liked[]}`, `lastTreat{npcId: year}`, `lastFeastYear`.
- Khai Tông: `disciples[*].temper`, `talent`, `ties`.

---

## C. Đánh giá khả thi

| Hạng mục | Mức |
|---|---|
| Loại khế ước, điều khoản, bất mãn, NPC chủ động, 12 biến cố hiển thị trong bảng mod | **Trực tiếp** |
| Biến cố Dịch Ước hiện trong màn sự kiện của game | Thay thế (`startEncounter`) |
| Đặc tính Bệnh Kiều, chỉ số, biến thể, sự kiện có lựa chọn, hòa giải | **Trực tiếp** |
| Bệnh Kiều giam người chơi (giới hạn trong hành động của mod) | **Trực tiếp** |
| Bệnh Kiều giam người chơi (chặn cả hành động gốc của game) | Thay thế (`mod.patch`) |
| Bệnh Kiều giết NPC khác | Thay thế (`dieAt`, hàm nội bộ) |
| Bệnh Kiều giết người chơi | **Chưa thể** trực tiếp; thay bằng trận đấu |
| Linh thiện làm quà qua hộp quà gốc (trần năm, sở thích) | **Trực tiếp** |
| Khẩu vị riêng của mod, mời ăn, yến tiệc | **Trực tiếp** |
| Sửa hệ số quà gốc theo khẩu vị | Thay thế (`mod.patch` giftValue), không khuyến nghị |
| Tửu Lâu bán linh thiện, đệ tử có tính cách, tranh quyền | **Trực tiếp** |
| Sửa lỗi `modJob` ở Khai Tông | **Trực tiếp** |

---

## D. Lộ trình đề xuất

Mỗi giai đoạn là 1 RC có test riêng. Save cũ phải đọc được.

1. **RC48 – Sửa lỗi và nền dịch**
   - Sửa lỗi `modJob` ở Khai Tông.
   - Thêm hàm dịch `T()` và nạp bản dịch nội dung 60 mục, thử `?lang=en`.
   - Test chuyển đổi schema save.
2. **RC49 – Dịch Ước hai chiều**: loại khế ước, điều khoản, bất mãn, NPC chủ động, 12 biến cố.
3. **RC50 – Bệnh Kiều cơ bản**: đặc tính, chỉ số, biến thể, 8 sự kiện có lựa chọn, hòa giải. Phần cực đoan nằm sau tùy chọn, mặc định tắt.
4. **RC51 – Linh thiện quà tặng và khẩu vị**: 6–9 món, mời ăn, yến tiệc.
5. **RC52 – Kết nối**: Tửu Lâu–Ngự Trù, linh thiện trong Dịch Ước, món xoa dịu Bệnh Kiều, đệ tử có tính cách.
6. **RC53 – Kiểm thử tổng**:
   - Save cũ từ RC44–RC47.
   - Bật/tắt từng mod con.
   - Bố cục điện thoại, kể cả khi hiển thị tiếng Anh/Trung.
   - Chạy thử trong game thật (Windows/APK).

## Cần bạn xác nhận
1. Bệnh Kiều: chọn bản dung hòa ở B2 (lựa chọn và hòa giải là chính, kết cục nặng sau tùy chọn mặc định tắt), hay giữ đúng ý cũ (giam, giết)?
2. Cho phép dùng hàm nội bộ không ổn định (`dieAt`, `startEncounter`, `mod.patch`) cho các phần nâng cao không?
3. Chốt Hóa Hình = **Shapeshifting / 化形**?
4. Phần dịch giao diện còn lại: tiếp tục giao Gemini/GPT, hay để Claude dịch theo lô lớn?
