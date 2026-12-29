'use strict';
// Giao dịch bản dựng thật trong khung mô phỏng. Bảng giá mẫu từ tu-tien-bang-0.3.6a.
const assert=require('node:assert/strict');
const {make,saves,ROOT}=require('./khung_gia_lap.cjs');
const items={
  "item.chu_sa":["nguyen_lieu", 0, 2],
  "item.phoi_dao_moc":["nguyen_lieu", 0, 18],
  "item.phoi_thanh_ngoc":["nguyen_lieu", 1, 60],
  "item.phoi_linh_cot":["nguyen_lieu", 2, 250],
  "item.huyen_suong_thach":["nguyen_lieu", 2, 340],
  "item.phoi_han_ngoc":["nguyen_lieu", 3, 800],
  "item.dan_loi_thach":["nguyen_lieu", 3, 1200],
  "item.thanh_tam_thao":["linh_duoc", 0, 15],
  "item.huyet_linh_chi":["linh_duoc", 1, 40],
  "item.bang_phach_lien":["linh_duoc", 2, 120],
  "item.tu_nham_hoa":["linh_duoc", 2, 300],
  "item.am_hon_chi":["linh_duoc", 3, 950],
  "item.bang_tuy_chi":["linh_duoc", 4, 3200],
  "item.thien_nhat_chan_thuy":["linh_duoc", 5, 8200],
  "item.kim_sang_duoc":["dan_duoc", 0, 8],
  "item.hoi_xuan_dan":["dan_duoc", 0, 20],
  "item.sinh_co_dan":["dan_duoc", 1, 120],
  "item.thanh_tam_dan":["dan_duoc", 1, 200],
  "item.hoi_nguyen_tan":["dan_duoc", 2, 420],
  "item.hoan_hon_dan":["dan_duoc", 2, 500],
  "item.quan_mach_dan":["dan_duoc", 3, 1500],
  "item.tai_tao_dan":["dan_duoc", 3, 3000],
  "item.thien_mach_dan":["dan_duoc", 4, 6000],
  "item.van_sinh_dan":["dan_duoc", 4, 8000]
};
const food='item.van_kiep_tien_tai_am_thuc_van_linh_yen';
const give='rc37_te_ma_than', claim='rc37_nhan_an_ma_than';
const steps=[1,3,5,10,20,30,50,75,100];
const get=e=>e.state.run, nv=e=>get(e).nhanVat, dark=e=>get(e).modData.vkt_ta_mach;
const pact=e=>dark(e).maThanRc37, favor=e=>pact(e).favorV1;
function init(count=0,realm=3,run=saves.day()){
  run.nhanVat.canhGioi=realm;
  run.nhanVat.linhThach=200000;
  run.modData.vkt_ta_mach.maThanRc37??={contact:true,offers:count,offerYear:count?199:null};
  const e=make(run);
  for(const id of ['item.dinh_than_dan','item.cuu_chuyen_kim_dan'])e.tt.content.items.set(id,{id});
  e.rolls=0;e.roll=.5;
  const ctx=e.ctx;e.ctx=()=>({...ctx(),rngFor:key=>({next:()=>{if(key.endsWith(give))e.rolls++;return e.roll;}})});
  e.tt.core['kernel/realms'].stoneTierAmount=(cg,n)=>[6,30,120,600,2400,8000][cg]*n;
  e.tt.core['kernel/effects']={addStones(c,n){c.run.nhanVat.linhThach+=n;}};
  for(const [id,[loai,canh_gioi,gia]] of Object.entries(items))e.tt.content.items.set(id,{id,loai,canh_gioi,gia});
  e.tt.content.items.set(food,{id:food});
  e.tt.core.index.giveItem=(ctx,id,n)=>{
    const bag=ctx.run.nhanVat.tuiDo;
    assert(Number.isInteger(n)&&n>0);
    bag[id+'~top']=(bag[id+'~top']||0)+n;
  };
  return e;
}
function act(e,name,args={}){
  const {seed,kiep,nam}=get(e);
  return e.act(name,{seed,kiep,year:nam,confirmed:true,...args});
}
async function deny(e,name,args){
  const old=JSON.stringify(get(e));
  await assert.rejects(()=>act(e,name,args),err=>!!err.user);
  assert.equal(JSON.stringify(get(e)),old);
}
function mount(e){
  const el=e.w.document.createElement('div');
  e.w.document.body.append(el);e.panels.get('ta_thuat_rc37').mount(el);
  return el;
}
// Lấy đúng báo giá UI, không đọc hay sửa hàm bên trong bản dựng.
async function preview(e,el,focus,at='all'){
  const call=e.tt.game.modAction;let args;
  e.tt.game.modAction=(owner,k,a)=>{assert.equal(owner,ROOT);assert.equal(k,claim);args=a;return false;};
  const before=JSON.stringify(get(e));
  try{
    el.querySelector('[data-focus="'+focus+'"]').click();
    const b=el.querySelector('[data-favor-claim="'+at+'"]');assert(b&&!b.disabled);
    await b.onclick();
  }finally{e.tt.game.modAction=call;}
  assert.equal(JSON.stringify(get(e)),before);
  assert(args);return JSON.parse(JSON.stringify(args));
}
function check(e,a,n){
  const plans=JSON.parse(a.quote);assert.equal(plans.length,n);
  for(const p of plans){
    const price=p.items.reduce((v,item)=>{
      assert.equal(item.price,e.tt.content.items.get(item.id).gia);
      assert.equal(items[item.id][0]==='dan_duoc',a.focus==='pill');
      assert(Number.isSafeInteger(item.n)&&item.n>0);
      return v+item.price*item.n;
    },0);
    assert.equal(p.xp*10+p.stones+price,p.amount);
    assert.equal(p.primary,a.focus==='xp'?p.xp*10:a.focus==='stone'?p.stones:price);
    assert(p.primary>=p.amount*.70&&p.primary<=p.amount*.80);
  }
  return plans;
}
// Cô lập phép quy đổi trong bộ nhớ, không công khai hàm nội bộ của bản dựng.
function testAllSplits(){
  const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
  const source=fs.readFileSync(path.join(__dirname,'rc37_extensions.js.part'),'utf8');
  const part=source.slice(source.indexOf('const rc37Favor = '),source.indexOf('const rc37Dark = '));
  const exposed=part.replace('return {record,grant,render};','return {steps,types,budget,split,prices,scale};');
  const {steps,types,budget,split,prices,scale}=vm.runInNewContext(exposed+'\nrc37Favor',{rc37Ritual:{rate:10}});
  const tt={core:{'kernel/realms':{stoneTierAmount:(cg,n)=>[6,30,120,600,2400,8000][cg]*n}},
    content:{items:new Map(Object.entries(items).map(([id,v])=>[id,{gia:v[2]}]))}};
  let total=0, sum=0;
  for(const focus of Object.keys(types)){
    const pool=prices(tt,focus);
    for(let realm=0;realm<=5;realm++)for(const at of steps){
      const factor=scale(tt,realm);
      for(let mood=0;mood<=100;mood++)for(let roll=-5;roll<=5;roll++){
        const amount=budget(at,factor,mood,roll), plan=split(at,{amount,realm},focus,pool);
        assert(plan,JSON.stringify({at,realm,mood,roll,focus}));
        const goods=plan.items.reduce((v,{id,n})=>v+items[id][2]*n,0);
        assert.equal(plan.stones+10*plan.xp+goods,amount);
        const part=focus==='xp'?10*plan.xp:focus==='stone'?plan.stones:goods;
        assert(part>=amount*.70 && part<=amount*.80);
        total++;sum+=part/amount;
      }
    }
  }
  assert.equal(total,239976);
  console.log('PASS',total,'tổ hợp · tỷ lệ trung bình', (100*sum/total).toFixed(2)+'%');
}
(async()=>{
  testAllSplits();
  const first=[];
  for(let realm=0;realm<=5;realm++){
    const e=init(0,realm);await act(e,give);
    const p=favor(e).entries[1];assert.equal(p.mood,54);assert.equal(p.realm,realm);
    assert.equal(e.rolls,1);first.push(p.amount);
    if(realm)assert(first[realm]>first[realm-1]);
    assert.equal(nv(e).tuVi,5090);assert.equal(nv(e).linhThach,198800);
  }
  {
    const e=init();
    await act(e,give);const original=JSON.stringify(favor(e).entries[1]);
    get(e).nam=200.99;await deny(e,give,{food:true});
    for(const [year,mood] of [[201,58],[202,62],[203,66]]){
      get(e).nam=year;await act(e,give);assert.equal(favor(e).mood,mood);
    }
    assert.equal(favor(e).entries[3].mood,62);
    assert.equal(e.rolls,2);get(e).nam=204;await deny(e,give,{food:true});
    nv(e).tuiDo[food+'~low']=1;
    await act(e,give,{food:true});assert.equal(favor(e).mood,78);
    assert(!nv(e).tuiDo[food+'~low']);assert.equal(e.rolls,3);
    get(e).nam=208;nv(e).canhGioi=5;await act(e,give);
    assert.equal(favor(e).mood,64);assert(!("chain" in favor(e)));
    assert.equal(JSON.stringify(favor(e).entries[1]),original);
    assert.equal(e.rolls,3);
    assert.deepEqual(e.bad,[]);
  }
  {
    const a=init(),b=init(),c=init(),high=init();
    a.roll=0;b.roll=.99999;c.roll=.99999;nv(c).tuiDo[food]=1;
    await act(a,give);await act(b,give);await act(c,give,{food:true});
    const first=e=>favor(e).entries[1];
    assert.equal(first(a).roll,-5);assert.equal(first(b).roll,5);
    assert(first(a).amount<first(b).amount&&first(b).amount<first(c).amount);
    assert.equal(first(c).mood,62);
    high.tt.core['kernel/realms'].stoneTierAmount=()=>1e30;
    await act(high,give);assert(first(high).amount<=300*1.66);
    get(c).nam=203;nv(c).tuiDo[food]=1;await act(c,give,{food:true});assert.equal(favor(c).mood,62);
    get(c).nam=205;nv(c).tuiDo[food]=1;await act(c,give,{food:true});assert.equal(favor(c).mood,68);
  }
  {
    const e=init();
    nv(e).tuiDo[food]=22;
    for(let n=0;n<20;n++){
      get(e).nam=200+n+.6;await act(e,give,{food:true});
      assert.equal(favor(e).mood,Math.min(100,50+12*(n+1)));
    }
    get(e).nam=220;await act(e,give);assert.equal(favor(e).mood,100);
    favor(e).chain=99;get(e).nam=222.5;await act(e,give);assert.equal(favor(e).mood,94);
    get(e).nam=250;const el=mount(e);
    assert.equal(el.querySelector('[data-mood]').dataset.mood,'20');
    assert.equal(favor(e).mood,94);
    await act(e,give);assert.equal(favor(e).mood,24);
    assert.equal(favor(e).chain,99);
  }
  for(const advance of ['tier','barrier']){
    const e=init(1),el=mount(e);
    nv(e).tieuCanhGioi=1;
    const a=await preview(e,el,'xp',1);
    e.tt.core['character/character']={addTuVi(){}};
    await deny(e,claim,a);
    e.tt.core['character/character'].addTuVi=(ctx,n)=>{
      const v=ctx.run.nhanVat;
      if(advance==='tier'){v.tieuCanhGioi++;v.tuVi=1;}
      else v.binhCanh=(v.binhCanh||0)+n;
    };
    await act(e,claim,a);
    assert.equal(favor(e).entries[1].claimed,'xp');
    assert.deepEqual([...dark(e).ritualRewardsV1.demon],[1]);await deny(e,claim,a);
  }
  {
    // Save mới, hai phần chỉ hiện trên một dòng. Bất cứ lỗi nào cũng hoàn tác cả giao dịch.
    const e=init(3), el=mount(e), a=await preview(e,el,'material',3);
    assert.equal(el.querySelectorAll('[data-ritual=demon] [data-at="3"] button').length,1);
    const core=e.tt.core.index, save=core.giveItem;
    let fixed=false;
    core.giveItem=(c,id,n)=>{if(id==='item.dinh_than_dan'){save(c,id,n);fixed=true;}else throw Error('lỗi sau quà cố định');};
    await deny(e,claim,a);assert(fixed);
    core.giveItem=save;
    const fx=e.tt.core['kernel/effects'], pay=fx.addStones;
    fx.addStones=()=>{};await deny(e,claim,a);
    fx.addStones=(c,n)=>pay(c,n-1);await deny(e,claim,a);fx.addStones=pay;
    await deny(e,claim,{...a,fixedQuote:'[]'});
    await act(e,claim,a);await deny(e,claim,a);
    assert.deepEqual([...dark(e).ritualRewardsV1.demon],[3]);assert.equal(favor(e).entries[3].claimed,'material');
    assert.equal(nv(e).tuiDo['item.dinh_than_dan~top'],1);
    // Save đã nhận ân ban trước: chỉ bù tu vi cố định, giữ nguyên loại và số linh thạch.
    favor(e).entries[1].claimed='pill';e.notify();
    const old=nv(e).linhThach, xp=nv(e).tuVi;
    await act(e,claim,await preview(e,el,'stone',1));assert.equal(nv(e).linhThach,old);
    assert.equal(nv(e).tuVi,xp+60);assert.equal(favor(e).entries[1].claimed,'pill');
    assert.deepEqual([...dark(e).ritualRewardsV1.demon],[1,3]);
  }
  {
    const e=init(100,4);
    dark(e).ritualRewardsV1={scope:'s:1',blood:[1],demon:steps.slice()};
    const el=mount(e);
    for(const focus of ['xp','stone','material','pill'])check(e,await preview(e,el,focus),9);
    assert(!favor(e));assert.equal(e.rolls,0);
    const a=await preview(e,el,'material',5);
    for(const override of [{quote:'[]'},{focus:'__proto__'},{focus:'xp'},{at:100},{at:6},{kiep:9},{year:99},{seed:'x'},{confirmed:false}])
      await deny(e,claim,{...a,...override});
    dark(e).path='chinh';await deny(e,claim,a);dark(e).path='ta';
    get(e).active={};await deny(e,claim,a);delete get(e).active;
    const id=JSON.parse(a.quote)[0].items[0].id;
    e.tt.content.items.get(id).gia+=3;await deny(e,claim,a);
    const changed=await preview(e,el,'material',5);assert.notEqual(a.quote,changed.quote);
    const plan=check(e,changed,1)[0], start=nv(e).linhThach;
    await act(e,claim,{...changed,amount:999999});
    assert.equal(nv(e).linhThach,start+plan.stones);
    for(const x of plan.items)assert.equal(nv(e).tuiDo[x.id+'~top'],x.n);
    assert.equal(favor(e).entries[5].claimed,'material');
    assert.equal(favor(e).entries[5].amount,900);assert.equal(get(e).nam,200.5);
    await deny(e,claim,changed);
    const re=init(0,4,JSON.parse(JSON.stringify(get(e))));
    await deny(re,claim,changed);
    const b=await preview(e,el,'pill'), core=e.tt.core.index, save=core.giveItem;
    check(e,b,8);
    let i=0;core.giveItem=(...args)=>{if(++i===2)throw Error('mock');save(...args);};
    await deny(e,claim,b);assert.equal(i,2);
    core.giveItem=()=>{};await deny(e,claim,b);core.giveItem=save;
    await act(e,claim,b);await deny(e,claim,b);
    assert.deepEqual([...dark(e).ritualRewardsV1.demon],steps);
    assert.deepEqual([...dark(e).ritualRewardsV1.blood],[1]);
    assert(!el.querySelector('[data-favor-claim]'));assert.equal(e.rolls,0);assert.deepEqual(e.bad,[]);
  }
  {
    const e=init(0,5);const before=JSON.stringify(get(e).modData[ROOT]);
    for(let n=1;n<=101;n++){
      get(e).nam=199+n+.4;await act(e,give);
    }
    assert.equal(e.rolls,9);assert.equal(favor(e).mood,70);
    assert.equal(Object.keys(favor(e).entries).length,9);
    assert(JSON.stringify(favor(e)).length<1600);
    const el=mount(e);
    const a=await preview(e,el,'xp'), plans=check(e,a,9);
    const lt=nv(e).linhThach, xp=nv(e).tuVi, year=get(e).nam;
    await act(e,claim,a);
    assert.equal(nv(e).tuVi-xp,3390+plans.reduce((n,x)=>n+x.xp,0));
    assert.equal(nv(e).linhThach-lt,plans.reduce((n,x)=>n+x.stones,0));
    assert.equal(get(e).nam,year);assert.equal(e.rolls,9);
    await deny(e,'rc37_nhan_moc_te',{track:'demon',at:1});
    assert.equal(favor(e).entries[1].claimed,'xp');
    assert.equal(JSON.stringify(get(e).modData[ROOT]),before);
    assert.deepEqual(e.bad,[]);
  }
  console.log('PASS Ân ban · 6 cảnh giới · tâm trạng, nghỉ và linh thiện · 101 lần tế · 9 mốc × 4 lựa chọn · tỷ lệ và giá · save cũ, từ chối, hoàn tác và nhận lại');
  process.exit(0);
})().catch(err=>{console.error(err);process.exit(1);});
