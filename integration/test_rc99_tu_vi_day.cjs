'use strict';
// RC99: tu vi đã đầy (game 0.3.6a không cộng thêm cho tới khi đột phá). Phần tu vi của mốc Huyết Tế / Tế Ma Thần
// phải đổi ra linh thạch 1:10, không báo lỗi mãi và không mất trắng. Khung mô phỏng, không phải game thật.
const assert=require('node:assert/strict');
const {make,saves}=require('./khung_gia_lap.cjs');
const pills=['dinh_than_dan','hoan_hon_dan','tai_tao_dan','van_sinh_dan','cuu_chuyen_kim_dan'].map(s=>'item.'+s);
const run=e=>e.state.run, nv=e=>run(e).nhanVat, dark=e=>run(e).modData.vkt_ta_mach;
const NEED=8200;
function init({stage=3,xp=NEED,blood=50,offers=100,ink=12}={}){
  const r=saves.day();
  Object.assign(r.nhanVat,{canhGioi:5,tieuCanhGioi:stage,tuVi:xp,binhCanh:400,linhThach:1000});
  Object.assign(r.modData.vkt_ta_mach,{ink,taO37:40,maThanRc37:{contact:true,offers,offerYear:199},
    huyetTeRc37:{used:Object.fromEntries(Array.from({length:blood},(_,i)=>['cu'+i,true]))}});
  const e=make(r);
  for(const id of pills)e.tt.content.items.set(id,{id});
  e.tt.core.index.giveItem=(c,id,n)=>{const bag=c.run.nhanVat.tuiDo;bag[id+'~h']=(bag[id+'~h']||0)+n;};
  Object.assign(e.tt.core['kernel/realms']??={},{tuViCan:()=>NEED,MINOR_STAGE_MAX:3,stoneTierAmount:(cg,n)=>[6,30,120,600,2400,8000][cg]*n});
  e.tt.core['kernel/effects']={addStones(c,n){c.run.nhanVat.linhThach+=n;}};
  // Như game thật: đầy thì đứng yên, gần đầy thì chỉ lên tới trần.
  e.tt.core['character/character']={addTuVi(c,n){const v=c.run.nhanVat;v.tuVi=Math.min(NEED,v.tuVi+n);}};
  const el=e.w.document.createElement('div');e.w.document.body.append(el);e.panels.get('ta_thuat_rc37').mount(el);
  return {e,el};
}
const press=async(el,track,focus)=>{
  if(focus)el.querySelector('[data-focus="'+focus+'"]').click();
  const b=el.querySelector('[data-ritual='+track+'] [data-claim="all"]');assert(b&&!b.disabled,'thiếu nút '+track);
  await b.onclick();
};
(async()=>{
  { // Huyết Tế: 1450 tu vi của 7 mốc + 1 ma ấn dư 80 = tổng của bundle, đổi hết ra linh thạch
    const {e,el}=init();
    const card=el.querySelector('[data-ritual=blood]');
    assert(card.querySelector('[data-full]'));assert(card.textContent.includes('linh thạch'));
    const s=nv(e).linhThach;await press(el,'blood');
    assert.equal(nv(e).tuVi,NEED);assert.deepEqual([...dark(e).ritualRewardsV1.blood],[1,3,5,10,20,30,50]);
    const other=init({xp:100});const x=nv(other.e).tuVi;
    assert(!other.el.querySelector('[data-full]'),'chưa đầy thì không nhắc');
    await press(other.el,'blood');
    assert.equal(nv(e).linhThach-s,(nv(other.e).tuVi-x)*10,'đổi đúng 1:10');
    assert.equal(nv(other.e).linhThach,1000);
  }
  for(const focus of ['xp','stone']){ // Tế Ma Thần: nhận được cả gói, tổng giá trị bằng lúc chưa đầy
    const a=init(),b=init({xp:0});
    assert(a.el.querySelector('[data-ritual=demon] [data-full]'));
    const big=1e9;b.e.tt.core['kernel/realms'].tuViCan=()=>big;b.e.tt.core['character/character'].addTuVi=(c,n)=>{c.run.nhanVat.tuVi+=n;};
    await press(a.el,'demon',focus);await press(b.el,'demon',focus);
    assert.equal(nv(a.e).tuVi,NEED);
    assert.equal(dark(a.e).ritualRewardsV1.demon.length,9);
    assert.equal(nv(a.e).linhThach-1000,nv(b.e).linhThach-1000+nv(b.e).tuVi*10,focus);
    for(const id of pills)assert.equal(nv(a.e).tuiDo[id+'~h'],nv(b.e).tuiDo[id+'~h']);
    assert.deepEqual(a.e.bad,[]);
  }
  { // Tầng cuối nhưng chưa đầy, hoặc đầy ở tầng giữa (sẽ lên tầng): vẫn là tu vi
    for(const o of [{xp:NEED-1},{stage:2}])assert(!init(o).el.querySelector('[data-full]'));
  }
  { // Trạng thái đổi giữa lúc xem và lúc nhận: báo giá cũ bị từ chối, không trừ/cộng gì
    const {e,el}=init({offers:1,blood:0});
    const call=e.tt.game.modAction;let args;e.tt.game.modAction=(o,k,a)=>{args=a;return false;};
    await el.querySelector('[data-favor-claim="1"]').onclick();e.tt.game.modAction=call;
    nv(e).tuVi=10;const old=JSON.stringify(run(e));
    await assert.rejects(()=>e.act('rc37_nhan_an_ma_than',JSON.parse(JSON.stringify(args))),err=>!!err.user);
    assert.equal(JSON.stringify(run(e)),old);
  }
  { // Không trao được linh thạch: hoàn tác cả gói, mốc còn nguyên
    const {e}=init();e.tt.core['kernel/effects'].addStones=()=>{throw Error('x');};
    const old=JSON.stringify(run(e));
    await assert.rejects(()=>e.act('rc37_nhan_moc_te',{track:'blood',at:'all',seed:run(e).seed,kiep:run(e).kiep,year:run(e).nam,confirmed:true}),err=>!!err.user);
    assert.equal(JSON.stringify(run(e)),old);
  }
  console.log('PASS RC99 tu vi đầy: đổi 1:10, nhận trọn gói, báo giá cũ và lỗi trao đều hoàn tác');
  process.exit(0);
})().catch(err=>{console.error(err);process.exit(1);});
