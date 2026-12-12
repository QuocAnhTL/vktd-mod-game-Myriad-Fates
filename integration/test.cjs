'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const code = fs.readFileSync(path.join(__dirname, '..', 'main.js'), 'utf8');
const ids = ['vkt_ta_mach','van_kiep_khai_tong_lap_thanh'];
function hooks(options) {
  const window = {};
  vm.runInNewContext(code,{window,console,Map,Set,Date});
  assert.equal(window.tuTienMods.length,1);
  const mod = window.tuTienMods[0];
  assert.equal(mod.id,'van_kiep_tien_tai');
  const actions=new Map(),ticks=[],modifiers=[];
  const handle={options,ui:{toast(){}},log(){},patchContent(){},addEffect(){},addCondition(){},
    setBalance(){},addAction(name,fn){assert(!actions.has(name),name); actions.set(name,fn)},
    addTickHook(fn){ticks.push(fn)},modify(point,fn){modifiers.push([point,fn])}};
  const run={nam:1447,kiep:36,seed:'test',nhanVat:{linhThach:2000},npc:{},
    modData:{van_kiep_tien_tai:{preserve:1},other:{preserve:2},[ids[1]]:{schema:2}}};
  const tt={apiVersion:1,gameVersion:'0.3.0',core:{index:{LoiNguoiChoi:Error}},game:{},
    state:()=>({run}),content:{items:new Map(),npc:new Map(),enemies:new Map()}};
  mod.boot(tt,handle);
  return {actions,ticks,modifiers,run};
}
const off=hooks({ta_mach:false,khai_tong:false});
for(const t of [false,true])for(const k of [false,true]){
  const m=hooks({ta_mach:t,khai_tong:k});
  assert.equal(m.ticks.length,off.ticks.length+Number(t)+2*Number(k));
  assert.equal(m.modifiers.length,off.modifiers.length+5*Number(t));
  assert.equal(m.actions.has('quan_ly'),k);
  assert.equal(m.actions.has('vkt_ta_mach_chon_duong'),t);
  assert(m.actions.has('linh_thu_tao_npc'));
  if(t){
    const original=JSON.stringify(m.run.modData);
    const fn=m.actions.get('vkt_ta_mach_chon_duong');
    assert.throws(()=>fn({run:m.run},{confirmed:false}));
    assert.equal(JSON.stringify(m.run.modData),original);
    fn({run:m.run},{confirmed:true,scope:'test:36',year:1447,direction:'chinh'});
    assert.equal(m.run.modData[ids[0]].path,'chinh');
    assert.deepEqual(m.run.modData[ids[1]],{schema:2});
    assert.deepEqual(m.run.modData.van_kiep_tien_tai,{preserve:1});
    assert.deepEqual(m.run.modData.other,{preserve:2});
  }
}
console.log('PASS single entry; four module combinations; actions, tick and modifier counts; isolated old save keys');
