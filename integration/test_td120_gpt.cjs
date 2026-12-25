// node integration/test_td120_gpt.cjs [path/to/main.js]   (Node 18+)
const fs=require('node:fs'), assert=require('node:assert/strict'),vm=require('node:vm');
const js=fs.readFileSync(process.argv[2]||'main.js','utf8');
const box={window:{},console,setTimeout,clearTimeout};
vm.runInNewContext(js,box);
const mod=box.window.tuTienMods.find(x=>x.id==='van_kiep_tien_tai'), actions={},ticks=[];
const env={core:{'familiar/pet':{currentMonth:y=>Math.floor(y*12)}},on(){},state(){},game:{}};
const hook=new Proxy({options:{ta_mach:false,khai_tong:false,am_thuc:false,benh_kieu_bua:false /* RC85: đo riêng nhịp chấp niệm, Tình Phù có kiểm thử riêng */},addAction:(k,v)=>{actions[k]=v},addTickHook:v=>ticks.push(v)},{get:(t,k)=>t[k]||(()=>{})});
mod.boot(env,hook);
let d={},run,ctx;
const h={data:()=>d,setData:x=>{d=JSON.parse(JSON.stringify(x));run.modData[mod.id]=d},random:()=>0};
const reset=()=>{run={seed:'t',kiep:2,nam:100,nhanVat:{tuoi:30},viTri:'x',noiChon:{x:{dongPhu:{}}},npc:{a:{namSinh:60,song:true,danhPhan:'dao_lu',ten:'A',gioiTinh:'nu'},b:{namSinh:70,song:true,danhPhan:'dao_lu',ten:'B',gioiTinh:'nam'}},modData:{}};ctx={run};h.setData({keep:7})};
const act=(key,args)=>actions[key](ctx,args,h);
const go=(kind,opts={})=>act('td120_event',{scope:'t|2',year:run.nam,slot:'x',kind,...opts});
const festival=(npcId,choice)=>act('le_hoi_rc77',{npcId,choice,fest:'nguyen_tieu'});
const setupBK=(v,extra={})=>h.setData({...d,benhKieuV1:{scope:'t|2',npcs:{a:{variant:v,since:100,trust:75,obsession:10,careYear:-99999,careCount:0,...extra}}}});
const npc=()=>d.benhKieuV1.npcs.a;
const tick=years=>{run.nam+=years;ticks[0](ctx,years,h)};
reset();assert.throws(()=>go('visit',{i:0,id:'a'}));go('invite',{id:'a'});assert.throws(()=>go('invite',{id:'b'}));
for(let i=0;i<8;i++){
 go('visit',{i,id:'a'});assert.equal(d.td120V1.history.at(-1).i,i);
 assert.throws(()=>go('visit',{i,id:'a'}));run.nam++;
}
assert.equal(d.keep,7);assert.equal(d.td120V1.history.length,8);
run.tran={};assert.throws(()=>go('visit',{id:'a',i:1}));delete run.tran;
run.kiep++;assert.throws(()=>go('visit',{i:1,id:'a'}));run.kiep--;
run.npc.a.song=false;assert.throws(()=>go('visit',{id:'a',i:2}));run.npc.a.song=true;
go('leave',{id:'a'});assert.equal(d.td120V1.home,null);
run.npc.a.namSinh=run.nam-17;assert.throws(()=>go('invite',{id:'a'}));
console.log('OK DP · rooms, duplicate, battle, life, death, age, leave');
for(const [k,v] of ['si_tinh','ghen_tuong','kiem_soat','tu_huy'].entries()){
 reset();setupBK(v);assert.throws(()=>go('chapter',{id:'a',i:9+4*k}));
 for(let j=0;j<4;j++){
  go('chapter',{id:'a',i:8+k*4+j});assert.equal(npc().chapter,j+1);assert.equal(npc().careCount,1);
  assert.throws(()=>go('chapter',{id:'a',i:9+k*4+j}));tick(1);
 }
 assert.equal(npc().obsession,10);assert.equal(d.td120V1.history.length,4)
}
reset();setupBK('si_tinh',{obsession:45,chapter:3});assert.throws(()=>go('chapter',{id:'a',i:11}));
reset();setupBK('tu_huy',{obsession:100,maxYears:1});act('benh_kieu_tuong_tac_rc76',{act:'xoa_diu',npcId:'a'});assert.equal(npc().maxYears,0);
act('benh_kieu_tuong_tac_rc76',{act:'o_ben',npcId:'a'});assert.throws(()=>go('chapter',{id:'a',i:20}));
for(const n of [1,2,3,5,10,15,1000]){
 reset();setupBK('ghen_tuong',{obsession:50});tick(n);const x=npc();
 reset();setupBK('ghen_tuong',{obsession:50});for(let j=0;j<n&&!npc().ended;j++)tick(1);
 assert.equal(npc().obsession,x.obsession);
 // RC84: nhảy dài (bế quan, nhịp 5 năm của game) không được bỏ đi khi chưa từng cảnh báo; còn đủ hai năm để gặp lại
 assert(!x.ended,'nhảy '+n+' năm: bỏ đi không báo trước');assert.equal(x.maxYears,0);
 if(n>=15){assert.equal(npc().ended,'chia_ly');assert.equal(x.lastScene.act,'ap_luc');
  reset();setupBK('ghen_tuong',{obsession:50});tick(n);tick(1);assert(!npc().ended);tick(1);assert.equal(npc().ended,'chia_ly');}
}
reset();setupBK('ghen_tuong',{obsession:95});tick(1);assert.equal(npc().maxYears,1);tick(0);assert.equal(npc().maxYears,1);tick(1);assert.equal(npc().ended,'chia_ly');
console.log('OK BK · 16 chapters, thresholds, meetings, yearly vs long jumps, legacy save');
reset();setupBK('ghen_tuong',{obsession:100,maxYears:1});festival('b','tu_choi');assert.throws(()=>festival('b','nhan'));festival('a','nhan');assert.equal(npc().maxYears,0);assert.equal(npc().obsession,97);assert.throws(()=>festival('b','nhan'));
reset();h.setData({tienDuyenLeHoiV1:{scope:'t|2',fest:{'100|nguyen_tieu':{npc:'b',choice:'tu_choi'}}}});festival('a','nhan');assert.equal(d.tienDuyenLeHoiV1.fest['100|nguyen_tieu'].npc,'a');
console.log('OK festival · decline A, accept B, old refusal, one reward');
for(const g of ['nam','nu'])for(const last of [28,29]){
 reset();const dream=()=>act('tien_kiep_rc77',{theme:'co_nhan_tai_ngo',gender:g});
 assert.throws(()=>go('dream',{g,i:24}));dream();assert.throws(()=>go('dream',{g,i:24}));
 for(const i of [24,25,26,27,last]){run.nam++;go('dream',{g,i});assert.throws(dream);assert.throws(()=>go('dream',{g,i}));}
 run.nam++;assert.throws(()=>go('dream',{g,i:last===28?29:28}));assert.equal(d.td120V1.history.length,5);
}
console.log('OK LH · male/female, endings and annual limit shared with RC77');
// Simplified DOM, only the events used by these panels. No calls to a live server.
class E{
 constructor(tag){this.tag=tag;this.style={};this.dataset={};this.childNodes=[];this.textContent='';this.value=''}
 replaceChildren(...xs){this.childNodes=xs}
 append(...xs){this.childNodes.push(...xs);if(this.tag==='select'&&this.childNodes.length===1)this.value=xs[0].value}
 setAttribute(k,v){this[k]=v}
 addEventListener(k,v){this['on'+k]=v}
 *nodes(){yield this;for(const c of this.childNodes)if(c instanceof E)yield* c.nodes()}
}
reset();setupBK('si_tinh');h.setData({...d,tienDuyenLeHoiV1:{scope:'t|2',past:{year:99,seen:{di_vat_tinh_thuc:{year:99,gender:'nu'}}}}});
const dom={window:{},console,document:{createElement:t=>new E(t)},setTimeout,clearTimeout};
vm.runInNewContext(js.replace('  // TD120 END','  window.__testUI=[td120Mount,vktMountLeHoi];'),dom);
const el=new E('section');
env.state=()=>({run});env.game.modAction=(id,k,a)=>act(k,a);
const find=(tag,t)=>[...el.nodes()].find(x=>x.tag===tag&&x.textContent.includes(t));
const click=t=>{const b=find('button',t);assert(b&&!b.disabled,t);return b.onclick()};
(async()=>{ 
dom.window.__testUI[0](el,env);
await click('Đêm');await click('Thư phòng');await click('Hẹn cùng chung sống');await click('Cùng sinh hoạt');assert(find('div','Hộp thư'));
await click('Bệnh Kiều');await click('Chương 1');assert(find('div','bấc đèn'));
await click('Duyên mộng');await click('Vào mộng');assert(find('div','tiếng sáo'));
console.log('OK DOM mock · 3 tabs, room, companion, chapter, dream');
// Keep each instruction and empty-state message on its own line in the panel.
reset();
run.viTri='away';
dom.window.__testUI[0](el,env);
const separate=(a,b)=>{
 const items=el.childNodes[0].childNodes;
 const i=items.findIndex(x=>x.tag==='div' && x.textContent.includes(a));
 assert(i>=0 && items[i+1]?.tag==='div' && items[i+1].textContent.includes(b),a);
};
separate('Đang xem cảnh','Một kỷ niệm');
await click('Bệnh Kiều');
separate('Mỗi chương','Chưa có nhân duyên');
await click('Duyên mộng');
separate('Mở đầu','Chưa có giấc mộng');
console.log('OK DOM mock · three empty states have separate instructions');
reset();
dom.window.__testUI[1](el,env,{});
const style=()=>[...el.nodes()].find(x=>x.dataset.vktWedStyle==='a');
style().value='ma_mon';style().onchange();await click('Cử hành Đại hôn');assert.equal(style().value,'ma_mon');await click('Xác nhận cử hành');assert.equal(d.tienDuyenLeHoiV1.wed.a.style,'ma_mon');
console.log('OK DOM mock · wedding style retained');
})().catch(e=>{console.error(e);process.exitCode=1});
