'use strict';
// RC52: Tâm sự có lựa chọn (Dịch Ước, Ly Long), Tụ hội Dịch Ước, Giảng pháp/Sum họp Khai Tông.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const fnv=(s)=>{let x=2166136261;for(const ch of s){x^=ch.charCodeAt(0);x=Math.imul(x,16777619)>>>0;}return x;};
const load=(options)=>{
  const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date,localStorage:{getItem(){return null},setItem(){}}});
  const entry=win.tuTienMods.find(m=>m.id==='van_kiep_tien_tai')||win.tuTienMods[0];
  const actions=new Map();
  const modNpc={reserveNpc(ctx,modId,id,o){ctx.run.npc[id].modJob={mod:modId,label:o.label,until:o.until};},releaseNpc(ctx,modId,id){delete ctx.run.npc[id].modJob;}};
  const tt={core:{index:{LoiNguoiChoi:Error},'kernel/context':{LoiNguoiChoi:Error},'kernel/realms':{CANH_GIOI:[]},'character/mod_npc':modNpc,'character/tui_do':{nhanVaoTui(){},layKhoiTui(){return 0}},'familiar/pet':{currentMonth:y=>y*12}},
    content:{items:new Map(),enemies:new Map(),npc:new Map()},state(){return {run:global.__run}},game:{},mods:[]};
  const mod={options,log(){},ui:{toast(){}},addAction(n,f){actions.set(n,f)},addTickHook(){},modify(){},addEffect(){},addRealm(){},patchContent(){},addCondition(){},setBalance(){},addItemGainHook(){}};
  entry.boot(tt,mod);return actions;
};
// ---- Tà Mạch
{
  const mk=(x={})=>({ten:'Người quen',song:true,namSinh:20,haoCam:60,danhPhan:'quen_biet',...x});
  const run={nam:70,seed:'s',kiep:1,nhanVat:{tuoi:50,linhThach:5000,tuVi:0,canhGioi:2,familiars:[],tuiDo:{}},npc:{a:mk({ten:'Lâm A'}),b:mk({ten:'Lâm B'})},
    modData:{vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'s:1',path:'ta',heat:0,karma:0,ink:0,offers:{},contracts:{},journal:[]}}};
  global.__run=run;
  const actions=load({ta_mach:true,khai_tong:false,am_thuc:false});
  const h={data:()=>run.modData.vkt_ta_mach,setData:d=>{run.modData.vkt_ta_mach=d;},reserveNpc(id,o){run.npc[id].modJob={mod:'van_kiep_tien_tai',label:o.label,until:o.until};},releaseNpc(id){delete run.npc[id].modJob;},random:()=>.2};
  const ctx={run,rngFor(){return {next(){return .2}}}};
  const A=(x={})=>({confirmed:true,scope:'s:1',year:run.nam,...x});
  const ky=actions.get('vkt_ta_mach_ky_uoc'),ts=actions.get('vkt_ta_mach_tam_su'),th=actions.get('vkt_ta_mach_tu_hoi');
  assert(ts&&th,'thiếu action RC52 Tà Mạch');
  ky(ctx,A({npcId:'a'}),h);
  assert.throws(()=>th(ctx,A(),h),/ít nhất 2/);
  const topics=['que_nha','met_moi','nghi_ngo','uoc_mo','so_hai'];
  const topic=topics[fnv('a|70')%5];
  assert.throws(()=>ts(ctx,A({npcId:'a',topic:'khac',choice:'hua'}),h),/Chủ đề/);
  assert.throws(()=>ts(ctx,A({npcId:'b',topic,choice:'x'}),h),/Dịch ước/);
  assert.throws(()=>ts(ctx,A({npcId:'a',topic,choice:'x'}),h),/không hợp lệ/);
  const before=run.modData.vkt_ta_mach.contracts.a.loyalty;
  const firstChoice={que_nha:['hua',6],met_moi:['nghi',5],nghi_ngo:['that',4],uoc_mo:['khich_le',6],so_hai:['bao_ve',5]}[topic];
  ts(ctx,A({npcId:'a',topic,choice:firstChoice[0]}),h);
  assert.equal(run.modData.vkt_ta_mach.contracts.a.loyalty,Math.min(100,before+firstChoice[1]));
  assert.equal(run.modData.vkt_ta_mach.contracts.a.lastTalkYear,70);
  assert.throws(()=>ts(ctx,A({npcId:'a',topic,choice:firstChoice[0]}),h),/Năm nay/);
  // tụ hội
  ky(ctx,A({npcId:'b'}),h);
  const la=run.modData.vkt_ta_mach.contracts.a.loyalty,lb=run.modData.vkt_ta_mach.contracts.b.loyalty,gold=run.nhanVat.linhThach;
  th(ctx,A(),h);
  assert.equal(run.nhanVat.linhThach,gold-80);
  assert.equal(run.modData.vkt_ta_mach.contracts.a.loyalty,Math.min(100,la+5));
  assert.equal(run.modData.vkt_ta_mach.contracts.b.loyalty,Math.min(100,lb+5));
  run.nam=72;assert.throws(()=>th(ctx,A(),h),/3 năm/);
  run.nam=73;th(ctx,A(),h);
}
// ---- Ly Long tâm sự
{
  const own={id:'L1',kind:'thu',template:'enemy.ly_long',name:'Ly Long',realm:3};
  const run={seed:77,kiep:9,nam:100,nhanVat:{tuoi:30,familiars:[own,{id:'S',kind:'thu',template:'enemy.soi'}]},modData:{van_kiep_tien_tai:{beastTrustV1:{L1:{scope:'77|9',trust:10,history:[1]}}}},npc:{}};
  global.__run=run;
  const actions=load({ta_mach:false,khai_tong:false});
  const act=actions.get('ly_long_tam_su_rc52');assert(act,'thiếu ly_long_tam_su_rc52');
  let stored=run.modData.van_kiep_tien_tai;const h={data(){return stored},setData(v){stored=v;run.modData.van_kiep_tien_tai=v;}};
  const ctx={run,content:{enemies:new Map()},rngFor(){return {next:()=>.3}}};
  const topics=['long_dam','vay_bac','ky_uc','mua'],topic=topics[fnv('L1|100')%4];
  const first={long_dam:'that',vay_bac:'khen',ky_uc:'cung_tim',mua:'mua'}[topic];
  const A=(x={})=>({id:'L1',template:'enemy.ly_long',topic,choice:first,expectedSeed:77,expectedKiep:9,...x});
  assert.throws(()=>act(ctx,A({id:'S',template:'enemy.soi'}),h));
  assert.throws(()=>act(ctx,A({topic:'zzz'}),h),/Chủ đề/);
  act(ctx,A(),h);
  assert.equal(stored.beastTrustV1.L1.trust,13);
  assert.equal(JSON.stringify(stored.beastTrustV1.L1.history),'[1]');
  assert.throws(()=>act(ctx,A(),h),/Năm nay/);
}
// ---- Khai Tông
{
  const run={seed:'k',kiep:1,nam:200,banDo:'m',viTri:'p1',nhanVat:{ten:'X',canhGioi:3,linhThach:100},npc:{},modData:{}};
  global.__run=run;
  const actions=load({ta_mach:false,khai_tong:true});
  const ql=actions.get('quan_ly');assert(ql,'thiếu quan_ly');
  const base={level:1,map:'m',slot:'p1',place:'Núi',origin:'tu_lap',treasury:500,aura:100,food:100,materials:0,morale:50,reputation:0,people:10,buildings:{},history:[],lastCeremony:-9999,year:200};
  let data={schema:2,sect:{...base,disciples:[{id:'d1',name:'A',loyalty:75,merit:1},{id:'d2',name:'B',merit:5}]},village:{...base,households:[{id:'h1',name:'H',service14:4},{id:'h2',name:'K'}]}};
  run.modData.van_kiep_khai_tong_lap_thanh=data;
  const h={data:()=>run.modData.van_kiep_khai_tong_lap_thanh,setData:v=>{run.modData.van_kiep_khai_tong_lap_thanh=v;},reserveNpc(){},releaseNpc(){}};
  Object.defineProperty(globalThis,'KT',{get:()=>run.modData.van_kiep_khai_tong_lap_thanh,configurable:true});
  const ctx={run,rngFor(){return {next:()=>.5}}};
  ql(ctx,{kind:'sect',command:'gather52'},h);
  assert.equal(KT.sect.aura,80);
  assert.equal(JSON.stringify(KT.sect.disciples.map(d=>[d.loyalty,d.merit])),'[[83,2],[68,5]]');
  assert.throws(()=>ql(ctx,{kind:'sect',command:'gather52'},h),/10 năm/);
  ql(ctx,{kind:'village',command:'gather52'},h);
  assert.equal(KT.village.food,80);
  assert.equal(JSON.stringify(KT.village.households.map(x=>x.service14)),'[5,1]');
  assert.equal(KT.village.morale,55);
  run.nam=202;assert.throws(()=>ql(ctx,{kind:'village',command:'gather52'},h),/3 năm/);
}
console.log('PASS RC52 Tâm sự / Tụ hội / Giảng pháp');
