'use strict';
// RC91 · các đường làm game tắt cả mod, đo trên game thật 0.3.5k (27/12/2026). Đây là giả lập luật ấy, KHÔNG phải game thật.
//  1. modify: game kiểm cả giá trị trả lại nguyên vẹn; số gốc hỏng sẵn mà trả lại thì mod bị tắt. Móc kiểu số không nhận undefined; bảng số thiếu ô thì giữ ô cũ.
//  2. mod.patch: hàm của mod tự ném lỗi là tắt; lỗi của hàm gốc thì không.
//  3. subscribe / on: hàm nghe ném lỗi là tắt, kể cả qua `host` game đưa cho ô trên thẻ NPC.
const assert=require('assert/strict'),{make,saves,ROOT}=require('./khung_gia_lap.cjs'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const CAP=0.6,NUM=['maxHp','spellPower','bodyPower','spiritPerTurn','spiritMax','guard','speed','sense','healFactor'];
// Trả về lý do game từ chối, '' nếu nhận. Không có ngoại lệ "trả lại số cũ".
const refuse=(point,out)=>{
  if(out===undefined)return point+' phải trả giá trị, nhận undefined';
  if(point==='damage')return Number.isFinite(out)&&out>=0?'':point+' = '+out;
  if(point==='breakthroughChance')return Number.isFinite(out)&&out>=0&&out<=1?'':point+' = '+out;
  if(point==='itemTooltip')return Array.isArray(out)&&out.every(x=>typeof x==='string')?'':point;
  if(!out||typeof out!=='object')return point+' không phải bảng';
  for(const k of Object.keys(out)){if(!NUM.includes(k))continue;const v=out[k];if(typeof v!=='number'||!Number.isFinite(v)||v<0||(k==='maxHp'&&v<1)||(k==='guard'&&v>CAP))return point+'.'+k+' = '+v;}
  return '';
};
const boot=(run,prep)=>{const got=[],patches=[];const e=make(run,{truoc:w=>{prep?.(w);}});e.mod.modify=(p,f)=>got.push([p,f]);e.mod.patch=(a,b,f)=>patches.push([a,b,f]);e.entry.boot(e.tt,e.mod);e.w.vktNotice.clearErrors();return Object.assign(e,{got,patches});};
(async()=>{
  const S=o=>({maxHp:1000,spellPower:80,bodyPower:30,spiritPerTurn:3,spiritMax:9,guard:0.2,speed:12,sense:5,healFactor:1,...o});
  const love=()=>{const r=saves.day();r.companions=[{npc:'a',den:r.nam+9}];r.nhanVat.kinhMach={manh:[{item:'item.van_kiep_tien_tai_han_thuy_lien_tam'}]};return r;};
  const dark=()=>{const r=saves.day(),d=(r.modData.vkt_ta_mach??={});d.path='ta';d.taO37=60;d.doatXaRc37={penalty:0.35};return r;};
  const bad=[S({maxHp:-78,speed:-300,sense:-300}),S({speed:NaN}),S({guard:0.93}),S({maxHp:0.4}),S({bodyPower:undefined}),S({healFactor:-1}),S({sense:Infinity}),S()];
  let n=0;
  for(const [ten,f] of Object.entries({...saves,love,dark})){
    const e=boot(f());assert(e.got.length>=6,'đủ móc');
    for(const [p,fn] of e.got){
      const vals=/Sheet$/.test(p)?bad:p==='damage'?[-5,NaN,Infinity,0,12.5]:p==='breakthroughChance'?[-0.2,1.7,NaN,0.4]:[['a'],[]];
      for(const value of vals)for(const extra of [{attacker:{ma:'ta'},skill:{elements:['hoa']},enemy:'enemy.tam_ma',item:'item.x'},{attacker:{ma:'x'},enemy:'enemy.soi',ally:true}]){const out=fn({...extra,value});assert.equal(refuse(p,out),'',ten+' · '+p+' · '+JSON.stringify(value));n++;}
    }
    assert.equal(e.w.vktNotice.errors.filter(x=>/Sheet/.test(x.where)).length,0,ten+': số gốc hỏng không phải lỗi của mod');
  }
  { // cộng hưởng vẫn có tác dụng, và chỉ trả ô đã đổi
    const e=boot(love()),out=e.got.filter(([p])=>p==='playerSheet').map(([,f])=>f({value:S()}))[0];
    assert.equal(Object.keys(out).sort().join(),'maxHp,sense,speed');assert.equal(out.maxHp,1400);
    const b=e.got.filter(([p])=>p==='playerSheet').map(([,f])=>f({value:S({maxHp:-78,speed:-3})}))[0];assert.equal(Object.keys(b).join(),'sense','số âm của game thì để game lo');
    assert.match(e.w.vktNotice.report(e.tt),/Ghi chú \[modify:playerSheet\].*maxHp = -78/);
  }
  { // không có gì để đổi: bảng trả {} , số trả đúng số, NaN / ngoài khoảng thì về số hợp lệ gần nhất
    const e=boot(saves.moi()),call=(p,v)=>e.got.filter(g=>g[0]===p).reduce((a,[,f])=>{const o=f({value:a,attacker:{ma:'x'},enemy:'enemy.soi',item:'item.x'});return a&&typeof a==='object'&&!Array.isArray(a)?{...a,...o}:o;},v);
    assert.equal(call('damage',12.5),12.5);assert.equal(call('damage',-5),0);assert.equal(call('damage',NaN),0);assert.equal(call('breakthroughChance',0.4),0.4);assert.equal(call('breakthroughChance',1.7)<=1,true);
    assert.equal(call('playerSheet',S({speed:-3})).speed,-3,'số hỏng của game vẫn để game xử');assert.equal(call('itemTooltip',['a']).join(),'a');
  }
  { // mod.patch
    const e=boot(saves.song()),pt=e.patches.find(x=>x[1]==='npcBusyReason');assert(pt,'có thay npcBusyReason');
    const f=pt[2](()=>'be_quan');assert.equal(f({run:e.state.run},'p'),undefined);assert.equal(f({run:e.state.run},'a'),'be_quan');
    const evil={get modData(){throw new TypeError('save lạ');}};
    assert.equal(f({run:evil},'p'),'be_quan','lỗi của mod: dùng kết quả gốc');assert.equal(e.w.vktNotice.errors.at(-1).where,'patch:npcBusyReason');
    const n0=e.w.vktNotice.errors.length,boom=new Error('gốc hỏng'),g=pt[2](()=>{throw boom;});assert.throws(()=>g({run:e.state.run},'p'),x=>x===boom);assert.equal(e.w.vktNotice.errors.length,n0,'lỗi của hàm gốc không ghi cho mod');
  }
  { // host của ô trên thẻ NPC, nghe state mà hỏng thì chỉ ghi sổ
    const e=make(saves.song()),slot=e.slots.find(([s,d])=>s==='npcCard'&&d.id==='linh_thu_tam_khe')[1];let heard,run=e.state.run;
    const host={state:()=>({run}),subscribe:f=>{heard=f;return()=>{};}},el=e.w.document.createElement('div');e.w.document.body.append(el);
    slot.mount(el,host,'p');assert.equal(typeof heard,'function');run=new Proxy({},{get(){throw new TypeError('đọc hỏng');}});
    const n0=e.w.vktNotice.errors.length;heard();assert.equal(e.w.vktNotice.errors.length,n0+1);assert.equal(e.w.vktNotice.errors.at(-1).where,'subscribe');
  }
  { // game tắt mod: báo lỗi có nguyên văn lý do, phiên bản, danh sách mod
    let live=true;const seen=[];const e=make(saves.day(),{truoc:w=>{w.console.error=(...a)=>seen.push(a);w.localStorage.setItem('vkt-tien-duyen:errors:v1',JSON.stringify([{t:1,where:'game-tat-mod',msg:'Game đã tạm tắt mọi móc của Tiên Duyên',stack:'cũ:1',n:3,v:'2.0.0-beta.2-rc.87'}]));}});
    e.tt.core['character/mod_job']={...e.tt.core['character/mod_job'],isModActive:()=>live};e.tt.mods=[{id:ROOT,version:'x'},{id:'mod_khac',version:'1.2'}];
    e.w.vktAlive.check(e.tt);e.w.console.error('[mod mod_khac] lỗi ở subscribe:',new e.w.Error('của mod khác'));assert.equal(e.w.vktNotice.gameWhy,'');
    e.w.console.error('[mod '+ROOT+'] lỗi ở modifier playerSheet:',new e.w.Error('playerSheet.maxHp phải là số hữu hạn ≥ 0, nhận -78'));assert.equal(seen.length,2,'console vẫn nhận đủ');
    live=false;e.w.vktAlive.check(e.tt);const t=e.w.vktNotice.report(e.tt);
    assert.match(t,/MOD ĐANG BỊ GAME TẮT/);assert.match(t,/Mod đang bật: .*mod_khac 1\.2/);assert.match(t,/lỗi ở modifier playerSheet: playerSheet\.maxHp phải là số hữu hạn ≥ 0, nhận -78/);assert.match(t,/\(bản 2\.0\.0-beta\.2-rc\.87\) \[game-tat-mod\] ×3/);
  }
  console.log('PASS RC91 '+n+' lượt modify với số gốc hỏng, mod.patch, subscribe và lý do bị tắt');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
