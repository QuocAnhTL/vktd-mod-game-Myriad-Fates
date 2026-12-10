'use strict';
// RC42: Tà Mạch phải nhận NPC do Tiên Duyên tạo (byMod = gói mẹ) và cờ giữ việc phải mang ID gói mẹ,
// vì game chỉ coi cờ hiệu lực khi mod ghi trong cờ đang chạy (isModActive). Cờ cũ (ID mod con) vẫn gỡ được.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date});
const entry=win.tuTienMods[0];
const ACTIVE=new Set(['van_kiep_tien_tai']);               // mod thật đang chạy
const jobActive=(run,n)=>!!n.modJob&&n.song!==false&&(n.modJob.until==null||run.nam<=n.modJob.until)&&ACTIVE.has(n.modJob.mod);
const modNpc={ // mô phỏng core/character/mod_npc theo d.ts của game 0.3.1
 reserveNpc(ctx,modId,id,o){const n=ctx.run.npc[id];if(!n||n.song===false)throw Error('chết');
  if(n.modJob&&n.modJob.mod!==modId&&(n.modJob.until==null||n.modJob.until>=ctx.run.nam))throw Error('mod khác đang giữ');
  n.modJob={mod:modId,label:o.label,until:o.until};},
 releaseNpc(ctx,modId,id){const n=ctx.run.npc[id];if(n&&n.modJob&&n.modJob.mod===modId)delete n.modJob;}};
const mk=(extra={})=>({ten:'Người quen',song:true,namSinh:20,haoCam:60,danhPhan:'quen_biet',...extra});
const run={nam:70,seed:'s',kiep:1,nhanVat:{tuoi:50,linhThach:5000,tuVi:0,canhGioi:2,tuiDo:{},familiars:[]},
 npc:{td:mk({byMod:'van_kiep_tien_tai',goc:'npc.van_kiep_tien_tai_thieu_nu'}),   // do Tiên Duyên (linh thú hóa hình) tạo
      ngoai:mk({byMod:'mod_la_khac'}),                                         // mod ngoài gói
      cu2:mk({modJob:{mod:'vkt_ta_mach',label:'Dịch ước Tà Mạch',until:80}}),
      thuong:mk(),
      lanh:mk({haoCam:0}),am:mk({haoCam:-60}),ep:mk({haoCam:10,canhGioi:5}),dong:mk({haoCam:0}),                                                              // NPC gốc
      cu:mk({modJob:{mod:'vkt_ta_mach',label:'Dịch ước Tà Mạch',until:75}})},   // cờ cũ RC37–RC41
 modData:{vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'s:1',path:'ta',heat:0,karma:0,ink:0,offers:{},contracts:{},journal:[]}}};
const actions=new Map(),ticks=[];
const tt={core:{index:{LoiNguoiChoi:Error},'kernel/context':{LoiNguoiChoi:Error},'kernel/realms':{CANH_GIOI:[]},'character/mod_npc':modNpc},
 content:{items:new Map(),enemies:new Map(),npc:new Map()},state(){return {run}},game:{},mods:[]};
const mod={options:{ta_mach:true,khai_tong:false,am_thuc:false,phi_thang:false},log(){},ui:{toast(){}},
 addAction(n,f){actions.set(n,f)},addTickHook(f){ticks.push(f)},modify(){},addEffect(){},addRealm(){},patchContent(){},addCondition(){},setBalance(){},addItemGainHook(){}};
entry.boot(tt,mod);
const ky=actions.get('vkt_ta_mach_ky_uoc');assert(ky,'thiếu action ký ước');
const ctx={run,rngFor(){return {next(){return .2}}}};
// Tìm scope hợp lệ do chính mod tính: thử lỗi để biết.
let scope;for(const s of [run.seed+':'+run.kiep,run.seed+'|'+run.kiep,run.seed+'/'+run.kiep,`${run.seed}:${run.kiep}`]){try{ky(ctx,{confirmed:true,scope:s,year:70,npcId:'ngoai'});}catch(e){if(!/xác nhận cũ/i.test(e.message)){scope=s;break;}}}
assert(scope,'không suy ra được scope');
const A=npcId=>({confirmed:true,scope,year:70,npcId});
// 1) NPC mod ngoài gói vẫn bị chặn.
assert.throws(()=>ky(ctx,A('ngoai')),/mod/);
// 2) NPC do Tiên Duyên tạo ký được; cờ giữ việc mang ID gói mẹ nên game coi là đang hiệu lực.
assert.equal(ky(ctx,A('td')),'khong_tick');
assert.equal(run.npc.td.modJob.mod,'van_kiep_tien_tai');
assert.equal(run.npc.td.modJob.label,'Dịch ước Tà Mạch');
assert(jobActive(run,run.npc.td),'game phải thấy cờ giữ việc là hiệu lực');
assert(run.modData.vkt_ta_mach.contracts.td,'hợp đồng phải ghi trong modData Tà Mạch');
// 3) NPC gốc (không byMod) vẫn ký được như trước.
assert.equal(ky(ctx,A('thuong')),'khong_tick');
// 4) Giải ước gỡ đúng cờ mới; không đụng cờ của người khác.
const giai=actions.get('vkt_ta_mach_giai_uoc');
assert(giai,'thiếu action giải ước');
const other=mk({modJob:{mod:'van_kiep_tien_tai',label:'Việc khác',until:90}});run.npc.khac=other;
giai(ctx,A('td'));
assert.equal(run.npc.td.modJob,undefined,'cờ mới phải được gỡ');
assert.deepEqual(run.npc.khac.modJob,{mod:'van_kiep_tien_tai',label:'Việc khác',until:90},'không gỡ cờ khác nhãn');
// 5) Hợp đồng cũ (cờ mang ID mod con) vẫn được nhận ra và gỡ được.
run.modData.vkt_ta_mach.contracts.cu={until:75,settled:70,loyalty:60,task:'canh_cua',formed:70,lastTaskYear:70};
giai(ctx,A('cu'));
assert.equal(run.npc.cu.modJob,undefined,'cờ cũ mang ID mod con phải gỡ được');
// 6) Nhịp năm di trú cờ cũ sang ID gói mẹ (giữ nhãn và hạn), để game thấy cờ hiệu lực.
run.modData.vkt_ta_mach.contracts.cu2={until:80,settled:70,loyalty:60,task:'canh_cua',formed:70,lastTaskYear:70};
assert(!jobActive(run,run.npc.cu2),'trước di trú: game coi cờ cũ là không hiệu lực');
assert(ticks.length>0);
for(const f of ticks)f({run,rngFor(){return {next(){return .2}}}},1,{
  data:()=>run.modData.vkt_ta_mach,setData(v){run.modData.vkt_ta_mach=v},random:()=>.9,
  reserveNpc:(id,o)=>modNpc.reserveNpc({run},'van_kiep_tien_tai',id,o),
  releaseNpc:id=>{modNpc.releaseNpc({run},'van_kiep_tien_tai',id);modNpc.releaseNpc({run},'vkt_ta_mach',id);}});
assert.equal(run.npc.cu2.modJob.mod,'van_kiep_tien_tai');
assert.equal(run.npc.cu2.modJob.label,'Dịch ước Tà Mạch');
assert.equal(run.npc.cu2.modJob.until,80);
assert(jobActive(run,run.npc.cu2),'sau di trú: game thấy cờ hiệu lực');
// 7) Cưỡng ép: hảo cảm 0 hoặc âm KHÔNG còn chặn; tiền chỉ trừ khi thành công.
giai(ctx,A('thuong'));
const gold0=run.nhanVat.linhThach;
assert.equal(ky(ctx,A('lanh')),'khong_tick');assert(run.modData.vkt_ta_mach.contracts.lanh,'hảo cảm 0 vẫn ép được');
assert.equal(run.nhanVat.linhThach,gold0-280);
giai(ctx,A('lanh'));
assert.equal(ky(ctx,A('am')),'khong_tick');assert(run.modData.vkt_ta_mach.contracts.am,'hảo cảm âm vẫn ép được');
giai(ctx,A('am'));
// Ép thất bại (đối phương cảnh giới cao hơn, xúc xắc xấu): không mất phí, không đổi cờ, không đổi hảo cảm/danh phận.
const ctxBad={run,rngFor(){return {next(){return .99}}}};
const goldBefore=run.nhanVat.linhThach,hc=run.npc.ep.haoCam;
const bad=ky(ctxBad,A('ep'));
assert.equal(bad,'khong_tick');
assert.equal(run.npc.ep.modJob,undefined);assert.equal(run.nhanVat.linhThach,goldBefore);
assert.equal(run.npc.ep.haoCam,hc);assert.equal(run.npc.ep.danhPhan,'quen_biet');
// Game từ chối giữ người (đang đồng hành…): báo lỗi và KHÔNG trừ phí.
run.npc.dong.modJob={mod:'mod_khac',label:'Việc ngoài',until:99};
assert.throws(()=>ky(ctx,A('dong')));
run.npc.dong.modJob=undefined;delete run.npc.dong.modJob;
const realReserve=modNpc.reserveNpc;modNpc.reserveNpc=()=>{throw Error('đang đồng hành');};
const g1=run.nhanVat.linhThach;assert.throws(()=>ky(ctx,A('dong')),/Game không cho giữ/);
assert.equal(run.nhanVat.linhThach,g1,'không trừ phí khi game từ chối giữ');
modNpc.reserveNpc=realReserve;
// Vẫn chặn đạo lữ/thân nhân/kẻ thù.
run.npc.dl=mk({danhPhan:'dao_lu'});assert.throws(()=>ky(ctx,A('dl')),/đạo lữ/);
console.log('PASS RC42: Tà Mạch nhận NPC Tiên Duyên; cờ giữ việc dùng ID gói mẹ; giải ước đúng cờ; tương thích cờ cũ; chặn NPC mod ngoài');

// RC43: a stale staff seat and absent age must not start an attempt or charge a fee.
run.npc.thu=mk({factionRank:'core_disciple',seat:'core_disciple.0'});
const money=run.nhanVat.linhThach, ledger=JSON.stringify(run.modData);
assert.throws(()=>ky(ctx,{...A('thu'),sectKey:'old',seat:'core_disciple.0'}),/Chức vị/);
for (const changes of [{namSinh:null},{namSinh:60},{expeditionUntil:80},{modJob:{mod:'other'}}]){
  run.npc.thu=mk(changes);assert.throws(()=>ky(ctx,A('thu')));
}
assert.equal(run.nhanVat.linhThach,money);assert.equal(JSON.stringify(run.modData),ledger);
