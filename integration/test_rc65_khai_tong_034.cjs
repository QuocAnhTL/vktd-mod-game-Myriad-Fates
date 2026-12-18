'use strict';
// RC65 (game 0.3.4): cơ nghiệp gắn tông/nhà gốc có "Sai đi tìm vật" → Bảo khố mod ngừng tự tìm đồ; cơ nghiệp tự lập vẫn tìm.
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
let run={seed:'k',kiep:1,nam:200,banDo:'m',viTri:'p1',admin:{'tong.x':{role:'head',kind:'sect'}},nhanVat:{ten:'X',canhGioi:3,linhThach:100,tuiDo:{}},npc:{},modData:{}};
const tt={core:{index:{LoiNguoiChoi:Error},'kernel/context':{LoiNguoiChoi:Error},'character/tui_do':{nhanVaoTui(ctx,id,n){bagGot[id]=(bagGot[id]||0)+n;}}},content:{items,enemies:new Map(),npc:new Map()},state:()=>({run}),game:{},mods:[]};
const mod={options:{ta_mach:false,khai_tong:true,am_thuc:false},ui:{toast(){}},log(){},addAction(k,f){actions.set(k,f)},addTickHook(f){ticks.push(f)},modify(){},patchContent(){},addEffect(){},addCondition(){},setBalance(){},addRealm(){},addItemGainHook(){},addUiStrings(){},addTranslation(){}};
entry.boot(tt,mod);
const ql=actions.get('quan_ly');assert(ql);
const base={level:1,map:'m',slot:'p1',place:'Núi',origin:'the_luc',nativeKey:'tong.x',treasury:500,aura:100,food:100,materials:0,morale:50,reputation:0,people:10,buildings:{},history:[],lastCeremony:-9999,year:200};
run.modData.van_kiep_khai_tong_lap_thanh={schema:2,sect:{...base,disciples:[{id:'d1',name:'A',loyalty:90},{id:'d2',name:'B',loyalty:80},{id:'d3',name:'C',loyalty:20}]}};
const K=()=>run.modData.van_kiep_khai_tong_lap_thanh;
const h={data:()=>K(),setData:v=>{run.modData.van_kiep_khai_tong_lap_thanh=v;},random:()=>0.05,reserveNpc(){},releaseNpc(){}};
const ctx=()=>({run,content:tt.content,rngFor(){let i=0;return {next:()=>((i++*0.137)%1)}}});
tt.core['world/faction']={factionHome:()=> 'p1'};
tt.game={...(tt.game||{}),adminSendErrand(){}};
K().sect.vault57={quest:'thao_duoc',items:{}};
run={...run,nam:205};
for(const f of ticks){try{f(ctx(),5,h);}catch(e){}}
const v=K().sect.vault57||{};
assert.equal(Object.keys(v.items||{}).length,0,'tông gốc có Sai người: mod không được tự tìm đồ');
// Không có API Sai người (bản game cũ) → vẫn tìm như RC57.
delete tt.game.adminSendErrand;
run={...run,nam:210};
for(const f of ticks){try{f(ctx(),5,h);}catch(e){}}
assert(Object.keys((K().sect.vault57||{}).items||{}).length>0,'bản game cũ: vẫn tìm đồ');
console.log('PASS RC65 Bảo khố nhường "Sai người" của game 0.3.4');
