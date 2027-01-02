'use strict';
// RC98: tương tác và Song Tu không giới hạn với Đạo Lữ, lượt thêm không thưởng. Bài của ChatGPT, chạy trên khung giả lập, KHÔNG phải game thật.
const assert = require('node:assert/strict');
const {make,saves,ROOT}=require('./khung_gia_lap.cjs');
const wait=()=>new Promise(ok=>setTimeout(ok,10));
const pet=r=>r.nhanVat.familiars.find(f=>f.id==='C1');
const month=y=>Math.floor(12*y);
const talk='dao_lu_yeu_cau_tuong_tac', touch='linh_thu_yeu_cau_than_mat';
const dual='linh_thu_song_tu', npcDual='npc_song_tu', chat='dao_lu_noi_chuyen';
const prefix=ROOT+'_chat';
// RC100: lượt thêm phải giữ nguyên cả viên Âm Dương Tạo Hóa Đan đang chờ (readOnly so toàn bộ save, thống kê và số lần rút ngẫu nhiên).
const PILL='item.van_kiep_tien_tai_am_duong_tao_hoa_dan';
const arm=async(e,r)=>{
  // Ghi nhận ba viên vừa thêm vào túi giả trước khi đo. Nếu để hẹn giờ RC76 chạy giữa hai
  // lần so save, riêng bản sao kho đồ sẽ thay đổi dù không tiêu đan. Vẫn so nguyên save và RNG.
  r().nhanVat.tuiDo[PILL]=3;
  await e.act('sao_luu_tai_san_rc76',{boot:false});
  assert.equal(r().modData[ROOT].modAssetsV1.items[PILL],3);
  await e.act('chuan_bi_tao_hoa_dan',{scope:'s|1',child:true});await wait();
};
const kept=(r,d)=>{assert.equal(r().nhanVat.tuiDo[PILL],3);assert.equal(d().taoHoaV1.child,true);};
async function fixture({discreet=false,bond=86}={}){
  const run=saves.song(), stats={touch:0,gain:0,visit:0,rng:0};
  Object.assign(pet(run),{template:'enemy.cuu_vi_thien_ho',name:'Ly',bond,transformed:true});
  run.nhanVat.familiars=[pet(run)];
  const conditions={},effects={},patch={};
  const e=make(run,{options:{kin_dao:discreet},core:{
    'character/npc_place':{npcLocation:(ctx,n)=>n.away?'far':ctx.run.viTri},
    'character/npc':{openVisit(ctx,id,why){assert.equal(why,'dual');stats.visit++;ctx.run.active={id:'ev.song_tu',vars:{dl:id}};}},
    'character/dualCultivation':{
      dualGain(){stats.gain++;return 120;},
      dualBlock(ctx,id){
        if(ctx.run.nam-ctx.run.nhanVat.dualYear<5)return 'cooldown';
        return ctx.run.npc[id].away?'away':null;
      }},
    'familiar/pet':{currentMonth:month,isTransformed:f=>!!f.transformed,
      interactPet(ctx,f){stats.touch++;f.bond=Math.min(100,f.bond+3);f.lastPetAt=month(ctx.run.nam);return {};}}
  },truoc(w){
    w.tuTienMods=[];
    w.tuTienMods.push=function(entry){
      const boot=entry.boot;
      entry.boot=(tt,mod)=>{
        mod.original=id=>id==='ev.song_tu'?{choices:[]}:null;
        mod.addCondition=(k,fn)=>conditions[k]=fn;
        mod.addEffect=(k,fn)=>effects[k]=fn;
        mod.patchContent=x=>Object.assign(patch,x);
        tt.game.readCtx=()=>({run:structuredClone(tt.state().run),content:tt.content});
        return boot(tt,mod);
      };
      return Array.prototype.push.call(this,entry);
    };
  }});
  const r=()=>e.state.run, d=()=>r().modData[ROOT];
  await new Promise(ok=>setTimeout(ok,360)); // Đợi nhịp năm tự động 250 ms khi vừa vào save.
  // Chốt bản sao khởi động trước khi so toàn bộ save, tránh bộ hẹn giờ RC76
  // ghi lần đầu giữa hai ảnh chụp trên máy chậm. Không loại trường nào khi so.
  await e.act('sao_luu_tai_san_rc76',{boot:true});
  const random=e.rnd;e.rnd=()=>{stats.rng++;return random();};
  const request=kind=>({id:'p',petId:'C1',template:pet(r()).template,kind,expectedSeed:r().seed,expectedKiep:r().kiep});
  const hug=kind=>({...request(kind),id:'C1'});
  const snapshot=()=>JSON.stringify([e.state,stats]);
  async function readOnly(fn,file){
    const before=snapshot(),count=e.modals.length;
    await fn();await wait();
    assert.equal(e.modals.length,count+1,'mỗi lần mở đúng một tranh');
    const m=e.modals.at(-1), img=m.el.querySelector('.vkt-fox-image img, .vkt-fox-image image');
    assert(img,'thiếu phần tử ảnh: '+m.el.textContent.slice(-200));
    const url=img.getAttribute('src')||img.getAttribute('href');
    assert.match(url,file);assert.match(m.el.querySelector('.vkt-muted').textContent,/∞/);
    assert.equal(m.el.querySelectorAll('.vkt-fox-story').length,1);
    assert(m.el.querySelector('.vkt-fox-story').textContent.length>5);
    assert.equal(snapshot(),before,'lượt thêm phải giữ nguyên save và RNG');
    m.close();return url;
  }
  async function refused(action,args){
    const before=snapshot(),count=e.modals.length;
    await assert.rejects(e.act(action,args),err=>!!err.user);
    await wait();
    assert.equal(e.modals.length,count);assert.deepEqual(JSON.parse(snapshot()),JSON.parse(before));
  }
  function done(){
    assert.deepEqual([...e.errs,...e.bad,...e.refusals],[]);
  }
  return {e,r,d,stats,request,hug,readOnly,refused,done,conditions,effects,patch};
}
(async()=>{
  {
    const {e,r,d,stats,request,hug,readOnly,refused,done,conditions,effects,patch}=await fixture();
    const initial=pet(r()).bond;
    assert(patch['ev.song_tu'].choices.$append.some(c=>c.hien_khi?.[prefix+'_allowed']==='dual_extra'));
    for(let i=1;i<=2;++i){
      await e.act(talk,request('head'));await wait();
      assert.equal(pet(r()).bond,initial+3*i);assert.equal(stats.touch,i);
      assert.equal(d().petInteractionMonthly.C1.count,i);
      assert.equal(e.modals.length,i);e.modals.at(-1).close();
    }
    const original=e.modals.at(-1).el.querySelector('.vkt-fox-image img').src;
    await e.act(chat,{id:'p'});const menu=e.modals.at(-1);
    const head=menu.el.querySelector('[data-vkt-request=head]');
    assert(head&&!head.disabled);assert.match(menu.el.textContent,/∞/);
    for(let i=0;i<4;++i)assert.equal(await readOnly(()=>head.click(),/webp/),original);
    menu.close();
    await readOnly(()=>e.act(talk,request('ear')),/so_tai/);
    await readOnly(()=>e.act(touch,hug('hug')),/nu_hug/);
    await readOnly(()=>e.act(touch,hug('lap')),/nu_lap/);
    await arm(e,r);
    r().active={id:'ev.song_tu',vars:{dl:'p'}};
    const allowed=k=>conditions[prefix+'_allowed'](k,e.ctx());
    const effect=k=>effects[prefix](k,e.ctx(),{},e.h());
    assert(allowed('head'));assert(!allowed('dual_extra'));
    await readOnly(()=>effect('tail'),/so_duoi/);
    r().nhanVat.dualYear=r().nam-2;
    assert(allowed('dual_extra'));await readOnly(()=>effect('dual_extra'),/song_tu_duoi_den/);kept(r,d);
    r().npc.p.danhPhan='tri_ky';
    assert(!allowed('head'));assert(!allowed('dual_extra'));
    delete r().active;
    await refused(talk,request('head'));await refused(touch,hug('hug'));
    r().npc.p.danhPhan='dao_lu';
    await refused(talk,{...request('head'),expectedKiep:999});
    r().nam+=0.1;
    await e.act(touch,hug('lap'));await wait();
    assert.equal(stats.touch,3);assert.equal(d().petInteractionMonthly.C1.count,1);
    assert.equal(pet(r()).bond,initial+9);done();
  }
  {
    // Nút Tri Giác gốc -> bộ theo dõi lastPetAt -> mở tiếp từ hội thoại, kể cả sau nạp lại.
    const {e,r,d,stats,request,hug,readOnly,refused,done}=await fixture();
    for(let i=1;i<=2;i++){
      e.tt.core['familiar/pet'].interactPet(e.ctx(),pet(r()));e.notify();await wait();
      assert.equal(d().petInteractionMonthly.C1.count,i);
      e.modals.at(-1).close();
    }
    e.state.run=structuredClone(r());e.notify();await wait();
    const last=pet(r()).lastPetAt;
    await readOnly(()=>e.act(talk,request('head')),/xoa_dau/);
    await readOnly(()=>e.act(touch,hug('lap')),/nu_lap/);
    assert.equal(stats.touch,2);assert.equal(pet(r()).lastPetAt,last);
    r().npc.p.namSinh=r().nam-17;
    await refused(touch,hug('lap'));await refused(talk,request('head'));
    r().npc.p.namSinh=40;
    d().familiarNpcLinks.C1='gone';await refused(touch,hug('lap'));
    done();
  }
  {
    // Thân thiết tối đa nhưng chưa có danh phận, sau đó kết và hủy ngay trong năm.
    const {e,r,d,stats,readOnly,refused,done}=await fixture({bond:100});
    const args={id:'C1'};
    r().npc.p.danhPhan='tri_ky';
    await e.act(dual,args);await wait();
    assert.equal(stats.gain,1);assert(d().petBondDualV1);
    r().nam+=.15;await refused(dual,args);
    r().npc.p.danhPhan='dao_lu';
    await readOnly(()=>e.act(dual,args),/song_tu_duoi_den/);
    r().npc.p.danhPhan='tri_ky';await refused(dual,args);
    r().nam=Math.floor(r().nam)+1;
    await e.act(dual,args);assert.equal(stats.gain,2);done();
  }
  for(const bond of [100,86]){
    const {e,r,d,stats,readOnly,refused,done}=await fixture({bond});
    const args={id:'C1'},nv=()=>r().nhanVat;
    const initial=nv().tuVi;
    await e.act(dual,args);await wait();
    assert(nv().tuVi>initial);assert.equal(nv().dualYear,r().nam);assert.equal(stats.gain,1);
    if(bond===100)assert(d().petBondDualV1);else assert(d().dualLedgerV1.partners.p);
    r().nam+=.25;await arm(e,r);
    for(let i=0;i<4;i++)await readOnly(()=>e.act(dual,args),/song_tu_duoi_den/);
    await readOnly(()=>e.act(npcDual,{id:'p'}),/song_tu_duoi_den/);kept(r,d);
    e.state.run=structuredClone(r());e.notify();await wait(); // tải lại save khi đan còn chờ
    await readOnly(()=>e.act(dual,args),/song_tu_duoi_den/);kept(r,d);
    const n=()=>r().npc.p;
    for(const field of [{danhPhan:'tri_ky'},{song:false},{namSinh:r().nam-17},{namSinh:null}]){
      const saved={...n()};Object.assign(n(),field);await refused(dual,args);r().npc.p=saved;
    }
    d().familiarNpcLinks.C1='missing';await refused(dual,args);d().familiarNpcLinks.C1='p';
    d().familiarGenders.C1='nam';await refused(dual,args);d().familiarGenders.C1='nu';
    nv().tuoi=17;await refused(dual,args);nv().tuoi=40;
    r().tran={};await refused(dual,args);delete r().tran;
    nv().familiars.push({...pet(r()),id:'C2'});d().familiarNpcLinks.C2='p';await refused(dual,args);
    nv().familiars.pop();delete d().familiarNpcLinks.C2;
    const template=pet(r()).template;pet(r()).template='enemy.thanh_nguu_doc';await refused(dual,args);pet(r()).template=template;
    r().nam=Math.floor(r().nam)+1;
    kept(r,d);await e.act(dual,args);assert.equal(stats.gain,2);assert.equal(r().nhanVat.tuiDo[PILL],2,'lượt thật của năm sau mới tiêu một viên');assert(!d().taoHoaV1);done();
  }
  {
    const {e,r,stats,readOnly,refused,done}=await fixture();
    const id={id:'a'};
    await e.act(npcDual,id);assert.equal(stats.visit,1);delete r().active;
    r().nhanVat.dualYear=r().nam-4.999;
    // Mở liên tục cùng một cảnh không được tính là lượt thăm mới, kể cả sát giờ hồi lượt.
    const affinity=r().npc.a.haoCam, period=r().nhanVat.dualYear;
    for(let i=0;i<12;++i)await readOnly(()=>e.act(npcDual,id),/song_tu_duoi_den/);
    assert.equal(stats.visit,1);assert.equal(r().npc.a.haoCam,affinity);assert.equal(r().nhanVat.dualYear,period);
    await e.act(chat,id);const m=e.modals.at(-1);
    for(const [k,file] of [[0,/ngam_trang/],[1,/cung_dao/],[3,/goi_dui/]]){
      await readOnly(()=>m.el.querySelector('[data-vkt-spouse="'+k+'"]').click(),file);
    }
    r().npc.a.danhPhan='tri_ky';await refused(npcDual,id);
    const count=e.modals.length;m.el.querySelector('[data-vkt-spouse]').click();await wait();assert.equal(e.modals.length,count);
    m.close();r().npc.a.danhPhan='dao_lu';
    r().npc.a.away=true;await refused(npcDual,id);r().npc.a.away=false;
    r().nhanVat.dualYear=r().nam-5;await e.act(npcDual,id);assert.equal(stats.visit,2);
    done();
  }
  {
    const {e,r,d,hug,readOnly,done}=await fixture({discreet:true});
    d().petInteractionMonthly={C1:{month:month(r().nam),count:2}};
    r().nhanVat.dualYear=r().nam;
    await readOnly(()=>e.act(touch,hug('hug')),/kin_dao_ngang/);
    await readOnly(()=>e.act(dual,{id:'C1'}),/kin_dao_ngang/);
    done();
  }
  console.log('PASS Đạo Lữ ∞ · lượt thật, cảnh thêm, ảnh, hội thoại, danh phận, điều kiện, đổi kỳ, save và RNG');
  process.exit(0);
})().catch(err=>{console.error(err);process.exit(1);});
