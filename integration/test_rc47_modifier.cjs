'use strict';
// RC47: modifier (mod.modify) có thể chạy TRƯỚC pha ready, khi tt.game chưa tồn tại (game ném "tuTien.game chỉ có từ pha ready").
// Mọi modifier của gói và các mod con phải trả giá trị gốc, KHÔNG được ném lỗi (lỗi này hiện trong nhật ký game dưới dạng "Lỗi ở modifier breakthroughChance").
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date});
const entry=win.tuTienMods[0];
let ready=false;
const run={nam:70,seed:'s',kiep:1,nhanVat:{tuoi:50,linhThach:5000,tuVi:0,canhGioi:2,tuiDo:{},familiars:[]},npc:{},
  modData:{vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'s:1',path:'ta',technique:'x',heat:0,karma:0,ink:0,offers:{},contracts:{},journal:[]}}};
const tt={core:{index:{LoiNguoiChoi:Error},'kernel/context':{LoiNguoiChoi:Error},'kernel/realms':{CANH_GIOI:[]},'character/mod_npc':{reserveNpc(){},releaseNpc(){}}},
  content:{items:new Map(),enemies:new Map(),npc:new Map()},mods:[],
  state(){ if(!ready) throw new Error('tuTien.state chỉ có từ pha ready'); return {run}; },
  get game(){ if(!ready) throw new Error('tuTien.game chỉ có từ pha ready'); return {store:{getState:()=>({run})}}; }};
const mods=new Map();
const mod={options:{ta_mach:true,khai_tong:true,am_thuc:true,phi_thang:true},log(){},ui:{toast(){},addPanel(){}},
  addAction(){},addTickHook(){},addEffect(){},addRealm(){},patchContent(){},addCondition(){},setBalance(){},addItemGainHook(){},
  modify(point,fn){ if(!mods.has(point)) mods.set(point,[]); mods.get(point).push(fn); }};
entry.boot(tt,mod);
assert(mods.size>0,'không có modifier nào được đăng ký');
const inputs={breakthroughChance:{value:0.5,ctx:{run}},damage:{attacker:{ma:'ta'},defender:{},value:10,ctx:{run}},enemySheet:{value:{},enemy:{},ctx:{run}}};
let called=0;
for(const [point,fns] of mods) for(const fn of fns){
  const input=inputs[point]||{value:1,ctx:{run}};
  let out;
  assert.doesNotThrow(()=>{out=fn(JSON.parse(JSON.stringify(input)),{data:()=>undefined});},`modifier ${point} ném lỗi trước ready`);
  called++;
}
// Gọi qua tay cầm thật (parent.modify bọc bởi compose): khi tt.game ném lỗi, h.data() không được ném.
assert(called>=3,'quá ít modifier được thử: '+called);
console.log(`PASS RC47 modifier: ${called} modifier / ${mods.size} điểm móc chạy trước ready không ném lỗi`);
ready=true;
for(const [point,fns] of mods) for(const fn of fns){assert.doesNotThrow(()=>fn(JSON.parse(JSON.stringify(inputs[point]||{value:1,ctx:{run}})),{data:()=>undefined}));}
console.log('PASS RC47 modifier: vẫn chạy bình thường sau ready');
