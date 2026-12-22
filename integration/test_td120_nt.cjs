'use strict';
// TD120 · NT: khẩu vị ổn định/hé lộ, ×1,5 trong trần năm, trần 0 = không giới hạn, món đầu tiên + hồi ức, đáp lễ, yến tiệc báo lý do trước khi trừ món, Tửu Lâu. Mock.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date,localStorage:{getItem(){return null},setItem(){},removeItem(){}},setTimeout,queueMicrotask});
const entry=win.tuTienMods.find(m=>m.id==='van_kiep_tien_tai');
class LoiNguoiChoi extends Error{}
const D='item.van_kiep_tien_tai_am_thuc_';
const taste=(seed,kiep,id)=>{let x=2166136261;for(const ch of seed+'|'+kiep+'|'+id){x^=ch.charCodeAt(0);x=Math.imul(x,16777619)>>>0;}return ['ngot','dam','thanh'][x%3];};
const pick=(t)=>{for(let i=0;;i++){const id='n'+i;if(taste('s',1,id)===t)return id;}};
const T=pick('thanh'),G=pick('dam');
const mk=(x={})=>({ten:'Người',song:true,namSinh:20,haoCam:10,danhPhan:'quen_biet',gioiTinh:'nu',...x});
let run={seed:'s',kiep:1,nam:70,nhanVat:{canhGioi:2,linhThach:100,tuiDo:{[D+'chao_linh_tuc']:9,[D+'ngu_hoa_tra']:3,[D+'duoc_huong_duong']:2},familiars:[]},
  npc:{[T]:mk({ten:'Thanh Y'}),[G]:mk({ten:'Đậm'}),lu:mk({ten:'Lữ',danhPhan:'dao_lu',gioiTinh:'nam'})},modData:{}};
const index={LoiNguoiChoi,setAffinity(ctx,id,v){ctx.run.npc[id].haoCam=v;}};
const got=[];
const bag={layKhoiTui(ctx,id,n){const h=ctx.run.nhanVat.tuiDo[id]||0;if(h<n)return 0;ctx.run.nhanVat.tuiDo[id]=h-n;return n;},nhanVaoTui(ctx,id,n){got.push([id,n]);ctx.run.nhanVat.tuiDo[id]=(ctx.run.nhanVat.tuiDo[id]||0)+n;}};
const items=new Map();for(const k of ['linh_tuc_me','thanh_tam_thai','linh_tuyen_thuy','tinh_suong_nam','ngan_lan_ngu','yeu_thu_tinh_nhuc','bach_hoa_mat','duoc_huong_diep','bang_tam_lien_tu','long_linh_thao'])items.set(D+k,{});
const tt={core:{index,'kernel/context':{LoiNguoiChoi,baoNguoiChoi(){}},'character/tui_do':bag},content:{items,enemies:new Map(),npc:new Map()},state:()=>({run}),game:{},gameVersion:'0.3.4'};
const actions=new Map();const opts={ta_mach:false,khai_tong:false,am_thuc:true,thong_bao_nho:false};
const mod=new Proxy({options:opts,ui:{toast(){}},log(){},addAction(k,f){actions.set(k,f)}},{get:(t,k)=>k in t?t[k]:(()=>{})});
entry.boot(tt,mod);
const ctx={run,content:{items},rngFor(){return{next(){return .3}}}};
const moi=(npcId,dish)=>actions.get('moi_linh_thien_rc58')(ctx,{npcId,dish});
const yen=(kind)=>actions.get('nt120_yen')(ctx,{kind});
const N=()=>run.modData.vkt_am_thuc.nt120;
// hợp ý: cháo (thanh, phẩm 2) +7 → ×1,5 = 11; người đậm vị chỉ +7
moi(T,'chao_linh_tuc');assert.equal(run.npc[T].haoCam,21);assert.equal(N().known[T],true);assert.equal(N().first[T].code,'chao_linh_tuc');
moi(G,'chao_linh_tuc');assert.equal(run.npc[G].haoCam,17);
// trần năm 15 vẫn giữ: lần 2 cho T chỉ còn 4
moi(T,'chao_linh_tuc');assert.equal(run.npc[T].haoCam,25);assert.equal(run.modData.vkt_am_thuc.haoYear58[T].n,15);
const left=run.nhanVat.tuiDo[D+'chao_linh_tuc'];assert.throws(()=>moi(T,'chao_linh_tuc'),/đã nhận đủ 15/);assert.equal(run.nhanVat.tuiDo[D+'chao_linh_tuc'],left,'từ chối thì không trừ món');
// sang năm: hồi ức khi mời lại món đầu tiên + đáp lễ sau bữa thứ 3
run.nam=71;moi(T,'chao_linh_tuc');assert.equal(N().recall[T],71);assert.equal(N().gift[T],71);assert.equal(got.length,1);assert.equal(got[0][1],2);
run.nam=72;moi(T,'chao_linh_tuc');assert.equal(got.length,1,'đáp lễ một lần');
// trần 0 = không giới hạn
opts.hao_year_cap=0;run.npc[G].haoCam=10;for(let i=0;i<3;i++)moi(G,'chao_linh_tuc');assert.equal(run.npc[G].haoCam,31);opts.hao_year_cap=15;
// khẩu vị ổn định: dữ liệu khác kiếp không dùng lại
run.kiep=2;assert.equal(actions.get('moi_linh_thien_rc58')&&true,true);moi(T,'ngu_hoa_tra');assert.equal(N().first[T].code,'ngu_hoa_tra','kiếp mới: ký ức mới');run.kiep=1;
// yến tiệc: báo lý do trước khi trừ món
run.nhanVat.tuiDo[D+'chao_linh_tuc']=5;const bagBefore=JSON.stringify(run.nhanVat.tuiDo);
assert.throws(()=>yen('tong'),/lập tông/);assert.throws(()=>yen('tuu_lau'),/cơ nghiệp/);assert.throws(()=>yen('hon'),/năm cưới/);assert.throws(()=>yen('dau_bep'),/bậc 3/);
assert.equal(JSON.stringify(run.nhanVat.tuiDo),bagBefore,'thiếu điều kiện: không mất món');
run.nhanVat.tuiDo[D+'chao_linh_tuc']=5;const chao=5;yen('gia');assert.equal(run.nhanVat.tuiDo[D+'chao_linh_tuc'],chao-3,'dùng 3 món phẩm thấp trước');
assert.throws(()=>yen('gia'),/Năm nay đã mở gia yến/);
// hôn yến: sau Đại hôn ở bảng Lễ hội, cần 1 món phẩm 3+
run.modData.van_kiep_tien_tai={tienDuyenLeHoiV1:{scope:'s|1',wed:{lu:{year:72,style:'bien_hoa'}}}};
const duoc=run.nhanVat.tuiDo[D+'duoc_huong_duong'];yen('hon');assert.equal(run.nhanVat.tuiDo[D+'duoc_huong_duong'],duoc-1);assert.equal(N().hon.lu,72);
assert.throws(()=>yen('hon'),/mỗi lễ cưới một lần/);
// Tửu Lâu: cần cơ nghiệp; bán 2 món, thu linh thạch
run.modData.van_kiep_khai_tong_lap_thanh={village:{name:'Tân Thôn'}};
const lt=run.nhanVat.linhThach;yen('tuu_lau');assert.ok(run.nhanVat.linhThach>lt);assert.throws(()=>yen('tuu_lau'),/đã bán/);
// hết món: nêu lý do
run.nam=73;run.nhanVat.tuiDo={};assert.throws(()=>yen('tuu_lau'),/Cần 2 phần linh thiện/);
console.log('PASS TD120 NT');
