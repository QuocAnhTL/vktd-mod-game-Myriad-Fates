'use strict';
// RC57: Bảo khố Khai Tông — tìm đồ theo năm, giao nhiệm vụ, rút về túi, thưởng đệ tử.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date,setTimeout});
const entry=win.tuTienMods.find(m=>m.id==='van_kiep_tien_tai');
const actions=new Map(),ticks=[];const bagGot={};
const items=new Map([
 ['item.co_a',{ten:'Cỏ A',loai:'linh_duoc',pham_cap:1,gia:10}],
 ['item.da_b',{ten:'Đá B',loai:'nguyen_lieu',pham_cap:2,gia:20}],
 ['item.dan_c',{ten:'Đan C',loai:'dan_duoc',pham_cap:2,gia:50}],
 ['item.cao_d',{ten:'Cao D',loai:'linh_duoc',pham_cap:6,gia:900}],
 ['item.tran_phai',{ten:'Trấn phái',loai:'dan_duoc',pham_cap:1,gia:10,thuoc:'x'}],
 ['item.van_kiep_tien_tai_dp_x',{ten:'DP',loai:'linh_duoc',pham_cap:1,gia:5}],
]);
let run={seed:'k',kiep:1,nam:200,banDo:'m',viTri:'p1',nhanVat:{ten:'X',canhGioi:3,linhThach:100,tuiDo:{}},npc:{},modData:{}};
const tt={core:{index:{LoiNguoiChoi:Error},'kernel/context':{LoiNguoiChoi:Error},'character/tui_do':{nhanVaoTui(ctx,id,n){bagGot[id]=(bagGot[id]||0)+n;}}},content:{items,enemies:new Map(),npc:new Map()},state:()=>({run}),game:{},mods:[]};
const mod={options:{ta_mach:false,khai_tong:true,am_thuc:false},ui:{toast(){}},log(){},addAction(k,f){actions.set(k,f)},addTickHook(f){ticks.push(f)},modify(){},patchContent(){},addEffect(){},addCondition(){},setBalance(){},addRealm(){},addItemGainHook(){},addUiStrings(){},addTranslation(){}};
entry.boot(tt,mod);
const ql=actions.get('quan_ly');assert(ql);
const base={level:1,map:'m',slot:'p1',place:'Núi',origin:'tu_lap',treasury:500,aura:100,food:100,materials:0,morale:50,reputation:0,people:10,buildings:{},history:[],lastCeremony:-9999,year:200};
run.modData.van_kiep_khai_tong_lap_thanh={schema:2,sect:{...base,disciples:[{id:'d1',name:'A',loyalty:90},{id:'d2',name:'B',loyalty:80},{id:'d3',name:'C',loyalty:20}]}};
const K=()=>run.modData.van_kiep_khai_tong_lap_thanh;
const h={data:()=>K(),setData:v=>{run.modData.van_kiep_khai_tong_lap_thanh=v;},random:()=>0.05,reserveNpc(){},releaseNpc(){}};
const ctx=()=>({run,content:tt.content,rngFor(){let i=0;return {next:()=>((i++*0.137)%1)}}});
// nhiệm vụ không hợp lệ / hợp lệ
assert.throws(()=>ql(ctx(),{kind:'sect',command:'vaultQuest57',quest:'xx'},h),/không hợp lệ/);
ql(ctx(),{kind:'sect',command:'vaultQuest57',quest:'thao_duoc'},h);
assert.equal(K().sect.vault57.quest,'thao_duoc');
// qua 5 năm: chạy mọi tick hook của mod (Khai Tông có random qua childHandle)
run={...run,nam:205};
for(const f of ticks){try{f(ctx(),5,h);}catch(e){}}
const v=K().sect.vault57;assert(v&&v.items,'chưa có vật phẩm');
const ids=Object.keys(v.items);
assert(ids.length>0,'không tìm được gì');
for(const id of ids){assert(['item.co_a'].includes(id),'chỉ thảo dược phẩm ≤2, không đồ trấn phái/mod: '+id);}
assert(v.found>0);
// rút
const take=ids[0],have=v.items[take];
ql(ctx(),{kind:'sect',command:'vaultTake57',item:take,qty:1},h);
assert.equal(bagGot[take],1);assert.equal((K().sect.vault57.items[take]||0),have-1);
assert.throws(()=>ql(ctx(),{kind:'sect',command:'vaultTake57',item:'item.khong_co',qty:1},h),/không có/);
// thưởng đệ tử
const left=K().sect.vault57.items[take]||0;
if(left>0){
  ql(ctx(),{kind:'sect',command:'vaultGift57',item:take,disciple:'d3'},h);
  assert.equal(K().sect.disciples.find(d=>d.id==='d3').loyalty,24);
  assert.throws(()=>ql(ctx(),{kind:'sect',command:'vaultGift57',item:take,disciple:'d3'},h),/Năm nay/);
}
console.log('PASS RC57 Bảo khố Khai Tông', K().sect.vault57.found);
