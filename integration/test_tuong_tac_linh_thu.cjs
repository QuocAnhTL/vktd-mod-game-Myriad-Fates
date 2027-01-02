'use strict';
// node integration/test_tuong_tac_linh_thu.cjs (jsdom). Toàn bộ là giao dịch giả lập.
const assert=require('node:assert/strict');
const {make,saves,ROOT}=require('./khung_gia_lap.cjs');
const stories=require('./loi_ke_tuong_tac_moi.json');
const kinds=['cheek','chin','belly','tease','teach'],traits=['gentle','playful','proud','calm','curious','loyal'];
const care='linh_thu_cham_soc_tri_giac',talk='dao_lu_yeu_cau_tuong_tac',chat='dao_lu_noi_chuyen';
const month=y=>Math.floor(12*y),wait=(ms=5)=>new Promise(ok=>setTimeout(ok,ms));
const fox='enemy.cuu_vi_thien_ho',wolf='enemy.ngan_nguyet_lang';
const find=(r,id='C1')=>r.nhanVat.familiars.find(f=>f.id===id);
const first=()=>{const r=saves.song(),f=find(r);r.nhanVat.familiars=[f];
  Object.assign(f,{template:fox,name:'Lin',bond:86,transformed:true});return r;};
async function fixture(run=first(),lang='vi'){
  const stats={touch:0,rng:0,forceGift:false},conditions={},effects={},patch={};
  const api={currentMonth:month,isTransformed:f=>!!f.transformed,
    interactPet(ctx,f){
      const m=month(ctx.run.nam); assert.notEqual(f.lastPetAt,m);
      stats.touch++;f.bond=Math.min(100,f.bond+3);f.lastPetAt=m;return {};
    }};
  const e=make(run,{options:{kin_dao:true},core:{'familiar/pet':api,
    'character/npc_place':{npcLocation:(ctx,n)=>n.away?'far':ctx.run.viTri}},truoc(w){
    w.document.documentElement.lang=lang;
    w.tuTienMods=[];
    w.tuTienMods.push=function(entry){
      const boot=entry.boot;
      entry.boot=(tt,mod)=>{
        tt.core.index.giveItem=(ctx,key,n)=>{const bag=ctx.run.nhanVat.tuiDo;bag[key]=(bag[key]||0)+n;};
        mod.original=k=>k==='ev.song_tu'?{choices:[]}:null;
        mod.addCondition=(k,f)=>conditions[k]=f;
        mod.addEffect=(k,f)=>effects[k]=f;
        mod.patchContent=p=>Object.assign(patch,p);
        tt.game.readCtx=()=>({run:structuredClone(tt.state().run),content:tt.content});
        return boot(tt,mod);
      };
      return Array.prototype.push.call(this,entry);
    };
  }});
  await wait(360);
  // Chốt bản sao khởi động trước khi so toàn bộ save, tránh bộ hẹn giờ RC76
  // ghi lần đầu giữa hai ảnh chụp trên máy chậm. Không loại trường nào khi so.
  await e.act('sao_luu_tai_san_rc76',{boot:true});
  const random=e.rnd;e.rnd=()=>{stats.rng++;return stats.forceGift?0:random();};
  const r=()=>e.state.run,d=()=>r().modData[ROOT],pet=(id='C1')=>find(r(),id);
  const args=(kind,id='C1')=>({id,kind,template:pet(id).template,expectedSeed:r().seed,expectedKiep:r().kiep});
  const req=kind=>({...args(kind),id:'p',petId:'C1'});
  const snap=()=>JSON.stringify([e.state,stats]);
  const story=async(fn,extra=false)=>{
    const before=snap(),n=e.modals.length;
    await fn();await wait(0);
    assert.equal(e.modals.length,n+1,'mỗi lần đúng một cửa sổ');
    const menu=e.modals.at(-1),card=menu.el.querySelector('.vkt-fox-card');
    assert(card);assert(!card.querySelector('.vkt-fox-image,img,svg,image,.vkt-fox-petal'));
    assert.equal(card.querySelector('.vkt-muted').textContent.includes('∞'),extra);
    const text=card.querySelector('.vkt-fox-story').textContent;
    assert(!/undefined|\{ten\}|NaN/.test(text));
    if(extra){
      assert.equal(snap(),before,'lượt thêm thay đổi save, API hoặc RNG');
      assert.equal(card.querySelectorAll('.vkt-fox-story').length,1);
      assert(!/Duyên Cảnh|Thân thiết \+|Affinity Realm|缘境/.test(text));
    }
    menu.close();return text;
  };
  const refused=async(action,payload)=>{
    const before=snap(),n=e.modals.length;
    await assert.rejects(e.act(action,payload),err=>!!err.user);await wait();
    assert.equal(snap(),before);assert.equal(e.modals.length,n);
  };
  const done=()=>{assert.deepEqual([...e.errs,...e.bad,...e.refusals],[]);};
  return {e,api,stats,r,d,pet,args,req,snap,story,refused,conditions,effects,patch,done};
}
async function matrix(lang,column){
  // Dùng toàn bộ 6 tâm tính do mod chọn, không gán / sửa tính nết trong save.
  const r=first(),d=r.modData[ROOT],base=find(r);
  const ids=Array.from({length:36},(_,i)=>'A'+i);
  r.nhanVat.familiars=ids.map(id=>({...base,id,name:'Lin',template:wolf,bond:65,realm:3,hoaHinh:false,transformed:false}));
  d.familiarNpcLinks={};d.familiarGenders={};
  const fx=await fixture(r,lang),{e,pet,args,story,stats}=fx;
  const seen=new Map();
  for(const id of ids){
    await story(()=>e.act(care,args('cheek',id)));
    seen.set(fx.d().lastPetScene.temperament,id);
    if(seen.size===6)break;
  }
  assert.deepEqual([...seen.keys()].sort(),[...traits].sort());
  const unique=new Set();
  for(const form of ['thu','nguoi','ho_thu','ho_nguoi','vay_thu','canh_thu']){
    const human=form.endsWith('nguoi'),isFox=form.startsWith('ho_');
    const species=isFox?'thien_ho':form==='vay_thu'?'cam_ly':form==='canh_thu'?'thanh_dieu':'ngan_nguyet_lang';
    for(const [trait,id] of seen){
      const f=pet(id);
      Object.assign(f,{name:'Lin',template:isFox?'enemy.bach_linh_ho':'enemy.'+species,transformed:human,realm:human?4:3});
      for(const kind of kinds){
        fx.r().nam+=0.1;
        const n=stats.touch;
        const text=await story(()=>e.act(care,args(kind,id)));
        assert.equal(stats.touch,n+1);
        const scene=fx.d().lastPetScene;
        assert.equal(scene.temperament,trait);assert.equal(scene.kind,kind);
        assert.equal(scene.transformed,human);assert.equal(scene.species,species);
        const expected=stories[kind][form][trait][column].replace('{ten}','Lin');
        assert.equal(text.split('\n')[0],expected,lang+' '+form+' '+trait+' '+kind);
        if(column)assert(!/[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(text),text);
        unique.add(expected);
      }
    }
  }
  assert.equal(unique.size,180);
  const id=seen.values().next().value;
  for(const [form,templates] of Object.entries({
    vay_thu:['cam_ly','huyen_quy','thanh_ngoc_linh_xa','bich_lan_mang','ly_long'],
    canh_thu:['thanh_dieu','bach_hac_linh','da_anh_kieu','hoa_nha','liet_khong_ung','huyen_duc_buc']
  })){
    for(const template of templates)for(const human of [false,true]){
      Object.assign(pet(id),{template:'enemy.'+template,transformed:human,realm:human?4:3});
      fx.r().nam+=0.1;
      const text=await story(()=>e.act(care,args('belly',id)));
      const trait=fx.d().lastPetScene.temperament;
      assert.equal(text.split('\n')[0],stories.belly[human?'nguoi':form][trait][column].replace('{ten}','Lin'),template);
    }
  }
  for(const id of seen.values())assert.equal(fx.d().petMomentsV1[id].moments.length,12);
  fx.done();
}
(async()=>{
  assert.deepEqual(Object.keys(stories),kinds);
  for(const [i,lang] of ['vi','en','zh'].entries())await matrix(lang,i);
  {
    const {e,api,r,d,stats,pet,args,req,snap,story,refused,conditions,effects,patch,done}=await fixture();
    // 1 lượt gốc, 1 lượt chọn, sau đó xem tiếp từ cả ba cửa vào.
    api.interactPet(e.ctx(),pet());e.notify();await wait(15);
    assert.equal(d().petInteractionMonthly.C1.count,1);e.modals.at(-1).close();
    await story(()=>e.act(care,args('cheek')));
    assert.equal(pet().bond,92);assert.equal(stats.touch,2);assert.equal(d().petInteractionMonthly.C1.count,2);
    e.state.run=structuredClone(r());e.notify();await wait();
    for(const kind of kinds){
      await story(()=>e.act(care,args(kind)),true);
      await story(()=>e.act(talk,req(kind)),true);
    }
    await e.act(chat,{id:'p'});
    const menu=e.modals.at(-1);
    if(!menu.el.querySelector('[data-vkt-request=tease]'))menu.el.querySelector('[aria-label="Trang sau"]').click();
    for(const k of kinds)await story(()=>menu.el.querySelector('[data-vkt-request='+k+']').click(),true);
    menu.close();
    const prefix=ROOT+'_chat';
    r().active={id:'ev.song_tu',vars:{dl:'p'}};
    const choices=patch['ev.song_tu'].scenes[prefix+'_1'].choices;
    for(const k of kinds){
      assert(choices.some(c=>c.effects[0][prefix]===k));
      assert(conditions[prefix+'_allowed'](k,e.ctx()));
      await story(()=>effects[prefix](k,e.ctx(),{},e.h()),true);
    }
    r().npc.p.danhPhan='tri_ky';assert(!conditions[prefix+'_allowed']('chin',e.ctx()));
    delete r().active;
    d().familiarDaoLuIds={C1:true};pet().bond=100;
    await refused(care,args('chin'));await refused(talk,req('belly'));
    r().npc.p.danhPhan='dao_lu';pet().beastForm=true;
    const beast=await story(()=>e.act(care,args('belly')),true);
    assert.equal(beast,stories.belly.ho_thu[d().lastPetScene.temperament][0].replace('{ten}','Lin'));
    delete pet().beastForm;d().familiarVisualForms={C1:'thu'};
    assert.equal(await story(()=>e.act(care,args('belly')),true),beast);
    delete d().familiarVisualForms;
    const before=snap();await e.act('linh_thu_su_kien_tri_giac',{id:'C1',month:month(r().nam),requestedKind:'cheek'});
    assert.equal(snap(),before);
    r().nam+=.1;pet().bond=88;
    await story(()=>e.act(talk,req('tease')));assert.equal(pet().bond,91);
    await e.act('linh_thu_yeu_cau_than_mat',args('hug'));await wait();
    assert.equal(pet().bond,94);assert.equal(d().petInteractionMonthly.C1.count,2);
    assert(e.modals.at(-1).el.querySelector('.vkt-fox-image'));e.modals.at(-1).close();
    await story(()=>e.act(care,args('chin')),true);done();
  }
  {
    const {e,api,stats,r,pet,d,args,refused,story,done}=await fixture();
    await refused(care,{...args('cheek'),expectedKiep:0});
    await refused(care,{...args('chin'),expectedSeed:'old'});
    await refused(care,{...args('tease'),template:wolf});
    await refused(care,args('hug'));await refused(care,args('__proto__'));
    r().tran={};await refused(care,args('tease'));delete r().tran;
    r().nhanVat.tuoi=17;await refused(care,args('belly'));r().nhanVat.tuoi=18;
    for(const template of ['enemy.ngan_nguyet_au_lang','enemy.thanh_nguu_doc','enemy.bach_van_thieu_ho']){
      pet().template=template;
      for(const k of kinds)await refused(care,args(k));
    }
    pet().template=fox;
    for(const birth of [r().nam-17.99,null,undefined]){r().npc.p.namSinh=birth;await refused(care,args('chin'));}
    r().npc.p.namSinh=r().nam-17;
    await refused('linh_thu_yeu_cau_than_mat',args('hug'));
    await refused('linh_thu_song_tu',{id:'C1'});
    r().npc.p.namSinh=40;r().npc.p.song=false;await refused(care,args('chin'));r().npc.p.song=true;
    r().modData.van_kiep_binh_yen={petNpc:{C1:'a'}};
    await refused(care,args('belly'));delete r().modData.van_kiep_binh_yen;
    d().familiarNpcLinks={};pet().bond=100;
    // Save cũ chỉ có lastPetAt, không có bộ đếm của Tiên Duyên.
    pet().lastPetAt=month(r().nam);
    await story(()=>e.act(care,args('chin')));assert.equal(stats.touch,1);
    assert.equal(d().petInteractionMonthly.C1.count,2);await refused(care,args('tease'));
    r().nam+=.1;pet().template='enemy.cuu_cao_tien_hac';pet().name='Bạch Hồ';
    // Không có bảng tiến hóa trong mock, chỉ dùng lời kể chung dù bị đặt tên giống hồ ly.
    await story(()=>e.act(care,args('cheek')));assert.notEqual(d().lastPetScene.species,'thien_ho');
    const handler=api.interactPet;api.interactPet=()=>({error:'Tạm khóa'});
    await refused(care,args('tease'));api.interactPet=()=>({});await refused(care,args('chin'));
    api.interactPet=handler;await story(()=>e.act(care,args('tease')));done();
  }
  {
    // Chiều ngược lại: nút mới trước rồi mới đến nút gốc, sau đó kết/hủy ngay.
    const {e,r,d,api,stats,pet,args,story,refused,done}=await fixture();
    r().npc.p.danhPhan='tri_ky';
    await story(()=>e.act(care,args('belly')));
    api.interactPet(e.ctx(),pet());e.notify();await wait(20);
    assert.equal(d().petInteractionMonthly.C1.count,2);assert.equal(stats.touch,2);
    assert.equal(e.modals.length,2);e.modals.at(-1).close();
    await refused(care,args('tease'));r().npc.p.danhPhan='dao_lu';
    await story(()=>e.act(care,args('tease')),true);
    r().npc.p.danhPhan='tri_ky';await refused(care,args('chin'));done();
  }
  {
    // Trích bảng 0.3.6a: Cửu Vĩ Thiên Hồ có add_item Hồ Vĩ ×3.
    const {e,r,d,stats,pet,args,story,refused,done}=await fixture();
    const item='item.ho_vi';
    e.tt.content.enemies.set(fox,{ten:'Cửu Vĩ Thiên Hồ',roi:[{add_item:{id:item,so:3}}]});
    e.tt.content.items.set(item,{ten:'Hồ Vĩ'});
    stats.forceGift=true;
    pet().bond=81;
    await story(()=>e.act(care,args('tease')));assert.equal(pet().bond,84);
    assert(!r().nhanVat.tuiDo[item]);
    await story(()=>e.act(care,args('belly')));assert.equal(pet().bond,87);
    assert.equal(r().nhanVat.tuiDo[item],3);assert.equal(d().lastPetScene.gift,'Hồ Vĩ ×3');
    await story(()=>e.act(care,args('chin')),true);
    delete d().petInteractionMonthly;
    await story(()=>e.act(care,args('tease')),true);
    await refused('linh_thu_mo_luot_2_thang',{id:'C1'});
    assert.equal(r().nhanVat.tuiDo[item],3);done();
  }
  {
    // Hàng trăm con: chỉ có bốn nút trong bảng, chỉ tính hạn mức cho con đang chọn.
    const run=first(),f=find(run);
    for(let i=0;i<299;i++)run.nhanVat.familiars.push({...f,id:'L'+i,template:wolf,name:'Lang '+i});
    const {e,r,d,snap,story,stats,done}=await fixture(run);
    const el=e.w.document.createElement('div');e.w.document.body.append(el);
    const off=e.panels.get('bang_tien_tai').mount(el);await wait(25);
    const all=()=>el.querySelectorAll('[data-vkt-care]');assert.equal(all().length,5);
    await story(()=>all()[0].click());await story(()=>all()[1].click());
    assert.deepEqual(Object.keys(d().petInteractionMonthly),['C1']);
    await story(()=>all()[2].click(),true);
    const before=snap();await story(()=>el.querySelector('[data-pet-action=replay]').click());assert.equal(snap(),before);
    el.querySelector('[data-pet-action=memories]').click();
    assert.match(e.modals.at(-1).el.textContent,/Gãi cằm/);e.modals.at(-1).close();
    r().npc.p.danhPhan='tri_ky';e.notify();await wait(30);
    assert([...all()].every(b=>b.disabled));assert.equal(stats.touch,2);
    if(typeof off==='function')off();done();
  }
  console.log('PASS 180 lời × 3 ngôn ngữ, 5 tương tác, 6 tâm tính, 2 dạng, hồ ly, 11 loài có vảy hoặc cánh, 300 con, tuổi, save cũ, hạn mức, Đạo Lữ ∞, ký ức và RNG');
  process.exit(0);
})().catch(err=>{console.error(err);process.exit(1);});
