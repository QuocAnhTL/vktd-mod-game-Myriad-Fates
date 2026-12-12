'use strict';
// RC50: Tàng Phương Các — đổi linh thạch lấy đan phương của mod; giới hạn cảnh giới/năm/đã học/đã có.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date,localStorage:{getItem(){return null},setItem(){}}});
const entry=win.tuTienMods.find(m=>m.id==='van_kiep_tien_tai')||win.tuTienMods[0];
const P='item.van_kiep_tien_tai_dp_';
const items=new Map([
 [P+'tam_giao_dan',{ten:'Tâm Giao Đan phương',loai:'don_phuong',pham_cap:3,canh_gioi:2,gia:2100,day:'dp.van_kiep_tien_tai_tam_giao_dan'}],
 [P+'hoa_hinh_dan',{ten:'Hóa Hình Đan phương',loai:'don_phuong',pham_cap:4,canh_gioi:3,gia:4200,day:'dp.van_kiep_tien_tai_hoa_hinh_dan'}],
 [P+'bach_linh_dong_tam_boi',{ten:'Bách Linh Đồng Tâm Bội · Bí phương',loai:'don_phuong',pham_cap:4,canh_gioi:2,gia:540,day:'dp.van_kiep_tien_tai_bach_linh_dong_tam_boi'}],
]);
const run={nam:70,seed:'s',kiep:1,nhanVat:{tuoi:50,linhThach:20000,canhGioi:2,familiars:[],tuiDo:{},donPhuong:[]},npc:{},modData:{}};
const actions=new Map();
const bag={nhanVaoTui(ctx,id,n){ctx.run.nhanVat.tuiDo[id]=(ctx.run.nhanVat.tuiDo[id]||0)+n;},layKhoiTui(){return 0}};
const tt={core:{index:{LoiNguoiChoi:Error},'kernel/context':{LoiNguoiChoi:Error},'kernel/realms':{CANH_GIOI:[]},'character/mod_npc':{},'character/tui_do':bag},
 content:{items,enemies:new Map(),npc:new Map(),donPhuong:new Set()},state(){return {run}},game:{},mods:[]};
const mod={options:{ta_mach:false,khai_tong:false,am_thuc:false},log(){},ui:{toast(){}},addAction(n,f){actions.set(n,f)},addTickHook(){},modify(){},addEffect(){},addRealm(){},patchContent(){},addCondition(){},setBalance(){},addItemGainHook(){}};
entry.boot(tt,mod);
const doi=actions.get('tang_phuong_doi_rc50');assert(doi,'thiếu action tang_phuong_doi_rc50');
const ctx={run,content:tt.content,rngFor(){return {next(){return .3}}}};
const A=(item,price,x={})=>({item:P+item,price,seed:'s',kiep:1,year:run.nam,...x});
// cảnh giới chưa đủ (Hóa Hình cần Kim Đan = 3)
assert.throws(()=>doi(ctx,A('hoa_hinh_dan',8400)),/Kim Đan/);
// giá sai -> từ chối, không trừ tiền
assert.throws(()=>doi(ctx,A('tam_giao_dan',1)),/Giá/);
assert.equal(run.nhanVat.linhThach,20000);
// đổi thành công: giá = gia × 2
doi(ctx,A('tam_giao_dan',4200));
assert.equal(run.nhanVat.linhThach,15800);
assert.equal(run.nhanVat.tuiDo[P+'tam_giao_dan'],1);
assert.equal(run.modData.vkt_tang_phuong.count,1);
// đã có trong túi
run.nam=71;assert.throws(()=>doi(ctx,A('tam_giao_dan',4200)),/túi/);
// cùng năm hết lượt (1/năm)
run.nam=70;assert.throws(()=>doi(ctx,A('bach_linh_dong_tam_boi',1080)),/đủ 1 cuốn/);
// đã học
run.nam=72;run.nhanVat.tuiDo={};run.nhanVat.donPhuong=['dp.van_kiep_tien_tai_tam_giao_dan'];
assert.throws(()=>doi(ctx,A('tam_giao_dan',4200)),/Đã học/);
// có Khí Phòng: −25% cho bí phương luyện bảo, 2 cuốn/năm
run.modData.van_kiep_khai_tong_lap_thanh={sect:{shopsRc37:{khi_phong:{since:60}}}};
assert.throws(()=>doi(ctx,A('bach_linh_dong_tam_boi',1080)),/Giá/);
doi(ctx,A('bach_linh_dong_tam_boi',810));
assert.equal(run.modData.vkt_tang_phuong.count,1);
// thiếu linh thạch
run.nhanVat.canhGioi=3;run.nhanVat.linhThach=100;
assert.throws(()=>doi(ctx,A('hoa_hinh_dan',8400)),/linh thạch/);
run.nhanVat.linhThach=9000;doi(ctx,A('hoa_hinh_dan',8400));
assert.equal(run.modData.vkt_tang_phuong.count,2);
assert.throws(()=>doi(ctx,A('tam_giao_dan',4200)),/Đã học|đủ 2/);
// save cũ / vật phẩm lạ
assert.throws(()=>doi(ctx,A('hoa_hinh_dan',8400,{seed:'x'})),/Save/);
assert.throws(()=>doi(ctx,{...A('x',1),item:'item.khac'}),/không hợp lệ/);
console.log('PASS RC50 Tàng Phương Các');
