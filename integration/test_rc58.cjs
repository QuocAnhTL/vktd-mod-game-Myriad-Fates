'use strict';
// RC58: Mời dùng linh thiện (tăng hảo cảm nhanh, trần mỗi NPC mỗi năm) + nút Chuyển Linh Đan cho người phục dịch.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date,localStorage:{getItem(){return null},setItem(){},removeItem(){}},setTimeout,queueMicrotask});
const entry=win.tuTienMods.find(m=>m.id==='van_kiep_tien_tai');
class LoiNguoiChoi extends Error{}
const D='item.van_kiep_tien_tai_am_thuc_';
const mk=(x={})=>({ten:'Người quen',song:true,namSinh:20,haoCam:40,danhPhan:'quen_biet',gioiTinh:'nu',...x});
let run={seed:'s',kiep:1,nam:70,nhanVat:{tuiDo:{[D+'chao_linh_tuc']:5,[D+'van_linh_yen']:1},familiars:[],donPhuong:[]},
  npc:{a:mk({ten:'Lâm A'}),b:mk({ten:'Kẻ Thù',danhPhan:'ke_thu'}),c:mk({ten:'Bé',namSinh:60}),d:mk({ten:'Cao',haoCam:98})},modData:{}};
const setCalls=[];
const index={LoiNguoiChoi,setAffinity(ctx,id,v){setCalls.push([id,v]);ctx.run.npc[id].haoCam=v;}};
const bag={layKhoiTui(ctx,id,n){const h=ctx.run.nhanVat.tuiDo[id]||0;if(h<n)return 0;ctx.run.nhanVat.tuiDo[id]=h-n;return n;},nhanVaoTui(){}};
const tt={core:{index,'kernel/context':{LoiNguoiChoi,baoNguoiChoi(){}},'character/tui_do':bag},content:{items:new Map(),enemies:new Map(),npc:new Map()},state:()=>({run}),game:{},gameVersion:'0.3.2'};
const actions=new Map();
const opts={ta_mach:true,khai_tong:false,am_thuc:true,thong_bao_nho:false};
const mod={options:opts,ui:{toast(){}},log(){},addAction(k,f){actions.set(k,f)},addTickHook(){},modify(){},patchContent(){},addEffect(){},addCondition(){},setBalance(){},addRealm(){},addItemGainHook(){},addUiStrings(){},addTranslation(){}};
entry.boot(tt,mod);
const moi=actions.get('moi_linh_thien_rc58');assert(moi,'thiếu moi_linh_thien_rc58');
const ctx={run,rngFor(){return{next(){return .3}}}};
// từ chối: kẻ thù, chưa trưởng thành, món sai, không có món
assert.throws(()=>moi(ctx,{npcId:'b',dish:'chao_linh_tuc'}),/thù ghét/);
assert.throws(()=>moi(ctx,{npcId:'c',dish:'chao_linh_tuc'}),/trưởng thành/);
assert.throws(()=>moi(ctx,{npcId:'a',dish:'xyz'}),/không hợp lệ/);
assert.throws(()=>moi(ctx,{npcId:'a',dish:'thien_huong_tiem'}),/Túi không có/);
assert.equal(setCalls.length,0);
// cháo phẩm 2: +7, tiêu đúng 1 món
moi(ctx,{npcId:'a',dish:'chao_linh_tuc'});
assert.equal(run.npc.a.haoCam,47);assert.equal(run.nhanVat.tuiDo[D+'chao_linh_tuc'],4);
moi(ctx,{npcId:'a',dish:'chao_linh_tuc'});
assert.equal(run.npc.a.haoCam,54);
// lần 3 chỉ còn 1 (trần 15)
moi(ctx,{npcId:'a',dish:'chao_linh_tuc'});
assert.equal(run.npc.a.haoCam,55);
assert.equal(run.modData.vkt_am_thuc.haoYear58.a.n,15);
// đủ trần → từ chối, không mất món
const left=run.nhanVat.tuiDo[D+'chao_linh_tuc'];
assert.throws(()=>moi(ctx,{npcId:'a',dish:'chao_linh_tuc'}),/đã nhận đủ 15/);
assert.equal(run.nhanVat.tuiDo[D+'chao_linh_tuc'],left);
// sang năm: trần reset, năm cũ bị dọn
run.nam=71;
moi(ctx,{npcId:'a',dish:'van_linh_yen'});
assert.equal(run.npc.a.haoCam,55+15);
assert.equal(run.modData.vkt_am_thuc.haoYear58.a.y,71);
// chặn ở 100, chỉ tính phần thực cộng
moi(ctx,{npcId:'d',dish:'chao_linh_tuc'});
assert.equal(run.npc.d.haoCam,100);assert.equal(run.modData.vkt_am_thuc.haoYear58.d.n,2);
assert.throws(()=>moi(ctx,{npcId:'d',dish:'chao_linh_tuc'}),/cao nhất/);
// tùy chọn "Không giới hạn"
opts.hao_year_cap='0';
run.npc.a.haoCam=10;run.nhanVat.tuiDo[D+'chao_linh_tuc']=5;
for(let i=0;i<4;i++)moi(ctx,{npcId:'a',dish:'chao_linh_tuc'});
assert.equal(run.npc.a.haoCam,38);
// dữ liệu cũ của Bếp Linh được giữ nguyên
assert(Number.isFinite(run.modData.vkt_am_thuc.year)||run.modData.vkt_am_thuc.year===undefined);
// Âm Dương Chuyển Linh: hành động gốc không chặn người phục dịch (có modJob)
const pill=actions.get('npc_cho_uong_am_duong_chuyen_linh');assert(pill,'thiếu hành động Chuyển Linh');
const src2=fs.readFileSync(path.join(__dirname,'ta_mach.js.part'),'utf8');
assert(/Cho uống Âm Dương Chuyển Linh Đan/.test(src2)&&/npc_cho_uong_am_duong_chuyen_linh/.test(src2),'thiếu nút đan trên thẻ người phục dịch');
console.log('PASS RC58 mời dùng linh thiện + đan cho người phục dịch');
