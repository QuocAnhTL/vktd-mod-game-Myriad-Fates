'use strict';
const assert=require('node:assert/strict'),{make,saves,ROOT}=require('./khung_gia_lap.cjs'),fs=require('node:fs');
const wait=()=>new Promise(ok=>setTimeout(ok,45)),P='item.van_kiep_tien_tai_am_thuc_';
function slot(e,id){
  const el=e.w.document.createElement('div');e.w.document.body.append(el);
  e.slots.find(p=>p[1].id===id)[1].mount(el);return el;
}
const click=(el,re)=>{const b=[...el.querySelectorAll('button')].find(b=>re.test(b.textContent));assert(b,re+' '+el.textContent.slice(-250));b.click();};
async function cook(){
  const r=saves.day();r.modData.vkt_am_thuc={};const bag=r.nhanVat.tuiDo={};
  for(const k of ['linh_tuc_me','linh_tuyen_thuy'])bag[P+k]=10;
  const e=make(r),el=slot(e,'am_thuc');e.rnd=()=>0;
  const pick=()=>el.querySelector('[data-recipe="chao_linh_tuc"]');
  assert(pick(),el.innerHTML.slice(0,300));pick().click();
  click(el,/^\+$/);click(el,/^\+$/); // RC101: chọn số mẻ bằng − / + / Tối đa như Luyện chế
  const b=el.querySelector('[data-cook="chao_linh_tuc"] button');assert.match(b.textContent,/3/);
  assert(!b.disabled);b.click();b.click();await wait();
  const n=e.state.run.nhanVat.tuiDo;
  assert.equal(n[P+'linh_tuc_me'],4);assert.equal(n[P+'linh_tuyen_thuy'],7);assert.equal(n[P+'chao_linh_tuc'],3);
  assert.equal(e.state.run.modData.vkt_am_thuc.cookCount,3);
  assert(!el.querySelector('[data-cook] button').disabled); // còn đủ liệu thì nấu tiếp được
  click(el,/^Tối đa$/);assert.match(el.querySelector('[data-cook] button').textContent,/Nấu 2 mẻ/);
  const filter=el.querySelector('select');filter.value='locked';filter.onchange();
  assert(!pick());assert(el.querySelector('[data-cook] button').disabled);
  assert.deepEqual(e.bad,[]);
  // RC101: đang mở Luyện chế thì vẫn nấu được, sự kiện khác thì không, hộp tặng quà vẫn chặn
  const soup=()=>e.state.run.nhanVat.tuiDo[P+'chao_linh_tuc'],go=async(name,args)=>{try{await e.tt.game.modAction(ROOT,name,args);}catch(_){}};
  e.state.run.active={id:'ev.luyen_che',waiting:{kind:'luyen_che'}};await go('cook',{recipe:'chao_linh_tuc',count:1});assert.equal(soup(),4);
  assert.equal(e.state.run.active.id,'ev.luyen_che');
  for(const active of [{id:'ev.luyen_che',waiting:{kind:'khac'}},{id:'ev.gap_nguoi'}]){e.state.run.active=active;await go('cook',{recipe:'chao_linh_tuc',count:1});assert.equal(soup(),4,JSON.stringify(active));}
}
async function location(discreet){
  const r=saves.day(),n=r.npc.d;
  n.modJob={mod:ROOT,label:'Giam giữ Tà Mạch',until:225};
  r.modData.vkt_ta_mach.captives={d:{since:197,stage:'giam',stageYear:200,place:'dia_lao',toCaptor:30,toCaptive:20,hatred:37,core:true,gender:n.gioiTinh,faction:'chanh'}};
  const e=make(r,{options:{kin_dao:discreet}}),run=()=>e.state.run;
  const act=act=>e.act('vkt_ta_mach_giam_giu',{scope:'s:1',year:200,npcId:'d',act,confirmed:true});
  const el=slot(e,'vkt_ta_mach_visit');click(el,/Tương tác/);
  assert.match(el.textContent,/Bố trí tại đây/);await act('bo_tri');
  const c=()=>run().modData.vkt_ta_mach.captives.d;
  assert.equal(c().site.slot,'p');assert.equal(c().site.map,'m');
  const old=el.querySelector('[data-vkt-captive="d"]');assert(old);
  // RC100: banDo là mã của cả bản đồ game, đổi khi game cập nhật chứ không phải khi đi lại. Bài cũ giả định ngược lại.
  // Nay thử đúng thực tế: đổi mã bản đồ thì nơi ở còn nguyên; đi nơi khác thì khóa; mất động phủ thì bố trí lại được.
  const prev=JSON.stringify(c());
  c().site.map='1677-9o29bl';run().banDo='1678-fkz91w';e.notify();
  assert.match(el.textContent,/Tương tác|Thu gọn/);await assert.rejects(act('bo_tri'));assert.equal(c().site.slot,'p');
  c().site.map='m';run().banDo='m';
  run().viTri='other';run().noiChon.other={dongPhu:{}};e.notify();
  assert(!el.querySelector('[data-vkt-captive]'));await assert.rejects(act('chua_thuong'));await assert.rejects(act('bo_tri'));
  click(old,/Chữa thương/i);await wait();assert.equal(JSON.stringify(c()),prev);
  const cave=run().noiChon.p.dongPhu;delete run().noiChon.p.dongPhu; // động phủ cũ bị bỏ
  await act('bo_tri');assert.equal(c().site.slot,'other');
  run().viTri='p';await assert.rejects(act('chua_thuong')); // nơi không còn động phủ thì không gặp mặt được
  run().noiChon.p.dongPhu=cave;await assert.rejects(act('chua_thuong'));
  delete run().noiChon.other.dongPhu;await act('bo_tri');assert.equal(c().site.slot,'p');
  run().viTri='other';run().noiChon.other={dongPhu:{}};e.notify();await assert.rejects(act('chua_thuong'));
  run().viTri='p';e.notify();click(el,/Tương tác/);click(el,/Chữa thương/i);await wait();
  assert.equal(c().careCount,1,JSON.stringify(e.refusals));
  const modal=e.modals.at(-1);assert(modal,JSON.stringify(e.bad));assert(modal.el.querySelector('p')?.textContent);
  const img=modal.el.querySelector('img');
  if(discreet)assert(!img);else{assert(img);img.onerror();assert(!modal.el.querySelector('img'));}
  run().banDo='away';e.notify();assert(!modal.el.isConnected);
  await act('tra_tu_do');assert(!c());assert.deepEqual(e.bad,[]);
}
async function large(){
  const r=saves.day();
  for(let i=0;i<550;i++){
    r.npc['load'+i]={...r.npc.c,ten:'NPC '+i};
    r.nhanVat.familiars.push({id:'load'+i,kind:'linh_thu',template:'enemy.bach_linh_ho',bond:30,realm:2});
  }
  let opens=0;
  const e=make(r,{truoc(w){w.indexedDB={open(name){if(name==='vkt-pet-art-v1')opens++;throw Error('Đọc ảnh quá sớm');}};}});
  const start=performance.now();
  const a=slot(e,'am_thuc'),b=slot(e,'vkt_ta_mach_visit');
  const el=e.w.document.createElement('div');e.w.document.body.append(el);
  const off=e.panels.get('bang_tien_tai').mount(el);
  assert(a.querySelector('[data-recipe]'));assert(b);assert(el.querySelectorAll('[data-art=open]').length<=1);
  assert(!el.querySelector('img[data-vkt-art=pet],img[data-vkt-art=species]'));assert.equal(opens,0);assert.deepEqual(e.bad,[]);
  console.log('550 NPC và 550 linh thú thêm · mở ba bảng (ms)',Math.round(performance.now()-start));
  if(typeof off==='function')off();
}
async function polls(){
  const pack=JSON.parse(fs.readFileSync(__dirname+'/polls.json','utf8')),k='vkt-tien-duyen:polls:v1';
  pack.polls.push({...pack.polls[0],id:'past',deadline:'2020-04-12T00:00:00Z'},{...pack.polls[0],id:'new',priority:100});
  const calls=[];let opened=0,now=Date.now();
  const e=make(saves.day(),{truoc(w){
    w.Date.now=()=>now;w.open=()=>{opened++;};
    w.fetch=async(url,o)=>{calls.push(url);assert.equal(o.credentials,'omit');return {ok:true,text:async()=>JSON.stringify(pack)};};
  }});
  const el=e.w.document.createElement('div');e.w.document.body.append(el);
  const draw=()=>e.panels.get('binh_chon').mount(el);
  const off=draw();await wait();
  assert.match(calls[0],/main\/integration\/polls.json$/);
  assert.equal(el.querySelectorAll('details').length,3,el.textContent);assert.equal(el.querySelectorAll('a[href]').length,2);
  // RC101: bình chọn đầu mở sẵn và tính là đã xem, các mục sau vẫn khép
  assert.deepEqual([...el.querySelectorAll('details')].map(x=>x.open),[true,false,false]);
  const saved=()=>JSON.parse(e.w.localStorage.getItem(k));
  assert.equal(saved().seen[0],'new');off();draw();await wait();assert.equal(calls.length,1);
  assert(!el.querySelector('summary span').textContent);
  for(const url of ['javascript:bad','https://github.com.example.org/abc','http://docs.google.com/forms','https://github.com@evil.org/a']){
    pack.polls[0].url=url;now+=65000;el.querySelector('[data-poll-refresh]').click();await wait();assert.equal(el.querySelectorAll('a[href]').length,2);assert(saved().polls[0].url!==url);
  }
  e.w.fetch=async()=>{throw Error('offline')};now+=65000;el.querySelector('[data-poll-refresh]').click();await wait();
  assert.equal(el.querySelectorAll('a[href]').length,2);
  el.querySelector('input').click();assert.equal(saved().on,false);assert(el.querySelector('[data-poll-refresh]').disabled);
  assert.equal(opened,0);
  // Tệp trên GitHub chưa có (404) hoặc mất mạng ngay lần đầu: vẫn thấy phiếu của chủ mod
  const f=make(saves.day(),{truoc(w){w.fetch=async()=>({ok:false,status:404});}}),box=f.w.document.createElement('div');f.w.document.body.append(box);
  f.panels.get('binh_chon').mount(box);await wait();
  const link=[...box.querySelectorAll('a[href]')].map(x=>x.href);assert.equal(link.length,1);assert.equal(link[0],JSON.parse(fs.readFileSync(__dirname+'/polls.json','utf8')).polls[0].url);
  assert(box.querySelector('details').open&&!/Chưa có bình chọn/.test(box.textContent));
  assert.equal(JSON.parse(f.w.localStorage.getItem(k)).seen[0],'huong-phat-trien-01');
  { const own=JSON.parse(f.w.localStorage.getItem(k)).polls,g=make(saves.day(),{truoc(w){w.fetch=async()=>({ok:true,text:async()=>JSON.stringify({version:1,polls:own})});}}),b2=g.w.document.createElement('div');g.w.document.body.append(b2);
    g.panels.get('binh_chon').mount(b2);await wait();assert(JSON.parse(g.w.localStorage.getItem(k)).checked>0,'mục gắn sẵn đúng khuôn của tệp trên GitHub'); }assert.deepEqual(f.bad,[]);
}
(async()=>{await cook();await location(false);await location(true);await polls();await large();console.log('PASS Bếp ×3, chặn trùng, Tà Mạch, di chuyển, trả tự do, kín đáo, cache, HTTPS, mất mạng');})()
.then(()=>process.exit(0),e=>{console.error(e);process.exit(1);});
