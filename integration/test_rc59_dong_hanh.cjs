'use strict';
// RC59: "Rủ đồng hành" báo lý do cụ thể thay vì "busy".
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date,localStorage:{getItem(){return null},setItem(){},removeItem(){}},setTimeout,queueMicrotask});
const entry=win.tuTienMods.find(m=>m.id==='van_kiep_tien_tai');
class LoiNguoiChoi extends Error{}
let busy=undefined,block=undefined,result={ok:false,reason:'busy'};
const run={seed:'s',kiep:1,nam:100,contentEra:3,nhanVat:{tuiDo:{},familiars:[{id:'f1',kind:'linh_thu',name:'Hồ'}],donPhuong:[]},
  npc:{n1:{ten:'Cửu Vĩ',song:true,namSinh:50,danhPhan:'quen_biet',haoCam:60,byMod:'van_kiep_tien_tai'}},
  modData:{van_kiep_tien_tai:{familiarNpcLinks:{f1:'n1'}}}};
const core={index:{LoiNguoiChoi},'kernel/context':{LoiNguoiChoi,baoNguoiChoi(){}},'character/tui_do':{nhanVaoTui(){}},
  'character/place_social':{inviteCompanion:()=>result},
  'character/mod_job':{modJobLabel:(r,n)=>n.modJob?.label},
  'character/companion':{isCompanion:(r,id)=>false,companionsFull:(r,n)=>{if(!n)throw new Error('thiếu npc');return false;},companionInviteBlock:()=>block},
  'character/npc_busy':{npcBusyReason:()=>busy}};
const tt={core,content:{items:new Map(),enemies:new Map(),npc:new Map()},state:()=>({run}),game:{},gameVersion:'0.3.2'};
const actions=new Map();
const mod={options:{ta_mach:false,khai_tong:false,am_thuc:false},ui:{toast(){}},log(){},addAction(k,f){actions.set(k,f)},addTickHook(){},modify(){},patchContent(){},addEffect(){},addCondition(){},setBalance(){},addRealm(){},addItemGainHook(){},addUiStrings(){},addTranslation(){}};
entry.boot(tt,mod);
const act=actions.get('linh_thu_dong_hanh');assert(act);
const ctx={run,rngFor(){return{next(){return .5}}}};
const go=()=>{try{act(ctx,{id:'f1'},{data:()=>run.modData.van_kiep_tien_tai,setData(){}});return 'ok';}catch(e){return e.message;}};
run.npc.n1.modJob={mod:'van_bao_cac',label:'Chưởng quỹ'};
assert.match(go(),/Đang lo việc: Chưởng quỹ/);
delete run.npc.n1.modJob;
assert.match(go(),/Bằng Hữu.*"Quen biết".*Kết giao/);
run.npc.n1.danhPhan='bang_huu';busy='o_xa';
assert.match(go(),/quốc gia khác/);
busy=undefined;block={kind:'rest',years:2};
assert.match(go(),/nghỉ thêm 2 năm/);
block={kind:'quota',years:4};
assert.match(go(),/rủ đủ 2 người.*4 năm/);
result={ok:false,reason:'companion_refuse'};
assert.match(go(),/từ chối lời rủ/);
result={ok:true};block=undefined;
assert.equal(go(),'ok');
console.log('PASS RC59 lý do đồng hành');
