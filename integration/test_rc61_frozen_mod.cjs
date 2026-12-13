'use strict';
// RC61: game thật đưa đối tượng mod có thuộc tính chỉ-đọc/không cấu hình được (log…). RC56–RC60 bọc bằng Proxy
// trực tiếp nên vi phạm bất biến Proxy → "lỗi khi khởi động: 'get' on proxy: property 'log' is a read-only…".
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date,localStorage:{getItem(){return null},setItem(){},removeItem(){}},setTimeout,queueMicrotask});
const entry=win.tuTienMods.find(m=>m.id==='van_kiep_tien_tai');
class LoiNguoiChoi extends Error{}
const run={seed:'s',kiep:1,nam:30,nhanVat:{tuiDo:{},familiars:[],donPhuong:[]},npc:{},modData:{}};
const tt={core:{index:{LoiNguoiChoi},'kernel/context':{LoiNguoiChoi,baoNguoiChoi(){}},'character/tui_do':{nhanVaoTui(){}}},content:{items:new Map(),enemies:new Map(),npc:new Map()},state:()=>({run}),game:{},gameVersion:'0.3.3'};
const actions=new Map();
const base={options:{ta_mach:true,khai_tong:true,am_thuc:true},ui:{toast(){}},addAction(k,f){actions.set(k,f)},addTickHook(){},modify(){},patchContent(){},addEffect(){},addCondition(){},setBalance(){},addRealm(){},addItemGainHook(){},addUiStrings(){},addTranslation(){}};
for(const [k,v] of Object.entries(base))Object.defineProperty(base,k,{value:v,writable:false,configurable:false,enumerable:true});
Object.defineProperty(base,'log',{value:function log(...o){},writable:false,configurable:false});
Object.freeze(base);
entry.boot(tt,base);
for(const a of ['linh_thu_bao_ve_nhan_mach','linh_thu_dong_hanh','moi_linh_thien_rc58'])assert(actions.has(a),'thiếu '+a);
// Lỗi thật trong hành động vẫn được ghi sổ và ném lại.
assert.throws(()=>actions.get('linh_thu_dong_hanh')({run:null},{id:'x'},{data:()=>({})}));
console.log('PASS RC61 khởi động với đối tượng mod đóng băng ('+actions.size+' hành động)');
