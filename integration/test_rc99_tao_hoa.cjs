'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {make,saves,ROOT}=require('./khung_gia_lap.cjs');
const id='item.van_kiep_tien_tai_am_duong_tao_hoa_dan',prepare='chuan_bi_tao_hoa_dan',dual='linh_thu_song_tu';
// calls nằm ngoài save: từ RC105 mod hoàn tác nếu changeGrade đổi thêm ô lạ trong nhân vật.
const grade={calls:0,GRADE_REALMS:[2,3,4,5],changeGrade(ctx,to,why){
  const nv=ctx.run.nhanVat;assert.equal(why,'duong_pham');nv.phamChat[nv.canhGioi]=to;grade.calls++;
}};
const core={'progress/grade':grade,'progress/dot_pha':{phamDotPha:(nv,cg)=>nv.phamChat[cg]}};
function fixture(save){
  const run=save||saves.song(),hooks=[];
  if(!save){
    run.nhanVat.tuiDo[id]=3;run.nhanVat.phamChat={3:'thuong'};run.nhanVat.canhGioi=3;
    run.nhanVat.familiars=run.nhanVat.familiars.filter(p=>p.id==='C1');
    Object.assign(run.nhanVat.familiars[0],{template:'enemy.cuu_vi_thien_ho',bond:100,transformed:true,realm:5});
    run.family={members:[],pending:[]};
  }
  const e=make(run,{core:{...core,'character/family':{conceiveChance:()=>.2,conceiveBlock:(ctx,k)=>ctx.run.npc[k].blocked?'disabled':undefined},
    'character/dualCultivation':{dualGain:()=>120,afterIntimacy:hooks},'familiar/pet':{isTransformed:p=>p.transformed,currentMonth:y=>Math.floor(12*y)}}});
  const r=()=>e.state.run,d=()=>r().modData[ROOT],bag=()=>r().nhanVat.tuiDo[id];
  const arm=(child=false,cancel=false)=>e.act(prepare,{scope:'s|1',child,cancel});
  function native(){
    r().nhanVat.dualYear=r().nam;
    assert(hooks.length);for(const hook of hooks)hook(e.ctx(),'song_tu','a');
  }
  return {e,r,d,bag,arm,native};
}
(async()=>{
  let x=fixture();
  await x.arm(true);await assert.rejects(x.arm());assert.equal(x.bag(),3);
  await x.arm(false,true);assert(!x.d().taoHoaV1);assert.equal(x.bag(),3);
  await x.arm(true);await assert.rejects(x.e.act(dual,{id:'wrong'}));assert(x.d().taoHoaV1);
  x=fixture(JSON.parse(JSON.stringify(x.r())));
  const roll=[.000099,.25];x.e.rnd=()=>{assert(roll.length);return roll.shift();};
  const before=x.r().nhanVat.tuVi;
  x.native();x.native();
  assert.equal(x.bag(),2);assert.equal(x.r().family.pending.length,1);assert.equal(roll.length,0);
  assert.equal(x.r().nhanVat.phamChat[3],'hoan_my');assert.equal(grade.calls,1);
  assert(x.r().nhanVat.tuVi>=before);assert(!x.d().taoHoaV1);
  x=fixture(JSON.parse(JSON.stringify(x.r())));x.native();assert.equal(grade.calls,1);assert.equal(x.bag(),2);
  await x.arm(true);const snap=JSON.stringify(x.r());await x.e.act(dual,{id:'C1'});assert.equal(x.bag(),2);
  assert(x.d().taoHoaV1);assert.equal(x.r().family.pending.length,1);assert.equal(JSON.stringify(x.r()),snap);
  for(const [child,blocked] of [[false,false],[true,true],[true,false]]){
    const z=fixture();z.r().nhanVat.phamChat[3]='hoan_my';z.r().npc.a.blocked=blocked;
    let n=0;z.e.rnd=()=>{n++;return .26;};await z.arm(child);z.native();assert.equal(z.bag(),2);
    assert.equal(n,child&&!blocked?1:0);assert.equal(z.r().family.pending.length,0);
    assert.equal(grade.calls,1);assert.equal(z.r().npc.a.conceiveFails,child&&!blocked?1:undefined);
  }
  const graded=fixture();
  delete graded.r().nhanVat.tuiDo[id];graded.r().nhanVat.tuiDo[id+'~h']=2;
  await graded.arm();graded.native();assert.equal(graded.r().nhanVat.tuiDo[id+'~h'],1);
  grade.calls=0;
  const b=fixture();delete b.r().modData[ROOT].familiarNpcLinks.C1;
  await b.arm(true);b.e.rnd=()=>0;await b.e.act(dual,{id:'C1'});
  assert.equal(b.bag(),2);assert.equal(grade.calls,1);assert.equal(b.r().family.pending.length,0);
  await assert.rejects(b.e.act(dual,{id:'C1'}));assert.equal(b.bag(),2);
  // Dùng đúng hàm của bản dựng, mô phỏng xác suất bằng chuỗi giả ngẫu nhiên cố định.
  const src=fs.readFileSync(__dirname+'/tao_hoa_dan.js.part','utf8');
  const unit=vm.runInNewContext(src.replace('return {register,controls,activate,queueChild,chance};','return {improve,chance};')+';creationPill');
  let seed=27,rare=0,gift=0,baby=0;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const nv={canhGioi:2,phamChat:{2:'trung'},tuVi:435},ctx={run:{nhanVat:nv}};
  grade.calls=0;
  for(let i=0;i<1000000;i++){
    nv.phamChat[2]='trung';rare+=+unit.improve(ctx,core,random);
    gift+=+(random()<unit.chance(.5,1.2));baby+=+(random()<unit.chance(.2,1.3));
  }
  assert(rare>60&&rare<145&&Math.abs(gift-600000)<2200&&Math.abs(baby-260000)<2200);
  assert.equal(nv.tuVi,435);assert.equal(grade.calls,rare);
  assert.equal(unit.improve(ctx,core,()=>.0001),false);
  assert.equal(unit.improve(ctx,{},()=>0),false);
  console.log('PASS NPC, Tâm Khế, Cầu Tự, hủy, nạp lại, lượt thêm, trần, 1.000.000 mẫu',{rare,gift,baby});
})().then(()=>process.exit(0),e=>{console.error(e);process.exit(1);});
