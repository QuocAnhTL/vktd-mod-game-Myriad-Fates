'use strict';
// RC63: hiện thân linh thú của người chơi không bị lịch "bế quan / gặp nạn" của game chặn Kết giao, đồng hành.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date,localStorage:{getItem(){return null},setItem(){},removeItem(){}},setTimeout,queueMicrotask});
const entry=win.tuTienMods.find(m=>m.id==='van_kiep_tien_tai');
class LoiNguoiChoi extends Error{}
const run={seed:'k1yxqwfgd',kiep:1,nam:1703.8,nhanVat:{tuiDo:{},familiars:[{id:'fam_a'}],donPhuong:[]},
  npc:{'npc.van_kiep_tien_tai_thien_ho_nu.2':{ten:'Hồ',song:true},'npc.khac':{ten:'Khác',song:true}},
  modData:{van_kiep_tien_tai:{familiarNpcLinks:{fam_a:'npc.van_kiep_tien_tai_thien_ho_nu.2',fam_old:'npc.khac'}}}};
const tt={core:{index:{LoiNguoiChoi},'kernel/context':{LoiNguoiChoi,baoNguoiChoi(){}},'character/tui_do':{nhanVaoTui(){}}},content:{items:new Map(),enemies:new Map(),npc:new Map()},state:()=>({run}),game:{},gameVersion:'0.3.3'};
const patches=[];
const opts={ta_mach:false,khai_tong:false,am_thuc:false};
const mod={options:opts,ui:{toast(){}},log(){},addAction(){},addTickHook(){},modify(){},patchContent(){},addEffect(){},addCondition(){},setBalance(){},addRealm(){},addItemGainHook(){},addUiStrings(){},addTranslation(){},
  patch(p,n,f){patches.push({p,n,f});}};
Object.freeze(mod);
entry.boot(tt,mod);
const pt=patches.find(x=>x.p==='core/character/npc_busy'&&x.n==='npcBusyReason');assert(pt,'chưa patch npcBusyReason');
let orig='be_quan';const fn=pt.f(()=>orig);
const ctx={run};
assert.equal(fn(ctx,'npc.van_kiep_tien_tai_thien_ho_nu.2',run.npc['npc.van_kiep_tien_tai_thien_ho_nu.2']),undefined,'hiện thân của linh thú đang nuôi: không bế quan');
orig='gap_nan';assert.equal(fn(ctx,'npc.van_kiep_tien_tai_thien_ho_nu.2'),undefined);
orig='o_xa';assert.equal(fn(ctx,'npc.van_kiep_tien_tai_thien_ho_nu.2'),'o_xa','ở nước khác vẫn theo luật gốc');
orig='be_quan';assert.equal(fn(ctx,'npc.khac'),'be_quan','linh thú không còn trong túi: luật gốc');
assert.equal(fn(ctx,'npc.thuong'),'be_quan','NPC thường: luật gốc');
assert.equal(fn({run:null},'x'),'be_quan');
// Tắt tùy chọn → không patch.
const p2=[];const m2={...mod,options:{...opts,hien_than_khong_ban:false},patch(p,n,f){p2.push(p);}};
entry.boot(tt,m2);assert.equal(p2.filter(p=>p==='core/character/npc_busy').length,0);
console.log('PASS RC63 hiện thân linh thú không bị lịch bế quan chặn');
