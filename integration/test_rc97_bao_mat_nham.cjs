'use strict';
// RC97: dùng hết món cuối cùng rồi tải lại sớm thì không được báo "Game đã gỡ đồ của mod" (gặp trên game thật 0.3.6a với Tẩy Huyết Đan).
// Game gỡ thật (chạy không có mod: sạch cả túi lẫn linh thú của mod) thì vẫn phải báo và vẫn lấy lại được.
const {make,saves,ROOT}=require('./khung_gia_lap.cjs'),assert=require('assert');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const DAN='item.van_kiep_tien_tai_tay_huyet_dan',CONG='item.van_kiep_tien_tai_am_duong_bo_nguyen_quyet',SEEN='mod:van_kiep_tien_tai:lost-seen';
const hop=e=>[...e.w.document.querySelectorAll('[data-vkt-lost-notice]')].length;
const mo=async run=>{const e=make(run);await wait(2900);return e;};
const du=e=>e.state.run.modData[ROOT];
(async()=>{
  const goc=saves.day();for(const k of Object.keys(goc.nhanVat.tuiDo))if(k.startsWith('item.van_kiep_tien_tai_'))delete goc.nhanVat.tuiDo[k];
  goc.nhanVat.tuiDo[DAN]=1;goc.nhanVat.tuiDo[CONG]=1;
  const e1=await mo(goc);
  assert.strictEqual(du(e1).modAssetsV1?.items[DAN],1,'vào game xong phải có bản sao lưu');assert.strictEqual(du(e1).modAssetsLostV1,undefined);

  // 1. Dùng viên cuối, save đã ghi nhưng bản sao lưu chưa kịp cập nhật, tải lại ngay.
  const som=structuredClone(e1.state.run);delete som.nhanVat.tuiDo[DAN];
  const e2=await mo(som);
  assert.strictEqual(du(e2).modAssetsLostV1,undefined,'dùng đan rồi tải lại không phải là mất đồ');
  assert.strictEqual(hop(e2),0,'không được hiện hộp báo mất');assert.strictEqual(du(e2).modAssetsV1.items[DAN],undefined,'bản sao lưu theo kịp hiện trạng');

  // 2. Trong phiên: túi giảm mà game không phát sự kiện nào (lệnh của chính mod) thì nửa giây sau đã sao lưu lại.
  const e3=await mo(structuredClone(e1.state.run));
  const r=structuredClone(e3.state.run);delete r.nhanVat.tuiDo[DAN];e3.state={...e3.state,run:r};e3.notify();
  await wait(550);assert.strictEqual(du(e3).modAssetsV1.items[DAN],undefined,'phải sao lưu lại sớm khi đồ trong túi giảm');assert.strictEqual(du(e3).modAssetsLostV1,undefined);

  // 3. Game gỡ thật: sạch đồ của mod trong túi. Vẫn phải báo, đủ hai món.
  const mat=structuredClone(e1.state.run);
  for(const k of Object.keys(mat.nhanVat.tuiDo))if(k.startsWith('item.van_kiep_tien_tai_'))delete mat.nhanVat.tuiDo[k];
  mat.nhanVat.familiars=(mat.nhanVat.familiars||[]).filter(f=>!String(f.template).startsWith('enemy.van_kiep_tien_tai_'));
  if(Array.isArray(mat.nhanVat.kinhMach?.manh))mat.nhanVat.kinhMach.manh=mat.nhanVat.kinhMach.manh.filter(m=>!String(m?.item).startsWith('item.van_kiep_tien_tai_'));
  const e4=await mo(mat);
  assert.strictEqual(du(e4).modAssetsLostV1?.items[DAN],1);assert.strictEqual(du(e4).modAssetsLostV1?.items[CONG],1);
  assert(e4.w.localStorage.getItem(SEEN),'mất thật thì phải báo');
  await e4.act('khoi_phuc_tai_san_rc76',{confirmed:true});assert.strictEqual(e4.state.run.nhanVat.tuiDo[DAN],1);

  // 4. Gỡ thật, nhưng người chơi nhặt lại một món của mod trước lượt kiểm tra đầu tiên: vẫn tính là mất (chỉ nhìn túi lúc vừa thấy save).
  const e5=make(structuredClone(mat));const n=structuredClone(e5.state.run);n.nhanVat.tuiDo[CONG]=1;e5.state={...e5.state,run:n};e5.notify();
  await wait(2900);assert.strictEqual(du(e5).modAssetsLostV1?.items[DAN],1,'nhặt thêm trong 2 giây đầu không được che phần mất thật');
  for(const e of [e1,e2,e3,e4,e5])assert.deepStrictEqual([...e.bad,...e.errs],[]);
  console.log('PASS RC97 không báo mất nhầm / mất thật vẫn báo');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
