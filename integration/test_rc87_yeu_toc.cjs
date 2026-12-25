// RC87 · Linh thú Hóa Hình thành yêu tộc thật (npc.race): tạo mới thì nhận tộc theo tùy chọn; người có sẵn chỉ đổi khi người chơi bấm nút, đổi lại được.
const {make,saves,ROOT}=require('./khung_gia_lap.cjs'),assert=require('assert'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const game=(e,{ghet=false,tho=500}={})=>{const M=e.w.Map;e.tt.content.tocYeu=new M([['toc.ho',{ten:'Hồ tộc'}],['toc.giao',{ten:'Giao tộc'}]]);
  for(const [id,x] of [['enemy.cuu_vi_thien_ho',{ten:'Cửu Vĩ Thiên Hồ',toc:'ho'}],['enemy.ly_long',{ten:'Ly Long'}],['enemy.mac_ngoc_linh_mieu',{ten:'Mặc Ngọc Linh Miêu'}]])e.tt.content.enemies.set(id,x);
  e.tt.core['character/cross_mate']={tribeDisfavors:()=>ghet?'lạnh nhạt':undefined};e.tt.core['character/npc_items']={npcLifespan:n=>n.race?tho*1.5:tho};return e;};
const dung=(template,{npc={},opt,g}={})=>{const run=saves.song(),pet=run.nhanVat.familiars.find(f=>f.id==='C1');pet.template=template;pet.transformed=true;pet.realm=5;pet.bond=100;
  const id=run.modData[ROOT].familiarNpcLinks.C1;Object.assign(run.npc[id],{byMod:ROOT,song:true,danhPhan:'dao_lu',haoCam:88,...npc});const e=game(make(run,opt),g);e.id=id;
  const s=e.slots.find(([n,d])=>n==='npcCard'&&d.id==='linh_thu_tam_khe')[1];e.the=()=>{const el=e.w.document.createElement('div');e.w.document.body.append(el);s.mount(el,{state:()=>e.state,subscribe:e.tt.subscribe},e.id);return el;};
  e.n=()=>e.state.run.npc[e.id];e.doi=(on,x={})=>e.act('linh_thu_yeu_toc_rc87',{npcId:e.id,on,seed:e.state.run.seed,kiep:e.state.run.kiep,...x});return e;};
(async()=>{
  { // Người có sẵn không tự đổi; bấm nút thì đổi, chỉ thêm đúng một trường, rồi đổi lại được
    const e=dung('enemy.cuu_vi_thien_ho'),goc=JSON.stringify(e.n());e.year(5);assert.equal(JSON.stringify(e.n()),goc,'không tự đổi NPC cũ');
    const el=e.the(),nut=()=>el.querySelector('[data-vkt-toc]');assert.equal(nut().textContent,'Nhận Hồ tộc');nut().click();await wait(30);
    assert.equal(e.n().race,'ho');const {race,...con}=e.n();assert.equal(JSON.stringify(con),goc,'chỉ thêm trường race');assert.equal(nut().textContent,'Trở lại làm người');
    nut().click();await wait(30);assert.equal(JSON.stringify(e.n()),goc,'đổi lại như cũ');assert.deepStrictEqual([...e.bad,...e.errs,...e.refusals],[]);
  }
  { // Loài game chưa ghi tộc vẫn đúng tộc; loài không có tộc thì không có nút và hành động bị từ chối
    let e=dung('enemy.ly_long');await e.doi(true);assert.equal(e.n().race,'giao');
    e=dung('enemy.mac_ngoc_linh_mieu');assert(!e.the().querySelector('[data-vkt-toc]'));await assert.rejects(e.doi(true),/có tộc/);
  }
  { // Không đụng người ngoài: NPC thường, NPC đã mang tộc khác, save khác
    let e=dung('enemy.cuu_vi_thien_ho');e.id='a';await assert.rejects(e.doi(true),/có tộc/);e.id='__proto__';await assert.rejects(e.doi(true),/Save đã đổi/);
    e=dung('enemy.cuu_vi_thien_ho',{npc:{race:'giao'}});await assert.rejects(e.doi(false),/có tộc/);assert.equal(e.n().race,'giao');
    e=dung('enemy.cuu_vi_thien_ho',{npc:{byMod:'mod_khac',goc:'npc.x'}});await assert.rejects(e.doi(true),/có tộc/);
    e=dung('enemy.cuu_vi_thien_ho');await assert.rejects(e.doi(true,{seed:'khac'}),/Save đã đổi/);
  }
  { // Đổi lại bị chặn khi có hại: đang giữ chức trong tộc, hoặc đã sống quá thọ người thường
    let e=dung('enemy.cuu_vi_thien_ho',{npc:{race:'ho',factionRank:'leader'}});assert(e.the().querySelector('[data-vkt-toc]').disabled);await assert.rejects(e.doi(false),/giữ chức/);
    e=dung('enemy.cuu_vi_thien_ho',{npc:{race:'ho',namSinh:-400}});await assert.rejects(e.doi(false),/quá thọ/);assert.equal(e.n().race,'ho');
  }
  { // Đưa linh thú mới vào Nhân Mạch: nhận tộc ngay; tắt tùy chọn hoặc tộc đang ghét người chơi thì là người
    const tao=async(opt,g)=>{const e=dung('enemy.cuu_vi_thien_ho',{opt,g});const d=e.state.run.modData[ROOT];delete e.state.run.npc[e.id];delete d.familiarNpcLinks.C1;delete d.petNpcHistory;delete d.petNpcSnapshots;delete d.petNpcSafetyVaultV1;d.familiarGenders={...d.familiarGenders,C1:'nu'};
      for(const g of ['nam','nu'])for(const k of ['thien_ho','linh_thu'])e.tt.content.npc.set(`npc.${ROOT}_${k}_${g}`,{id:`npc.${ROOT}_${k}_${g}`});
      const cu=new Set(Object.keys(e.state.run.npc));await e.act('linh_thu_tao_npc',{id:'C1',confirmed:true});const bao=e.notices.some(t=>/không dùng pháp khí/.test(t)),n=e.state.run.npc[Object.keys(e.state.run.npc).find(i=>!cu.has(i))];assert.equal(bao,!!n.race,'có tộc thì phải báo mặt trái');return n;};
    assert.equal((await tao()).race,'ho');assert.equal((await tao({options:{linh_thu_yeu_toc:false}})).race,undefined);assert.equal((await tao(undefined,{ghet:true})).race,undefined);
  }
  for(const lang of ['en','zh']){ // EN/ZH không sót chữ Việt ở nút và hộp xác nhận
    const e=dung('enemy.cuu_vi_thien_ho',{npc:{ten:'Lin'}});e.w.vktI18n.lang=()=>lang;e.tt.content.tocYeu.set('toc.ho',{ten:'Fox'});let hoi;e.mod.ui.confirm=o=>{hoi=o;return Promise.resolve(false);};
    const b=e.the().querySelector('[data-vkt-toc]');b.click();await wait(20);assert(hoi,'phải hỏi trước khi đổi');assert(!/[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i.test(b.textContent+hoi.title+hoi.text+hoi.ok),lang+hoi.text);assert(!e.n().race,'bấm Thôi thì không đổi');
  }
  console.log('PASS RC87 linh thú Hóa Hình thành yêu tộc thật, người có sẵn chỉ đổi khi bấm nút, đổi lại được');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
