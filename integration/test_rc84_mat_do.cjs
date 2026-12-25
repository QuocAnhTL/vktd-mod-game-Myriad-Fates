// RC84 · Lỗi "mod bị reset": trang đóng giữa lúc nạp để lại cờ của game, lần sau game chạy không có mod và dọn đồ của mod.
// Mô phỏng đúng thứ tự đo được ở game 0.3.5d: game đặt cờ → chạy script mod → boot → ready → game gỡ cờ.
const {make,saves,ROOT}=require('./khung_gia_lap.cjs'),assert=require('assert');
const FLAG='tu-tien:mods.booting',CUT='mod:van_kiep_tien_tai:boot-cut',SEEN='mod:van_kiep_tien_tai:lost-seen';
const vm=require('vm'),fs=require('fs'),path=require('path');
const notice=fs.readFileSync(path.join(__dirname,'notice.js.part'),'utf8');
const wait=ms=>new Promise(r=>setTimeout(r,ms));

// Chỉ chạy phần notice (đầu main.js) trong một "trang" có localStorage dùng chung giữa các lần tải.
function page(store){
  const on={},doc={visibilityState:'visible',on:{},addEventListener(k,f){this.on[k]=f;}};
  const w={addEventListener(k,f){on[k]=f;},tuTien:{phase:'boot'}};
  const ctx={window:w,document:doc,console,localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v);},removeItem:k=>{delete store[k];}},setTimeout,Date};
  vm.runInNewContext(notice+';window.__guard=vktBootGuard;',ctx);
  return {guard:w.__guard,close:()=>on.pagehide?.(),hide:()=>{doc.visibilityState='hidden';doc.on.visibilitychange?.();},show:()=>{doc.visibilityState='visible';doc.on.visibilitychange?.();}};
}
let t=1000;const boot=store=>{store[FLAG]=String(++t);return page(store);}; // game đặt cờ rồi mới chạy script của mod

(async()=>{
  // 1. Tải lại giữa lúc nạp: cờ được gỡ, có đếm; vào được game thì đếm về 0.
  let s={};let p=boot(s);p.close();assert(!(FLAG in s),'đóng trang giữa lúc nạp thì không được để lại cờ');assert.strictEqual(s[CUT],'1');
  p=boot(s);p.guard.done();delete s[FLAG];assert(!(CUT in s),'vào được game thì bộ đếm về 0');p.close();assert(!(FLAG in s)&&!(CUT in s));
  // 2. Điện thoại chuyển sang ứng dụng khác lúc đang nạp (chỉ có visibilitychange), rồi quay lại và vào được.
  p=boot(s);p.hide();assert(!(FLAG in s),'trang bị ẩn lúc đang nạp cũng gỡ cờ');p.close();assert.strictEqual(s[CUT],'1','một lượt nạp chỉ đếm một lần');
  p=boot(s);p.hide();p.show();p.guard.done();assert(!(CUT in s));
  // 3. Bốn lượt liền không vào được: lượt thứ tư để nguyên cờ cho chế độ an toàn của game.
  s={};for(let i=1;i<=3;i++){boot(s).close();assert(!(FLAG in s));assert.strictEqual(s[CUT],String(i));}
  boot(s).close();assert(FLAG in s,'quá 3 lượt liền thì phải để chế độ an toàn của game chạy');
  // 4. Treo hay sập thật (không có pagehide): cờ còn nguyên.
  s={};boot(s);assert(FLAG in s&&!(CUT in s));
  // 5. Tab khác đang nạp: tab này đóng không được gỡ cờ của tab kia.
  s={};p=boot(s);p.guard.done();delete s[FLAG];s[FLAG]='của tab khác';p.close();assert.strictEqual(s[FLAG],'của tab khác');
  // 6. Đóng ngay sau khi mod đã sẵn sàng nhưng game chưa kịp gỡ cờ: gỡ, không đếm là lượt hỏng.
  s={};p=boot(s);p.guard.done();p.close();assert(!(FLAG in s)&&!(CUT in s));
  // 7. Tắt trong Cấu hình → Mods: không đụng tới cờ.
  s={};p=boot(s);p.guard.use(false);p.close();assert(FLAG in s);
  // 8. Bộ nhớ trình duyệt bị chặn, hoặc bản game không dùng cờ này: im lặng bỏ qua.
  vm.runInNewContext(notice+';vktBootGuard.done();',{window:{addEventListener(){throw Error('không có cờ thì không gắn');}},document:{},console,setTimeout,Date,localStorage:{getItem(){throw Error('chặn');},setItem(){throw Error('chặn');},removeItem(){throw Error('chặn');}}});

  { // trang bị chặn hẳn bộ nhớ (about:blank, chế độ riêng tư khắt khe): chỉ nhắc tới tên localStorage đã ném lỗi
    const cam=vm.createContext({window:{addEventListener(){}},document:{},console,setTimeout,Date});Object.defineProperty(cam,'localStorage',{get(){throw Error('SecurityError');}});
    vm.runInContext(notice+';vktBootGuard.done();',cam);
  }
  // 9. Mod thật trong khung: boot đọc tùy chọn, ready báo đã vào xong.
  const truoc=w=>{w.localStorage.setItem(FLAG,'77');w.localStorage.setItem(CUT,'2');};
  let env=make(saves.day(),{truoc});assert.strictEqual(env.w.localStorage.getItem(CUT),null,'ready phải trả bộ đếm về 0');
  assert.strictEqual(env.w.localStorage.getItem(FLAG),'77','mod không tự gỡ cờ khi trang chưa đóng; game tự gỡ');
  env.w.dispatchEvent(new env.w.Event('pagehide'));assert.strictEqual(env.w.localStorage.getItem(FLAG),null);
  env=make(saves.day(),{truoc,options:{chong_ket_nap:false}});env.w.dispatchEvent(new env.w.Event('pagehide'));assert.strictEqual(env.w.localStorage.getItem(FLAG),'77','tắt tùy chọn thì để nguyên cờ');

  // 10. Hộp báo mất đồ: chỉ hiện khi có phần mất của đúng kiếp này, một lần cho mỗi lượt mất.
  const run=saves.day();env=make(run);const scope=await (async()=>{await env.act('sao_luu_tai_san_rc76',{boot:true}).catch(()=>{});return env.state.run.modData[ROOT].modAssetsV1.scope;})();
  const lost=y=>({scope,year:y,items:{'item.van_kiep_tien_tai_tam_giao_dan':3,'item.x':2},mastery:{'item.y':4},pets:[{id:'p1',template:'enemy.z',name:'Tiểu Bạch'}]});
  const mo=async(r,ls={})=>{const e=make(r,{truoc:w=>{for(const [k,v] of Object.entries(ls))w.localStorage.setItem(k,v);}});await wait(2900);const kho={};for(let i=0;i<e.w.localStorage.length;i++){const k=e.w.localStorage.key(i);kho[k]=e.w.localStorage.getItem(k);}return {e,kho,hop:e.modals.filter(m=>m.el.querySelector('[data-vkt-lost-notice]'))};};
  const base=env.state.run;const co=structuredClone(base);co.modData[ROOT].modAssetsLostV1=lost(1000);
  let r1=await mo(structuredClone(co));assert.strictEqual(r1.hop.length,1,'có phần mất thì phải báo');
  const chu=r1.hop[0].el.textContent;assert(/Đã mất: 5 vật phẩm và công pháp, 1 mức thuần thục, 1 linh thú\./.test(chu),chu);
  assert(/Backup save/.test(chu)&&/Trước khi bỏ phần van_kiep_tien_tai/.test(chu),'phải chỉ đúng tên nút của game');
  assert(r1.kho[SEEN],'phải nhớ là đã báo');
  // bấm "Mở Mods của game"
  let moMods=0;r1.e.tt.hud.getState=()=>({moHopPhu:x=>{if(x==='mods')moMods++;}});
  r1.hop[0].el.querySelectorAll('button')[0].click();await wait(20);assert.strictEqual(moMods,1);
  let r2=await mo(structuredClone(co),r1.kho);assert.strictEqual(r2.hop.length,0,'lượt mất đã báo thì không nhắc lại');
  const sau=structuredClone(co);sau.modData[ROOT].modAssetsLostV1=lost(1001);let r3=await mo(sau,r1.kho);assert.strictEqual(r3.hop.length,1,'lượt mất mới thì báo lại');
  // bấm "Bảng khôi phục của mod": mở đúng trang trong trung tâm
  r3.hop[0].el.querySelectorAll('button')[1].click();await wait(60);assert(r3.e.w.vktTienDuyenHub.active(),'phải mở trung tâm');
  const host=[...r3.e.w.document.querySelectorAll('*')].find(x=>x.shadowRoot)?.shadowRoot||r3.e.w.document;
  assert(/Vì sao mất/.test(host.textContent)||/Vì sao mất/.test(r3.e.w.document.body.textContent),'phải mở trang khôi phục');
  let r4=await mo(structuredClone(base),r1.kho);assert.strictEqual(r4.hop.length,0,'không mất gì thì không hiện');assert(!r4.kho[SEEN]||r4.kho[SEEN]==='{}','đã lấy lại đủ thì quên dấu đã báo, để lần mất sau còn báo');
  const khac=structuredClone(co);khac.modData[ROOT].modAssetsLostV1.scope='kiếp khác';let r5=await mo(khac);assert.strictEqual(r5.hop.length,0,'phần mất của kiếp khác thì không báo');
  // 11. Trang khôi phục: đủ ba bước, có nút mở Mods.
  const el=env.w.document.createElement('div');env.w.document.body.append(el);env.panels.get('khoi_phuc_rc72').mount(el);
  assert.strictEqual(el.querySelectorAll('ol li').length,3);assert([...el.querySelectorAll('button')].some(b=>b.textContent==='Mở Mods của game'));
  for(const e of [env,r1.e,r2.e,r3.e,r4.e,r5.e])assert.deepStrictEqual([...e.bad,...e.errs],[]);
  console.log('PASS RC84 đóng trang giữa lúc nạp không còn làm mất mod / báo mất đồ kèm cách lấy lại');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
