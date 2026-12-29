'use strict';
// RC95: tà công của Tà Mạch là công pháp thật, đặt trên Kinh Mạch; save cũ được đổi thành bí tịch.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const R=path.join(__dirname,'..'),src=fs.readFileSync(path.join(R,'main.js'),'utf8'),yaml=fs.readFileSync(path.join(R,'content/items/van_kiep_tien_tai_ta_cong.yaml'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date});
const U='item.van_kiep_tien_tai_ta_u_minh_tang_tuc',H='item.van_kiep_tien_tai_ta_huyet_anh_nghich_mach',C='item.van_kiep_tien_tai_ta_cuu_u_doat_phach';
// 1) Tệp vật phẩm khớp bảng MANUALS (giá, số ô, cảnh giới) và đúng dạng công pháp đặt được.
const rows=yaml.split(/^- id: /m).slice(1),part=fs.readFileSync(path.join(__dirname,'ta_mach.js.part'),'utf8');
assert.deepEqual(rows.map(r=>r.split('\n')[0].trim()),[U,H,C]);
for(const r of rows){
  const id=r.split('\n')[0].trim(),g=k=>(new RegExp('^  '+k+': (.+)$','m').exec(r)||[])[1];
  const m=new RegExp(`item: '${id}', gia: (\\d+), cells: (\\d+), name: '([^']+)', realm: (\\d+)`).exec(part);assert(m,id);
  assert.equal(g('loai'),'cong_phap');assert.equal(g('gia'),m[1]);assert.equal(g('ten'),m[3]);assert.equal(g('canh_gioi'),m[4]);
  assert.equal((/  hinh:\n((?:  - .+\n)+)/.exec(r)[1].match(/X/g)||[]).length,Number(m[2]));
  assert.match(r,/- vo_sac/);assert.match(r,/linh_luc:/);
}
const boot=(ta,bag={},manh=[],nam=70)=>{
  const run={nam,seed:'s',kiep:1,npc:{},nhanVat:{tuoi:50,linhThach:10000,canhGioi:3,tuiDo:{...bag},familiars:[],kinhMach:{manh:manh.map(item=>({item}))}},
    modData:{vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'s:1',path:'ta',heat:0,karma:0,ink:12,offers:{},contracts:{},journal:[],...ta}}};
  const actions=new Map(),ticks=[],mods=[];
  const items=new Map([U,H,C].map(id=>[id,{id}]));
  const tt={core:{index:{LoiNguoiChoi:Error,giveItem(ctx,id,n=1){const b=ctx.run.nhanVat.tuiDo;b[id]=(b[id]||0)+n;}},'kernel/context':{LoiNguoiChoi:Error},'kernel/realms':{CANH_GIOI:[]},'character/mod_npc':{reserveNpc(){},releaseNpc(){}}},
    content:{items,enemies:new Map(),npc:new Map()},state(){return {run}},game:{},mods:[]};
  const mod={options:{ta_mach:true,khai_tong:false,am_thuc:false},log(){},ui:{toast(){}},addAction(n,f){actions.set(n,f)},addTickHook(f){ticks.push(f)},
    modify(n,f){mods.push([n,f])},addEffect(){},patchContent(){},addCondition(){},setBalance(){},addItemGainHook(){}};
  win.tuTienMods[0].boot(tt,mod);
  const ctx={run,content:tt.content,rngFor(){return {next(){return .5}}}};
  const learn=technique=>actions.get('vkt_ta_mach_luyen_cong')(ctx,{confirmed:true,scope:'s:1',year:Math.floor(run.nam),technique});
  const h={data:()=>run.modData.van_kiep_tien_tai||{},setData(){}};
  const chain=(n,arg)=>mods.filter(x=>x[0]===n).reduce((value,[,f])=>f({...arg,value},h),arg.value);
  return {run,ctx,learn,ticks,d:()=>run.modData.vkt_ta_mach,dmg:()=>chain('damage',{attacker:{ma:'ta'},value:100}),brk:()=>chain('breakthroughChance',{realm:4,value:.5})};
};
const near=(a,b)=>assert(Math.abs(a-b)<1e-9,a+' ≠ '+b);
// 2) Nhận bí tịch: trả tiền, vào túi, chưa đặt thì chưa có tác dụng.
{const g=boot({});g.learn('u_minh');
 assert.equal(g.run.nhanVat.tuiDo[U],1);assert.equal(g.run.nhanVat.linhThach,9780);assert.equal(g.d().heat,8);assert.equal(g.d().tomes.u_minh,70);assert.equal(g.d().technique,'');
 near(g.dmg(),100);near(g.brk(),.5);
 assert.throws(()=>g.learn('u_minh'),/trong túi/);assert.throws(()=>g.learn('cuu_u'),/ba năm/);
 g.run.nhanVat.kinhMach.manh=[{item:U}];delete g.run.nhanVat.tuiDo[U];near(g.dmg(),104);near(g.brk(),.485);
 assert.throws(()=>g.learn('u_minh'),/Kinh Mạch/);
 // mất sách: chép lại giá ×1,5 giá vật phẩm, không thêm nghiệp
 g.run.nhanVat.kinhMach.manh=[];g.run.nam=74;const {heat,karma}=g.d();g.learn('u_minh');
 assert.equal(g.run.nhanVat.linhThach,9780-570);assert.equal(g.d().heat,heat);assert.equal(g.d().karma,karma);}
// 3) Đặt cả ba: chỉ tính môn nặng nhất; không ở Tà Mạch thì không tính; biến thể ~mã vẫn nhận ra.
{const g=boot({},{},[U,H,C]);near(g.dmg(),112);near(g.brk(),.44);g.d().path='chinh';near(g.dmg(),100);near(g.brk(),.5);}
{const g=boot({},{},[H+'~abc']);near(g.dmg(),108);}
// 4) Save cũ: môn đã tu ở bảng còn tác dụng tới khi đổi thành bí tịch, đổi đúng một lần, không tính tiền.
{const g=boot({technique:'huyet_anh',lastManualYear:69});near(g.dmg(),108);
 g.run.nam=71;for(const t of g.ticks)t(g.ctx,1,{data:()=>g.d(),setData(){},random:()=>.5,releaseNpc(){},reserveNpc(){}});
 assert.equal(g.run.nhanVat.tuiDo[H],1);assert.equal(g.d().technique,'');assert.equal(g.run.nhanVat.linhThach,10000);near(g.dmg(),100);
 g.run.nam=72;for(const t of g.ticks)t(g.ctx,1,{data:()=>g.d(),setData(){},random:()=>.5,releaseNpc(){},reserveNpc(){}});assert.equal(g.run.nhanVat.tuiDo[H],1);}
{const g=boot({technique:'cuu_u',lastManualYear:70});g.learn('cuu_u');assert.equal(g.run.nhanVat.tuiDo[C],1);assert.equal(g.run.nhanVat.linhThach,10000);}
// 5) Điều kiện
{const g=boot({ink:1});assert.throws(()=>g.learn('huyet_anh'),/Ma Ấn/);g.run.nhanVat.canhGioi=0;assert.throws(()=>g.learn('u_minh'),/Cảnh giới/);g.d().path='chinh';assert.throws(()=>g.learn('u_minh'),/Tà Mạch/);assert.throws(()=>g.learn('constructor'),/không tồn tại/);}
console.log('PASS RC95 tà công trên Kinh Mạch');
