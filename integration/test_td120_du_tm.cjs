'use strict';
// TD120 · DU (hồ sơ Dịch Ước sau mãn ước) + TM (vấn tội, báo oán, lưỡng thanh, hợp tác). Mock, KHÔNG phải game thật.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date,localStorage:{getItem(){return null},setItem(){}}});
const entry=win.tuTienMods.find(m=>m.id==='van_kiep_tien_tai')||win.tuTienMods[0];
const modNpc={reserveNpc(ctx,modId,id,o){ctx.run.npc[id].modJob={mod:modId,label:o.label,until:o.until};},releaseNpc(ctx,modId,id){delete ctx.run.npc[id].modJob;}};
const mk=(x={})=>({ten:'Người quen',song:true,namSinh:20,haoCam:10,danhPhan:'quen_biet',gioiTinh:'nu',canhGioi:1,...x});
const run={banDo:'map',viTri:'home',noiChon:{home:{dongPhu:{}}},nam:70,seed:'s',kiep:1,nhanVat:{tuoi:50,linhThach:5000,tuVi:0,canhGioi:3,familiars:[],tuiDo:{}},factionOverlay:{'slot.x':{chinhMa:'chinh'},'slot.m':{chinhMa:'ma'}},
 npc:{xa:mk({ten:'Liễu Thanh'}),b:mk({ten:'Cũ',gioiTinh:'nam'}),c:mk({ten:'Mai'}),
   foe:mk({ten:'Bạch Tuyết Y',theLuc:'slot.x',factionRank:'core_disciple'}),tu:mk({ten:'Mặc Ảnh',gioiTinh:'nam',theLuc:'slot.m'}),ban:mk({ten:'Vân'}),hd:mk({ten:'Hộ'})},
 modData:{vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'s:1',path:'ta',heat:50,karma:0,ink:0,offers:{},contracts:{},journal:[]}}};
const actions=new Map();let tick=[];
const tt={core:{index:{LoiNguoiChoi:Error},'kernel/context':{LoiNguoiChoi:Error},'kernel/realms':{CANH_GIOI:[]},'character/mod_npc':modNpc,'character/tui_do':{layKhoiTui(){return 0},nhanVaoTui(){}}},
 content:{items:new Map(),enemies:new Map(),npc:new Map()},state(){return {run}},game:{},mods:[]};
const mod=new Proxy({options:{ta_mach:true,khai_tong:false,am_thuc:false},log(){},ui:{toast(){}},addAction(n,f){actions.set(n,f)},addTickHook(f){tick.push(f)}},{get:(t,k)=>k in t?t[k]:(()=>{})});
entry.boot(tt,mod);
let R=0.2;const ctx={run,world:{info:()=>null},rngFor(){return {next(){return R}}}};
const D=()=>run.modData.vkt_ta_mach;const jeq=(a,b,m)=>assert.equal(JSON.stringify(a),JSON.stringify(b),m);
const A=(npcId,extra={})=>({confirmed:true,scope:'s:1',year:run.nam,npcId,...extra});
const act=(n,a)=>actions.get(n)(ctx,a);
const tickYear=(k=1)=>{for(let i=0;i<k;i++){run.nam+=1;for(const f of tick)f(ctx,1);}};
const du=(id,event,choice)=>act('vkt_ta_mach_du',A(id,{event,choice}));
const P=()=>D().duProfiles;
const DUC={ve_que:'chao',tra_quan:'gui_loi',tra_quan_den:'uong_tra',that_hua:'xin_loi'};
// ── DU: lời hứa được ghi khi tâm sự (thử đủ năm để gặp chủ đề "nhớ quê")
act('vkt_ta_mach_ky_uoc',A('xa'));assert.ok(D().contracts.xa,'ký được dịch ước');act('vkt_ta_mach_ky_uoc',A('b'));D().contracts.b.loyalty=55; // b: bản cũ, không có trường promises
let promised=false;
for(let k=0;k<11&&!promised;k++){
  try{act('vkt_ta_mach_tam_su',A('xa',{topic:'que_nha',choice:'hua'}));promised=true;}catch(e){assert.match(e.message,/Chủ đề tâm sự đã đổi/);tickYear();}
}
assert.ok(promised,'gặp chủ đề nhớ quê trong 11 năm');if(promised){assert.equal(D().contracts.xa.promises.ve_que,true);assert.equal(P().xa.promises.ve_que,true);assert.equal(P().xa.outcome,'dang_uoc','hồ sơ có trước khi xóa hợp đồng');}
// ép trạng thái xác định cho phần còn lại
D().contracts.xa={...D().contracts.xa,promises:{ve_que:true,tra_quan:true},loyalty:85};
const endX=D().contracts.xa.until,endB=D().contracts.b.until;
while(run.nam<Math.max(endX,endB))tickYear();
assert.equal(D().contracts.xa,undefined,'hợp đồng biến mất đúng hạn');assert.equal(D().contracts.b,undefined);
assert.equal(P().xa.outcome,'man_han');jeq(P().xa.promises,{ve_que:true,tra_quan:true});
assert.equal(P().b.outcome,'man_han');jeq(P().b.promises,{ve_que:false,tra_quan:false},'bản cũ không có lời hứa');
assert.equal(run.npc.xa.modJob,undefined,'đã giải phóng NPC');
// năm mãn ước (hoặc sau 1 năm nếu xa hết trước): tiễn về quê
const y0=run.nam;assert.ok(y0<=P().xa.end+2);
const lt0=run.nhanVat.linhThach;du('xa','ve_que','lo_phi');assert.equal(run.nhanVat.linhThach,lt0-60);
assert.throws(()=>du('xa','ve_que','chao'),/chưa mở hoặc đã qua/,'không lặp');
assert.throws(()=>du('b','khach_khanh','thu_tu'),/chưa mở/,'trung thành thấp: không có khách khanh');
if(run.nam<P().xa.end+1)tickYear();
// thư mời trà quán + khách khanh
assert.throws(()=>du('xa','khach_khanh','nhan'),/cơ nghiệp/,'không có cơ nghiệp thì không mời khách khanh');
du('xa','tra_quan','nhan_loi');const due=P().xa.appt.due;assert.equal(due,run.nam+2);
du('xa','khach_khanh','thu_tu');assert.equal(P().xa.contact,'thu_tu');
// bỏ lỡ hẹn → thất hứa (chỉ vì có cam kết cụ thể)
while(run.nam<=due)tickYear();
assert.throws(()=>du('xa','tra_quan_den','uong_tra'),/chưa mở hoặc đã qua/,'quá hạn hẹn');
const ltA=run.nhanVat.linhThach;du('xa','that_hua','xin_loi');assert.equal(run.nhanVat.linhThach,ltA-40);
du('xa','doi_thu','canh_tranh');assert.throws(()=>du('xa','bao_tin','cuu'),/chưa mở/,'chỉ một trong hai nhánh đối thủ / báo tin');
// bản cũ b: không bao giờ thất hứa, không có sự kiện tự sinh
for(const k of ['ve_que','tra_quan','tra_quan_den','that_hua'])assert.throws(()=>du('b',k,DUC[k]),/chưa mở/,'bản cũ: không sự kiện lời hứa, không thất hứa '+k);
// giải ước sớm + qua đời: không xuất hiện trực tiếp
D().offers={};act('vkt_ta_mach_ky_uoc',A('c'));D().contracts.c.promises={tra_quan:true};D().contracts.c.loyalty=90;
act('vkt_ta_mach_giai_uoc',A('c'));assert.equal(P().c.outcome,'giai_uoc');assert.equal(P().c.promises.tra_quan,true);
tickYear();run.npc.c.song=false;assert.throws(()=>du('c','tra_quan','nhan_loi'),/qua đời/);run.npc.c.song=true;
// khách khanh có cơ nghiệp: trả công hằng năm, thiếu tiền tự xin thôi
run.modData.van_kiep_khai_tong_lap_thanh={sect:{name:'Thanh Vân Môn'}};
const ltK=run.nhanVat.linhThach;du('c','khach_khanh','nhan');assert.equal(P().c.contact,'khach_khanh');assert.equal(run.nhanVat.linhThach,ltK-60);
D().heat=10;tickYear(2);assert.equal(run.nhanVat.linhThach,ltK-180,'2 năm công');assert.equal(D().heat,6);
run.nhanVat.linhThach=10;tickYear();assert.equal(P().c.contact,'thu_tu','thiếu tiền → xin thôi, không phản bội');
delete run.modData.van_kiep_khai_tong_lap_thanh;run.nhanVat.linhThach=5000;
// ── TM
const Y=run.nam;
D().captiveHistory={
  foe:{name:'Bạch Tuyết Y',faction:'chanh',gender:'nu',core:true,times:1,firstYear:Y-5,lastYear:Y-4,outcome:'tra_tu_do',outcomeYear:Y-4,toCaptor:20,toCaptive:10,hatred:75,reunions:0,lastReunion:-999},
  tu:{name:'Mặc Ảnh',faction:'ta',gender:'nam',times:1,firstYear:Y-5,lastYear:Y-4,outcome:'phan_kich',outcomeYear:Y-4,toCaptor:30,toCaptive:20,hatred:72,reunions:0,lastReunion:-999},
  ban:{name:'Vân',faction:null,gender:'nu',times:1,firstYear:Y-5,lastYear:Y-4,outcome:'tra_tu_do',outcomeYear:Y-4,toCaptor:70,toCaptive:50,hatred:10,bond:'hoa_giai',reunions:1,lastReunion:-999},
  hd:{name:'Hộ',faction:'chanh',gender:'nu',times:1,firstYear:Y-5,lastYear:Y-4,outcome:'chuoc',ending:'luu_luyen',outcomeYear:Y-4,toCaptor:80,toCaptive:80,hatred:10,bond:'hoa_giai',reunions:2,lastReunion:-999}};
const tm=(id,branch,choice,cost=0)=>act('vkt_ta_mach_tm',A(id,{branch,choice,cost}));
const H=()=>D().captiveHistory;
assert.throws(()=>tm('foe','luong_thanh','khep_so'),/chưa mở/,'chưa giải quyết nợ thì chưa lưỡng thanh');
assert.throws(()=>tm('foe','van_toi','boi_thuong',1),/Chi phí đã đổi \(290 LT\)/,'nêu đúng chi phí trước');
const ltT=run.nhanVat.linhThach;tm('foe','van_toi','boi_thuong',290);assert.equal(run.nhanVat.linhThach,ltT-290);
assert.equal(H().foe.hatred,60);assert.equal(H().foe.tm.van_toi.c,'boi_thuong');assert.equal(H().foe.lastReunion,run.nam);
assert.throws(()=>tm('foe','bao_oan','nhan_chien'),/ba năm/,'chung mốc 3 năm');
assert.throws(()=>act('vkt_ta_mach_tai_ngo',A('foe')),/ba năm/);
// Ma Môn: báo oán → vấn tội → lưỡng thanh → khép lại
tm('tu','bao_oan','nhan_chien');assert.equal(H().tu.hatred,47);assert.match(D().journal.at(-1).text,/rừng phong.*Không ai tuyên bố thắng thua/);
assert.throws(()=>tm('tu','van_toi','lam_chung'),/ba năm/);tickYear(3);
tm('tu','van_toi','lam_chung');assert.equal(H().tu.hatred,37);tickYear(3);
tm('tu','luong_thanh','khep_so');assert.equal(H().tu.tm.closed,true);tickYear(3);
assert.throws(()=>tm('tu','bao_oan','nhan_chien'),/chưa mở/,'đã khép sổ thì không vấn tội/báo oán nữa');
// Hợp tác: tối đa 3 lần, không phải Đạo Lữ
for(let i=0;i<3;i++){tm('ban','hop_tac','cung_giu');assert.match(D().journal.at(-1).text,/không phải Đạo Lữ/);tickYear(3);}
assert.equal(H().ban.tm.hopTac,3);assert.throws(()=>tm('ban','hop_tac','cung_giu'),/chưa mở/);
assert.throws(()=>tm('ban','van_toi','lam_chung'),/chưa mở/,'không có thế lực đứng ra');
// Hộ đạo chỉ trả lợi ích một lần
D().heat=40;act('vkt_ta_mach_tai_ngo',A('hd'));assert.equal(D().reunionEvents.at(-1).scene,'ho_dao');assert.equal(D().heat,37);
tickYear(3);act('vkt_ta_mach_tai_ngo',A('hd'));assert.equal(D().heat,37,'Hộ đạo lặp không giảm truy xét nữa');
// NPC đã mất
run.npc.foe.song=false;tickYear(3);assert.throws(()=>tm('foe','bao_oan','nhan_chien'),/không còn/);
// dữ liệu cũ: lịch sử thiếu tm vẫn đọc được
assert.equal(H().ban.hoDaoPaid,false);
console.log('PASS TD120 DU + TM');
