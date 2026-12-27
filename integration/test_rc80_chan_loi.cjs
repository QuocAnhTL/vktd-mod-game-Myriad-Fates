'use strict';
// RC80: lỗi thật trong mod không được lọt ra ngoài (theo tài liệu API, game sẽ tắt cả mod tới lần tải lại),
// nạp save không báo nhầm "Kết thành Đạo Lữ", không ghi save thừa, và hàm lõi gọi đúng chỗ của game 0.3.4.
const assert=require('assert/strict'),fs=require('fs'),path=require('path');
const {make,saves}=require('./khung_gia_lap.cjs');
process.on('unhandledRejection',()=>{});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  // 1) hành động / nhịp / sự kiện gặp TypeError
  {
    const e=make(saves.day()),P=e.LoiNguoiChoi,bad={get run(){throw new TypeError('boom')},content:e.tt.content};
    let leak=0;const run=f=>{try{return f();}catch(x){if(!(x instanceof P))leak++;return x;}};
    let n=0;for(const [,f] of e.actions){run(()=>f(bad,{},e.h()));n++;}
    assert(n>=140,'thiếu hành động: '+n);
    for(const f of e.ticks)run(()=>f(bad,1,e.h()));
    for(const [,set] of e.events)for(const f of set)run(()=>f(undefined));
    e.state=null;for(const f of e.subs)run(()=>f(undefined,undefined));
    assert.equal(leak,0,'còn móc ném lỗi thường ra ngoài: '+leak);
    assert(e.w.vktNotice.errors.length>0,'lỗi thật phải vào sổ lỗi');
    const msgs=[...e.actions.values()].map(f=>{try{f(bad,{},e.h());}catch(x){return x.message;}return '';});
    assert(msgs.some(m=>/đã hoàn tác: boom/.test(m)),'thiếu lời báo đã hoàn tác');
  }
  // 2) modifier / điều kiện lỗi: giữ giá trị của game
  {
    const got={modify:[],cond:[]};const e=make(null);
    e.mod.modify=(p,f)=>got.modify.push([p,f]);e.mod.addCondition=(n,f)=>got.cond.push([n,f]);e.entry.boot(e.tt,e.mod);
    assert(got.modify.length>=5&&got.cond.length>=1);
    for(const [p,f] of got.modify){const v={giu:1};let out;assert.doesNotThrow(()=>{out=f({value:v,get item(){throw new TypeError('x')},get npc(){throw new TypeError('x')},get run(){throw new TypeError('x')}},{data(){throw new TypeError('x')}})},p);assert(out===undefined||out===v||JSON.stringify({...v,...out})===JSON.stringify(v),p);} // RC91: {} = không đổi ô nào
    for(const [n,f] of got.cond)assert.equal(!!f(undefined,undefined),false,n);
  }
  // 3) nạp save có sẵn Đạo Lữ: không báo; kết Đạo Lữ thật: báo đúng một lần
  {
    const e=make(null),love=()=>e.toasts.filter(t=>/Kết thành Đạo Lữ/.test(t)).length;
    e.prev=e.state;e.state={run:saves.day(),meta:{}};e.notify();await sleep(20);
    assert.equal(love(),0,'nạp save báo nhầm: '+e.toasts);
    e.prev=e.state;e.state={...e.state,run:structuredClone(e.state.run)};e.state.run.npc.c.danhPhan='dao_lu';e.notify();await sleep(5);
    assert.equal(love(),1);
    e.notify();assert.equal(love(),1,'báo lặp');
    // 4) nhặt đồ thường của game: không ghi lại save
    await sleep(3300);e.calls.length=0;
    for(let i=0;i<2;i++){for(const f of e.events.get('itemGained')||[])f({id:'item.thao_duoc',count:1,source:'loot'});e.prev=e.state;e.state={...e.state};e.notify();await sleep(2100);}
    assert.equal(e.calls.filter(c=>c[0]==='action'&&c[1]==='sao_luu_tai_san_rc76').length,0,'ghi save thừa');
  }
  // 5) khóa lạ không làm bẩn prototype
  {
    const e=make(saves.day());
    for(const id of ['__proto__','constructor','toString'])for(const kind of ['o_ben','xoa_diu','ranh_gioi','x'])await e.act('benh_kieu_tuong_tac_rc76',{npcId:id,act:kind}).catch(()=>{});
    assert.deepEqual(Object.keys(e.w.Object.prototype),[]);assert.deepEqual(Object.keys(Object.prototype),[]);
    assert.equal(({}).trust,undefined);assert.equal(e.bad.length,0,JSON.stringify(e.bad[0]));
  }
  // 6) địa chỉ hàm lõi của game 0.3.4 (chỗ cũ chỉ là dự phòng)
  {
    const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
    const body=src.match(/function vktCoreFn\([\s\S]*?\n  \}/)[0],fn=Function(body+';return vktCoreFn;')();
    const core={a:{f:()=>'a'},b:{f:()=>'b'}};
    assert.equal(fn(core,'f','a','b')(),'a');assert.equal(fn(core,'f','thieu','b')(),'b');assert(!fn(core,'f','thieu'));assert(!fn(undefined,'f','a'));
    for(const [f,m] of [['mainConsort','character/npc_place'],['tuViCan','kernel/realms'],['isTransformed','familiar/pet'],['changeStat','character/stats']])
      assert(new RegExp("vktCoreFn\\([^)]*'"+f+"',\\s*'"+m.replace('/','\\/')+"'").test(src),f+' phải tìm ở '+m+' trước');
  }
  // 7) mở mọi bảng trên bốn kiểu save, kể cả save hỏng: không ném lỗi
  for(const [name,f] of Object.entries(saves)){
    const e=make(f());
    for(const [id,p] of e.panels){const el=e.w.document.createElement('div');e.w.document.body.append(el);assert.doesNotThrow(()=>{const off=p.mount(el);if(typeof off==='function')off();},name+' · '+id);}
    assert.equal(e.bad.length,0,name+': '+JSON.stringify(e.bad[0]));
  }
  console.log('PASS RC80 chặn lỗi / không báo nhầm / không ghi thừa / đúng hàm lõi');process.exit(0);
})().catch(x=>{console.error(x);process.exit(1);});
