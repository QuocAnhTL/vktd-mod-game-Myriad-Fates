'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const window = {}, actions = new Map();
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../main.js'), 'utf8'), {window,console});
const pill = 'item.van_kiep_tien_tai_nhan_yeu_dong_sinh_dan', root = 'van_kiep_tien_tai', ta = 'vkt_ta_mach';
const proposal = 'vkt_ta_mach_duyen_su_mon';
let roll = 0, baseChance = 0.30, law = '';
const core = {
  'character/family': {conceiveChance: () => baseChance},
  'character/npc': {bondBlock: () => law, datDanhPhan(ctx,id,next) {
    const n=ctx.run.npc[id]; if (n.danhPhan==='su_phu' && next==='dao_lu') return false;
    n.danhPhan=next; delete n.master; return true;
  }},
  'character/npc_place': {npcLocation: (_,n) => n.home},
  'character/family_kin': {isKinOfPlayer: (run,id) => run.family.members.includes(id)},
  'character/npc_bonds': {hasConsort: (_,n) => !!n.spouse},
  'character/npc_annals': {noteAnnal: (_,n,kind) => n.annals.push(kind)},
  'kernel/context': {LoiNguoiChoi: Error}
};
const mod = {options:{},ui:{},log(){},patchContent(){},addEffect(){},addCondition(){},setBalance(){},
  addAction(n,fn){actions.set(n,fn)},addTickHook(){},modify(){}};
window.tuTienMods[0].boot({game:{},core,content:{npc:new Map(),items:new Map(),enemies:new Map()}},mod);
function fixture(tie='de_tu') {
  const run={contentEra:3,seed:12,kiep:2,nam:66.5,viTri:'home',family:{pending:[],members:[]},
    npc:{n:{ten:'Test',song:true,namSinh:40,home:'home',haoCam:90,gioiTinh:'nu',danhPhan:tie,annals:[]},
    other:{song:true,danhPhan:'dao_lu'}},nhanVat:{tuoi:28,linhThach:900,gioiTinh:'nam',familiars:[],tuiDo:{[pill]:2}},
    modData:{dao_lu_tuong_tro:{dlChon:['other']},[root]:{}}};
  const ctx={run,rngFor:()=>({next:()=>roll})};
  const sig={confirmed:true,scope:'12:2',year:66};
  actions.get('vkt_ta_mach_chon_duong')(ctx,{...sig,direction:'ta'});
  const propose=(opts={})=>actions.get(proposal)(ctx,{...sig,npcId:'n',tie,...opts});
  return {run,ctx,propose};
}
for (const tie of ['de_tu','su_phu','cuu_de_tu','an_su']) {
  const {run,propose}=fixture(tie);const n=run.npc.n;
  if (tie==='cuu_de_tu' || tie==='an_su') {n.danhPhan='quen_biet';n[tie==='cuu_de_tu'?'exPupil':'exMaster']=true;}
  roll=0;propose();assert.equal(n.danhPhan,'dao_lu');assert(n[['de_tu','cuu_de_tu'].includes(tie)?'exPupil':'exMaster']);
  assert.equal(run.npc.other.danhPhan,'dao_lu');assert.deepEqual(run.family,{members:[],pending:[]});
  assert.deepEqual(run.modData.dao_lu_tuong_tro,{dlChon:['other']});assert.throws(()=>propose());
}
{
  const {run,propose}=fixture();roll=.99;propose();assert.equal(run.npc.n.danhPhan,'de_tu');
  assert.throws(()=>propose(),/Năm nay/);assert.equal(run.npc.n.annals.length,0);
}
for(const change of [r=>r.npc.n.song=false,r=>r.npc.n.namSinh=61,r=>r.nhanVat.tuoi=16,r=>r.npc.n.spouse=true,
  r=>r.family.members.push('n'),r=>r.npc.n.haoCam=74,r=>r.viTri='away',r=>r.seed=44,r=>r.kiep++,
  r=>r.npc.n.danhPhan='ke_thu',r=>r.active={},r=>r.modData[ta].path='chinh',()=>law='luật']) {
  const {run,propose}=fixture();change(run);const before=JSON.stringify(run);
  assert.throws(()=>propose());assert.equal(JSON.stringify(run),before);law='';
}
for(const [base,pet,chance] of [[.3,false,.60],[.8,false,.95],[.1,true,.75]]) {
  for(const success of [true,false]) {
    const {run,ctx}=fixture('dao_lu');baseChance=base;roll=success?chance-.00001:chance;
    if(pet){run.nhanVat.familiars=[{id:'pet',kind:'linh_thu',hoaHinh:true}];run.modData[root].familiarNpcLinks={pet:'n'};}
    const apply=()=>actions.get('dong_sinh_cau_tu_2016')(ctx,{id:'n'},{
      data:()=>run.modData[root],setData:d=>run.modData[root]=d,random:()=>roll});
    apply();assert.equal(run.family.pending.length,Number(success));assert.equal(run.nhanVat.tuiDo[pill],1);
    assert.throws(apply);assert.equal(run.nhanVat.tuiDo[pill],1);
  }
}
for (const initial of [undefined, null, {members: ['child']}, {members:['child'],pending:[],extra:'keep'}]) {
  for (const success of [true,false]) {
    const {run,ctx}=fixture('dao_lu');run.family=initial===undefined?undefined:structuredClone(initial);
    roll=success?0:.99;baseChance=.3;
    const apply=()=>actions.get('dong_sinh_cau_tu_2016')(ctx,{id:'n'},{data:()=>({}),setData(){},random:()=>roll});
    if(initial!==undefined && !Array.isArray(initial?.pending)){
      assert.throws(apply);assert.equal(run.nhanVat.tuiDo[pill],2);assert.deepEqual(run.family,initial);
    } else {
      apply();assert.equal(run.family?.pending.length??0,Number(success));
      if(!success && initial===undefined)assert.equal(run.family,undefined);
      if(initial){assert.deepEqual(run.family.members,['child']);assert.equal(run.family.extra,'keep');}
    }
  }
}
console.log('PASS RC34: NPC and pet probability boundaries, cap, cooldown, pregnancy, four school ties, refusal, access and save guards.');
