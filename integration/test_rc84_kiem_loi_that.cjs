'use strict';
// RC84: các lỗi tìm thấy khi chơi thử game thật 0.3.5. Khung ở đây vẫn là GIẢ LẬP, không phải game thật.
const assert=require('assert/strict'),fs=require('fs'),path=require('path');
const {make,saves,ROOT}=require('./khung_gia_lap.cjs');process.on('unhandledRejection',()=>{});
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8'),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PARTS=['notice','base','ta_mach','khai_tong','am_thuc','phi_thang','module_menu','rc37_extensions','update_check','nghi_su','tang_phuong','rc39_hub','compose'];
const FOOD='item.van_kiep_tien_tai_am_thuc_';
const why=async p=>{try{await p;return '';}catch(e){return String(e?.message||e);}};
(async()=>{
  { // 1. vật phẩm có mã hạng: đếm gộp, trừ hạng thấp trước, không nhầm món tên gần giống
    const vktBag=new Function('localStorage','window',read('notice.js.part')+'\nreturn vktBag;')({getItem:()=>null,setItem(){}},undefined);
    assert.equal(vktBag.base('item.x~mhibo'),'item.x');assert.equal(vktBag.base('item.x'),'item.x');assert.equal(vktBag.base(undefined),'');
    const tuiDo={'item.x':1,'item.x~low':2,'item.x~top':1,'item.xy':9,'item.x_y~low':5};
    assert.equal(vktBag.count(tuiDo,'item.x'),4);assert.equal(vktBag.count(null,'item.x'),0);assert.equal(vktBag.count({'item.x~low':-3},'item.x'),0);
    const ctx={run:{nhanVat:{tuiDo}}},core={layKhoiTui(c,id,n){const b=c.run.nhanVat.tuiDo;if((b[id]||0)<n)return 0;b[id]-=n;if(!b[id])delete b[id];return n;}};
    assert.equal(vktBag.take(core,ctx,'item.x',3),3);assert.deepEqual(tuiDo,{'item.x~top':1,'item.xy':9,'item.x_y~low':5});
    assert.equal(vktBag.take(core,ctx,'item.x',2),1,'thiếu thì trả đúng số lấy được');assert.equal(vktBag.take({},ctx,'item.xy',1),0);
  }
  { // 2. món ăn hạng Hạ / Thượng vẫn mời được và bị trừ đúng một phần
    const run=saves.day();run.nhanVat.tuiDo={[FOOD+'chao_linh_tuc~low']:1,[FOOD+'chao_linh_tuc~top']:1};
    const e=make(run);assert.equal(await why(e.act('moi_linh_thien_rc58',{npcId:'c',dish:'chao_linh_tuc'})),'');
    assert.deepEqual(Object.keys(e.state.run.nhanVat.tuiDo).filter(k=>k.startsWith(FOOD+'chao')),[FOOD+'chao_linh_tuc~top']);
    assert(e.state.run.npc.c.haoCam>60);assert.equal(e.bad.length,0,JSON.stringify(e.bad[0]));
  }
  { // 3. pháp bảo Vạn Linh tự luyện (có mã hạng) vẫn cộng hưởng với công pháp
    const src=read('base.js.part'),a=src.indexOf('  const VKT_VAN_LINH_PAIRS'),b=src.indexOf("  const DUO_TECHNIQUE_ID");
    const f=new Function('vktBag',src.slice(a,b)+'\nreturn vktVanLinhLoadout;')({base:s=>String(s).split('~')[0]});
    const run=q=>({nhanVat:{kinhMach:{manh:[{item:'item.van_kiep_tien_tai_ly_long_trieu_tuc'}]},trangBi:{phapBao:'item.van_kiep_tien_tai_long_uyen_trieu_chau'+q,phu:'item.van_kiep_tien_tai_song_sinh_truong_menh_dang'+q}}});
    for(const q of ['','~mhibo','~low'])assert.deepEqual(f(run(q)),{pairs:['dragon'],lamp:true},q);
  }
  { // 4. luật 18 tuổi: mọi hành động tình cảm đều có thật và đều bị chặn khi nhân vật hoặc NPC chưa đủ tuổi
    const e=make(saves.day());
    const list=read('compose.js.part').match(/const list = \{([\s\S]*?)\n {4}\};/)[1].match(/(\w+): (?:npc\('(\w+)'\)|none|args)/g).map(x=>x.split(':')[0]);
    assert(list.length>=24,'danh sách ngắn bất thường: '+list.length);
    for(const name of list)assert(e.actions.has(name),'hành động không còn tồn tại: '+name);
    const args={id:'a',npcId:'a',link:'a',act:'om',kind:'invite'};
    for(const tuoi of [12,17,17.99,undefined]){
      const run=saves.day();run.nhanVat.tuoi=tuoi;const m=make(run);
      for(const name of list)assert.match(await why(m.act(name,args)),/đủ 18 tuổi/,name+' tuổi '+tuoi);
      assert.equal(m.bad.length,0,JSON.stringify(m.bad[0]));
    }
    const m=make(saves.day()),kid={id:'t',npcId:'t',link:'t',act:'om',kind:'invite'}; // 't' mới 10 tuổi
    for(const name of ['npc_dao_lu','npc_song_tu','dao_lu_yeu_cau_tuong_tac','tuc_can_song_tu_2014','benh_kieu_tuong_tac_rc76','td120_event','le_hoi_rc77','dai_hon_rc77','vkt_ta_mach_giam_giu'])
      assert.match(await why(m.act(name,kid)),/chưa đủ 18 tuổi/,name);
    for(const name of ['npc_song_tu','benh_kieu_tuong_tac_rc76','le_hoi_rc77'])assert.doesNotMatch(await why(m.act(name,args)),/18 tuổi/,name);
    // việc không tình cảm trong cùng hành động không bị khóa theo tuổi
    const y=saves.day();y.nhanVat.tuoi=14;assert.doesNotMatch(await why(make(y).act('vkt_ta_mach_giam_giu',{npcId:'a',act:'tha'})),/18 tuổi/);
    for(const id of ['benh_kieu_rc76','le_hoi_rc77','td120_home']){const k=make(y),el=k.w.document.createElement('div');k.w.document.body.append(el);k.panels.get(id).mount(el);
      assert.match(el.textContent,/đủ 18 tuổi/,id);assert.equal(el.querySelectorAll('button:not([disabled])').length,0,id+' còn nút bấm được');}
  }
  { // 5. ấu thú: không có hiện thân, không đổi dáng người, không cảnh thân mật
    const run=saves.day();run.nhanVat.familiars=[{id:'Y1',kind:'linh_thu',template:'enemy.ly_long_au_tu',name:'',realm:5,bond:100,stage:0,transformed:true}];
    run.modData[ROOT]={...run.modData[ROOT],familiarNpcLinks:{},familiarGenders:{Y1:'nu'}};
    const e=make(run);
    for(const [name,args] of [['linh_thu_tao_npc',{id:'Y1'}],['linh_thu_yeu_cau_than_mat',{id:'Y1',familiarId:'Y1',kind:'om'}],['linh_thu_song_tu',{id:'Y1'}]])
      assert.notEqual(await why(e.act(name,args)),'',name+' phải bị từ chối');
    assert.match(await why(e.act('linh_thu_tao_npc',{id:'Y1'})),/ấu thú/);assert.equal(e.bad.length,0,JSON.stringify(e.bad[0]));
  }
  { // 6. thể chất hậu duệ: YAML khớp mã nguồn, đúng tiền tố, và save cũ được đổi mã đúng người
    const yaml=['hau_due','thuc_tinh'].map(f=>read('../content/the_chat/van_kiep_tien_tai_'+f+'.yaml')).join('\n');
    const ids=[...yaml.matchAll(/^- id: (\S+)$/gm)].map(x=>x[1]);assert.equal(ids.length,14);assert.equal(new Set(ids).size,14);
    assert(ids.every(x=>x.startsWith('the_chat.van_kiep_tien_tai_hau_due_')));assert.equal((yaml.match(/^ {2}ti_le: 0$/gm)||[]).length,14,'không được ra ngẫu nhiên');
    const src=read('base.js.part'),a=src.indexOf('  const HAU_DUE_KHUON = '),b=src.indexOf('  const HAU_DUE_BY_TEMPLATE = ');
    const M=new Function(src.slice(a,b)+'\nreturn {ids:[...HAU_DUE_BODIES,...HAU_DUE_AWAKEN_BODIES].map(x=>x.id),vktHauDueMigrate,vktHauDueBaseBodyId};')();
    assert.deepEqual([...M.ids].sort(),[...ids].sort());
    const OLD='the_chat.vkt_hau_due_thien_ho',NEW='the_chat.van_kiep_tien_tai_hau_due_thien_ho';
    const run={npc:{kid:{constitution:OLD},big:{constitution:OLD+'_thuc_tinh'},other:{constitution:OLD}}};
    const data={dongSinhNativeV2:{scope:'s',pending:[{childId:'kid',hauDueBody:OLD},{childId:'big',hauDueBody:OLD}]},hauDueAwakenV1:{scope:'s',records:{big:{from:OLD,to:OLD+'_thuc_tinh'}}}};
    assert.equal(M.vktHauDueMigrate(run,data,{theChat:new Map()}),null,'game chưa nạp thì không đụng save');assert.equal(run.npc.kid.constitution,OLD);
    const patch=M.vktHauDueMigrate(run,data,{theChat:new Map(ids.map(x=>[x,{}]))});
    assert.equal(run.npc.kid.constitution,NEW);assert.equal(run.npc.big.constitution,NEW+'_thuc_tinh');assert.equal(run.npc.other.constitution,OLD,'người không có biên nhận thì không đụng');
    assert.equal(patch.dongSinhNativeV2.pending[0].hauDueBody,NEW);assert.equal(patch.hauDueAwakenV1.records.big.to,NEW+'_thuc_tinh');
    assert.equal(M.vktHauDueMigrate(run,{...data,...patch},{theChat:new Map(ids.map(x=>[x,{}]))}),null,'chỉ đổi một lần');
  }
  { // 7. nhãn tùy chọn: game thay nhãn dài hơn 60 ký tự bằng mã thô
    const labels=[...read('../mod.yaml').matchAll(/\{key: (\w+), label: (?:"([^"]+)"|([^,]+)),/g)].map(x=>[x[1],x[2]||x[3]]);
    assert(labels.length>=11);for(const [k,l] of labels)assert(l.length<=60,k+' dài '+l.length);
  }
  { // 8. lời nói với người chơi: không mã thô, không số lẻ, không hộp confirm của trình duyệt, không phông ngoài game
    const all=PARTS.map(f=>read(f+'.js.part')).join('\n');
    assert(!/Georgia/.test(all),'còn Georgia');assert(!/z-?index:\s*\d{4,}/i.test(all),'còn lớp hiển thị quá cao');
    for(const f of PARTS)assert(!/(^|[^.\w])confirm\('/m.test(read(f+'.js.part')),f+' còn confirm() của trình duyệt');
    const e=make(saves.day());for(const [id,def] of e.panels){const el=e.w.document.createElement('div');e.w.document.body.append(el);const off=def.mount(el);await sleep(2);
      const t=el.textContent+[...el.querySelectorAll('option')].map(o=>o.textContent).join(' ');
      assert(!/\b(bang_huu|quen_biet|dao_lu|tri_ky|ke_thu)\b/.test(t),id+' lộ mã quan hệ: '+t.match(/.{30}\b(bang_huu|quen_biet|dao_lu|tri_ky|ke_thu)\b.{10}/)?.[0]);
      assert(!/\d\.\d{6,}/.test(t),id+' lộ số lẻ');assert(!/\benemy\.\w+/.test(t),id+' lộ mã linh thú: '+t.match(/.{20}enemy\.\w+/)?.[0]);assert(!/0\.0\.3|0\.3\.0/.test(t),id+' nhắc bản game cũ');
      try{off?.();}catch{}el.remove();}
  }
  { // 9. hồi truyện Tà Mạch: chưa chọn gì thì nói "chưa trải qua", không nói "đã rẽ nhánh khác"
    const s=read('ta_mach.js.part');const i=s.indexOf('Chưa trải qua hồi truyện trước.'),j=s.indexOf('Lựa chọn trước đã dẫn sang nhánh khác.');assert(i>0&&j>i);
  }
  { // 10. nút trong bảng: game từ chối thì không được báo "Đã…"
    const run=saves.day();run.modData.vkt_ta_mach={...(run.modData.vkt_ta_mach||{}),path:'chinh'};
    const e=make(run);let got;e.actions.set('thu_tu_choi',null);
    const panel=[...e.panels.values()].find(p=>p.id==='td120_home'),el=e.w.document.createElement('div');e.w.document.body.append(el);panel.mount(el);
    const btn=[...el.querySelectorAll('button')].find(b=>/Hẹn cùng chung sống/.test(b.textContent));assert(btn,'thiếu nút mời');
    const id=el.querySelector('select').value;e.state.run.npc[id].song=false; // game sẽ từ chối
    btn.click();await sleep(20);assert.equal(e.refusals.length,1,JSON.stringify(e.refusals));assert.match(el.parentElement.textContent,/Chưa ghi được/);
  }
  { // 11. năm của game có phần lẻ (200,5; 1013,02): mọi tính năng theo năm vẫn phải chạy, và "mỗi năm một lần" vẫn đúng
    const all=PARTS.map(f=>read(f+'.js.part')).join('\n').split('\n').filter(l=>!l.trim().startsWith('//')).join('\n');
    assert(!/is(Safe)?Integer\((Number\()?\w+\??\.(nam|namSinh|namMat|namGap)\b/.test(all),'còn chỗ đòi năm của game là số nguyên');
    const src=read('base.js.part');
    for(const [KEY,action,pre] of [['THANH_LOAN','thanh_loan_truyen_thua_2020','thanh_loan'],['HOA_LOAN','hoa_loan_truyen_thua_2019','hoa_loan'],['HUYEN_QUY','huyen_quy_truyen_thua_2018','huyen_quy'],['HOA_LAN','hoa_lan_truyen_thua_2017','hoa_lan']]){
      const cut=n=>{const i=src.indexOf('  const '+KEY+'_'+n+' = ');assert(i>0,KEY+n);const j=src.indexOf(n==='TEMPLATES'?'});':']);',i)+3;return new Function(src.slice(i,j)+'\nreturn '+KEY+'_'+n+';')();};
      const template=Object.keys(cut('TEMPLATES')).find(t=>!/_au_/.test(t)),chapters=cut('CHAPTERS');
      const run=saves.day();run.nam=200.52;run.nhanVat.familiars=[{id:'P1',kind:/huyen_quy|loan|lan/.test(template)?'linh_thu':'thu',template,name:'',realm:4,stage:1,bond:90}];
      const e=make(run);let real=[...e.actions.keys()].find(k=>k===action)||[...e.actions.keys()].find(k=>k.startsWith(pre+'_truyen_thua'));assert(real,'thiếu hành động '+KEY);
      assert(src.includes("modAction(MOD_ID,'"+real+"',args)"),KEY+': giao diện gọi sai tên hành động');
      const args=i=>({id:'P1',expectedTemplate:template,expectedSeed:e.state.run.seed,expectedKiep:e.state.run.kiep,expectedYear:e.state.run.nam,chapter:chapters[i].id,choice:Object.keys(chapters[i].choices)[0]});
      let err=await why(e.act(real,args(0)));if(/Không đúng/.test(err)){run.nhanVat.familiars[0].kind='thu';const e2=make(run);err=await why(e2.act(real,args(0)));assert.equal(err,'',KEY+': '+err);continue;}
      assert.equal(err,'',KEY+': '+err);
      assert.match(await why(e.act(real,args(1))),/một chương mỗi năm/,KEY);
      e.year(1);assert.equal(await why(e.act(real,args(1))),'',KEY+' năm sau');
      assert.equal(e.bad.length,0,JSON.stringify(e.bad[0]));
    }
    { // Trà Hội, Hóa Oán: giao diện gửi năm tròn, hành động phải so năm tròn (đã từng lệch: nút sáng mà bấm vào báo "Đã đổi save")
      const run=saves.day();run.nam=200.52;const e=make(run),scope=run.seed+'|'+run.kiep;
      for(const [name,extra] of [['npc_tra_hoi_ket_giao_2010',{}],['npc_hoa_oan_gia_beta2',{confirmed:true}]]){
        assert.doesNotMatch(await why(e.act(name,{id:'a',scope,year:200,...extra})),/đổi save/,name);
        assert.match(await why(e.act(name,{id:'a',scope,year:199,...extra})),/đổi save/,name+' năm cũ');
      }
    }
    { // Đoạt Xá: người mất lúc giữa năm vẫn có trong danh sách
      const run=saves.day();run.nam=200.5;run.npc.v={ten:'Vong Nhân',song:false,biGiet:true,namSinh:150.25,namMat:199.75,canhGioi:3,danhPhan:'ke_thu',gioiTinh:'nam'};
      run.modData.vkt_ta_mach={...(run.modData.vkt_ta_mach||{}),path:'ta'};
      const e=make(run),el=e.w.document.createElement('div');e.w.document.body.append(el);e.panels.get('ta_thuat_rc37').mount(el);
      const o=[...el.querySelectorAll('option')].map(x=>x.textContent);assert(o.some(t=>/^Vong Nhân · thọ 49 · /.test(t)),JSON.stringify(o));
      assert.equal(await why(e.act('rc37_doat_xa',{npcId:'v',confirmed:true,seed:run.seed,kiep:run.kiep,year:run.nam})),'');
    }
  }
  { // 12. mọi hành động được gọi trong mã đều có đăng ký (đã từng gọi nhầm tên của chương Thanh Loan)
    const all=PARTS.map(f=>read(f+'.js.part')).join('\n').split('\n').filter(l=>!l.trim().startsWith('//')).join('\n'),e=make(saves.day());
    for(const m of all.matchAll(/modAction\??\.?\(\s*(?:MOD_ID|ID|ROOT_ID|'van_kiep_tien_tai'|'vkt_ta_mach'|'van_kiep_khai_tong_lap_thanh')\s*,\s*'(\w+)'/g))assert(e.actions.has(m[1]),'gọi hành động không tồn tại: '+m[1]);
  }
  { // 12b. trang Nhân Mạch của mod chỉ liệt kê người đã gặp
    const run=saves.day();run.npc.la={ten:'Người Lạ Nổi Danh',song:true,gioiTinh:'nam',danhPhan:undefined,namSinh:20,haoCam:0,chuaGap:true};
    const e=make(run),el=e.w.document.createElement('div');e.w.document.body.append(el);const def=[...e.panels.values()].find(p=>/Tiên Tài/.test(p.title||''));assert(def,'thiếu trang Tiên Tài');def.mount(el);await sleep(20);
    assert(/Chu Tước · /.test(el.textContent),'danh sách phải có người quen');
    assert(!/Người Lạ Nổi Danh/.test(el.textContent),'còn liệt kê người chưa gặp');
  }
  { // 12c. nút của game là <span> bọc <button>: khóa phải tới đúng <button> bên trong
    const all=PARTS.map(f=>read(f+'.js.part')).join('\n');
    assert(!/(makeButton|actionButton|kit\.button)\([^\n]*\);\s*\w+\.disabled\s*=/.test(all),'còn gán .disabled lên vỏ nút của game');
    const run=saves.day();run.nhanVat.tuiDo={[FOOD+'chao_linh_tuc']:3};run.modData[ROOT].vkt_am_thuc=undefined;run.npc.c.haoCam=100;
    const e=make(run),el=e.w.document.createElement('div');e.w.document.body.append(el);e.panels.get('bep_linh').mount(el);
    const btn=re=>[...el.querySelectorAll('button')].filter(b=>re.test(b.textContent));
    btn(/^(● )?Mua/)[0]?.click();btn(/Mua nguyên liệu|Mua sắm|Chợ/)[0]?.click();
    const tabs=btn(/./).slice(0,7).map(b=>b.textContent.replace('● ',''));let buy=0,cook=0,feast=0;
    for(const t of tabs){btn(/./).find(b=>b.textContent.replace('● ','')===t)?.click();
      for(const b of btn(/^Mua$/)){buy++;}
      for(const b of btn(/^(Chưa mở khóa|Thiếu nguyên liệu)$/)){cook++;assert.equal(b.disabled,true,t+': '+b.textContent+' phải khóa');}
      for(const b of btn(/^Mở (?!Bếp|Nhân)/)){const why=b.closest('[data-vkt-nt]')?.querySelector('small');if(why&&!/^Sẽ dùng/.test(why.textContent)){feast++;assert.equal(b.disabled,true,b.textContent+': '+why.textContent);}}}
    assert(cook>0&&feast>0,'không kiểm được nút nấu/mở tiệc: '+JSON.stringify([tabs,cook,feast,buy]));
  }
  { // 12d. Tà Mạch: đang chờ hồi thì khóa nút và ghi năm mở lại
    const run=saves.day();run.nam=200.5;Object.assign(run.modData.vkt_ta_mach,{path:'ta',lastStoryYear:199,lastPathYear:198,lastPurifyYear:199,lastAmendsYear:199,heat:20,karma:10});
    const e=make(run),el=e.w.document.createElement('div');e.w.document.body.append(el);e.panels.get('ta_mach').mount(el);const t=el.textContent;
    for(const s of ['Hồi kế tiếp chọn được từ năm 201','Đổi đạo lộ: mở lại từ năm 206','Tĩnh tâm: mở lại từ năm 201','Bồi hoàn: mở lại từ năm 203'])assert(t.includes(s),'thiếu: '+s);
    for(const re of [/^Hướng về Chính Đạo$/,/^Tĩnh tâm · /,/^Bồi hoàn · /])assert.equal([...el.querySelectorAll('button')].find(b=>re.test(b.textContent)).disabled,true,String(re));
    run.modData.vkt_ta_mach.lastStoryYear=190;run.modData.vkt_ta_mach.lastPurifyYear=190;const e2=make(run),el2=e2.w.document.createElement('div');e2.w.document.body.append(el2);e2.panels.get('ta_mach').mount(el2);
    assert(!/Hồi kế tiếp chọn được/.test(el2.textContent));assert.equal([...el2.querySelectorAll('button')].find(b=>/^Tĩnh tâm · /.test(b.textContent)).disabled,false);
  }
  { // 12e. cộng hưởng Đạo Lữ: đọc run.companions của game 0.3.5, chỉ số trận qua playerSheet, không đụng lượng cộng chỉ số gốc (statFactor)
    const T='item.van_kiep_tien_tai_',S=()=>({maxHp:1000,spellPower:80,spiritPerTurn:3,spiritMax:9,guard:.1,speed:100,sense:50,healFactor:1});
    const hooks=run=>{const e=make(run),got=[];e.mod.modify=(p,f)=>got.push([p,f]);e.entry.boot(e.tt,e.mod);const call=(p,x)=>got.filter(g=>g[0]===p).reduce((v,g)=>{const o=g[1]({...x,value:v});return o===undefined?v:v&&typeof v==='object'&&!Array.isArray(v)?{...v,...o}:o;},x.value);return {e,got,call};};
    const mk=(items,companions,extra)=>{const r=saves.day();r.modData.vkt_ta_mach.path='chanh';r.nhanVat.kinhMach.manh=items.map(x=>({item:T+x}));r.companions=companions;Object.assign(r,extra||{});return r;};
    const base=hooks(mk(['han_thuy_lien_tam'],[]));assert(!base.got.some(g=>g[0]==='statFactor'),'còn dùng statFactor: móc ấy là lượng cộng chỉ số gốc');
    assert.equal(base.call('playerSheet',{value:S()}).maxHp,1000,'không có ai đi cùng');
    for(const [code,f,dmg,up] of [['han_thuy_lien_tam',1.4,1.4,.25],['am_duong_luong_nghi',1.35,1.35,.3],['thanh_viem_dong_tam',1.5,1.65,.5]]){
      const h=hooks(mk([code],[{npc:'a',den:205}])),o=h.call('playerSheet',{value:S()});
      assert.deepEqual([o.maxHp,o.speed,o.sense,o.spellPower].map(x=>Math.round(x*100)/100),[1000*f,100*f,50*f,80],code);
      assert(Math.abs(h.call('breakthroughChance',{realm:5,value:.2})-(.2+up))<1e-9,code+' đột phá');
      const q=hooks(mk([code],[{npc:'a',den:205}],{tran:{ta:{},dongMinh:[{ma:'m0',npcId:'a',khiHuyet:9}],dich:[]}}));
      assert(Math.abs(q.call('damage',{attacker:{ma:'ta'},target:{ma:'d0'},skill:{elements:[]},isPreview:false,value:100})-100*dmg)<1e-6,code+' sát thương');
      assert(Math.abs(q.call('damage',{attacker:{ma:'m0'},target:{ma:'d0'},skill:{elements:[]},value:100})-100*dmg)<1e-6);assert.equal(q.call('damage',{attacker:{ma:'d0'},target:{ma:'ta'},skill:{elements:[]},value:100}),100,'không tăng cho địch');
    }
    assert.equal(hooks(mk(['han_thuy_lien_tam'],[{npc:'c',den:205}])).call('playerSheet',{value:S()}).maxHp,1000,'bạn bè đi cùng thì không cộng hưởng');
    assert.equal(hooks(mk(['han_thuy_lien_tam'],[{npc:'a',den:199}])).call('playerSheet',{value:S()}).maxHp,1000,'đã hết chuyến đồng hành');
    assert.equal(hooks(mk(['han_thuy_lien_tam'],[{npc:'c',den:205},{npc:'a',den:205}])).call('playerSheet',{value:S()}).maxHp,1400,'Đạo Lữ là người thứ hai');
    assert.equal(hooks(mk(['han_thuy_lien_tam'],undefined,{dongHanh:{npc:'a'}})).call('playerSheet',{value:S()}).maxHp,1400,'save cũ dùng dongHanh');
    assert.equal(hooks(mk(['huyen_quy_hau_tho','huyen_vu_ho_menh_giap'],[])).call('playerSheet',{value:S()}).maxHp,1050);
    assert.equal(hooks(mk(['song_sinh_truong_menh_dang'],[{npc:'a',den:205}])).call('playerSheet',{value:S()}).maxHp,1040);
  }
  { // 12f. mã danh phận thật của game: người thân không bao giờ bị lập dịch ước, bị giam hay được gợi ý làm Đạo Lữ; Gia yến nhận ra người nhà
    const KIN=['father','mother','con','chau','elder_sibling','younger_sibling','mentor','concubine'];
    for(const f of PARTS)assert(!/'(phu_the|phu_quan|the_tu|nhi_tu|do_de)'/.test(read(f+'.js.part')),f+': còn mã danh phận game không có');
    for(const k of KIN){
      const r=saves.day();r.nam=201;r.modData.vkt_ta_mach.contracts={};r.modData.vkt_ta_mach.heat=0;r.npc.c={...r.npc.c,danhPhan:k,haoCam:95};r.modData.vkt_ta_mach.captureChances={c:201};
      const e=make(r);await assert.rejects(e.act('vkt_ta_mach_ky_uoc',{confirmed:true,scope:'s:1',year:201,npcId:'c'}),/thân nhân/,k);
      await assert.rejects(e.act('vkt_ta_mach_bat_giu',{confirmed:true,scope:'s:1',year:201,npcId:'c'}),/thân nhân/,k);
    }
    const r=saves.day();r.nam=201;for(const n of Object.values(r.npc))if(n)n.danhPhan='quen_biet';r.npc.c.danhPhan='mother';r.npc.c.haoCam=60;for(const x of ['chao_linh_tuc','canh_thanh_tam','ngu_hoa_tra','duoc_huong_duong'])r.nhanVat.tuiDo[FOOD+x]=9;
    const e=make(r);await e.act('nt120_yen',{kind:'gia'});assert(e.state.run.npc.c.haoCam>60,'mẹ phải được dự Gia yến');
  }
  { // 12g. nút của mod trong hộp thoại của game: mở trong trung tâm; không có hộp nào thì dùng bảng của game như cũ
    const e=make(saves.day()),d=e.w.document,hud=d.createElement('div');hud.id='hud';
    assert.match(read('rc39_hub.js.part'),/showPanel\(id,page\)/);assert.match(read('compose.js.part'),/showPanel\?\.\(id,page\)/);
    const tab=(e.slots||[]).filter(s=>s[0]==='characterTab').map(s=>s[1].id);assert(tab.includes('tien_duyen_trung_tam')&&tab.includes('am_thuc'),JSON.stringify(tab));
  }
  { // 12h. thắng trận với người thật → cơ hội Giam Giữ. Dữ liệu y như game 0.3.5: combatEnd phát khi sự kiện ev.nguoi_o_ra_tay CÒN mở, enemies là id NPC
    const mk=(path,extra)=>{const r=saves.day();r.modData.vkt_ta_mach.path=path;r.active={id:'ev.nguoi_o_ra_tay',vars:{dich:'d'}};Object.assign(r,extra||{});return make(r);};
    const end=(e,p)=>{for(const f of e.events.get('combatEnd')||[])f(p);};
    const chances=e=>Object.keys(e.state.run.modData.vkt_ta_mach.captureChances||{});
    const close=async e=>{e.state={...e.state,run:{...structuredClone(e.state.run),active:null}};e.notify();await sleep(20);};
    const e=mk('ta');end(e,{result:'win',enemies:['d']});await sleep(20);assert.deepEqual(chances(e),[],'sự kiện chưa khép thì chưa ghi');
    await close(e);assert.deepEqual(chances(e),['d']);assert(e.toasts.some(t=>/có thể bắt giữ Đối Đầu/.test(t)),JSON.stringify(e.toasts));
    for(const [why,path,p] of [['thua','ta',{result:'lose',enemies:['d']}],['bỏ chạy','ta',{result:'flee',enemies:['d']}],['đi Chính Đạo','chinh',{result:'win',enemies:['d']}],['quái thường','ta',{result:'win',enemies:['enemy.soi']}],['người đã chết','ta',{result:'win',enemies:['g']}]]){
      const q=mk(path);end(q,p);await sleep(5);await close(q);assert.deepEqual(chances(q),[],why);
    }
  }
  { // 12i. học nhanh bí phương: cuốn chưa đủ bậc nghề không được làm hỏng các cuốn học được (đo ở game 0.3.5: 15 cuốn, chỉ 2 cuốn đủ bậc, bản cũ học được 0)
    const r=saves.day(),B=r.nhanVat.tuiDo;r.nhanVat.donPhuong=[];for(const k of ['de','kho1','kho2','de2'])B['item.dp_'+k]=1;const e=make(r),C=e.tt.core,W=e.w;
    e.tt.content.donPhuong=new W.Map(['de','kho1','kho2','de2'].map(k=>['dp.'+k,{id:'dp.'+k}]));
    for(const k of ['de','kho1','kho2','de2'])e.tt.content.items.set('item.dp_'+k,{id:'item.dp_'+k,ten:'Bí phương '+k,loai:'don_phuong',day:'dp.'+k});
    let calls=0;const learn=(c,id)=>{calls++;if(/kho/.test(id))return 'Ngươi đọc được chữ nhưng chưa hiểu được ý.';c.run.nhanVat.donPhuong.push(id);return undefined;};
    C['progress/luyen_che']={hocDonPhuong:learn};
    C['kernel/effects']={...(C['kernel/effects']||{}),useItem(c,id){c.run.nhanVat.tuiDo[id]--;const why=learn(c,e.tt.content.items.get(id).day);if(why)throw new e.LoiNguoiChoi(why);}};
    await e.act('hoc_nhanh_bi_phuong_2013',{});const nv=e.state.run.nhanVat;
    assert.deepEqual([...nv.donPhuong].sort(),['dp.de','dp.de2']);assert.deepEqual(['de','kho1','kho2','de2'].map(k=>nv.tuiDo['item.dp_'+k]||0),[0,1,1,0]);
    assert(e.notices.some(t=>/Đã học 2 bí phương/.test(t)&&/Giữ lại 2 cuốn/.test(t)),JSON.stringify(e.notices));
    await assert.rejects(e.act('hoc_nhanh_bi_phuong_2013',{}),/Chưa học được cuốn nào trong 2 cuốn/);assert.equal(e.state.run.nhanVat.tuiDo['item.dp_kho1'],1);
  }
  { // 12k. danh sách lập dịch ước không liệt kê đạo lữ và người thân; người ép được đứng trước
    const r=saves.day();r.modData.vkt_ta_mach.contracts={};r.npc.c={...r.npc.c,ten:'An Mẫu',danhPhan:'mother'};r.npc.d={...r.npc.d,ten:'Ưng Tam',danhPhan:'quen_biet'};
    const e=make(r),box=e.w.document.createElement('div');e.w.document.body.append(box);e.panels.get('ta_mach').mount(box,{state:()=>e.state,subscribe:()=>()=>{}});await sleep(30);
    const names=[...box.querySelectorAll('select')].flatMap(x=>[...x.options].map(o=>o.textContent)).filter(t=>/ · /.test(t));
    assert(names.length>1,JSON.stringify(names));assert(!names.some(t=>/An Mẫu|Lâm Uyển|Bạch Vân/.test(t)),JSON.stringify(names));
    const foe=names.findIndex(t=>/Kẻ thù|Tử thù|Hiềm khích/.test(t)),ok=names.findIndex(t=>/Ưng Tam/.test(t));assert(ok>=0&&(foe<0||ok<foe),JSON.stringify(names));
  }
  { // 12l. Nhân Mạch: nhãn quan hệ thật, nút kết duyên theo đúng bước của game, và nhớ người đang chọn khi sang trang khác
    const r=saves.song();r.npc.c={...r.npc.c,ten:'An Mẫu',danhPhan:'mother',haoCam:70};r.npc.d={...r.npc.d,ten:'Ưng Tam',danhPhan:'quen_biet',haoCam:20,namGap:198};
    const e=make(r);e.tt.game.personCard=loc=>({person:{npcId:loc.id},...(loc.id==='d'?{bondCommand:{kind:'befriend',blocked:{reason:'years',years:1.9800000000000182}}}:loc.id==='b'?{bondCommand:{kind:'propose'}}:{})});
    const open=async()=>{const box=e.w.document.createElement('div');e.w.document.body.append(box);e.panels.get('bang_tien_tai').mount(box,{state:()=>e.state,subscribe:()=>()=>{}});await sleep(40);return box;};
    let box=await open();const pick=async n=>{[...box.querySelectorAll('#vkt-npc-results button')].find(b=>b.textContent.startsWith(n)).click();await sleep(10);};
    const bond=()=>box.querySelector('[data-npc-action="bond"]'),sel=()=>box.querySelector('#vkt-npc-selected').textContent,tea=()=>box.querySelector('#vkt-npc-tea-status').textContent;
    await pick('An Mẫu');assert.match(sel(),/An Mẫu · Nữ · Mẹ · Hảo cảm 70/);assert(bond().disabled&&/không có bước kết duyên/.test(bond().title),bond().title);assert(!/Kết giao gốc/.test(tea()),tea());
    await pick('Bạch Vân');assert.equal(bond().textContent,'Ngỏ ý (game)');assert(!bond().disabled);assert.match(tea(),/Ngỏ ý: đủ điều kiện/);
    await pick('Ưng Tam');assert.equal(bond().textContent,'Kết giao (game)');assert(bond().disabled);assert.match(bond().title,/còn 2 năm/);assert.match(tea(),/Kết giao gốc: cần 60/);
    box=await open();assert.match(sel(),/Ưng Tam/,'mở lại bảng phải còn người đang chọn');
    e.state={...e.state,run:{...structuredClone(e.state.run),kiep:9}};box=await open();assert(!/Ưng Tam/.test(sel()),'kiếp khác thì không giữ lựa chọn cũ');
  }
  { // 12m. Người mới: chưa có linh thú, chưa chọn ai thì không bày nút bấm vào chỉ để bị từ chối; thiếu tiền thì khóa lựa chọn chương; danh sách ảnh riêng dễ đọc
    const mount=async(e,id)=>{const box=e.w.document.createElement('div');e.w.document.body.append(box);e.panels.get(id).mount(box,{state:()=>e.state,subscribe:()=>()=>{}});await sleep(40);return box;};
    const moi=make(saves.moi()),b0=await mount(moi,'bang_tien_tai');
    assert(b0.querySelector('#vkt-pet-results').closest('details').classList.contains('vkt-none-yet'));assert.match(b0.querySelector('#vkt-pet-results').textContent,/Chưa sở hữu linh thú/);
    assert(b0.querySelector('#vkt-npc-selected').closest('details').classList.contains('vkt-none-picked'));
    const e=make(saves.song()),b1=await mount(e,'bang_tien_tai'),pets=b1.querySelector('#vkt-pet-results').closest('details'),people=b1.querySelector('#vkt-npc-selected').closest('details');
    assert(!pets.classList.contains('vkt-none-yet'),'có linh thú thì phải hiện đủ nút');
    [...b1.querySelectorAll('#vkt-npc-results button')][0].click();await sleep(10);assert(!people.classList.contains('vkt-none-picked'),'đã chọn người thì phải hiện nút');
    const css=[...b1.querySelectorAll('style')].map(x=>x.textContent).join('');assert(css.includes('.vkt-none-yet>')&&css.includes('.vkt-none-picked [data-npc-action]'));
    const ngheo=saves.day();ngheo.nhanVat.linhThach=110;const n=make(ngheo),tm=await mount(n,'ta_mach'),nut=t=>[...tm.querySelectorAll('button')].find(x=>x.textContent.startsWith(t));
    if(nut('Giữ lấy bí ấn')){assert(nut('Giữ lấy bí ấn').disabled,'110 linh thạch không đủ 120');assert(!nut('Đốt tàn chương').disabled,'đủ 100 thì mở');assert.match(tm.textContent,/Đang có 110 linh thạch/);}
    else assert.fail('không thấy hồi mở đầu Tà Mạch');
    const anh=saves.song();anh.npc.la={ten:'Người Lạ',song:true,gioiTinh:'nam',danhPhan:'quen_biet',chuaGap:true,namSinh:100,haoCam:0};anh.npc.t1={ten:'Trùng Tên',song:true,gioiTinh:'nam',danhPhan:'quen_biet',namSinh:100,haoCam:3};anh.npc.t2={...anh.npc.t1};
    const pa=await mount(make(anh),'anh_rieng_rc36').catch(()=>null)||await mount(make(anh),[...make(anh).panels.keys()].find(k=>/anh/.test(k)));
    const op=[...pa.querySelector('select').options].map(o=>o.textContent),nm=op.filter(t=>t.startsWith('Nhân Mạch'));
    assert.match(nm[0],/Đạo lữ/i,'Đạo Lữ đứng đầu: '+nm[0]);assert.match(nm.at(-1),/Người Lạ · Chưa gặp/,'người chưa gặp xuống cuối');assert(nm.some(t=>/Trùng Tên .*#2$/.test(t)),nm.join('|'));
    assert(!op.some(t=>/ · (la|t1|t2)$/.test(t)),'không hiện mã nội bộ');
    for(const x of [moi,e,n])assert.deepStrictEqual([...x.bad,...x.errs],[]);
  }
  { // 12n. Nạp ô lưu khác, khôi phục backup: cảnh linh thú cũ nằm trong save không được bật lên như vừa xảy ra; cảnh mới thật thì vẫn hiện
    const e=make(saves.song()),canh=(key,year)=>({key,id:'Q1',year,month:1,kind:'hug',species:'thien_ho',gender:'nam',title:'Ôm',name:'Tiểu Bạch',stage:'Tri Kỷ',transformed:true,text:'Cảnh thử.',gift:''});
    const dat=async(run)=>{e.state={...e.state,run};e.notify();await sleep(30);};const mo=()=>e.modals.filter(m=>/Ôm/.test(m.title)).length;
    const khac=structuredClone(e.state.run);khac.seed='khac';khac.modData.van_kiep_tien_tai.lastPetScene=canh('cu|1',150);await dat(khac);assert.equal(mo(),0,'nạp save khác không bật cảnh cũ');
    const lui=structuredClone(khac);lui.modData.van_kiep_tien_tai.lastPetScene=canh('cu|2',140);await dat(lui);assert.equal(mo(),0,'khôi phục bản cũ cùng kiếp cũng không bật');
    const moi=structuredClone(lui);moi.modData.van_kiep_tien_tai.lastPetScene=canh('moi|1',Math.floor(moi.nam));await dat(moi);assert.equal(mo(),1,'cảnh vừa xảy ra vẫn phải hiện');
    assert.deepStrictEqual([...e.bad,...e.errs],[]);
  }
  { // 13. thẻ NPC: không có gì để hiện thì ẩn cả nhãn; trẻ con và thân nhân không có nút dịch ước
    const run=saves.day();run.nhanVat.tuiDo={};run.modData.vkt_ta_mach={...(run.modData.vkt_ta_mach||{}),path:'ta',contracts:{}};run.npc.kid={ten:'Bé',song:true,gioiTinh:'nu',danhPhan:'con',namSinh:200.4,haoCam:50};run.npc.lone={ten:'Khách',song:true,gioiTinh:'nu',danhPhan:'quen_biet',namSinh:120,haoCam:20,canhGioi:1};
    const e=make(run),card=(slot,id)=>{const d=e.slots.find(x=>x[0]==='npcCard'&&x[1].id===slot)[1],w=e.w.document,box=w.createElement('div'),tag=w.createElement('span'),el=w.createElement('div');tag.className='mod-nhan-mod';box.append(tag,el);w.body.append(box);d.mount(el,{state:()=>e.state,subscribe(){return()=>{}}},id);return box;};
    for(const slot of ['linh_thu_tam_khe','vkt_am_thuc_moi_mon','vkt_ta_mach_dich_uoc'])assert.equal(card(slot,'kid').style.display,'none',slot+' phải ẩn');
    assert.notEqual(card('vkt_ta_mach_dich_uoc','lone').style.display,'none');assert.match(card('vkt_ta_mach_dich_uoc','lone').textContent,/Dịch Ước/);
  }
  console.log('PASS RC84 mã hạng / luật 18 tuổi / ấu thú / thể chất hậu duệ / nhãn và lời hiển thị / từ chối không báo thành công');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
