# Tương thích với Đa Duyên Đạo Lữ 1.3.0 · Lỗi đơ màn hình · API cho Bệnh Kiều (RC54)

Ngày: 2026-12-11. Đối chiếu: `da_duyen_dao_lu-1.3.0` (id `dao_lu_tuong_tro`, tác giả Thiên Huyên) với Tiên Duyên RC53, và bộ tài liệu mod chính thức của game 0.3.2 (`tu-tien.d.ts`, `docs/api/*`). Chưa có bộ tài liệu của bản game cập nhật 9/12.

## 1. Đơ màn hình (báo từ người chơi Android, S21+)

### Nguyên nhân chính nằm ở Tiên Duyên (đã sửa ở RC54)
- Ở kiếp Thế giới sống, Tiên Duyên nghe 5 sự kiện NPC của game (`npcRealmUp`, `npcDied`, `npcBond`, `npcDuel`, `rivalClaim`) để ghi "Duyên Cảnh".
- Bản cũ gọi **một `modAction` cho MỖI sự kiện**, kể cả NPC người chơi không quen. Mỗi `modAction` là một giao dịch đầy đủ: chép trạng thái, lưu, rồi giao diện vẽ lại (kéo theo MutationObserver của các mod khác).
- Một lần qua năm hoặc song tu ở Thế giới sống có thể sinh hàng chục đến hàng trăm sự kiện NPC → hàng chục đến hàng trăm giao dịch liên tiếp → đơ vài giây đến cả phút trên điện thoại. Càng nhiều mod nghe giao diện (Đa Duyên, Bình Yên) thì mỗi lần vẽ lại càng nặng, khớp với mô tả "2 mod đơ vài giây, 3 mod gần 1 phút".
- **Sửa RC54**: lọc ngay khi nhận sự kiện (chỉ người thân quen: danh phận thân thiết hoặc hảo cảm ≥ 70, và tin chưa ghi), rồi **gom vào một giao dịch duy nhất** sau 300 ms (`duyen_can_the_gioi_lo_rc54`, tối đa 60 tin/lần). Hành động cũ vẫn giữ để tương thích.
- Đo trên mô phỏng: 600 sự kiện NPC (5 người quen trong 300 NPC) → **0 giao dịch tức thời, 1 giao dịch gom** (trước: 600 giao dịch).

### Phần nặng phía Đa Duyên (góp ý cho tác giả, không phải lỗi chặn)
- `ganTenNoiChon`: MutationObserver trên **toàn bộ `document.body` (subtree)**; mỗi thay đổi DOM (hoãn 60 ms) lại duyệt **mọi nút chữ của cả trang** bằng TreeWalker khi người chơi có từ 2 đạo lữ. Khi game hoặc mod khác vẽ lại liên tục (qua năm, song tu), việc này chạy lặp lại.
  - Gợi ý: chỉ quan sát/duyệt trong khung nơi chốn (container của màn nơi chốn), hoặc chỉ chạy khi màn đó đang mở.
- `ganNhanMach`: MutationObserver trên toàn `body` có theo dõi **thuộc tính `class`** của mọi phần tử. Mọi hiệu ứng đổi class trong game/mod khác đều đánh thức nó (có lọc, có hoãn 120 ms).
  - Gợi ý: chỉ quan sát khi `.ui-relations` đang mở, ngắt (`disconnect`) khi đóng.

## 2. Xung đột chức năng giữa hai mod

| Điểm | Đa Duyên | Tiên Duyên | Kết luận |
|---|---|---|---|
| ID, namespace, modData | `dao_lu_tuong_tro` | `van_kiep_tien_tai` (+ mod con) | Không trùng |
| `setBalance` | `social.FERTILE_MAX_AGE_RATIO` | `familiar.PET_BOND_MILESTONES`, `cultivation.SUC_CHUA_GOC` | Không trùng khóa |
| `modify('encounterWeight')` | Có | Có | Chuỗi theo thứ tự nạp, không đè nhau |
| Giới hạn một đạo lữ | Xóa `'dao_lu'` khỏi `CHI_MOT` (hàm nội bộ) | Đã có nhận diện Đa Duyên; linh thú đạo lữ vẫn chỉ nhận 1 | Đã tương thích (đúng như mô tả của Đa Duyên) |
| Luật ghen | Thay móc `afterBond` của game bằng bản chép (bỏ "bỏ đi/thành thù") | Không đụng | Không xung đột; nhưng nếu sau này Bệnh Kiều cũng muốn đổi luật ghen thì hai mod **sẽ giẫm nhau** vì cùng thay một phần tử mảng nội bộ → cần API chính thức (mục 4) |
| Nguồn biến `dao_lu_gan` | Ghi đè qua `registerVarSource` (nội bộ) | Không dùng | Không xung đột |
| DOM | Đổi chữ "Đạo lữ thứ k", chèn khối ở Nhân mạch | Cổng nút Ngự Linh, hub, dịch EN/ZH | Không sửa cùng phần tử; chỉ cộng dồn chi phí quan sát (mục 1) |

**Không thấy xung đột dữ liệu hay lỗi logic.** Vấn đề thực tế là hiệu năng khi chạy cùng nhau.

## 3. Cơ chế ghen có sẵn của game (0.3.2)
- `NpcState.jealousy = { kind: 'accept' | 'anger' | 'leave' | 'foe', year }`: phản ứng khi người chơi kết thêm đạo lữ; hiện ở sự kiện gốc `ev.dl_ghen_moi`.
- Trọng số theo tính cách (`JEALOUSY_WEIGHTS`: nghiem / che_cho / buong_tha / loi_dung / an_y); đạo lữ chính ít bỏ đi/thành thù hơn (×0,5).
- Hảo cảm: chấp nhận −5, giận −20, bỏ đi −30, thành thù về −40. Dỗ được người "giận" thì hoàn 50% hảo cảm đã mất.
- **Nội dung chính thức dùng được ngay (YAML)**:
  - Điều kiện `ghen: anger | accept | leave | foe` cho NPC trong sự kiện.
  - Hiệu ứng `do_ghen` (dỗ người đang ghen), `npc_relation { npc, gia_tri, tran_hao_cam }` (đổi hảo cảm có trần), `npc_dau_hieu`, `npc_trong_thuong`, `combat`.
  - Biến NPC của sự kiện (`vars`) chọn theo `hao_cam`, `danh_phan`, `tinh_cach`, `tam_tinh`, `song`, `tinh_y`…
- **Hook chính thức hữu ích cho "bị giam"** (không cần `mod.patch`):
  - `travelBlock`: chặn đi lại, trả lý do.
  - `placeActivities`: khóa hoạt động ở nơi chốn (`lockedReason`).
  - `itemUseBlock`, `breakthroughBlock`: chặn dùng vật phẩm/đột phá nếu muốn.
  - `h.openEncounter(id, vars)`: mở sự kiện (có thể có trận đánh thật) từ hành động của mod → phần "Phản công" dùng trận đấu thật của game được.
- Hàm nội bộ (không cam kết): `character/family_jealousy.rollJealousy`, `applyJealousy` (riêng tư), mảng `character/npc.afterBond`.

=> Bệnh Kiều **làm được phần lớn bằng API chính thức**: đặc tính + chỉ số ở modData, sự kiện YAML dùng điều kiện `ghen` và hiệu ứng `do_ghen`/`npc_relation`, giam giữ bằng `travelBlock` + `placeActivities`, phản công bằng `h.openEncounter`. So với thiết kế RC50, phần "chặn hành động gốc khi bị giam" không còn phải dùng `mod.patch`.

## 4. API nên xin admin (theo thứ tự ưu tiên)

1. **Sự kiện khi người chơi kết/đổi danh phận với NPC** (hiện `npcBond` chỉ là NPC–NPC):
   `tuTien.on('playerBond', { npc, danhPhan, prev })`. Để Bệnh Kiều biết khi người chơi có đạo lữ/bạn thân mới mà không phải móc vào `afterBond` nội bộ.
2. **Hook phản ứng ghen dạng modifier** (chuỗi được giữa nhiều mod):
   `mod.modify('jealousyReaction', ({ npc, npcId, newPartner, isMain, value }) => kind)`. Đa Duyên đổi leave/foe → anger, Bệnh Kiều đổi người có đặc tính sang anger/foe… mà không ghi đè nhau. Kèm sự kiện `tuTien.on('jealousy', { npc, kind, newPartner })` sau khi áp.
3. **Chọn đúng một NPC cho sự kiện mod mở**: xác nhận `h.openEncounter(id, { ten_bien: '<npcId>' })` nhận id NPC cho biến NPC; hoặc API chính thức `mod.addVarSource(name, fn)` (hiện chỉ có `registerVarSource` nội bộ) để chọn NPC theo dữ liệu của mod (ví dụ "NPC có đặc tính Bệnh Kiều").
4. **Đổi hảo cảm có trần từ hành động của mod**: `h.changeAffinity(npcId, delta, { cap })`, hoặc xác nhận cách gọi `applyEffects([{ npc_relation: { npc: '<npcId>', gia_tri } }], ctx)` trong `addAction` là được hỗ trợ (tham số `npc` nhận id hay chỉ tên biến?).
5. **Dỗ ghen từ hành động của mod**: tương tự `do_ghen` nhưng gọi được bằng id NPC (dùng cho "linh thiện xoa dịu").
6. (Tùy chọn) **Gộp tin trong một lần qua năm**: một sự kiện tổng `worldTickSummary { npcEvents: [...] }` sau mỗi nhịp, để mod không phải nghe từng sự kiện NPC (giảm đơ cho mọi mod).
7. Bộ tài liệu/`tu-tien.d.ts` của **bản cập nhật 9/12** để kiểm lại các điểm trên.

## 5. Việc tiếp theo đề xuất
- Người chơi bị đơ: cài RC54 rồi thử lại song tu/qua năm. Nếu vẫn đơ khi có Đa Duyên, gửi tác giả Đa Duyên mục 1 (phần gợi ý).
- Bệnh Kiều: cập nhật thiết kế RC50 theo mục 3 (dùng `ghen`, `do_ghen`, `travelBlock`, `placeActivities`, `openEncounter`), chờ admin trả lời mục 4 rồi làm.
