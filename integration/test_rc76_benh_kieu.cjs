'use strict';
// RC76: Bệnh Kiều — tung ngẫu nhiên khi kết giao / kết Đạo Lữ, ×2 nếu từng bị giam (Tà Mạch); tương tác; trôi chấp niệm theo năm.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const window={},actions=new Map(),ticks=[];
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../main.js'),'utf8'),{window,console});
const root='van_kiep_tien_tai',said=[];
const core={'kernel/context':{LoiNguoiChoi:Error,baoNguoiChoi:(c,m)=>said.push(m)}};
const mod={options:{},ui:{},log(){},patchContent(){},addEffect(){},addCondition(){},setBalance(){},addAction(n,f){actions.set(n,f)},addTickHook(f){ticks.push(f)},modify(){}};
window.tuTienMods[0].boot({game:{},core,content:{npc:new Map(),items:new Map(),enemies:new Map()}},mod);
const mk=(x)=>({ten:'NPC',song:true,gioiTinh:'nu',namSinh:20,danhPhan:'quen_biet',...x});
const run={seed:'S',kiep:1,nam:100,nhanVat:{tuoi:30,familiars:[]},npc:{a:mk({ten:'A',danhPhan:'bang_huu'}),b:mk({ten:'B',danhPhan:'bang_huu',gioiTinh:'nam'}),
  c:mk({ten:'C',danhPhan:'tri_ky'}),kid:mk({ten:'Nhỏ',danhPhan:'bang_huu',namSinh:95}),q:mk({ten:'Q'})},
  modData:{[root]:{},vkt_ta_mach:{captiveHistory:{b:{outcome:'chuoc'}}}}};
let seq=[];const rnd=()=>seq.length?seq.shift():0.99;
const h=()=>({data:()=>run.modData[root],setData:d=>run.modData[root]=d,random:rnd});
const ctx={run};const check=()=>actions.get('benh_kieu_kiem_tra_rc76')(ctx,{},h());
const BK=()=>run.modData[root].benhKieuV1;
// a: 0.09 < 0.10 → có; variant = floor(0.3*4)=1 → ghen_tuong. b: từng bị giam, 0.15 < 0.20 → có. c: 0.5 → không.
seq=[0.09,0.3, 0.15,0.0, 0.5];check();
assert.equal(BK().npcs.a.variant,'ghen_tuong');assert.equal(BK().npcs.b.fromTaMach,true);assert.equal(BK().npcs.b.variant,'si_tinh');
assert.equal(BK().npcs.c,undefined);assert.equal(BK().seen.c,'ban');assert.equal(BK().npcs.kid,undefined,'không áp cho người chưa trưởng thành');
assert.equal(BK().seen.q,undefined,'người chỉ quen biết thì chưa tung');assert.equal(said.length,2);
// gọi lại: không tung lại cùng mốc
seq=[0.0,0.0];check();assert.equal(BK().npcs.c,undefined);
// c kết Đạo Lữ: tung thêm lần với 20%
run.npc.c.danhPhan='dao_lu';seq=[0.19,0.8];check();assert.equal(BK().npcs.c.variant,'tu_huy');assert.equal(BK().npcs.c.source,'dao_lu');
// tương tác
const T=(id,act)=>actions.get('benh_kieu_tuong_tac_rc76')(ctx,{npcId:id,act},h());
T('a','o_ben');assert.equal(BK().npcs.a.trust,36);assert.equal(BK().npcs.a.obsession,46,'Chiếm Hữu tăng chấp niệm 6');
assert.equal(BK().npcs.a.lastScene.n,1);
assert.throws(()=>T('a','xoa_diu'),/tin cậy từ 50/);
T('a','ranh_gioi');assert.equal(BK().npcs.a.obsession,36);assert.throws(()=>T('a','o_ben'),/hai lần/);
// trôi theo năm: năm 101 có gặp (năm 100) → không trôi; năm 102 không gặp → +5
run.nam=101;for(const f of ticks)f(ctx,1,h());assert.equal(BK().npcs.a.obsession,36);
run.nam=102;for(const f of ticks)f(ctx,1,h());assert.equal(BK().npcs.a.obsession,41);
// chấp niệm 100 suốt 2 năm → chia ly (trạng thái mod, không đổi danh phận game)
Object.assign(BK().npcs.b,{obsession:100,careYear:0});run.nam=103;for(const f of ticks)f(ctx,1,h());run.nam=104;for(const f of ticks)f(ctx,1,h());
assert.equal(BK().npcs.b.ended,'chia_ly');assert.equal(run.npc.b.danhPhan,'bang_huu');
// NPC qua đời
run.npc.c.song=false;run.nam=105;for(const f of ticks)f(ctx,1,h());assert.equal(BK().npcs.c.ended,'qua_doi');
// kiếp mới: dữ liệu mới
run.kiep=2;seq=[];check();assert.deepEqual(Object.keys(BK().npcs),[]);
console.log('PASS RC76 Bệnh Kiều');
