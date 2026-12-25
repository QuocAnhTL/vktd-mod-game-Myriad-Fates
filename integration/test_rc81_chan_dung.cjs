'use strict';
// RC81: chân dung trong bảng Bệnh Kiều phải là đúng nhân vật của tranh cảnh (Chiếm Hữu = lồng vàng, Ẩn Nhẫn = quạt tím).
const assert=require('assert/strict'),fs=require('fs'),path=require('path');
const {make,saves,ROOT}=require('./khung_gia_lap.cjs');
process.on('unhandledRejection',()=>{});
const want={si_tinh:['Ôn Nhu','benh_kieu_si_tinh','on_nhu'],ghen_tuong:['Chiếm Hữu','benh_kieu_kiem_soat','chiem_huu'],kiem_soat:['Ẩn Nhẫn','benh_kieu_ghen_tuong','an_nhan'],tu_huy:['Điên Cuồng','benh_kieu_tu_huy','dien_cuong']};
for(const [variant,[name,face,scene]] of Object.entries(want))for(const g of ['nam','nu']){
  const run=saves.day();run.npc.c.gioiTinh=g;
  run.modData[ROOT].benhKieuV1.npcs={c:{variant,trust:60,obsession:50,since:190,lastScene:{n:1,year:200,act:'o_ben'}}};
  const e=make(run),el=e.w.document.createElement('div');e.w.document.body.append(el);
  e.panels.get('benh_kieu_rc76').mount(el);
  const card=el.querySelector('[data-vkt-benh-kieu="c"]');assert(card,'thiếu thẻ '+variant);
  assert(card.textContent.includes('Bệnh Kiều · '+name),card.textContent.slice(0,80));
  const src=[...card.querySelectorAll('img')].map(i=>i.src);
  assert(src.some(s=>s.endsWith(`/${face}_${g}.webp`)),variant+' '+g+' chân dung: '+src);
  assert(src.some(s=>s.endsWith(`/benh_kieu_${scene}_${g}_01.webp`)),variant+' '+g+' cảnh: '+src);
  if(variant==='si_tinh'&&g==='nam'){
    const p=e.panels.get('anh_rieng_rc36'),box=e.w.document.createElement('div');e.w.document.body.append(box);p.mount(box);
    const label=f=>box.querySelector(`[data-vkt-shared="${f}"]`)?.title;
    assert.equal(label('benh_kieu_kiem_soat_nu.webp'),'Bệnh Kiều · Chiếm Hữu · nữ');
    assert.equal(label('benh_kieu_ghen_tuong_nam.webp'),'Bệnh Kiều · Ẩn Nhẫn · nam');
    assert(!/đang chờ làm/.test(box.textContent),'còn ghi chú cũ');
  }
  e.dom.window.close();
}
// danh sách ảnh chưa có URL phải khớp mã: mọi tên td120 trong manifest chưa nằm trong CLOUDINARY_ART
const man=JSON.parse(fs.readFileSync(path.join(__dirname,'../docs/phat_trien/TD120_MANIFEST_120.json'),'utf8'));
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8'),doc=fs.readFileSync(path.join(__dirname,'../docs/phat_trien/TD120_ANH_CHUA_CO_URL.md'),'utf8');
for(const r of man){const has=src.includes(`'${r.file}':'https://`)||fs.existsSync(path.join(__dirname,'../ui',r.file));assert.equal(doc.includes('`'+r.file+'`'),!has,r.file+(has?' đã có ảnh, hãy bỏ khỏi danh sách':' thiếu trong danh sách'));}
console.log('PASS RC81 chân dung Bệnh Kiều đúng người / danh sách ảnh chờ URL khớp mã');process.exit(0);
