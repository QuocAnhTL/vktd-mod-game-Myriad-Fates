'use strict';
// Chạy bản dựng trong khung giao dịch ngoại tuyến, không dùng save thật.
const assert=require('node:assert/strict');
const {make,saves,ROOT}=require('./khung_gia_lap.cjs');
const book=require('./loi_ke_ngu_linh.json');
const codes={thu:'vuot_ve dao_choi tinh_toa quan_sat',hon:'thap_huong nghe_ke tung_kinh tha_den',
  thi:'lau_bui chinh_phu va_ao tap_buoc',khoi_loi:'tra_dau khac_van day_viec son_lai',trung:'cho_mat nghe_keu lot_o soi_den'};
const seen=[new Set(),new Set(),new Set()];
function triplet(t,story=false){
  assert.equal(t.length,3);
  for(const [i,s] of t.entries()){
    assert.ok(s.trim());assert.equal((s.match(/\{ten\}/g)||[]).length,+story);
    if(i===1)assert.doesNotMatch(s,/[\u00c0-\u1eff\p{Script=Han}]/u);
    if(i===2){assert.match(s,/\p{Script=Han}/u);assert.doesNotMatch(s.replace('{ten}',''),/\p{Script=Latin}/u);}
    if(story){assert.ok(!seen[i].has(s),s);seen[i].add(s);}
  }
}
assert.deepEqual(Object.keys(book).sort(),Object.keys(codes).sort());
for(const [k,b] of Object.entries(book)){
  triplet(b.label);assert.deepEqual(Object.keys(b.acts),codes[k].split(' '));
  for(const a of Object.values(b.acts)){triplet(a.label);assert.equal(a.lines.length,6);a.lines.forEach(t=>triplet(t,true));}
  assert.deepEqual(Object.keys(b.moments),['30','60','100']);
  for(const t of Object.values(b.moments))triplet(t,true);
}
assert.deepEqual(seen.map(s=>s.size),[135,135,135]);
async function test(){
  const r=saves.day(),roster=r.nhanVat.familiars,one={},two={};
  for(const k of Object.keys(codes))for(const [i,group] of [one,two].entries()){
    const p=group[k]={id:'ban'+i+k,kind:k,template:k==='thu'?'enemy.liet_khong_ung':'enemy.ly_long',name:'Lin'};
    roster.push(p);
  }
  const original=JSON.stringify(roster),amounts=[];
  const grant=(ctx,n)=>{amounts.push(n);ctx.run.nhanVat.linhThach+=n;};
  const e=make(r,{core:{'kernel/effects':{addStones:grant}}});
  const run=()=>e.state.run,data=()=>run().modData[ROOT],money=()=>run().nhanVat.linhThach;
  const slot=p=>p.kind==='thu'?'beastCompanionRc36':'nguLinhBanV1';
  const row=p=>data()[slot(p)]?.[p.id];
  const fresh=()=>({expectedSeed:run().seed,expectedKiep:run().kiep});
  const call=(p,patch={},legacy=p.kind==='thu')=>e.act(legacy?'ngu_thu_tuong_tac_rc36':'ngu_linh_bau_ban',
    {id:p.id,template:p.template,...fresh(),[legacy?'kind':'act']:codes[p.kind].split(' ')[0],...patch});
  const rejected=async(...args)=>{const before=JSON.stringify(run());await assert.rejects(call(...args));assert.equal(JSON.stringify(run()),before);};
  const seed=(p,t)=>{(data()[slot(p)]??={})[p.id]={scope:run().seed+'|'+run().kiep,month:-1,history:[],trust:t};};
  const month=()=>{run().nam=(Math.floor(run().nam*12)+1.25)/12;};
  for(const flag of ['active','tran']){run()[flag]={};await rejected(one.hon);await rejected(one.thu);delete run()[flag];}
  for(const wrong of [{id:'gone'},{template:'enemy.other'},{expectedSeed:0},{expectedKiep:-1},{act:'vuot_ve'},
      {act:'constructor'},{act:'__proto__'},{act:['thap_huong']},{act:undefined},{id:'__proto__'}])await rejected(one.hon,wrong);
  await rejected(one.hon,{},true);await rejected(one.thu,{},false);
  const api=e.tt.core['familiar/pet'],originalMonth=api.currentMonth;
  api.currentMonth=()=>NaN;await rejected(one.thi);api.currentMonth=originalMonth;
  const start=money(),base=200*(run().nhanVat.canhGioi+1);
  for(let i=0;i<10;i++){
    for(const p of Object.values(one)){
      const key=codes[p.kind].split(' ')[i%4];
      await call(p,{[p.kind==='thu'?'kind':'act']:key});
      assert.equal(row(p).trust,2*(i+1));assert.equal(row(p).history.length,Math.min(i+1,8));
      assert.equal(row(p).history.at(-1).kind,key);assert.equal(row(p).month,Math.floor(run().nam*12));
      await rejected(p);
    }
    month();
  }
  assert.equal(start,money());assert.equal(JSON.stringify(run().nhanVat.familiars),original);
  const fx=e.tt.core['kernel/effects'];
  seed(one.trung,28);
  for(const f of [undefined,()=>{throw Error('fail')},()=>false,()=>{},(ctx,n)=>{ctx.run.nhanVat.linhThach+=n-1;},
      (ctx,n)=>{ctx.run.nhanVat.linhThach+=n;return false;}]){
    fx.addStones=f;await rejected(one.trung);assert.equal(money(),start);assert.equal(row(one.trung).trust,28);
  }
  fx.addStones=grant;
  for(const [target,mul] of [[30,1],[60,2],[100,4]]){
    for(const k of Object.keys(codes)){
      const prev=money();
      for(const p of [one[k],two[k]]){
        seed(p,target-(k==='thu'?1:2));await call(p);
        assert.equal(row(p).trust,Math.min(100,target+(k==='thu'?1:0)));
        assert.equal(money()-prev,base*mul);assert.equal(data().nguLinhMocV1.claims[k+':'+target],true);
        e.state.run=JSON.parse(JSON.stringify(run()));await rejected(p);
      }
    }
    month();
  }
  assert.equal(amounts.length,15);assert.equal(money()-start,base*35);
  await call(one.trung);assert.equal(row(one.trung).trust,100);assert.equal(amounts.length,15);
  // Kiếp mới, vẫn cùng tháng. Từ chối args cũ. Mộng Ảnh +1 đi qua đúng mốc Ngự Thú.
  const stale=fresh();run().kiep++;
  await rejected(one.trung,stale);await call(one.trung);assert.equal(row(one.trung).trust,2);assert.equal(row(one.trung).history.length,1);
  const bird=one.thu;
  seed(bird,29);data().familiarGenders={...data().familiarGenders,[bird.id]:'nu'};
  const dream=()=>e.act('mong_anh_tri_giac_rc77',{id:bird.id,template:bird.template,kind:'xoa_dau',...fresh()});
  fx.addStones=()=>false;await assert.rejects(dream());assert.equal(row(bird).trust,29);
  fx.addStones=grant;await dream();assert.equal(row(bird).trust,30);assert.equal(amounts.length,16);
  assert.deepEqual(Object.keys(data().nguLinhMocV1.claims),['thu:30']);
  await call(bird);assert.equal(row(bird).trust,32);assert.equal(amounts.length,16);
  seed(two.trung,28);run().nhanVat.canhGioi=0;await call(two.trung);assert.equal(amounts.at(-1),200);
  assert.equal(data().nguLinhMocV1.scope,run().seed+'|'+run().kiep);
  assert.equal(JSON.stringify(run().nhanVat.familiars),original);
  assert.deepEqual(e.bad,[]);assert.deepEqual(e.errs,[]);
  console.log('PASS Bầu bạn 5 loại, 20 thao tác, 135 × VI/EN/ZH, mốc, hoàn tác, Mộng Ảnh, đổi kiếp.');
}
test().then(()=>process.exit(0),err=>{console.error(err);process.exit(1);});
