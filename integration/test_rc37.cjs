'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const win={};vm.runInNewContext(src,{window:win,console,Map,Set,Date});
assert.equal(win.tuTienMods.length,1);
const entry=win.tuTienMods[0];assert.equal(entry.id,'van_kiep_tien_tai');
const effects=new Map(),actions=new Map(),ticks=[],modifiers=[],realms=[];
const run={nam:70,seed:'seed-37',kiep:1,nhanVat:{tuoi:190,linhThach:6000,tuVi:5000,canhGioi:5,tieuCanhGioi:3,tuiDo:{},familiars:[]},
 npc:{dead:{ten:'Đối thủ',song:false,biGiet:true,namSinh:35,namMat:68,canhGioi:2}},
 modData:{
  vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'seed-37:1',path:'ta',contracts:{},journal:[],keepMe:'saved'},
  van_kiep_khai_tong_lap_thanh:{village:{treasury:800,materials:500,history:[],preserve:'abc'}},
  vkt_am_thuc:{xp:100,preserve:'kitchen'},
  van_kiep_phi_thang:{scope:'seed-37|1',dao:100,level:0,preserve:'ascension'},
  van_kiep_tien_tai:{preserve:'core'},other:{preserve:'other'}
 }};
const content={items:new Map([['item.van_kiep_tien_tai_am_thuc_linh_tuc_me',{}],['item.van_kiep_tien_tai_am_thuc_van_linh_yen',{}]]),enemies:new Map(),npc:new Map()};
const tt={core:{index:{LoiNguoiChoi:Error},'kernel/context':{LoiNguoiChoi:Error},'kernel/realms':{CANH_GIOI:[]},'character/tui_do':{
 nhanVaoTui(ctx,id,n){ctx.run.nhanVat.tuiDo[id]=(ctx.run.nhanVat.tuiDo[id]||0)+n;return true},
 layKhoiTui(ctx,id,n){let v=ctx.run.nhanVat.tuiDo[id]||0;if(v<n)return 0;ctx.run.nhanVat.tuiDo[id]-=n;return n;}
 }},content,state(){return {run}},game:{},mods:[]};
const mod={options:{ta_mach:true,khai_tong:true,am_thuc:true,phi_thang:true,am_do_kho:'de'},log(){},ui:{toast(){}},
 addAction(n,f){assert(!actions.has(n),n+' duplicate');actions.set(n,f);},addTickHook(f){ticks.push(f)},modify(n,f){modifiers.push([n,f])},
 addEffect(n,f,opt){assert(!effects.has(n));effects.set(n,{f,opt});},addRealm(r){realms.push(r);},
 patchContent(){},addCondition(){},setBalance(){},addItemGainHook(){}};
entry.boot(tt,mod);
for(const name of ['forage','buy','cook','rc37_doat_xa','rc37_huyet_te_than','rc37_lien_he_ma_than','rc37_te_ma_than','rc37_mo_thuong_phuong'])assert(actions.has(name),name);
assert.equal(realms.length,0); // RC94: mod không khai cảnh giới nữa
assert(effects.has('van_kiep_tien_tai_am_thuc_no_bung'));
const rootBag=JSON.stringify(run.modData.van_kiep_tien_tai);
const pass={seed:run.seed,kiep:1,year:run.nam,confirmed:true};
const enemy=JSON.stringify(run.npc.dead);
assert.throws(()=>actions.get('rc37_doat_xa')({run},{...pass,year:71,npcId:'dead'}));
assert.equal(run.nhanVat.tuoi,190);
assert.equal(actions.get('rc37_doat_xa')({run},{...pass,npcId:'dead'}),'khong_tick');
assert.equal(run.nhanVat.tuoi,33);
assert.equal(run.modData.vkt_ta_mach.keepMe,'saved');
assert.equal(JSON.stringify(run.npc.dead),enemy);
assert.throws(()=>actions.get('rc37_doat_xa')({run},{...pass,npcId:'dead'}));
assert.throws(()=>actions.get('rc37_huyet_te_than')({run},{...pass,npcId:'dead'}));
assert.equal(actions.get('rc37_lien_he_ma_than')({run},pass),'khong_tick');
run.nhanVat.tuiDo['item.van_kiep_tien_tai_am_thuc_van_linh_yen']=1;
assert.equal(actions.get('rc37_te_ma_than')({run},{...pass,food:true}),'khong_tick');
assert.equal(run.nhanVat.tuiDo['item.van_kiep_tien_tai_am_thuc_van_linh_yen'],0);
assert.throws(()=>actions.get('rc37_te_ma_than')({run},{...pass,food:true}));
assert.equal(actions.get('rc37_mo_thuong_phuong')({run},{...pass,kind:'village',shop:'dan_phong'}),'khong_tick');
assert.equal(run.modData.van_kiep_khai_tong_lap_thanh.village.preserve,'abc');
assert.equal(run.modData.van_kiep_khai_tong_lap_thanh.village.treasury,650);
assert.equal(actions.get('rc37_mo_thuong_phuong')({run},{...pass,kind:'village',shop:'tuu_lau'}),'khong_tick');
assert.equal(Object.keys(run.modData.van_kiep_khai_tong_lap_thanh.village.shopsRc37).length,2);
const contentCtx={run,content,rngFor(){return {next(){return .2}}}};
assert.equal(actions.get('buy')(contentCtx,{ingredient:'linh_tuc_me',count:2}),'khong_tick');
assert.equal(run.nhanVat.tuiDo['item.van_kiep_tien_tai_am_thuc_linh_tuc_me'],2);
assert.equal(run.modData.vkt_am_thuc.preserve,'kitchen');
assert.equal(actions.has('phi_thang_ngo_dao'),false); // RC49: đã gỡ hành động Phi Thăng
assert.equal(run.modData.van_kiep_phi_thang.preserve,'ascension');
assert.equal(JSON.stringify(run.modData.van_kiep_tien_tai),rootBag);
assert.equal(run.modData.other.preserve,'other');
assert.equal(JSON.stringify(run.npc.dead),enemy);
// Faction independence: opening a Tửu Lâu is rejected without kitchen module.
const other=Object.assign({},mod,{options:{...mod.options,am_thuc:false},addAction(n,fn){actions.set('offline-'+n,fn)},addEffect(){},addRealm(){},addTickHook(){},modify(){}});
entry.boot(tt,other);
assert.throws(()=>actions.get('offline-rc37_mo_thuong_phuong')({run},{...pass,kind:'sect',shop:'tuu_lau'}));
// Disabling the new kitchen/ascension panels MUST NOT unregister their static
// item effect / realms; otherwise old save content can disappear on reload.
const effectsWhileOff=[],realmsWhileOff=[];
const stopped=Object.assign({},mod,{options:{...mod.options,ta_mach:false,khai_tong:false,am_thuc:false,phi_thang:false},
 addAction(){},addEffect(n){effectsWhileOff.push(n)},addRealm(d){realmsWhileOff.push(d.id)},addTickHook(){},modify(){}});
entry.boot(tt,stopped);
assert(effectsWhileOff.includes('van_kiep_tien_tai_am_thuc_no_bung'));
assert.deepEqual(realmsWhileOff,[]); // RC94: mod không khai cảnh giới nữa
// Static content does not use the food's old effect id; existing item ids untouched.
const items=fs.readdirSync(path.join(__dirname,'../content/items')).filter(n=>n.startsWith('vkt_am_thuc_'));
assert.equal(items.length,2);
for(const file of items) {
 const yaml=fs.readFileSync(path.join(__dirname,'../content/items',file),'utf8');
 assert(!/\b- vkt_am_thuc_no_bung:/.test(yaml));
}
console.log('PASS RC37: namespaced integrations; no added realms; effect route; transactions; deceased-only doat-xa; blood sacrifice; demon offering; shops; old save preservation');
