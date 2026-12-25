// RC85 · Tình Phù của Bệnh Kiều (đặt bùa → đòi cưới, luôn do người chơi chọn) và con bán yêu thật thay cho thể chất tự chế.
const {make,saves,ROOT}=require('./khung_gia_lap.cjs'),assert=require('assert'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const TOC={'toc.ho':{ten:'Hồ tộc'},'toc.xa':{ten:'Xà tộc'},'toc.giao':{ten:'Giao tộc'},'toc.hung':{ten:'Hùng tộc'}};
const game=e=>{ // phần của game thật mà khung chưa có: danh sách tộc, thể chất huyết mạch, toc trên khuôn thú
  const M=e.w.Map;e.tt.content.tocYeu=new M(Object.entries(TOC));e.tt.content.theChat=new M([['the_chat.huyet_ho',{ten:'Hồ huyết',huyet_mach:{toc:'ho'}}],['the_chat.huyet_giao',{ten:'Giao huyết',huyet_mach:{toc:'giao'}}]]);
  for(const [id,x] of [['enemy.cuu_vi_thien_ho',{ten:'Cửu Vĩ Thiên Hồ',toc:'ho'}],['enemy.ly_long',{ten:'Ly Long'}],['enemy.mac_ngoc_linh_mieu',{ten:'Mặc Ngọc Linh Miêu'}]])e.tt.content.enemies.set(id,x);
  e.tt.core['character/half_blood']={bloodConstitutionOf:(c,t)=>[...c.theChat].map(([id,v])=>({id,...v})).find(v=>v.huyet_mach.toc===t)};
  e.tt.core['character/family_inherit']={temperFromRoot:()=>'kha'};return e;};
(async()=>{
  const nguoi=(o={})=>({ten:'Liễu Yên',song:true,gioiTinh:'nu',danhPhan:'bang_huu',namSinh:150,haoCam:70,canhGioi:2,...o});
  const kieu=(o={})=>({variant:'ghen_tuong',since:195,source:'ban',trust:30,obsession:60,careYear:199,careCount:1,countedUntil:199,chapter:0,...o});
  const tao=(r,n,opt)=>{const run=saves.day();run.nam=200.5;run.nhanVat.tuoi=30;run.npc.L=nguoi(n);const e=make(run,opt);const d=e.state.run.modData[ROOT];d.benhKieuV1={scope:run.seed+'|'+run.kiep,seen:{L:'ban'},npcs:{L:kieu(r)}};return e;};
  const R=e=>e.state.run.modData[ROOT].benhKieuV1.npcs.L,nam=(e,rnd)=>{e.rnd=()=>rnd;e.year(1);return e.act('vkt_nhip_nam',{seed:e.state.run.seed,kiep:e.state.run.kiep});},cu=(e,act)=>e.act('benh_kieu_bua_rc85',{npcId:'L',act});
  { // đặt bùa → bỏ mặc → đòi cưới → bỏ mặc → tự thôi; không đụng gì của game
    const e=tao(),goc=JSON.stringify(e.state.run.npc.L);await nam(e,0.99);assert(!R(e).bua,'xúc xắc trượt thì thôi');
    await nam(e,0);assert.equal(R(e).bua.stage,'bua');assert(e.notices.some(t=>/chỉ đỏ ngấm chu sa/.test(t)&&/Tình Phù/.test(t)),e.notices.join('|'));
    await nam(e,0);assert.equal(R(e).bua.stage,'cuoi');assert(e.notices.some(t=>/Kiệu hoa dừng ngay trước cửa/.test(t)));
    await nam(e,0);assert.equal(R(e).bua,null);for(let i=0;i<4;i++){await nam(e,0);assert(!R(e).bua,'phải nghỉ sáu năm');}
    assert.equal(JSON.stringify(e.state.run.npc.L),goc,'không đổi danh phận hay hảo cảm của game');assert.deepStrictEqual([...e.bad,...e.errs],[]);
  }
  { // giả vờ trúng bùa → đòi cưới ngay → nhận lời: hôn ước của mod, danh phận game giữ nguyên
    const e=tao();await nam(e,0);await assert.rejects(cu(e,'nhan'),/đã qua/);await assert.rejects(cu(e,'noi_thang'),/tin cậy từ 40/);await assert.rejects(cu(e,'constructor'),/đã qua/);
    await cu(e,'vo');assert.equal(R(e).bua.stage,'cuoi');const t=R(e).trust,o=R(e).obsession;await cu(e,'nhan');
    assert.equal(R(e).trust,t+10);assert.equal(R(e).obsession,o-15);assert(R(e).hen>0);assert.equal(R(e).bua,null);assert.equal(e.state.run.npc.L.danhPhan,'bang_huu');assert(/bước kết duyên của game/.test(e.notices.at(-1)));
  }
  for(const [act,st,re] of [['pha','bua',/tro bay/],['noi_thang','bua',/hỏi thẳng/],['tu_choi','cuoi',/gấp hỉ phục/],['tron','cuoi',/ba dặm/]]){
    const e=tao({trust:45,bua:{stage:st,year:200}});await cu(e,act);assert.equal(R(e).bua,null);assert.match(e.notices.at(-1),re);}
  { // không xảy ra khi: tắt tùy chọn, chấp niệm thấp, chưa đủ tuổi, đã có người khác đang đặt bùa
    let e=tao({}, {}, {options:{benh_kieu_bua:false}});await nam(e,0);assert(!R(e).bua);
    e=tao({obsession:20});await nam(e,0);assert(!R(e).bua);
    e=tao({}, {namSinh:190});await nam(e,0);assert(!R(e).bua,'người dưới 18 tuổi');
    e=tao();e.state.run.nhanVat.tuoi=15;await nam(e,0);assert(!R(e).bua,'người chơi dưới 18 tuổi');
    e=tao({bua:{stage:'bua',year:200}});e.state.run.nhanVat.tuoi=15;await assert.rejects(cu(e,'pha'),/18 tuổi/);
  }
  { // bảng: đủ nút theo bước, nút thiếu tin cậy thì khóa kèm lý do
    const e=tao({bua:{stage:'bua',year:200}}),el=e.w.document.createElement('div');e.w.document.body.append(el);e.panels.get('benh_kieu_rc76').mount(el);
    const nut=()=>[...el.querySelectorAll('[data-vkt-bua-act]')];assert.deepEqual(nut().map(b=>b.dataset.vktBuaAct),['noi_thang','pha','vo']);assert(nut()[0].disabled&&/cần tin cậy 40/.test(nut()[0].textContent));
    nut()[2].click();await wait(40);assert.equal(R(e).bua.stage,'cuoi');assert.deepEqual(nut().map(b=>b.dataset.vktBuaAct),['nhan','tu_choi','tron']);assert.match(el.querySelector('[data-vkt-bua-ke]').textContent,/giả vờ mơ màng/);
    nut()[1].click();await wait(40);assert(!el.querySelector('[data-vkt-bua]'));assert.match(el.querySelector('[data-vkt-bua-ke]').textContent,/gấp hỉ phục/);
  }
  for(const lang of ['en','zh'])for(const v of ['si_tinh','ghen_tuong','kiem_soat','tu_huy'])for(const st of ['bua','cuoi']){ // EN/ZH không sót chữ Việt
    const e=tao({variant:v,bua:{stage:st,year:200}},{ten:'Lin'}),el=e.w.document.createElement('div');e.w.vktI18n.lang=()=>lang;e.w.document.body.append(el);e.panels.get('benh_kieu_rc76').mount(el);
    const b=el.querySelector('[data-vkt-bua]'),t=b.textContent+[...b.querySelectorAll('button')].map(x=>x.title).join('');assert(!/[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i.test(t)&&!/\{ten\}|undefined/.test(t),lang+' '+t);}
  { // Con bán yêu: Đạo Lữ là linh thú Hóa Hình thì con sinh SAU khi có RC85 mang huyết mạch của tộc
    const dung=(template,kid={})=>{const run=saves.song();const pet=run.nhanVat.familiars.find(f=>f.id==='C1');pet.template=template;pet.transformed=true;pet.realm=5;pet.bond=100;
      const link=run.modData[ROOT].familiarNpcLinks.C1;run.npc[link].danhPhan='dao_lu';run.npc[link].song=true;run.family={members:[],pending:[]};const e=game(make(run));e.link=link;
      e.sinh=(o={})=>{const r=e.state.run;r.npc.be={ten:'Tiểu Hồ',song:true,gioiTinh:'nu',danhPhan:'con',generation:1,namSinh:r.nam,parents:['player',link],spiritRoot:{pham:'song',he:['kim','moc']},haoCam:50,canhGioi:0,...kid,...o};r.family.members.push('be');};return e;};
    let e=dung('enemy.cuu_vi_thien_ho');await nam(e,0.5);await nam(e,0.5);e.sinh();await nam(e,0.5);
    assert.equal(e.state.run.npc.be.bloodline,'ho');assert.equal(e.state.run.npc.be.constitution,'the_chat.huyet_ho');assert(e.notices.some(t=>/bán yêu, mang huyết mạch Hồ tộc/.test(t)));
    e=dung('enemy.ly_long',{constitution:'the_chat.hoang_co'});await nam(e,0.5);await nam(e,0.5);e.sinh();await nam(e,0.5);assert.equal(e.state.run.npc.be.bloodline,'giao','loài game chưa ghi tộc');assert.equal(e.state.run.npc.be.constitution,'the_chat.hoang_co','thể chất quý nhận từ cha mẹ phải giữ');
    e=dung('enemy.mac_ngoc_linh_mieu');await nam(e,0.5);await nam(e,0.5);e.sinh();await nam(e,0.5);assert(!e.state.run.npc.be.bloodline,'loài không có tộc thì con là người thường');
    e=dung('enemy.cuu_vi_thien_ho');e.sinh({namSinh:e.state.run.nam-3,constitution:'the_chat.van_kiep_tien_tai_hau_due_thien_ho'});await nam(e,0.5);await nam(e,0.5);assert.equal(e.state.run.npc.be.constitution,'the_chat.van_kiep_tien_tai_hau_due_thien_ho','con cháu cũ giữ nguyên');assert(!e.state.run.npc.be.bloodline);
    assert.deepStrictEqual([...e.bad,...e.errs],[]);
  }
  { // Đồng Sinh Đan: cũng ra bán yêu; Bảo Thai Liên nâng linh căn hai bậc
    const run=saves.song(),pet=run.nhanVat.familiars.find(f=>f.id==='C1');pet.template='enemy.cuu_vi_thien_ho';pet.transformed=true;pet.realm=5;pet.bond=100;const link=run.modData[ROOT].familiarNpcLinks.C1;run.npc[link].danhPhan='dao_lu';
    const sc=run.seed+'|'+run.kiep,due=run.nam-0.1;run.npc.be={ten:'Tiểu Hồ',song:true,gioiTinh:'nu',danhPhan:'con',generation:1,namSinh:due,parents:['player',link],spiritRoot:{pham:'tap',he:['kim','moc','thuy']},haoCam:50,canhGioi:0};run.family={members:['be'],pending:[]};
    const it='item.van_kiep_tien_tai_cuu_chuyen_bao_thai_lien';run.nhanVat.tuiDo[it]=1;
    const e=game(make(run));e.state.run.modData[ROOT].thaiCareV1={scope:sc,status:'waiting',kind:'bao_thai',item:it,partner:link,due,memberIds:[]};e.tt.content.items.has(it)||e.tt.content.items.set(it,{ten:'Cửu Chuyển Bảo Thai Liên'});
    await e.act('gia_that_hoan_tat_duong_thai_2013',{});assert.equal(e.state.run.npc.be.spiritRoot.pham,'thien',JSON.stringify(e.state.run.modData[ROOT].thaiCareV1));assert(!e.state.run.nhanVat.tuiDo[it]);
    e.state.run.modData[ROOT].dongSinhNativeV2={scope:sc,pending:[{result:'waiting',scope:sc,partner:link,due,childIds:[],petId:'C1',petTemplate:'enemy.cuu_vi_thien_ho'}]};
    await e.act('dong_sinh_hoan_tat_2016',{});assert.equal(e.state.run.npc.be.bloodline,'ho');assert.equal(e.state.run.modData[ROOT].dongSinhNativeV2.pending[0].blood,'ho');
  }
  console.log('PASS RC85 Tình Phù và đòi cưới do người chơi chọn / con bán yêu theo tộc của game / Bảo Thai Liên hai bậc');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
