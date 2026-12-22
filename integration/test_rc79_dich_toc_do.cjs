'use strict';
// RC79: câu ghép của DU/TM/DH/NT/KT dịch sạch sang EN/ZH; sổ tranh một nguồn URL; hôn yến không nhận lễ cưới kiếp khác; nhịp năm đủ nhanh. Mock.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const load=(lang)=>{const w={};vm.runInNewContext(src,{window:w,document:{documentElement:{lang},body:null},console,Map,Set,Date,setTimeout,queueMicrotask,location:{search:''},URLSearchParams,localStorage:{getItem(){return null},setItem(){},removeItem(){}}});w.vktI18n?.start?.();return w;};
const VI=/[ăâđêôơưĂÂĐÊÔƠƯ\u1EA0-\u1EF9]/;
const S=['Hội trù nghệ năm năm một lần (lần tới năm 77).','Cần 3 phần linh thiện trong túi.','Cần 4 phần linh thiện trong túi, trong đó ít nhất 1 món phẩm 3+.',
 'Khẩu vị: Ngọt (món hợp ý ×1,5 trong trần năm) · món đầu tiên: Cháo Linh Túc (năm 69) · đã mời 2 bữa',
 'Lam A dùng Cháo Linh Túc, hảo cảm 10 → 21 (năm nay 11/15). Khẩu vị của Lam A: Thanh đạm. Món hợp ý, hiệu quả gấp rưỡi, không vượt trần.',
 'Lam A dùng Cháo Linh Túc, hảo cảm 10 → 21 (năm nay 11/15). Hôm sau, Lam A gửi hộp đáp lễ kèm một nhành hoa: Linh Túc Mễ ×2.',
 'Gia yến: Mâm cơm gia đình quây quần bên bếp lửa, ánh đèn ấm. Ai cũng gắp cho người bên cạnh trước. Dùng Cháo Linh Túc, Cháo Linh Túc. 2 người nhà cùng dự.',
 'Chưa có vụ việc. Vụ mới mở mỗi 3 năm (sớm nhất năm 210).','Năm 203: Nghị sự · Kho hàng sắp cạn: trưởng lão tự quyết "Thắt lưng buộc bụng".',
 'Hạn chót: hết năm 205. Nếu bỏ lỡ, trưởng lão tự chọn: "Thắt lưng buộc bụng".','Ngân khố −60, Vật liệu +40, Thương Đạo +6, Bảo Thủ -2 · Thiếu ngân khố (cần 60, có 20).',
 'Bảo Thủ (ổn định) 60 · Khai Phái (mở cõi) 40','Lam A · đã cử hành Đại hôn (Biển hoa) năm 70.','Kỷ niệm 100 năm · Lam A','Có 2 mốc kỷ niệm đang chờ (bạn đã bế quan qua nhiều mốc).',
 'Báo oán · Lam A áo đen chặn đường ở rừng phong, đặt chiến thư xuống phiến đá.',
 'Lam A áo đen chặn đường ở rừng phong, đặt chiến thư xuống phiến đá. Hai người giao thủ đến khi trời tối. Không ai tuyên bố thắng thua; điều cần nói đã nói bằng kiếm.',
 'Bạn dúi vào tay Lam A một túi lộ phí. Người ấy cúi đầu thật sâu rồi mới bước qua cổng làng. (−60 linh thạch)',
 'Tặng lộ phí · 60 LT','Lam A · Mãn ước năm 89 · trung thành lúc chia tay 85 · hứa cho về quê, khích lệ mở trà quán · giữ thư từ'];
for(const lang of ['en','zh']){const w=load(lang);const bad=S.map(s=>[s,w.vktI18n.tx(s)]).filter(([,g])=>VI.test(g));assert.deepEqual(bad,[],lang);}
// sổ tranh: đủ 112, không chép URL hai lần
const w=load('vi');
const urls=[...src.matchAll(/'([a-z0-9_]+\.webp)':'https:/g)].map(m=>m[1]);assert.equal(new Set(urls).size,urls.length,'mỗi ảnh một URL');
// nhịp năm: 600 NPC, đủ hồ sơ, 200 lần qua năm
const ticks=[],actions=new Map(),npc={},du={},hist={};
for(let i=0;i<600;i++)npc['n'+i]={ten:'N'+i,song:true,namSinh:20,haoCam:20,danhPhan:i<20?'dao_lu':'quen_biet',gioiTinh:i%2?'nam':'nu'};
for(let i=0;i<24;i++)du['n'+i]={name:'N'+i,outcome:'man_han',end:90,loyalty:85,promises:{ve_que:true},events:{},contact:i<8?'khach_khanh':'thu_tu',kkPaid:100,touched:90};
for(let i=0;i<40;i++)hist['n'+(100+i)]={name:'x',outcome:'tra_tu_do',outcomeYear:90,lastYear:90,hatred:50};
const run={seed:'s',kiep:1,nam:100,banDo:'m',viTri:'p',noiChon:{p:{dongPhu:{}}},nhanVat:{ten:'X',canhGioi:3,linhThach:1e7,tuiDo:{},familiars:[]},npc,modData:{
 vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'s:1',path:'ta',heat:0,karma:0,ink:0,offers:{},contracts:{},journal:[],duProfiles:du,captiveHistory:hist},
 van_kiep_khai_tong_lap_thanh:{schema:2,sect:{level:1,map:'m',slot:'p',origin:'dong_phu',name:'T',treasury:500,aura:1,food:0,materials:50,morale:50,defense:30,reputation:50,people:30,buildings:{},history:[],year:100}},
 van_kiep_tien_tai:{tienDuyenLeHoiV1:{scope:'s|0',wed:{n1:{year:100,style:'ma_mon'}}}}}};
const D='item.van_kiep_tien_tai_am_thuc_';run.nhanVat.tuiDo[D+'duoc_huong_duong']=9;
const tt={core:{index:{LoiNguoiChoi:Error,setAffinity(){}},'kernel/context':{LoiNguoiChoi:Error,baoNguoiChoi(){}},'character/tui_do':{layKhoiTui:()=>1,nhanVaoTui(){}}},content:{items:new Map(),enemies:new Map(),npc:new Map()},state:()=>({run}),game:{},on(){},mods:[]};
const mod=new Proxy({options:{ta_mach:true,khai_tong:true,am_thuc:true},ui:{toast(){}},log(){},addAction(k,f){actions.set(k,f)},addTickHook(f){ticks.push(f)}},{get:(t,k)=>k in t?t[k]:(()=>{})});
w.tuTienMods.find(m=>m.id==='van_kiep_tien_tai').boot(tt,mod);
const mk={setData(id){return v=>{run.modData[id]=v;}}};
const ctx={run,content:tt.content,rngFor:()=>({next:()=>0.5})};
const h={data:()=>run.modData.van_kiep_tien_tai,setData:v=>{run.modData.van_kiep_tien_tai=v;},random:()=>0.5,reserveNpc(){},releaseNpc(){}};
assert.throws(()=>actions.get('nt120_yen')(ctx,{kind:'hon'},h),/năm cưới/,'lễ cưới của kiếp khác không mở được hôn yến');
let worst=0;const t0=performance.now();
for(let i=0;i<200;i++){run.nam++;const a=performance.now();for(const f of ticks)f(ctx,1,h);worst=Math.max(worst,performance.now()-a);}
const avg=(performance.now()-t0)/200;
assert.equal(run.modData.vkt_ta_mach.duProfiles.n0.contact,'khach_khanh');assert.ok(run.modData.van_kiep_khai_tong_lap_thanh.sect.council120.history.length>0,'nghị sự có chạy');
assert.ok(avg<20,'nhịp năm trung bình '+avg);
console.log('PASS RC79 dịch câu ghép EN/ZH, một nguồn URL, nhịp năm '+avg.toFixed(2)+' ms (chậm nhất '+worst.toFixed(1)+' ms, 600 NPC)');
