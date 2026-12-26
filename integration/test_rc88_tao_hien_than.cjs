// RC88 · Nút "Tạo hiện thân NPC mới": NPC còn đó thì mở thẻ, chưa có thì đưa vào Nhân Mạch, còn lại nói rõ lý do; không bao giờ lộ mã nội bộ.
const {make,saves,ROOT}=require('./khung_gia_lap.cjs'),assert=require('assert'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const VN=/[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i,MA=/\((present|unlinked|dead|duplicate|conflict|external|snapshot|no-save)\)/;
(async()=>{
  const dung=(sua,lang)=>{const run=saves.song(),pet=run.nhanVat.familiars.find(f=>f.id==='C1');pet.transformed=true;pet.realm=5;pet.bond=100;pet.name='Lin';const D=run.modData[ROOT],id=D.familiarNpcLinks.C1;
    Object.assign(run.npc[id],{byMod:ROOT,song:true});sua?.(run,D,id);const e=make(run);e.id=id;if(lang)e.w.vktI18n.lang=()=>lang;
    const ui={panels:{nhanMach:false},focusNpc:null,togglePanel(p){ui.panels={...ui.panels,[p]:!ui.panels[p]};}};e.ui=ui;e.tt.hud={getState:()=>ui,setState:x=>Object.assign(ui,x),subscribe:()=>()=>{}};
    e.toast=[];e.mod.ui.toast=t=>e.toast.push(String(t));return e;};
  const mo=async e=>{const el=e.w.document.createElement('div');e.w.document.body.append(el);e.panels.get('bang_tien_tai').mount(el);await wait(60);
    const r=[...el.querySelectorAll('#vkt-pet-results button')].find(b=>/Lin/.test(b.textContent));assert(r,'thiếu linh thú trong danh sách: '+el.querySelector('#vkt-pet-results').textContent.slice(0,200));r.click();await wait(60);
    return el.querySelector('[data-pet-action="new-identity"]');};
  { // đúng ca người chơi báo: NPC vẫn còn
    const e=dung(),b=await mo(e);await wait(3200);/* đợi khởi động nền của mod ghi xong (≤ 2,5 s) rồi mới chụp save */const truoc=JSON.stringify(e.state.run);assert(b,'thiếu nút');assert.match(b.textContent,/Mở thẻ NPC trong Nhân Mạch/);b.click();await wait(40);
    assert.match(e.toast.at(-1),/đã có người trong Nhân Mạch rồi/);assert.equal(e.ui.focusNpc,e.id);assert.equal(e.ui.panels.nhanMach,true);assert.equal(JSON.stringify(e.state.run),truoc,'không sửa save');
    b.click();await wait(40);assert.equal(e.ui.panels.nhanMach,true,'bấm lần nữa không được đóng bảng');
  }
  for(const lang of ['vi','en','zh'])for(const [ten,sua] of [['present',null],['dead',(r,D,id)=>{r.npc[id].song=false;}],['external',(r,D,id)=>{delete r.npc[id];delete D.petNpcHistory;D.familiarNpcLinks.C1='npc_la';}]]){
    const e=dung(sua,lang),b=await mo(e);b.click();await wait(40);const t=e.toast.at(-1)||'';assert(t.length>15,lang+ten+' phải nói lý do');assert(!MA.test(t),t);if(lang!=='vi')assert(!VN.test(t+b.textContent),lang+': '+t+b.textContent);}
  { // chưa có NPC: nút thành "Đưa vào Nhân Mạch" và làm đúng việc đó
    const e=dung((r,D,id)=>{delete r.npc[id];delete D.familiarNpcLinks.C1;delete D.petNpcHistory;delete D.petNpcSnapshots;delete D.petNpcSafetyVaultV1;}),b=await mo(e);assert.equal(b.textContent,'Đưa vào Nhân Mạch');
    const goi=[];const g=e.tt.game.modAction;e.tt.game.modAction=(m,a,x)=>{goi.push(a);return g.call(e.tt.game,m,a,x);};b.click();await wait(60);assert(goi.includes('linh_thu_tao_npc')||e.modals.length||e.toast.length,'phải đi đúng luồng Đưa vào Nhân Mạch');assert(!goi.includes('linh_thu_hien_than_moi_2021'));
  }
  console.log('PASS RC88 nút tạo hiện thân nói rõ lý do, mở đúng thẻ, không lộ mã nội bộ');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
