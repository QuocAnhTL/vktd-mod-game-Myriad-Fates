'use strict';
// RC83: hàm sửa chỉ số không được trả giá trị ngoài khoảng (game tính là lỗi và tắt cả mod). Luật lấy từ tai-lieu-api.md. Giả lập, KHÔNG phải game thật.
const assert=require('assert/strict');
const {make,saves}=require('./khung_gia_lap.cjs');process.on('unhandledRejection',()=>{});
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),CAP=0.6;
// đúng điều kiện của game: sai một cái là mod bị tắt
function gameAccepts(point,was,out){
  if(['damage','encounterWeight'].includes(point))return Number.isFinite(out)&&out>=0;
  if(point==='breakthroughChance')return Number.isFinite(out)&&out>=0&&out<=1;
  if(point==='statFactor')return Number.isFinite(out);
  if(point==='itemTooltip')return Array.isArray(out)&&out.every(x=>typeof x==='string');
  if(/Sheet$/.test(point))return ['maxHp','spellPower','bodyPower','spiritPerTurn','spiritMax','guard','speed','sense'].every(k=>out[k]===undefined||Number.isFinite(out[k])&&out[k]>=0)&&out.maxHp>=1&&out.guard<=Math.max(CAP,was.guard);
  throw Error('điểm móc mới chưa có luật kiểm: '+point);
}
// RC91: undefined = giữ nguyên; bảng số thiếu ô nào thì game giữ số cũ của ô ấy.
const merge=(was,out)=>out===undefined?was:was&&typeof was==='object'&&!Array.isArray(was)?{...was,...out}:out;
function hooks(run){const e=make(run),got=[];e.mod.modify=(p,f)=>got.push([p,f]);e.entry.boot(e.tt,e.mod);e.got=got;return e;}
(async()=>{
  const sheet=g=>({maxHp:1000,spellPower:80.4,bodyPower:30,spiritPerTurn:3,spiritMax:9,guard:g,speed:12.5,sense:5});
  const SAVES={...saves,ta:()=>{const r=saves.day(),d=(r.modData.vkt_ta_mach??={});d.path='ta';d.taO37=60;d.doatXaRc37={penalty:0.35};return r;}};
  let n=0;
  for(const [name,f] of Object.entries(SAVES)){
    const e=hooks(f());
    const inputs={
      damage:[0,1,1e6].flatMap(value=>['ta','x'].map(ma=>({attacker:{ma},target:{ma:'x'},skill:{elements:['hoa']},value}))),
      breakthroughChance:[0,0.02,0.5,1].map(value=>({realm:4,value})),statFactor:[-5,0,30].flatMap(value=>['can_cot','than_thuc'].map(stat=>({stat,source:'combat',value}))),
      playerSheet:[0,0.05,0.3,0.55].map(g=>({value:{...sheet(g),healFactor:1}})).concat([{value:{maxHp:1,spellPower:0,spiritPerTurn:0,spiritMax:0,guard:0,speed:0,sense:0}}]),
      itemTooltip:['item.x','item.van_kiep_tien_tai_am_thuc_linh_tuc_me',undefined].map(item=>({item,value:['dòng gốc']})),
      enemySheet:[0,0.05,0.3,0.49,0.5,0.55,0.59,0.6].flatMap(g=>['enemy.tam_ma','enemy.tam_ma_boss','enemy.soi'].flatMap(enemy=>[false,true].map(ally=>({enemy,ally,rank:'boss',difficulty:'normal',value:sheet(g)})))),
    };
    for(const [p,fn] of e.got){assert(inputs[p],'thiếu đầu vào thử cho '+p);for(const x of inputs[p]){const out=merge(x.value,fn(x));assert(gameAccepts(p,x.value,out),`${name} · ${p} · ${JSON.stringify(x).slice(0,160)} → ${JSON.stringify(out)}`);n++;}}
    assert.equal(e.w.vktNotice.errors.length,0,name+': '+JSON.stringify(e.w.vktNotice.errors[0]));
  }
  { // hộ thể Tâm Ma giữ nguyên khi chưa phạm tà công, tăng nhẹ và không vượt trần khi đã phạm
    const f=run=>{const g=hooks(run).got.find(x=>x[0]==='enemySheet')[1];return x=>merge(x.value,g(x));};
    assert.equal(f(saves.day())({enemy:'enemy.tam_ma',ally:false,value:sheet(0.3)}).guard,0.3);
    const g=f(SAVES.ta())({enemy:'enemy.tam_ma',ally:false,value:sheet(0.3)});assert(g.guard>0.3&&g.guard<CAP&&g.maxHp>1000);
    assert(f(SAVES.ta())({enemy:'enemy.tam_ma',ally:false,value:sheet(0.55)}).guard<CAP);
  }
  { // lớp chặn chung: phần nào của mod lỡ trả sai thì bỏ, giữ số của game và ghi sổ
    const e=make(null),got=[];e.mod.modify=(p,f)=>got.push([p,f]);
    const M=e.w.Math.min;e.entry.boot(e.tt,e.mod);
    const dmg=got.find(x=>x[0]==='breakthroughChance')[1];
    e.w.Math.min=()=>NaN;const out=merge(0.4,dmg({realm:4,value:0.4}));e.w.Math.min=M;
    assert(out===0.4||(out>=0&&out<=1),'giá trị sai lọt ra: '+out);
  }
  { // game tắt mod: báo một lần, có phiên bản và cách bật lại, trung tâm hiện nút tải lại
    const e=make(saves.day());let alive=true;e.tt.core['character/mod_job']={isModActive:id=>{assert.equal(id,'van_kiep_tien_tai');return alive;}};
    const next=async()=>{e.prev=e.state;e.state={...e.state,run:structuredClone(e.state.run)};e.notify();await sleep(5);};
    await next();const count=()=>e.toasts.filter(t=>/tạm tắt Tiên Duyên vì lỗi/.test(t)).length;assert.equal(count(),0);
    alive=false;await next();await next();assert.equal(count(),1);assert(e.w.vktAlive.off);
    assert.match(e.w.vktNotice.report(e.tt),/rc\.\d+.*MOD ĐANG BỊ GAME TẮT/);
    alive=true;await next();assert(!e.w.vktAlive.off);
    const k=make(saves.day());k.tt.core['character/mod_job']={isModActive:()=>false};k.prev=k.state;k.state={...k.state,run:structuredClone(k.state.run)};k.notify();await sleep(5);
    assert(!k.w.vktAlive.off,'chưa từng thấy mod chạy thì không báo');
  }
  console.log('PASS RC83 giá trị móc hợp lệ ('+n+' lượt) / báo khi game tắt mod');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
