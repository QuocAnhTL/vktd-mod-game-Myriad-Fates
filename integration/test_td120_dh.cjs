'use strict';
// TD120 · DH: cầu hôn tự nguyện, chuẩn bị lễ, Biển hoa/Bí mật, tân hôn, mốc 10/100/1.000 năm (bế quan vượt nhiều mốc). Mock.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const window={},actions=new Map(),ticks=[];
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../main.js'),'utf8'),{window,console});
const root='van_kiep_tien_tai',said=[];
const core={'kernel/context':{LoiNguoiChoi:Error,baoNguoiChoi:(c,m)=>said.push(m)},'familiar/pet':{currentMonth:(nam)=>Math.floor(nam*12)}};
const mod=new Proxy({options:{am_thuc:false},addAction(n,f){actions.set(n,f)},addTickHook(f){ticks.push(f)}},{get:(t,k)=>k in t?t[k]:(()=>{})});
window.tuTienMods[0].boot({game:{},core,content:{npc:new Map(),items:new Map(),enemies:new Map()}},mod);
const run={seed:'S',kiep:1,nam:100.2,nhanVat:{tuoi:30,familiars:[]},
  npc:{a:{ten:'An',song:true,gioiTinh:'nu',danhPhan:'dao_lu',namSinh:60,haoCam:80},b:{ten:'Bình',song:true,gioiTinh:'nam',danhPhan:'dao_lu',namSinh:60,haoCam:20},
       c:{ten:'Cũ',song:true,gioiTinh:'nu',danhPhan:'dao_lu',namSinh:50},t:{ten:'Tri',song:true,gioiTinh:'nam',danhPhan:'tri_ky',namSinh:60,haoCam:90}},modData:{[root]:{}}};
const h=()=>({data:()=>run.modData[root],setData:d=>run.modData[root]=JSON.parse(JSON.stringify(d)),random:()=>0.5});
const ctx={run};const A=(n,a)=>actions.get(n)(ctx,a,h());const T=()=>run.modData[root].tienDuyenLeHoiV1;
const dh=(npcId,step,x={})=>A('dai_hon_td120',{npcId,step,...x});
// lễ cũ vẫn cưới ngay, không cần cầu hôn; người đã cưới không bị bắt cưới lại
A('dai_hon_rc77',{npcId:'c',style:'chanh_dao',confirmed:true});
assert.throws(()=>dh('c','cau_hon'),/đã thành hôn/);assert.throws(()=>A('dai_hon_rc77',{npcId:'c',style:'ma_mon',confirmed:true}),/Đã cử hành/);
// cầu hôn tự nguyện theo hảo cảm game (chỉ đọc)
assert.throws(()=>dh('t','cau_hon'),/Đạo Lữ/);
dh('b','cau_hon');assert.equal(T().dh.b.prop.ok,false);assert.match(said.at(-1),/thêm thời gian/);assert.equal(run.npc.b.haoCam,20,'không đổi hảo cảm');
assert.throws(()=>dh('b','cau_hon'),/Năm nay đã hỏi/);assert.throws(()=>dh('b','chuan_bi',{venue:'bien_hoa'}),/nhận lời/);
dh('a','cau_hon');assert.equal(T().dh.a.prop.ok,true);assert.equal(run.npc.a.danhPhan,'dao_lu');
assert.throws(()=>A('dai_hon_rc77',{npcId:'a',style:'bien_hoa',confirmed:true}),/chuẩn bị lễ/,'Biển hoa cần chuẩn bị');
dh('a','chuan_bi',{venue:'bi_mat'});dh('a','chuan_bi',{venue:'bien_hoa'});assert.equal(T().dh.a.prep.venue,'bien_hoa');
assert.throws(()=>A('dai_hon_rc77',{npcId:'a',style:'bi_mat',confirmed:true}),/chuẩn bị lễ/,'đúng kiểu đã chuẩn bị');
A('dai_hon_rc77',{npcId:'a',style:'bien_hoa',confirmed:true});assert.equal(T().wed.a.style,'bien_hoa');assert.match(said.at(-1),/biển hoa/);
// tân hôn: ba năm đầu, một lần
dh('a','tan_hon');assert.throws(()=>dh('a','tan_hon'),/một lần/);
assert.throws(()=>dh('a','moc',{m:10}),/chưa tới/);
// bế quan 150 năm: hai mốc chờ, xem từng mốc, không lặp
run.nam=250.5;
assert.throws(()=>dh('a','moc',{m:1000}),/chưa tới/);
dh('a','moc',{m:100});dh('a','moc',{m:10});assert.deepEqual(Object.keys(T().dh.a.ms).sort(),['10','100']);
assert.throws(()=>dh('a','moc',{m:10}),/đã xem/);
// đạo lữ cũ (cưới kiểu cũ năm 100) cũng có mốc, dùng năm cưới cũ
dh('c','moc',{m:100});assert.equal(T().dh.c.ms[100],250);
// đã mất: không xem mốc
run.npc.c.song=false;assert.throws(()=>dh('c','moc',{m:10}),/không còn/);
// không tắt nhầm: nhận danh sách dữ liệu sau chuẩn hóa vẫn giữ đủ
run.nam=1100.5;run.npc.c.song=true;dh('a','moc',{m:1000});assert.equal(Object.keys(T().dh.a.ms).length,3);
console.log('PASS TD120 DH');
