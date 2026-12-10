'use strict';
// RC49: ban linh thiện cho người phục dịch (Tà Mạch) — tiêu hao đúng 1 món, lòng tin tăng theo phẩm cấp, mỗi năm một lần.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date,localStorage:{getItem(){return null},setItem(){}}});
const entry=win.tuTienMods.find(m=>m.id==='van_kiep_tien_tai')||win.tuTienMods[0];
const modNpc={reserveNpc(ctx,modId,id,o){ctx.run.npc[id].modJob={mod:modId,label:o.label,until:o.until};},releaseNpc(ctx,modId,id){delete ctx.run.npc[id].modJob;}};
const mk=(x={})=>({ten:'Người quen',song:true,namSinh:20,haoCam:60,danhPhan:'quen_biet',...x});
const DISH='item.van_kiep_tien_tai_am_thuc_';
const run={nam:70,seed:'s',kiep:1,nhanVat:{tuoi:50,linhThach:5000,tuVi:0,canhGioi:2,familiars:[],tuiDo:{[DISH+'chao_linh_tuc']:2,[DISH+'van_linh_yen']:1}},
 npc:{a:mk({ten:'Lâm A'}),b:mk({ten:'Lâm B'})},
 modData:{vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'s:1',path:'ta',heat:0,karma:0,ink:0,offers:{},contracts:{},journal:[]}}};
const actions=new Map();
const bag={layKhoiTui(ctx,id,n){const have=ctx.run.nhanVat.tuiDo[id]||0;if(have<n)return 0;ctx.run.nhanVat.tuiDo[id]=have-n;return n;},nhanVaoTui(){}};
const tt={core:{index:{LoiNguoiChoi:Error},'kernel/context':{LoiNguoiChoi:Error},'kernel/realms':{CANH_GIOI:[]},'character/mod_npc':modNpc,'character/tui_do':bag},
 content:{items:new Map(),enemies:new Map(),npc:new Map()},state(){return {run}},game:{},mods:[]};
const mod={options:{ta_mach:true,khai_tong:false,am_thuc:false},log(){},ui:{toast(){}},addAction(n,f){actions.set(n,f)},addTickHook(){},modify(){},addEffect(){},addRealm(){},patchContent(){},addCondition(){},setBalance(){},addItemGainHook(){}};
entry.boot(tt,mod);
const ky=actions.get('vkt_ta_mach_ky_uoc'),ban=actions.get('vkt_ta_mach_ban_linh_thien');
assert(ky&&ban,'thiếu action');
const store={d:null};const h={data:()=>run.modData.vkt_ta_mach,setData:d=>{run.modData.vkt_ta_mach=d;},random:()=>0.2};
const ctx={run,rngFor(){return {next(){return .2}}}};
const A=(npcId,extra={})=>({confirmed:true,scope:'s:1',year:70,npcId,...extra});
ky(ctx,A('a'),h);
const c0=run.modData.vkt_ta_mach.contracts.a;assert(c0,'hợp đồng phải có');
// không phải người phục dịch → từ chối
assert.throws(()=>ban(ctx,A('b',{dish:'chao_linh_tuc'}),h),/Dịch ước/);
// món sai / không có trong túi
assert.throws(()=>ban(ctx,A('a',{dish:'khong_co'}),h),/không hợp lệ/);
assert.throws(()=>ban(ctx,A('a',{dish:'thien_huong_tiem'}),h),/Túi không có/);
const before=run.modData.vkt_ta_mach.contracts.a.loyalty;
ban(ctx,A('a',{dish:'chao_linh_tuc'}),h);
const c1=run.modData.vkt_ta_mach.contracts.a;
assert.equal(run.nhanVat.tuiDo[DISH+'chao_linh_tuc'],1,'chỉ tiêu 1 món');
assert.equal(c1.loyalty,Math.min(100,before+3+2*2+(before<=40?3:0)),'lòng tin theo phẩm cấp 2');
assert.equal(c1.lastMealYear,70);
// cùng năm: không ban lần hai, và không mất món
assert.throws(()=>ban(ctx,A('a',{dish:'chao_linh_tuc'}),h),/Năm nay/);
assert.equal(run.nhanVat.tuiDo[DISH+'chao_linh_tuc'],1);
// sang năm: ban món phẩm 6, cộng nhiều hơn
run.nam=71;
const l1=run.modData.vkt_ta_mach.contracts.a.loyalty;
ban(ctx,A('a',{dish:'van_linh_yen',year:71}),h);
assert.equal(run.modData.vkt_ta_mach.contracts.a.loyalty,Math.min(100,l1+3+12+(l1<=40?3:0)));
// người đang oán giận được dịu thêm
run.nam=72;run.modData.vkt_ta_mach.contracts.a.loyalty=20;
ban(ctx,A('a',{dish:'chao_linh_tuc',year:72}),h);
assert.equal(run.modData.vkt_ta_mach.contracts.a.loyalty,20+3+4+3);
assert(/oán giận/.test(run.modData.vkt_ta_mach.journal.slice(-1)[0].text));
// xác nhận cũ bị chặn
assert.throws(()=>ban(ctx,{...A('a',{dish:'chao_linh_tuc'}),scope:'x'},h),/Xác nhận cũ/);
console.log('PASS RC49 linh thiện ↔ dịch ước');
