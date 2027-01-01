'use strict';
// RC104: tên loài theo bản dịch của game, chữ còn sót, trang Tự làm mod con. Khung GIẢ LẬP, không phải game thật.
const assert=require('assert/strict'),{make,saves}=require('./khung_gia_lap.cjs'),sleep=ms=>new Promise(r=>setTimeout(r,ms));process.on('unhandledRejection',()=>{});
const NAMES={'enemy.ly_long':['Ly Long','Chi Dragon','螭龙'],'enemy.bach_van_manh_ho':['Bạch Văn Mãnh Hổ','Fierce White-Striped Tiger','白纹猛虎'],'enemy.tam_vi_linh_ho':['Tam Vĩ Linh Hồ','Three-Tailed Spirit Fox','三尾灵狐'],'enemy.cuu_vi_thien_ho':['Cửu Vĩ Thiên Hồ','Nine-Tailed Heavenly Fox','九尾天狐']};
const game=async lang=>{const e=make(saves.day(),{truoc(w){w.document.documentElement.lang=lang;w.tuTien={yaml:id=>NAMES[id]?`# file: x\n- id: ${id}\n  ten: ${NAMES[id][0]}\n  loai: yeu_thu\n`:''};}});
  for(const [id,n] of Object.entries(NAMES))e.tt.content.enemies.set(id,{id,loai:'yeu_thu',ten:n[lang==='en'?1:lang==='zh'?2:0]});e.w.vktI18n.useSpecies(e.tt);await sleep(40);return e;};
(async()=>{
  const e=await game('en'),tx=e.w.vktI18n.tx;
  for(const [vi,en] of [['Ly Long','Chi Dragon'],['Ly Long → Bí phương Long Uyên Triều Châu','Chi Dragon → Secret Recipe: Dragon Abyss Tide Pearl'],['Bạch Văn Mãnh Hổ: Nựng má (1/2)','Fierce White-Striped Tiger: Pinch cheeks (1/2)'],
    ['Cửu Vĩ Thiên Hồ','Nine-Tailed Heavenly Fox'],['Ly Long đã Tri giác trong tháng này.','Chi Dragon has already used Perception this month.'],['Chưa có Tam Vĩ Linh Hồ bên bạn.','No Three-Tailed Spirit Fox by your side yet.'],
    ['Cần Thân thiết 60, cao nhất đang 12.','Needs Closeness 60, your highest is 12.'],['Năm 1455: Sơn tặc tập kích, tổn thất 37 linh thạch.','Year 1455: Bandits raided; 37 spirit stones lost.']])assert.equal(tx(vi),en,vi);
  assert.match(tx('Năm 1427 · Tam Vĩ Linh Hồ · Trêu chọc'),/^Year 1427 · Three-Tailed Spirit Fox · Tease$/);
  assert(!/Chi Dragon/.test(tx('Ly Long Vô Danh Quyết')),'tên công pháp không được đổi một nửa');assert.equal(tx('Ly Longer'),'Ly Longer');
  const z=await game('zh');assert.equal(z.w.vktI18n.tx('Ly Long'),'螭龙');assert.equal(z.w.vktI18n.tx('Bạch Văn Mãnh Hổ: Trêu chọc (2/2)'),'白纹猛虎：逗一逗（2/2）');
  const v=await game('vi');assert.equal(v.w.vktI18n.tx('Ly Long'),'Ly Long');
  { // không gửi cho game những chữ game đã có bản dịch chính thức
    let sent;v.w.vktI18n.registerBoot({addUiStrings:(L,ui)=>{if(L==='en')sent=ui;},addTranslation(){}});assert(Object.keys(sent).length>3000);for(const k of ['Tông Chủ','Thế lực','Chữa thương','Đóng'])assert(!(k in sent),k);
  }
  { // game bỏ phần vật phẩm của mod (báo cáo Tàng Phương Các trống, 30/12): nói đúng chuyện ở cả hai chỗ và trong báo lỗi
    const ids=require('fs').readFileSync(require('path').join(__dirname,'../main.js'),'utf8').match(/const IDS = '([^']+)'/)[1].split(' ');assert.equal(ids.length,71);
    const open=(x,re)=>{const r=x.w.document.getElementById('vkt-tien-duyen-hub-rc39').shadowRoot;[...r.querySelectorAll('.nav-btn')].find(n=>re.test(n.textContent)).click();return r.querySelector('.content');};
    const q=await game('vi');q.tt.content.items.clear();q.w.localStorage.setItem('tu-tien:mods.check',JSON.stringify({key:'x',broken:['van_kiep_tien_tai'],entries:[]}));q.w.vktTienDuyenHub.open();
    for(const re of [/Tàng Phương Các/,/Tổng quan/]){const t=open(q,re).textContent;assert.match(t,/Game chỉ nạp 0\/71 vật phẩm/);assert(!/khớp bộ lọc/.test(t));}
    assert.match(q.w.vktNotice.report(q.tt),/Vật phẩm của mod: 0\/71 · game đã bỏ phần nội dung/);
    for(const id of ids)q.tt.content.items.set(id,{id,ten:id,gia:100,day:/_dp_/.test(id)?'dp.x':undefined});
    const t=open(q,/Tàng Phương Các/).textContent;assert(!/Game chỉ nạp/.test(t)&&!/khớp bộ lọc/.test(t));assert.equal((t.match(/linh thạch/g)||[]).length>=16,true);assert(!/Game chỉ nạp/.test(open(q,/Tổng quan/).textContent));
  }
  for(const [x,lang] of [[v,'vi'],[e,'en'],[z,'zh']]){ // trang Tự làm mod con
    x.w.vktTienDuyenHub.open();const root=x.w.document.getElementById('vkt-tien-duyen-hub-rc39').shadowRoot,b=[...root.querySelectorAll('.nav-btn')].find(n=>/Tự làm mod con|Make a child mod|自制子模组/.test(n.textContent));assert(b,lang);b.click();
    const page=root.querySelector('.embedded'),a=[...page.querySelectorAll('a')];assert.equal(a.length,4);
    for(const l of a){assert.match(l.href,/^https:\/\/(github\.com\/QuocAnhTL|item-forge\.somnanglong\.workers\.dev|makeff\.aeoc\.cloud)\//);assert(!/fbclid|[?]/.test(l.href));assert.equal(l.target,'_blank');assert.match(l.rel,/noopener/);}
    let copied='';Object.defineProperty(x.w.navigator,'clipboard',{configurable:true,value:{writeText:async s=>{copied=s;}}});
    const area=page.querySelector('textarea');area.value='Linh thú mang quà';[...page.querySelectorAll('button')].find(n=>/Chép lời|Copy the AI|复制给/.test(n.textContent)).click();await sleep(5);
    for(const s of ['Linh thú mang quà','LAM_MOD_CON.md','requires: [van_kiep_tien_tai]'])assert(copied.includes(s),s);
    if(lang==='en')assert(!/[ăâđêôơưạảấầậắằẹẻếềệỉịọỏốồộớờợụủứừự]/i.test(page.textContent.replace(/Tiên Duyên/g,'')),page.textContent);
    assert.equal(x.errs.length,0,x.errs[0]);assert.equal(x.bad.length,0,JSON.stringify(x.bad[0]));
  }
  console.log('PASS RC104: tên loài theo game, chữ còn sót, trang Tự làm mod con (giả lập)');process.exit(0);
})().catch(x=>{console.error(x);process.exit(1);});
