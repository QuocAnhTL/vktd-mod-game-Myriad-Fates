'use strict';
// RC72: Tà Mạch · Giam Giữ — cơ hội sau trận, bắt, áp giải → giam, chăm sóc, tự nguyện, đào thoát/phản kích, thả.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date,localStorage:{getItem(){return null},setItem(){}}});
const entry=win.tuTienMods.find(m=>m.id==='van_kiep_tien_tai')||win.tuTienMods[0];
const modNpc={reserveNpc(ctx,modId,id,o){ctx.run.npc[id].modJob={mod:modId,label:o.label,until:o.until};},releaseNpc(ctx,modId,id){delete ctx.run.npc[id].modJob;}};
const mk=(x={})=>({ten:'Người quen',song:true,namSinh:20,haoCam:10,danhPhan:'quen_biet',gioiTinh:'nu',canhGioi:1,...x});
const run={banDo:'map',viTri:'home',noiChon:{home:{dongPhu:{}}},nam:70,seed:'s',kiep:1,nhanVat:{tuoi:50,linhThach:5000,tuVi:0,canhGioi:3,familiars:[],tuiDo:{}},
 factionOverlay:{'slot.x':{chinhMa:'chinh'}},
 npc:{foe:mk({ten:'Bạch Tuyết Y',danhPhan:'ke_thu',factionRank:'core_disciple',theLuc:'slot.x'}),
      tu:mk({ten:'Mặc Ảnh',gioiTinh:'nam',theLuc:'slot.y',factionRank:'core_disciple'}),
      lu:mk({ten:'Đạo lữ',danhPhan:'dao_lu'}),mon:mk({ten:'Đệ tử thường',gioiTinh:'nam',theLuc:'slot.y'}),nho:mk({ten:'Trẻ',namSinh:60}),xa:mk({ten:'Lạ'})},
 modData:{vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'s:1',path:'ta',heat:0,karma:0,ink:0,offers:{},contracts:{},journal:[]}}};
const actions=new Map();let tick=null;
const tt={core:{index:{LoiNguoiChoi:Error},'kernel/context':{LoiNguoiChoi:Error},'kernel/realms':{CANH_GIOI:[]},'character/mod_npc':modNpc,'character/tui_do':{layKhoiTui(){return 0},nhanVaoTui(){}}},
 content:{items:new Map(),enemies:new Map(),npc:new Map()},state(){return {run}},game:{},mods:[]};
const mod={options:{ta_mach:true,khai_tong:false,am_thuc:false},log(){},ui:{toast(){}},addAction(n,f){actions.set(n,f)},addTickHook(f){tick=tick||[];tick.push(f)},modify(){},addEffect(){},addRealm(){},patchContent(){},addCondition(){},setBalance(){},addItemGainHook(){}};
entry.boot(tt,mod);
let R=0.2;const ctx={run,world:{info:(k)=>k==='slot.y'?{diaDanh:{loai:'tong_mon',chinh_ma:'ma'}}:null},rngFor(){return {next(){return R}}}};
const D=()=>run.modData.vkt_ta_mach;
const jeq=(a,b,m)=>assert.equal(JSON.stringify(a),JSON.stringify(b),m);
const A=(npcId,extra={})=>({confirmed:true,scope:'s:1',year:run.nam,npcId,...extra});
const act=(n,a)=>actions.get(n)(ctx,a);
const tickYear=()=>{run.nam+=1;for(const f of tick)f(ctx,1);};
const lastJ=()=>D().journal.slice(-1)[0];
// không có cơ hội → không bắt được
assert.throws(()=>act('vkt_ta_mach_bat_giu',A('foe')),/vừa bị bạn đánh bại/);
// ghi cơ hội sau trận
for(const id of ['foe','tu','lu','nho'])act('vkt_ta_mach_co_hoi_bat',A(id));
assert.equal(D().captureChances.foe,70);
assert.throws(()=>act('vkt_ta_mach_bat_giu',A('lu')),/đạo lữ/);
assert.throws(()=>act('vkt_ta_mach_bat_giu',A('nho')),/trưởng thành/);
// bắt thành công (cảnh giới 3 vs 1 → 75%, R=0.2)
act('vkt_ta_mach_bat_giu',A('foe'));
let c=D().captives.foe;
assert.equal(c.stage,'ap_giai');assert.equal(c.faction,'chanh');assert.equal(c.core,true);assert.equal(c.gender,'nu');assert.equal(c.hatred,60);
jeq(run.npc.foe.modJob,{mod:'van_kiep_tien_tai',label:'Giam giữ Tà Mạch',until:76});
assert.equal(D().captureChances.foe,undefined,'dùng hết cơ hội');assert.equal(D().heat,6);
// Dịch ước không nhận người đang bị giữ
assert.throws(()=>act('vkt_ta_mach_ky_uoc',A('foe')),/kẻ thù|đang có việc/);
// đang áp giải: chưa tương tác
assert.throws(()=>act('vkt_ta_mach_giam_giu',A('foe',{act:'chua_thuong'})),/áp giải/);
// phe gốc tà đạo đọc từ world.info; bắt thất bại khi R cao
R=0.95;act('vkt_ta_mach_bat_giu',A('tu'));assert.equal(D().captives.tu,undefined);assert.match(lastJ().title,/bất thành/);
R=0.2;
// sang năm: áp giải → mới bắt về, gia hạn giữ người, chưa đào thoát (R=0.2 ≥ 0.165)
tickYear();c=D().captives.foe;assert.equal(c.stage,'moi_bat');assert.equal(run.npc.foe.modJob.until,77);
// tra khảo: +linh thạch, thù hận tăng, chuyển sang giam
const gold=run.nhanVat.linhThach;act('vkt_ta_mach_giam_giu',A('foe',{act:'tra_khao'}));c=D().captives.foe;
assert(run.nhanVat.linhThach>gold);assert.equal(c.stage,'giam');assert.equal(c.hatred,60-2+12);
assert.throws(()=>act('vkt_ta_mach_giam_giu',A('foe',{act:'tra_khao'})),/một lần/);
// thân mật khi chưa tự nguyện → bị từ chối, không có sự kiện
act('vkt_ta_mach_giam_giu',A('foe',{act:'xoa_dau'}));assert.match(lastJ().title,/bị từ chối/);assert.equal(D().captives.foe.lastEvent,null);
act('vkt_ta_mach_giam_giu',A('foe',{act:'chua_thuong'}));c=D().captives.foe;jeq(c.lastEvent,{kind:'chua_thuong',year:71});
assert.throws(()=>act('vkt_ta_mach_giam_giu',A('foe',{act:'dut_an'})),/hai lần/);
// chỉ số cao, thù hận thấp: xoa đầu được, nhưng còn là tù nhân thì không ôm / gối đùi (RC89), và không mất lượt
run.nam=72;Object.assign(D().captives.foe,{toCaptor:85,toCaptive:72,hatred:10,stageYear:72});
for(const k of ['om','goi_dui']){const truoc=JSON.stringify(D());assert.throws(()=>act('vkt_ta_mach_giam_giu',A('foe',{act:k})),/không còn là tù nhân/);assert.equal(JSON.stringify(D()),truoc);}
act('vkt_ta_mach_giam_giu',A('foe',{act:'xoa_dau'}));jeq(D().captives.foe.lastEvent,{kind:'xoa_dau',year:72});
assert.throws(()=>act('vkt_ta_mach_giam_giu',A('foe',{act:'doi_cho',place:'nhai'})),/không hợp lệ/);
act('vkt_ta_mach_giam_giu',A('foe',{act:'doi_cho',place:'biet_vien'}));assert.equal(D().captives.foe.place,'biet_vien');
// sang năm: đủ thân mật hai chiều, ít thù hận → tự nguyện ở lại
tickYear();c=D().captives.foe;assert.equal(c.stage,'o_lai');jeq(c.lastEvent,{kind:'tu_nguyen_o_lai',year:73});
assert.equal(D().captiveEvents.slice(-1)[0].kind,'tu_nguyen_o_lai');
assert.throws(()=>act('vkt_ta_mach_giam_giu',A('foe',{act:'doi_cho',place:'dia_lao'})),/không còn là tù nhân/,'đã tự do thì không đưa lại vào ngục');
// đã tự do mà vẫn ở lại → ôm, gối đùi được
for(const k of ['om','goi_dui']){act('vkt_ta_mach_giam_giu',A('foe',{act:k}));jeq(D().captives.foe.lastEvent,{kind:k,year:73});}
assert.throws(()=>act('vkt_ta_mach_giam_giu',A('foe',{act:'tra_khao'})),/không còn là tù nhân/);
// trả tự do
act('vkt_ta_mach_giam_giu',A('foe',{act:'tra_tu_do'}));assert.equal(D().captives.foe,undefined);assert.equal(run.npc.foe.modJob,undefined);
assert.equal(D().captiveEvents.slice(-1)[0].kind,'tra_tu_do');
// phản kích: thù hận cực cao + rủi ro
act('vkt_ta_mach_co_hoi_bat',A('xa'));R=0.1;act('vkt_ta_mach_bat_giu',A('xa'));Object.assign(D().captives.xa,{hatred:95,stage:'giam'});
R=0.0;const g2=run.nhanVat.linhThach;tickYear();
assert.equal(D().captives.xa,undefined);assert.equal(D().captiveEvents.slice(-1)[0].kind,'phan_kich');assert.equal(run.nhanVat.linhThach,g2-120);
assert.equal(run.npc.xa.modJob,undefined,'phản kích thì gỡ cờ giữ');
// đào thoát thường
act('vkt_ta_mach_co_hoi_bat',A('xa'));R=0.1;act('vkt_ta_mach_bat_giu',A('xa'));Object.assign(D().captives.xa,{hatred:40,stage:'giam'});
R=0.0;tickYear();assert.equal(D().captiveEvents.slice(-1)[0].kind,'dao_thoat');
// game tự gỡ cờ → mất dấu, NPC chết → xóa
R=0.1;act('vkt_ta_mach_co_hoi_bat',A('tu'));act('vkt_ta_mach_bat_giu',A('tu'));assert.equal(D().captives.tu.faction,'ta');
assert.throws(()=>act('vkt_ta_mach_ky_uoc',A('tu')),/đang có việc/,'người không phải kẻ thù cũng không bị lập dịch ước khi đang giữ');
delete run.npc.tu.modJob;R=0.9;tickYear();assert.equal(D().captives.tu,undefined);assert.match(lastJ().title,/Mất dấu/);
// về Chính Đạo: thả hết
act('vkt_ta_mach_co_hoi_bat',A('tu'));R=0.1;act('vkt_ta_mach_bat_giu',A('tu'));
D().lastPathYear=0;act('vkt_ta_mach_chon_duong',{confirmed:true,scope:'s:1',year:run.nam,direction:'chinh'});
jeq(D().captives,{});assert.equal(run.npc.tu.modJob,undefined);
assert.throws(()=>act('vkt_ta_mach_bat_giu',A('tu')),/Tà Mạch/);
// RC75: hồ sơ bền vững theo NPC
const H=()=>D().captiveHistory;
assert.equal(H().foe.outcome,'tra_tu_do');assert.equal(H().foe.times,1);assert.equal(H().foe.faction,'chanh');assert.equal(H().foe.peakCaptor>=75,true);
assert.equal(H().xa.times,2);assert.equal(H().xa.outcome,'dao_thoat');assert.equal(H().xa.peakHatred,93,'giữ đỉnh thù hận từ lần phản kích (95 − 2 giảm tự nhiên)');
assert.equal(H().tu.outcome,'tha_khi_doi_dao');assert.equal(H().tu.times,2);
assert.equal(H().nho,undefined,'không ghi người chưa từng bị giữ');
// save cũ không có trường mới: tick không ghi gì thêm
const old={schema:'vkt-ta-mach/1',scope:'s:1',path:'ta',heat:0,karma:0,ink:0,offers:{},contracts:{},journal:[]};
run.modData.vkt_ta_mach=JSON.parse(JSON.stringify(old));tickYear();
assert.equal(run.modData.vkt_ta_mach.captives,undefined,'save cũ không bị thêm trường khi không giam ai');
// RC73: thành viên tông môn thường cũng có phe; người không tông môn được chọn kiểu tranh
run.modData.vkt_ta_mach.path='ta';run.modData.vkt_ta_mach.lastPathYear=run.nam;
act('vkt_ta_mach_co_hoi_bat',A('mon'));R=0.1;act('vkt_ta_mach_bat_giu',A('mon'));
assert.equal(D().captives.mon.faction,'ta');assert.equal(D().captives.mon.core,false);
act('vkt_ta_mach_co_hoi_bat',A('xa'));act('vkt_ta_mach_bat_giu',A('xa'));assert.equal(D().captives.xa.faction,null);
act('vkt_ta_mach_giam_giu',A('xa',{act:'kieu_tranh',style:'ta'}));assert.equal(D().captives.xa.artFaction,'ta');
assert.throws(()=>act('vkt_ta_mach_giam_giu',A('xa',{act:'kieu_tranh',style:'x'})),/Kiểu tranh/);
// RC76: thương lượng chuộc người — tiền theo cảnh giới × chức vị, kết cục theo tình cảm hai bên
run.modData.vkt_ta_mach.path='ta';
for(const k of Object.keys(D().captives))act('vkt_ta_mach_giam_giu',A(k,{act:'tra_tu_do'}));
run.npc.chu=mk({ten:'Chân truyền Lục',gioiTinh:'nu',canhGioi:4,tieuCanhGioi:2,factionRank:'core_disciple',theLuc:'slot.x'});
act('vkt_ta_mach_co_hoi_bat',A('chu'));R=0.1;act('vkt_ta_mach_bat_giu',A('chu'));
Object.assign(D().captives.chu,{toCaptor:80,toCaptive:75,hatred:20,stage:'giam'});
let g=run.nhanVat.linhThach;act('vkt_ta_mach_giam_giu',A('chu',{act:'thuong_luong'}));
const offer=Math.round(Math.min(40000,80*25*1.2*3)/10)*10;
assert.equal(run.nhanVat.linhThach-g,Math.round(offer*0.3),'lưu luyến: chỉ nhận 30%');
assert.equal(D().captives.chu,undefined);assert.equal(run.npc.chu.modJob,undefined);
assert.equal(D().captiveHistory.chu.outcome,'chuoc');assert.equal(D().captiveHistory.chu.ending,'luu_luyen');
assert.equal(D().captiveEvents.slice(-1)[0].kind,'chuoc');
// oán hận: 120%
act('vkt_ta_mach_co_hoi_bat',A('mon'));R=0.1;act('vkt_ta_mach_bat_giu',A('mon'));
Object.assign(D().captives.mon,{hatred:80,stage:'giam'});g=run.nhanVat.linhThach;act('vkt_ta_mach_giam_giu',A('mon',{act:'thuong_luong'}));
assert.equal(D().captiveHistory.mon.ending,'oan_han');assert(run.nhanVat.linhThach-g>0);
// thả không lấy tiền: +10 thân mật, −10 thù hận trước khi xét kết cục
act('vkt_ta_mach_co_hoi_bat',A('xa'));R=0.1;act('vkt_ta_mach_bat_giu',A('xa'));
Object.assign(D().captives.xa,{toCaptor:62,toCaptive:20,hatred:30,stage:'giam'});g=run.nhanVat.linhThach;
act('vkt_ta_mach_giam_giu',A('xa',{act:'thuong_luong',goodwill:true}));
assert.equal(run.nhanVat.linhThach,g,'không lấy tiền');assert.equal(D().captiveHistory.xa.ending,'nguoi_ay_vuong_van');
// tái ngộ: chưa đủ 1 năm thì chưa gặp
assert.throws(()=>act('vkt_ta_mach_tai_ngo',A('chu')),/Vừa chia tay/);
run.nam+=1;act('vkt_ta_mach_tai_ngo',A('chu'));assert.equal(D().captiveHistory.chu.bond,'tai_ngo');
assert.throws(()=>act('vkt_ta_mach_tai_ngo',A('chu')),/ba năm/);
run.nam+=3;act('vkt_ta_mach_tai_ngo',A('chu'));assert.equal(D().captiveHistory.chu.bond,'hoa_giai');
run.nam+=3;act('vkt_ta_mach_tai_ngo',A('chu'));assert.equal(D().captiveHistory.chu.bond,'ho_dao');
assert.equal(D().reunionEvents.slice(-1)[0].scene,'ho_dao');
// oán hận: tái ngộ thù địch, không lên bậc
act('vkt_ta_mach_tai_ngo',A('mon'));assert.equal(D().captiveHistory.mon.bond,'');assert.equal(D().reunionEvents.slice(-1)[0].scene,'thu_dich');
console.log('PASS RC72–76 Tà Mạch · Giam Giữ, chuộc người, tái ngộ');
