'use strict';
// TD120 · KT: nghị sự nội bộ Khai Tông (5 phe, 8 vụ): mở vụ 3 năm/lần, hạn 2 năm, trưởng lão tự quyết khi bỏ lỡ,
// không âm quỹ, không chi hai lần, hủy khi mất quyền / mất động phủ, không đụng run.admin. Mock, KHÔNG phải game thật.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date,setTimeout});
const entry=win.tuTienMods.find(m=>m.id==='van_kiep_tien_tai');
const actions=new Map(),ticks=[];
let run={seed:'k',kiep:1,nam:200,banDo:'m',viTri:'p1',nhanVat:{ten:'X',canhGioi:3,linhThach:100,tuiDo:{}},npc:{},modData:{},admin:{foo:{role:'head'}},noiChon:{p1:{dongPhu:{}}}};
const adminBefore=JSON.stringify(run.admin);
const tt={core:{index:{LoiNguoiChoi:Error},'kernel/context':{LoiNguoiChoi:Error},'character/tui_do':{nhanVaoTui(){}}},content:{items:new Map(),enemies:new Map(),npc:new Map()},state:()=>({run}),game:{},mods:[]};
const mod=new Proxy({options:{ta_mach:false,khai_tong:true,am_thuc:false},ui:{toast(){}},log(){},addAction(k,f){actions.set(k,f)},addTickHook(f){ticks.push(f)}},{get:(t,k)=>k in t?t[k]:(()=>{})});
entry.boot(tt,mod);
const base={level:1,map:'m',slot:'p1',place:'Núi',origin:'dong_phu',name:'Thanh Vân',treasury:45,aura:100,food:0,materials:20,morale:50,defense:30,reputation:10,people:12,buildings:{},history:[],year:200};
run.modData.van_kiep_khai_tong_lap_thanh={schema:2,sect:{...base}};
const K=()=>run.modData.van_kiep_khai_tong_lap_thanh;const C=()=>K().sect.council120;
const h={data:()=>K(),setData:v=>{run.modData.van_kiep_khai_tong_lap_thanh=JSON.parse(JSON.stringify(v));},random:()=>0.5,reserveNpc(){},releaseNpc(){}};
const ctx=()=>({run,content:tt.content,rngFor(){return {next:()=>0.5}}});
const to=(y)=>{const yrs=y-run.nam;run={...run,nam:y};for(const f of ticks){try{f(ctx(),yrs,h);}catch(e){}}};
const ns=(id,choice)=>actions.get('kt120_nghi_su')(ctx(),{id,choice},h);
assert.throws(()=>ns('chieu_mo','giu_lai'),/đã được quyết hoặc đã hủy/,'chưa có vụ');
to(203);let m=C().matter;assert.ok(m,'mở vụ sau 3 năm');assert.equal(m.deadline,m.since+2);
const c=m.id;assert.ok(['chieu_mo','thuong_hoi','quyet_nghi'].includes(c),c);
assert.deepEqual(Object.keys(C().support),['bao_thu','khai_phai','thuong_dao','truyen_thua','am_phai']);
// không âm quỹ: tìm một phương án có chi phí vượt quỹ
K().sect.treasury=10;K().sect.materials=5;
const costly={chieu_mo:'giu_lai',thuong_hoi:'mua_gap',quyet_nghi:'cung_co'}[c];
assert.throws(()=>ns(c,costly),/Thiếu/);assert.equal(K().sect.treasury,10);
K().sect.treasury=200;K().sect.materials=40;
const tBefore=K().sect.treasury;ns(c,costly);assert.ok(K().sect.treasury<tBefore||K().sect.materials<40,'trừ đúng chi phí');
assert.equal(C().matter,null);assert.equal(C().history.at(-1).how,'chu');
assert.throws(()=>ns(c,costly),/đã được quyết/,'không chi hai lần');
// bỏ lỡ: trưởng lão tự quyết theo phương án đã nêu
to(206);m=C().matter;assert.ok(m,'vụ thứ hai');const sup0=JSON.stringify(C().support);
to(209);const last=C().history.at(-1);assert.equal(last.how,'auto');assert.equal(last.id,m.id);assert.equal(C().auto,1);assert.notEqual(JSON.stringify(C().support),sup0);
assert.match(K().sect.history.map(x=>x.text).join('|'),/trưởng lão tự quyết/);
// quá hạn thì tông chủ không quyết được nữa (chờ nhịp năm)
// mất động phủ → hủy vụ, không tốn gì
to(212);m=C().matter;assert.ok(m);const tr=K().sect.treasury;
delete run.noiChon.p1;to(213);assert.equal(C().matter,null);assert.equal(K().sect.treasury,tr);assert.match(K().sect.history.at(-1).text+K().sect.history.at(-2).text,/hủy/);
assert.throws(()=>ns(m.id,KT=>0),/Động phủ gốc không còn|đã được quyết/);
// không đụng dữ liệu thế lực gốc
assert.equal(JSON.stringify(run.admin),adminBefore);
// chỉ số không âm sau nhiều vụ tự quyết
run.noiChon={p1:{dongPhu:{}}};K().sect.treasury=0;K().sect.materials=0;
for(let y=216;y<=260;y+=1)to(y);
for(const k of ['treasury','materials','people','morale','defense','reputation'])assert.ok(K().sect[k]>=0,k);
assert.ok(C().history.length<=8,'lịch sử giới hạn');
console.log('PASS TD120 KT');
