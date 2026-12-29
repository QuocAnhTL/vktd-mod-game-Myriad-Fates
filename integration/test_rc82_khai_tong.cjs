'use strict';
// RC82: Khai Tông bỏ phần trùng bảng quản trị của game, chia thẻ, chỉ vẽ khi kiếp đổi. Giả lập, KHÔNG phải game thật.
const assert=require('assert/strict'),fs=require('fs'),path=require('path');
const {make,saves}=require('./khung_gia_lap.cjs');process.on('unhandledRejection',()=>{});
const ID='van_kiep_khai_tong_lap_thanh',TAB=['tong_quan','kien_thiet','nhan_su','san_nghiep','nghi_su'],sleep=ms=>new Promise(r=>setTimeout(r,ms));
function world(bound,edit){
  const run=saves.day();run.viTri='p';run.banDo='m';
  const b={map:'m',slot:'p',place:'Núi',origin:'dong_phu',treasury:9000,aura:900,food:900,materials:900,morale:70,defense:60,reputation:400,people:120,history:[],lastCeremony:-9999,year:200,founded:150,level:3};
  const D=[0,1,2].map(i=>({id:'d'+i,name:'Đệ '+i,root:'Kim',grade:'Ưu tú',since:180,rank:'noi',merit:3,loyalty:80,heart:60,grit:60}));
  run.modData[ID]={schema:2,sect:{...b,kind:'sect',...(bound?{origin:'the_luc',nativeKey:'tong.x',nativeKind:'sect'}:{}),name:'Thanh Vân',policy:'tu_luyen',buildings:{giang_duong:1},disciples:D},village:{...b,kind:'village',name:'Thanh Hà',policy:'on_dinh',buildings:{dan_cu:1}}};
  if(bound)run.admin={'tong.x':{role:'head',kind:'sect'}};
  edit?.(run.modData[ID],run);
  const e=make(run);let hud={adminOpen:null,adminTab:null,panels:{},moHopPhu(){}},n={admin:0,dip:0};
  e.tt.core['world/faction']={factionHome:()=>'p'};
  e.tt.hud={getState:()=>hud,setState:v=>{hud={...hud,...v};},subscribe:()=>()=>{}};
  Object.assign(e.tt.game,{adminView:w=>{n.admin++;return w==='sect'&&e.state.run?.admin?{key:'tong.x',kind:'sect',role:'head',name:'Thanh Vân Tông',tierName:'Tông môn',seat:'Tông Chủ',council:{open:0},treasury:{stones:5000,net:20,purse:1000}}:undefined;},diplomacyView(){n.dip++;},adminSendErrand(){}});
  const el=e.w.document.createElement('div');e.w.document.body.append(el);e.panels.get('lanh_dia').mount(el);
  const btn=t=>[...el.querySelectorAll('button')].find(b=>b.textContent.replace(/ ●\d+$/,'')===t);
  const tab=t=>{{const x=el.querySelector(`[data-vkt-kt-tab="${t}"]`);(x.querySelector('button')||x).click();}return [...el.querySelectorAll('h3')].map(h=>h.textContent);};
  const all=()=>{const H=new Set(),B=new Set();for(const t of TAB){for(const h of tab(t))H.add(h);for(const b of el.querySelectorAll('button'))B.add(b.textContent.replace(/ ●\d+$/,''));}return {H,B};};
  return {e,el,btn,tab,all,n,hud:()=>hud};
}
const DUP=['Quản sự · NPC thật','Trưởng lão chuyên môn · NPC thật','Phân công nhân lực','Hội đồng nội vụ','Thăm dò tài nguyên','Dự án phát triển 5 năm','Biến cố quản trị'];
const KEEP=['Ngân khố','Định hướng','Xây dựng công trình','Thăng cấp cơ nghiệp','Đại hội khảo nghiệm tư chất','Sổ đệ tử và chức vụ nội bộ','Bảo khố · nhiệm vụ tìm đồ','Thương hội và chuyển vận','Điền viên thư nhàn','Trang viên linh thú cảnh','Nghị sự nội bộ · năm phe'];
(async()=>{
  { // tự lập: không mất mục nào
    const w=world(false);w.btn('Tông → Thánh địa').click();const {H,B}=w.all();
    for(const x of [...DUP,...KEEP])assert(H.has(x),'tự lập thiếu: '+x);
    for(const x of ['Ban hành','Khởi công','Thăm dò (35 LT + 15 vật liệu)','Giao việc','Lưu danh'])assert(B.has(x),'tự lập thiếu nút: '+x);
    w.btn('Thôn → Tiên thành').click();const v=w.all().H;for(const x of ['Hộ dân xin định cư','Chức vụ nội bộ của hộ dân',...DUP])assert(v.has(x),'thôn thiếu: '+x);
    assert.equal(w.e.bad.length,0);
  }
  { // đã là Tông chủ thật: phần trùng biến mất, phần riêng còn đủ, bốn nút mở đúng thẻ của game
    const w=world(true);w.btn('Tông → Thánh địa').click();const {H,B}=w.all();
    for(const x of DUP)assert(!H.has(x),'còn trùng: '+x);for(const x of KEEP)assert(H.has(x),'mất phần riêng: '+x);
    for(const x of ['Bổ nhiệm (280 LT; tái -30%)','Bổ nhiệm (8 năm)','Ban hành','Khởi công','Giao việc','Tuyên chiến','Nộp linh thạch'])assert(!B.has(x),'còn nút trùng: '+x);
    for(const [text,id] of [['Kho','treasury'],['Nhân sự','people'],['Ngoại giao · chinh phạt','diplomacy'],['Nghị sự','council']]){w.btn(text).click();assert.deepEqual([w.hud().adminOpen,w.hud().adminTab],['sect',id]);}
    assert.equal(w.n.dip,0,'không dựng bảng ngoại giao của game');
  }
  { // việc cũ đang chạy vẫn thấy và kết thúc được, nhưng không mở việc mới
    const w=world(true,(d,run)=>{const s=d.sect;run.npc.q={ten:'Quản Q',song:true,modJob:{mod:ID,until:205}};s.official={id:'q',since:199,until:205};s.offices={truyen_cong:{id:'q',until:205}};s.council={id:'zz',until:203};s.project={id:'zz',progress:1};s.incidentsEnabled=true;s.workPlan='zz';s.resourcePoint={id:'zz',remaining:2};});
    w.btn('Tông → Thánh địa').click();const {H,B}=w.all();
    for(const x of ['Quản sự · NPC thật','Phân công nhân lực','Hội đồng nội vụ','Thăm dò tài nguyên','Dự án phát triển 5 năm','Biến cố quản trị'])assert(H.has(x),'giấu mất việc đang chạy: '+x);
    assert(B.has('Bãi nhiệm')&&B.has('Tắt biến cố')&&!B.has('Ban hành')&&!B.has('Khởi công')&&!B.has('Bổ nhiệm (280 LT; tái -30%)'));
    w.tab('nhan_su');w.btn('Bãi nhiệm').click();await sleep(5);assert(!w.e.state.run.modData[ID].sect.official?.id,'nút Bãi nhiệm không bãi được: '+w.e.toasts+JSON.stringify(w.e.state.run.modData[ID].sect.official));
    assert.equal(w.e.bad.length,0);
  }
  { // mất quyền: quay lại hiện đủ để không kẹt
    const w=world(true,(d,run)=>{delete run.admin;});w.btn('Tông → Thánh địa').click();assert(w.all().H.has('Hội đồng nội vụ'));
  }
  { // chưa lập: Tông chủ thật chỉ thấy Kế thừa; người thường vẫn khai tông được
    const a=world(true,d=>{delete d.sect;});a.btn('Tông → Thánh địa').click();assert(a.btn('Kế thừa nội vụ có sẵn')&&!a.btn('Khai tông từ động phủ'));
    const b=world(false,d=>{delete d.sect;});b.btn('Tông → Thánh địa').click();assert(b.btn('Khai tông từ động phủ')&&!b.btn('Kế thừa nội vụ có sẵn'));
  }
  { // việc chờ: đếm ở thẻ, dẫn tới đúng thẻ; mở thẳng từ Điện Nghị Sự
    const w=world(false,d=>{d.sect.gardenTask={id:'zz',status:'ready',progress:1};d.sect.trial={started:199,round:0,candidates:[],accepted:[]};});
    assert.match([...w.el.querySelectorAll('button')].find(b=>b.textContent.startsWith('Tông →')).textContent,/●\d/);
    w.btn('Tông → Thánh địa').click();assert.match(w.el.querySelector('[data-vkt-kt-tab="san_nghiep"]').textContent,/●1/);
    w.tab('tong_quan');const go=[...w.el.querySelectorAll('button')].filter(b=>b.textContent==='Tới xử lý');assert(go.length>=2);go[0].click();
    assert.equal(w.el.querySelector('[data-vkt-kt-tab="nhan_su"]').getAttribute('aria-selected'),'true');
    w.e.w.vktKhaiTong.focus('sect','nghi_su');const x=w.e.w.document.createElement('div');w.e.w.document.body.append(x);w.e.panels.get('lanh_dia').mount(x);
    assert(x.querySelector('[data-vkt-kt="council"]'),'mở thẳng thẻ Nghị sự');
  }
  { // không vẽ lại khi kiếp không đổi; đổi thì vẽ đúng một lần
    const w=world(true);w.e.notify();
    // Nhịp đầu của RC84 chạy sau 250 ms và thay chính run. Đợi nhịp đó cùng lần vẽ của nó
    // trước khi đo các thông báo chỉ đổi vỏ state. Không bỏ qua thay đổi run trong khoảng đo.
    const firstBeat=()=>w.e.calls.some(c=>c[0]==='action'&&c[1]==='vkt_nhip_nam');
    for(let i=0;i<100&&!firstBeat();i++)await sleep(20);
    assert(firstBeat(),'thiếu nhịp năm đầu');await sleep(60);
    const stableRun=w.e.state.run;
    let paints=0;new w.e.w.MutationObserver(()=>paints++).observe(w.el,{childList:true});
    w.n.admin=0;for(let i=0;i<6;i++){w.e.prev=w.e.state;w.e.state={...w.e.state};w.e.notify();await sleep(20);}
    assert.equal(w.e.state.run,stableRun);assert.equal(paints,0);assert.equal(w.n.admin,0);
    w.e.prev=w.e.state;w.e.state={...w.e.state,run:{...w.e.state.run,nam:201}};w.e.notify();w.e.notify();await sleep(40);
    assert.equal(paints,1);assert(w.n.admin<=2,'mỗi kiếp chỉ đọc mỗi bên một lần: '+w.n.admin);
  }
  const src=fs.readFileSync(path.join(__dirname,'khai_tong.js.part'),'utf8');
  for(const x of ['adminDeclareWar','adminWarSpoils','diplomacyView','adminDeposit'])assert(!src.includes(x),'Khai Tông còn chép giao diện game: '+x);
  console.log('PASS RC82 Khai Tông: bỏ trùng, chia thẻ, việc đang chạy không bị giấu');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
