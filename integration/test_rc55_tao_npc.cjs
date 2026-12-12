'use strict';
// RC55: save lớn (>100.000 nút) không còn chặn "Tạo hiện thân NPC" khi dùng API createNpc chính thức.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date});
const entry=win.tuTienMods[0];const actions=new Map();
const npcDefs=new Map();
const tt={core:{index:{LoiNguoiChoi:Error}},content:{items:new Map(),enemies:new Map([['enemy.cuu_vi_ho',{ten:'Cửu Vĩ Thiên Hồ'}]]),npc:npcDefs},state:()=>({}),game:{}};
const mod={options:{ta_mach:false,khai_tong:false},ui:{},log(){},addAction(k,f){actions.set(k,f)},addTickHook(){},modify(){},patchContent(){},addEffect(){},addCondition(){},setBalance(){},addContent(c){for(const x of [].concat(c?.npc||[]))npcDefs.set(x.id,x);}};
entry.boot(tt,mod);
const act=actions.get('linh_thu_tao_npc');assert(act);
// Nạp mọi khuôn NPC của mod (mock content đã nạp)
for(const sp of ['linh_thu','cuu_vi_ho','thien_ho','bach_trach','bach_hac'])for(const g of ['nam','nu'])npcDefs.set(`npc.van_kiep_tien_tai_${sp}_${g}`,{id:`npc.van_kiep_tien_tai_${sp}_${g}`,ten:'x'});
const big={};for(let i=0;i<1200;i++){big['k'+i]=Array.from({length:100},(_,j)=>({a:j}));}
const pet={id:'p1',kind:'linh_thu',template:'enemy.cuu_vi_ho',name:'Cửu Vĩ Thiên Hồ',realm:3,stage:1,hoaHinh:true};
const run={seed:'s',kiep:1,nam:100,contentEra:3,viTri:'place.a',nhanVat:{familiars:[pet]},npc:{},modData:{van_kiep_tien_tai:{familiarGenders:{p1:'nu'}}},history:big};
let data=run.modData.van_kiep_tien_tai;
const h={data:()=>data,setData:v=>{data=v;run.modData.van_kiep_tien_tai=v;},
  createNpc(o){const id='npc.mod.'+Object.keys(run.npc).length;run.npc[id]={ten:o.name,gioiTinh:o.gender,song:true,byMod:'van_kiep_tien_tai',danhPhan:'quen_biet'};return id;}};
let out;
try{ out=act({run,content:tt.content},{id:'p1'},h); }
catch(e){ assert.doesNotMatch(String(e.message),/vượt giới hạn kiểm tra/); throw e; }
assert.equal(Object.keys(run.npc).length,1,'đã tạo đúng 1 NPC');
console.log('PASS RC55 tạo NPC với save lớn', out);
