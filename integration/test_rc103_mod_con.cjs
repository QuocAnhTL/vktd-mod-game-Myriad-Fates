'use strict';
// RC103: cổng mod con + mod mẫu chạy chung với Tiên Duyên. Khung GIẢ LẬP, không phải game thật.
const assert=require('assert/strict'),fs=require('fs'),path=require('path');
const {make,saves,ROOT}=require('./khung_gia_lap.cjs');process.on('unhandledRejection',()=>{});
const R=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(R,f),'utf8'),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ID='so_tay_linh_thu',why=async p=>{try{await p;return '';}catch(e){return String(e?.message||e);}};
// Nạp mod con như game: cùng trang, sau Tiên Duyên, có giao dịch và ngăn dữ liệu riêng.
function child(e,id,code){
  e.w.eval(code);const entry=e.w.tuTienMods.find(m=>m.id===id);assert(entry,'mod con không tự đẩy vào tuTienMods');
  const acts=new Map(),logs=[],parent=e.tt.game.modAction;
  const mod={id,log:(...x)=>logs.push(x.join(' ')),addAction:(n,f)=>acts.set(n,f),ui:e.mod.ui};
  const tt=Object.create(e.tt,{ui:{value:{toast:t=>e.toasts.push(t),kit:e.mod.ui.kit}},
    subscribe:{value:f=>e.tt.subscribe(f)}});
  e.tt.game.modAction=(m,name,args)=>{ if(m!==id)return parent(m,name,args);
    const f=acts.get(name);if(!f){e.bad.push(['mod con thiếu lệnh',name]);return;}
    const prev=e.state,run=structuredClone(prev.run);e.state={...prev,run};
    try{f({run,content:e.tt.content},args,{data:()=>run.modData[id],setData:v=>{run.modData[id]=JSON.parse(JSON.stringify(v));}});}
    catch(x){e.state=prev;if(!x.user)e.bad.push(['mod con',x.stack]);e.refusals.push([name,x.message]);return;}
    e.notify(); };
  entry.boot?.(tt,mod);entry.ready?.(tt,mod);return {acts,logs,tt,mod};
}
const hub=e=>e.w.document.getElementById('vkt-tien-duyen-hub-rc39').shadowRoot;
const nav=(e,t)=>[...hub(e).querySelectorAll('.nav-btn')].find(b=>b.textContent.includes(t));
(async()=>{
  { // 1. ghi chú đầu tệp: còn nguyên, nói rõ người dùng quyết định, và không làm hỏng mã
    const main=read('main.js'),head=main.slice(0,main.indexOf('*/'));
    for(const t of ['requires: [van_kiep_tien_tai]','registerMod','LAM_MOD_CON.md','Người dùng muốn mod độc lập thì làm theo người dùng','if the user wants a'])assert(head.includes(t),'ghi chú thiếu: '+t);
    assert(!/__VERSION__/.test(head));assert(main.startsWith('/*'));
    const g=read('LAM_MOD_CON.md');assert(!g.includes('{{'));for(const f of [ID+'/mod.yaml',ID+'/main.js','qua_linh_thu/mod.yaml','qua_linh_thu/main.js','qua_linh_thu/content/items/nguyet_nha_boi.yaml'])assert(g.includes(read('mau_mod_con/'+f).trimEnd()),'mã trong hướng dẫn lệch mẫu '+f);
    assert(g.includes(read('mod.yaml').match(/^version: (.+)$/m)[1]),'phiên bản trong hướng dẫn cũ');
  }
  { // 2. mod mẫu: trang hiện trong Trung tâm, đọc đúng Tín Nhiệm, lưu ghi chú vào ngăn riêng
    const e=make(saves.day()),before=JSON.stringify(e.state.run.modData[ROOT]);
    e.w.vktTienDuyenHub.open();assert(!nav(e,'Sổ Tay'),'chưa cài mà đã hiện');assert(!hub(e).textContent.includes('MOD CON ĐÃ CÀI'),'nhóm trống phải ẩn');
    const c=child(e,ID,read('mau_mod_con/'+ID+'/main.js'));assert.deepEqual(c.logs,[]);
    assert(nav(e,'Sổ Tay Linh Thú'),'không có mục trong Trung tâm');nav(e,'Sổ Tay Linh Thú').click();
    const page=hub(e).querySelector('.embedded'),cards=[...page.querySelectorAll('.so-tay')];
    assert.equal(cards.length,e.state.run.nhanVat.familiars.length);assert.match(cards[0].textContent,/Ly Long.*Tín Nhiệm 75\/100/s);
    const input=cards[0].querySelector('input');input.value='  thích trăng ';cards[0].querySelector('form').dispatchEvent(new e.w.Event('submit',{cancelable:true,bubbles:true}));
    assert.deepEqual(e.state.run.modData[ID],{ghi:{L1:'thích trăng'}});assert.equal(JSON.stringify(e.state.run.modData[ROOT]),before,'đụng dữ liệu Tiên Duyên');
    assert(e.toasts.includes('Đã lưu ghi chú.'));assert.equal(hub(e).querySelector('.so-tay input').value,'thích trăng');
    c.tt.game.modAction(ID,'ghi_chu',{id:'khong_co',chu:'x'});assert.match(e.refusals.at(-1)[1],/không còn bên bạn/);
    const subs=e.subs.size;nav(e,'Bình Chọn').click();assert.equal(e.subs.size,subs-1,'rời trang phải dọn đăng ký');
    c.tt.game.modAction(ID,'mo_so',{});await sleep(20);assert(hub(e).querySelector('.so-tay'),'nút mở trang không chạy');
    assert.equal(e.w.vktTienTaiFramework.openPage(ID,'khong_co'),false);
    assert(e.w.vktTienTaiFramework.listMenuEntries().some(x=>x.modId===ID&&x.action==='mo_so'));
    assert.equal(e.bad.length,0,JSON.stringify(e.bad[0]));assert.equal(e.errs.length,0,e.errs[0]);
  }
  { // 2b. gõ trong ô nhập của Trung tâm không lọt thành phím tắt của game (lỗi gặp ở game thật 0.3.7d)
    const e=make(saves.day());child(e,ID,read('mau_mod_con/'+ID+'/main.js'));e.w.vktTienTaiFramework.openPage(ID,'so_tay');
    const got=[];e.w.addEventListener('keydown',x=>got.push(x.key));
    const press=(el,key,o={})=>{el.focus();el.dispatchEvent(new e.w.KeyboardEvent('keydown',{key,bubbles:true,composed:true,cancelable:true,...o}));};
    for(const el of [hub(e).querySelector('.search'),hub(e).querySelector('.so-tay input')]){press(el,'r');press(el,'1');press(el,'Backspace');press(el,' ');}
    assert.deepEqual(got,[]);press(hub(e).querySelector('.so-tay input'),'t',{altKey:true});assert.deepEqual(got,['t'],'tổ hợp Alt vẫn phải đi qua');
    press(hub(e).querySelector('.so-tay input'),'Escape');assert.equal(e.w.vktTienDuyenHub.active(),false,'Esc vẫn đóng Trung tâm');
  }
  { // 3. mã ngắn nhất trong hướng dẫn và trong ghi chú đầu tệp đều chạy thật
    const g=read('LAM_MOD_CON.md'),small=g.match(/```js\n(\(window\.tuTienMods[\s\S]*?)```/)[1];
    const head=read('main.js').split('*/')[0],note=head.slice(head.indexOf('(window.tuTienMods'),head.indexOf('Mẫu đầy đủ')).replace(/^ \*/gm,'');
    for(const code of [small,note]){const e=make(saves.day()),c=child(e,'mod_cua_toi',code);assert.deepEqual(c.logs,[]);
      assert.equal(e.w.vktTienTaiFramework.openPage('mod_cua_toi','trang'),true);assert.match(hub(e).querySelector('.embedded').textContent,/Ly Long/);assert.equal(e.bad.length,0);}
  }
  { // 4. khai sai: nói rõ phần nào, phần đúng vẫn chạy; trang lỗi không kéo đổ Trung tâm
    const e=make(saves.day()),fw=e.w.vktTienTaiFramework,base={modId:'thu_con',name:'Thử',version:'1.0.0'};
    let r=fw.registerMod({...base,pages:[{id:'a',name:'A'},{id:'hong',name:'Trang hỏng',mount(){throw Error('bùm');}}],menu:[{id:'x'}],stories:[{id:'x1',mode:'single',title:'T',text:'{first} ngồi bên đèn.'}],species:[{key:'sai'}],residence:'x'});
    assert.equal(r.ok,false);for(const t of [/residence: phải là một mảng/,/species\[0\]/,/pages\[0\]/,/menu\[0\]/])assert(r.errors.some(x=>t.test(x)),String(t)+JSON.stringify(r.errors));
    assert(!r.errors.some(x=>/pages\[1\]|stories/.test(x)));
    assert.equal(fw.openPage('thu_con','hong'),true);assert.match(hub(e).textContent,/Trang này của mod Thử bị lỗi/);nav(e,'Tổng quan').click();assert(!/Trang này của mod/.test(hub(e).querySelector('.content').textContent));
    assert.match(fw.registerMod(base).errors[0],/đã đăng ký rồi/);assert.match(fw.registerMod({...base,modId:ROOT}).errors[0],/ID mod con không hợp lệ/);assert.equal(fw.registerMod().ok,false);
    const html='<img src=x onerror=1>';fw.registerMod({...base,modId:'thu_html',pages:[{id:'pp',name:html,icon:'<b>',desc:html,mount(){}}]});assert(fw.openPage('thu_html','pp'));assert.equal(hub(e).querySelector('.nav img,.content h2 img,.description img'),null);
  }
  { // 5. pets(): bản sao chỉ đọc, đủ loại, chịu được save trống
    const e=make(saves.day()),fw=e.w.vktTienTaiFramework,p=fw.pets();assert.equal(p.find(x=>x.id==='U1').trust,80);assert.equal(p.find(x=>x.id==='Q1').gender,'nam');
    const s=JSON.stringify(e.state.run);p[0].trust=0;p[0].name='x';assert.equal(JSON.stringify(e.state.run),s);
    for(const run of [null,{},saves.moi(),saves.thieu(),saves.hong()])assert(Array.isArray(fw.pets(run)));
  }
  { // 5b. chuyện do mod con góp xen vào Song Tu thường, chuyện có sẵn vẫn còn
    const src=read('integration/base.js.part'),cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
    const body=cut('  function frameworkDualAfterglow(','  // Public extension point.');
    const f=new Function('frameworkText','frameworkStoryPacks','petMemoryHash','duyen20Scope','MOD_ID',body+'\nreturn frameworkDualAfterglow;')
      (x=>String(x),new Map([['con',[{id:'x1',mode:'single',title:'T',text:'{first} ngồi bên đèn.'},{id:'g9',mode:'group',title:'G',text:'{names} nhóm.'}]]]),s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7),()=>'s|1',ROOT);
    const one=new Set(),many=new Set();for(let i=0;i<80;i++){one.add(f({nam:1},['Lâm'],'r'+i).id);many.add(f({nam:1},['A','B'],'r'+i,'con').id);}
    assert(one.has('x1')&&one.has('s1')&&!one.has('g9'),[...one].join());assert.deepEqual([...many],['g9']);
  }
  { // 7. RC104: quà linh thú. Mẫu Quà Linh Thú và cách gắn mod của Item Forge (gọi ở đầu tệp)
    const Q='qua_linh_thu',IT='item.qua_linh_thu_nguyet_nha_boi',A='mod_con_nhan_qua_rc104',K=Q+'|'+IT,add=(e,id,ten)=>e.tt.content.items.set(id,{id,ten});
    const day=bond=>{const r=saves.day();delete r.active;delete r.tran;r.nhanVat.familiars=[{id:'H1',kind:'linh_thu',template:'enemy.cuu_vi_thien_ho',name:'Tiểu Hồ',realm:5,stage:1,bond},{id:'L1',kind:'thu',template:'enemy.ly_long',name:'Ly Long'}];return r;};
    const open=e=>{assert(e.w.vktTienTaiFramework.openPage(Q,'qua-linh-thu'));return hub(e).querySelector('.vkt-gift');};
    { const e=make(day(59)),c=child(e,Q,read('mau_mod_con/'+Q+'/main.js'));assert.deepEqual(c.logs,[]);
      assert.match(open(e).textContent,/chưa nạp được/);add(e,IT,'Nguyệt Nha Bội');nav(e,'Tổng quan').click();
      const row=open(e);assert.match(row.textContent,/Nguyệt Nha Bội.*Cần Thân thiết 60, cao nhất đang 59/s);assert(row.querySelector('button').disabled);
      assert.match(await why(e.act(A,{key:K,seed:'s',kiep:1})),/Cần Thân thiết 60/);assert(!e.state.run.nhanVat.tuiDo[IT]); }
    { const e=make(day(60));add(e,IT,'Nguyệt Nha Bội');child(e,Q,read('mau_mod_con/'+Q+'/main.js'));
      const old=structuredClone(e.state.run.modData[ROOT]),b=open(e).querySelector('button');assert(!b.disabled);b.click();b.click();await sleep(5);
      assert.equal(e.state.run.nhanVat.tuiDo[IT],1,'bấm đúp chỉ được một món');assert.deepEqual(e.state.run.modData[ROOT].modConQuaV1,{scope:'s|1',claims:{[K]:{petId:'H1',year:200}}});
      for(const k of Object.keys(old))assert.deepEqual(e.state.run.modData[ROOT][k],old[k],k);
      assert.match(hub(e).querySelector('.vkt-gift').textContent,/Đã nhận năm 200/);
      assert.match(await why(e.act(A,{key:K,seed:'s',kiep:1})),/Đã nhận/);assert.match(await why(e.act(A,{key:K,seed:'x',kiep:1})),/đã đổi/);assert.match(await why(e.act(A,{key:'la|item.la_x',seed:'s',kiep:1})),/chưa khai/);
      e.state.run.kiep=2;assert.equal(await why(e.act(A,{key:K,seed:'s',kiep:2})),'','kiếp sau nhận lại được');
      e.state.run.active={id:'x'};e.state.run.kiep=3;assert.match(await why(e.act(A,{key:K,seed:'s',kiep:3})),/kết thúc/);assert.equal(e.bad.length,0,JSON.stringify(e.bad[0])); }
    { // đoạn dán ở đầu tệp, mục Item Forge
      const line=read('LAM_MOD_CON.md').match(/```js\n(window\.vktTienTaiFramework\?\.registerMod[\s\S]*?)```/)[1],e=make(day(90)),r=e.w.eval(line);assert.equal(r.ok,true,JSON.stringify(r.errors));
      add(e,'item.mod_cua_toi_ngoc_boi','Ngọc Bội');assert(e.w.vktTienTaiFramework.openPage('mod_cua_toi','qua-linh-thu'));assert.match(hub(e).querySelector('.vkt-gift').textContent,/Tiểu Hồ muốn tặng bạn/); }
    { // khai sai
      const e=make(day(90)),fw=e.w.vktTienTaiFramework,r=fw.registerMod({modId:'thu_qua',name:'Thử',version:'1.0.0',gifts:[{item:'item.van_kiep_tien_tai_hoa_hinh_dan',bond:1},{item:'item.thu_qua_a',bond:0},{item:'item.thu_qua_b',trust:50,from:'sai'},{item:'item.thu_qua_c',trust:100,from:'enemy.ly_long'},{item:'item.thu_qua_c',bond:5}]});
      assert.equal(r.errors.length,4,JSON.stringify(r.errors));assert.match(r.errors[0],/của chính mod con/);assert.match(r.errors[1],/1 đến 100/);assert.match(r.errors[2],/from/);assert.match(r.errors[3],/đã khai/);
      add(e,'item.thu_qua_c','C');fw.openPage('thu_qua','qua-linh-thu');assert.equal(hub(e).querySelectorAll('.vkt-gift').length,1);assert.match(hub(e).querySelector('.vkt-gift').textContent,/Cần Tín Nhiệm 100/); }
  }
  { // 6. cổng cũ của mod con đã phát hành vẫn nguyên
    const e=make(saves.day()),fw=e.w.vktTienTaiFramework;assert.equal(fw.schema,'vkt-framework/1');
    assert.equal(fw.registerChild({schema:fw.schema,modId:'con_cu',name:'Cũ',version:'1.0.0',features:['menu-entry','dual-narrative']}),true);
    assert.equal(fw.registerMenuEntry({schema:fw.schema,modId:'con_cu',id:'mo',title:'Mở',action:'con_cu_mo'}),true);
    assert.equal(fw.registerStoryPack({schema:fw.schema,modId:'con_cu',scenes:[{id:'tra',mode:'group',title:'Trà',text:'{names} uống trà.'}]}),true);
    assert.equal(e.w.vktTienTaiBridge.schema,'vkt-addon/1');
  }
  console.log('PASS RC103: cổng mod con, mod mẫu, ghi chú đầu tệp (giả lập)');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
