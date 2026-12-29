'use strict';
// Chạy sau integration/build.py. Giao dịch giả lập của mod, không đọc file save người chơi.
const assert=require('node:assert/strict');
const {make,saves,ROOT}=require('./khung_gia_lap.cjs');
const claim='rc37_nhan_moc_te', blood='rc37_huyet_te_than', offer='rc37_te_ma_than', seize='rc37_doat_xa';
const food='item.van_kiep_tien_tai_am_thuc_van_linh_yen';
const pills=['dinh_than_dan','hoan_hon_dan','tai_tao_dan','van_sinh_dan','cuu_chuyen_kim_dan'].map(s=>'item.'+s);
const run=e=>e.state.run, dark=e=>run(e).modData.vkt_ta_mach, nv=e=>run(e).nhanVat;
const used=n=>Object.fromEntries(Array.from({length:n},(_,i)=>['old'+i,true]));
const init=(custom={},options={})=>{
  const r=saves.day();Object.assign(r.modData.vkt_ta_mach,custom);
  const e=make(r,{options});
  for(const id of [food,...pills])e.tt.content.items.set(id,{id});
  e.tt.core.index.giveItem=(ctx,id,n)=>{
    assert(pills.includes(id));assert.equal(n,1);
    const bag=ctx.run.nhanVat.tuiDo;bag[id+'~h']=(bag[id+'~h']||0)+n;
  };
  return e;
};
const act=(e,name,args={})=>e.act(name,{seed:run(e).seed,kiep:run(e).kiep,year:run(e).nam,confirmed:true,...args});
// Hai đường gọi dùng chung báo giá, không nhận riêng từng phần.
const take=async(e,track,at='all',extra={})=>{
  if(track==='blood')return act(e,claim,{track,at,...extra});
  const el=panel(e), btn=el.querySelector('[data-ritual=demon] [data-claim="'+at+'"]') ||
    (at==='all'?el.querySelector('[data-ritual=demon] [data-claim]'):null);
  let args;const original=e.tt.game.modAction;
  e.tt.game.modAction=(_,name,a)=>{if(name==='rc37_nhan_an_ma_than')args=a;return false;};
  try{if(btn)await btn.onclick();}finally{e.tt.game.modAction=original;el.remove();}
  return act(e,claim,{track,at,...args,...extra});
};
async function blocked(e,call){
  const before=JSON.stringify(run(e));
  await assert.rejects(call,err=>!!err.user);
  assert.equal(JSON.stringify(run(e)),before);
  assert.deepEqual(e.bad,[]);
}
function panel(e){
  const el=e.w.document.createElement('div');e.w.document.body.append(el);e.panels.get('ta_thuat_rc37').mount(el);return el;
}
const total=(el,t)=>Number(el.querySelector('[data-ritual='+t+'] [data-total]').dataset.total);
(async()=>{
  assert(!init({},{ta_mach:false}).actions.has(claim));
  {
    const e=init(), el=panel(e);
    await act(e,'rc37_lien_he_ma_than');
    assert.equal(nv(e).linhThach,47500);assert.equal(total(el,'demon'),0);
    await blocked(e,()=>take(e,'demon'));
    await act(e,offer);assert.equal(nv(e).tuVi,5090);assert.equal(nv(e).linhThach,46300);
    assert.equal(total(el,'demon'),1);assert.equal(total(el,'blood'),0);
    run(e).nam=200.99;nv(e).tuiDo[food+'~l']=1;
    await blocked(e,()=>act(e,offer,{food:true}));
    for(const extra of [{seed:'x'},{year:200.5},{kiep:2},{confirmed:false},{at:3},{at:'1'},{track:'blood'},{track:'__proto__'}])
      await blocked(e,()=>take(e,'demon',1,extra));
    const xp1=Math.round(dark(e).maThanRc37.favorV1.entries[1].amount*.75/10);
    assert.equal(dark(e).maThanRc37.favorV1.entries[1].mood,54);
    await take(e,'demon',1,{xp:99999,item:pills[4]});
    assert.equal(dark(e).maThanRc37.favorV1.entries[1].claimed,'xp');
    assert.equal(nv(e).tuVi,5150+xp1);assert.equal(nv(e).tuiDo[pills[4]],undefined);
    assert.equal(run(e).nam,200.99);assert.equal(dark(e).heat,28);assert.equal(dark(e).taO37,4);
    await blocked(e,()=>take(e,'demon'));
    run(e).nam=201;await act(e,offer,{food:true});
    assert(!nv(e).tuiDo[food+'~l']);assert.equal(nv(e).tuVi,5310+xp1);assert.equal(total(el,'demon'),2);
    run(e).nam=202;await blocked(e,()=>act(e,offer,{food:true}));
    nv(e).linhThach=1100;await blocked(e,()=>act(e,offer));nv(e).linhThach=1200;
    await act(e,offer);assert.equal(total(el,'demon'),3);
    await take(e,'demon');assert.equal(nv(e).tuiDo[pills[0]+'~h'],1);
    assert.equal(dark(e).maThanRc37.favorV1.entries[3].claimed,'xp');
    const again=make(JSON.parse(JSON.stringify(run(e))));
    await blocked(again,()=>take(again,'demon'));again.year(5);
    assert.deepEqual([...dark(again).ritualRewardsV1.demon],[1,3]);
    assert.deepEqual(e.bad,[]);assert.deepEqual(again.bad,[]);
  }
  {
    const e=init(), el=panel(e);
    for(const id of ['b','x','c','d','child','hidden','stranger','expired']){
      run(e).npc[id]={song:false,biGiet:true,namSinh:150,namMat:200,canhGioi:2,ten:id};
    }
    run(e).npc.child.namSinh=190;run(e).npc.hidden.chuaGap=true;
    run(e).npc.stranger.biGiet=false;run(e).npc.expired.namMat=197;
    for(const npcId of ['child','hidden','stranger','expired'])await blocked(e,()=>act(e,blood,{npcId}));
    await act(e,blood,{npcId:'b'});assert.equal(nv(e).tuVi,5170);assert.equal(dark(e).karma,21);
    await act(e,seize,{npcId:'x'});assert.equal(total(el,'blood'),1);
    await blocked(e,()=>act(e,blood,{npcId:'x'}));
    await act(e,blood,{npcId:'c'});assert.equal(total(el,'blood'),2);
    await blocked(e,()=>take(e,'blood',3));
    assert(!el.querySelector('option[value="x"],option[value="b"],option[value="hidden"]'));
    await act(e,blood,{npcId:'d'});assert.equal(total(el,'blood'),3);
    await take(e,'blood',3);assert.equal(dark(e).ink,6);
    await take(e,'blood');assert.deepEqual([...dark(e).ritualRewardsV1.blood],[1,3]);
    assert.equal(total(el,'demon'),0);assert.deepEqual(e.bad,[]);
  }
  {
    // Chuyển đạo lộ rồi quay lại trong cùng kiếp phải giữ dấu mốc.
    const e=init({maThanRc37:{contact:true,offers:5},contracts:{}});
    await take(e,'demon',1);
    const change=direction=>act(e,'vkt_ta_mach_chon_duong',{scope:'s:1',direction,year:Math.floor(run(e).nam)});
    await change('chinh');
    await blocked(e,()=>take(e,'demon',3));
    run(e).nam+=8;await change('ta');await blocked(e,()=>take(e,'demon',1));
    await take(e,'demon',3);assert.deepEqual([...dark(e).ritualRewardsV1.demon],[1,3]);
    assert.deepEqual(e.bad,[]);
  }
  {
    // Đổi thứ tự hai nghi thức RC37, hai thân xác, NPC đã xóa, thiếu bộ đếm cũ.
    const e=init(),el=panel(e);
    for(const [b,x,count,n] of [[0,2,2,0],[5,6,2,4],[7,5,2,5],[3,2,undefined,1],[4,4,9,0]]){
      dark(e).huyetTeRc37={used:{...used(b),ignore:false}};
      dark(e).doatXaRc37={count,used:used(x)};e.notify();assert.equal(total(el,'blood'),n);
    }
    dark(e).maThanRc37={contact:true,offers:'2'};await act(e,offer);
    assert.equal(dark(e).maThanRc37.offers,3);
    for(const k of ['tran','active','combat']){run(e)[k]={};await blocked(e,()=>take(e,'demon'));delete run(e)[k];}
    dark(e).path='chinh';await blocked(e,()=>take(e,'demon'));dark(e).path='ta';
    run(e).kiep=2;await blocked(e,()=>take(e,'demon'));run(e).kiep=1;
    const give=e.tt.core.index.giveItem;delete e.tt.core.index.giveItem;
    await blocked(e,()=>take(e,'demon'));await take(e,'demon',1);
    e.tt.core.index.giveItem=give;e.tt.content.items.delete(pills[0]);await blocked(e,()=>take(e,'demon'));
    e.tt.content.items.set(pills[0],{});dark(e).maThanRc37.offers=10;
    for(const bad of [()=>{},()=>{throw Error('mock');}]){
      e.tt.core.index.giveItem=(c,id,n)=>id===pills[1]?bad():give(c,id,n);
      await blocked(e,()=>take(e,'demon'));
    }
    e.tt.core.index.giveItem=give;await take(e,'demon');
    assert.equal(nv(e).tuiDo[pills[0]+'~h'],1);
    run(e).kiep=2;dark(e).scope='s:2';await blocked(e,()=>take(e,'demon'));
    run(e).modData.vkt_ta_mach={schema:'vkt-ta-mach/1',scope:'s:2',path:'ta',maThanRc37:{contact:true,offers:1}};
    await take(e,'demon');assert.equal(dark(e).ritualRewardsV1.scope,'s:2');
  }
  {
    const e=init({huyetTeRc37:{used:used(50)},maThanRc37:{contact:true,offers:101},taO37:20,ink:11,keep:{v:25}});
    const b=JSON.stringify(run(e)), el=panel(e);assert.equal(JSON.stringify(run(e)),b);
    const api=[];e.tt.core['character/character']={addTuVi(c,xp){api.push(xp);c.run.nhanVat.tuVi+=xp;}};
    await take(e,'blood');assert.equal(dark(e).taO37,2);
    const bonus=[300,600,900,1500,2400,3200,4800,6400,9000].reduce((sum,n)=>sum+Math.round(n*.75/10),0);
    await take(e,'demon');assert.deepEqual(api,[1490,3470+bonus]);assert.equal(nv(e).tuVi,9960+bonus);
    assert.equal(dark(e).taO37,0);assert.equal(dark(e).ink,12);assert.equal(dark(e).keep.v,25);
    assert.equal(JSON.stringify(run(e).modData[ROOT]),JSON.stringify(JSON.parse(b).modData[ROOT]));
    assert.deepEqual(pills.map(id=>nv(e).tuiDo[id+'~h']),[2,1,2,2,1]);
    assert.deepEqual([...dark(e).ritualRewardsV1.blood],[1,3,5,10,20,30,50]);
    assert.deepEqual([...dark(e).ritualRewardsV1.demon],[1,3,5,10,20,30,50,75,100]);
    assert.equal(el.querySelectorAll('[data-claim]').length,0);
    for(const t of ['blood','demon'])await blocked(e,()=>take(e,t));
    assert.deepEqual(e.bad,[]);
  }
  console.log('PASS 16 mốc · RC37 hai thứ tự · save cũ · trừ phí · giới hạn năm · đổi kiếp · từ chối/hoàn tác · chống nhận lại');
  process.exit(0);
})().catch(err=>{console.error(err);process.exit(1);});
