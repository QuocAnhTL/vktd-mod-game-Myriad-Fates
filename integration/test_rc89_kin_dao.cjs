// RC89 · Chế độ kín đáo: tắt thì tranh y như cũ; bật thì tranh hở, tranh ôm / gối đùi và tranh tù binh không lọt ra ở đâu. Nhãn 18+ và ghi chú tranh AI có đủ ba thứ tiếng.
const {make,saves,ROOT}=require('./khung_gia_lap.cjs'),assert=require('assert'),fs=require('fs'),path=require('path'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const VN=/[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i,src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const mang=Object.fromEntries([...src.matchAll(/'([a-z0-9_]+\.webp)':\s*'(https:\/\/res\.cloudinary\.com\/[^']+)'/g)].map(m=>[m[1],m[2]])),goi=fs.readdirSync(path.join(__dirname,'../ui')).filter(f=>f.startsWith('td120_'));
const DOC=`/mods/${ROOT}/ui/kin_dao_doc.webp`,NGANG=`/mods/${ROOT}/ui/kin_dao_ngang.webp`,che=u=>u===DOC||u===NGANG,anh=el=>[...el.querySelectorAll('img,image')].map(i=>i.getAttribute('src')||i.dataset.src||i.getAttribute('href')||'').filter(Boolean);
(async()=>{
  for(const f of ['kin_dao_doc.webp','kin_dao_ngang.webp']){const b=fs.readFileSync(path.join(__dirname,'../ui',f));assert.equal(b.toString('latin1',8,12),'WEBP');}
  const gan=(e,id)=>{const el=e.w.document.createElement('div');e.w.document.body.append(el);e.panels.get(id).mount(el);return el;};
  const tat=make(saves.song()),bat=make(saves.song(),{options:{kin_dao:true}}),P0=tat.w.vktTienDuyenPortraits,P1=bat.w.vktTienDuyenPortraits;
  assert.equal(P0.discreet,false);assert.equal(P1.discreet,true);
  const bi=new Set();
  for(const f of [...Object.keys(mang),...goi]){const goc=mang[f]||`/mods/${ROOT}/ui/${f}`;assert.equal(P0.art(f),goc,'tắt thì phải y như cũ: '+f);const u=P1.art(f);if(che(u))bi.add(f);else assert.equal(u,goc);}
  // luật nào cũng phải trúng ít nhất một tranh có thật, để gõ sai tên thì biết ngay
  const luat=eval(src.match(/VKT_COVER_RULES = Object\.freeze\((\[[\s\S]*?\])\);/)[1]),moi=[...Object.keys(mang),...fs.readdirSync(path.join(__dirname,'../ui'))];
  for(const r of luat)assert(moi.some(f=>r.test(f)),'luật không trúng tranh nào: '+r);
  const phai=['tam_bao_dieu_hoa_hinh_nu_xoa_dau','ngoc_tho_hoa_hinh_nu_so_tai','xich_diem_cau_hoa_hinh_nu_vuot_bom','thien_ho_nu_hug','thien_ho_nam_lap','da_anh_kieu_hoa_hinh_nam_om','benh_kieu_si_tinh_nu','benh_kieu_on_nhu_nam_02','ta_mach_bat_coc_chanh_dao_nam','ta_mach_om_ta_dao_nu','ta_mach_thu_han_cuc_cao_ta_dao_nam','ngan_nguyet_lang_hoa_hinh_nam_so_duoi','ly_long_v2_nu_tra_dao'];
  for(const f of phai)assert(bi.has(f+'.webp'),'phải che '+f);
  const de=['tam_bao_dieu_hoa_hinh_nu_vuot_duoi','ngoc_tho_hoa_hinh_nu_so_duoi','xich_diem_cau_hoa_hinh_nu_vuot_duoi','ta_mach_nen_dia_lao','chanh_dao_nam','chanh_dao_nu','bach_hac_hoa_hinh_nu','hoa_loan_hoa_hinh_nu','thien_ho_xoa_dau','cam_ly_thu_xoa_dau','kim_mao_thu_thu_so_duoi','dong_phu_tam_dien_dem','benh_kieu_si_tinh_nam','thanh_tu_ma_mon_hau_truyen_tai_ngo','le_hoi_trung_thu_nu'];
  for(const f of de)assert(!bi.has(f+'.webp'),'không nên che '+f);
  assert(![...bi].some(f=>/_thu_(xoa|so|vuot)|_nen_|dong_phu/.test(f)),'không che dạng thú và phong cảnh');
  assert.equal(P1.art('benh_kieu_si_tinh_nu.webp'),DOC);assert.equal(P1.art('benh_kieu_si_tinh_nu_01.webp')??NGANG,NGANG);assert.equal(P1.art('thien_ho_nu_hug.webp'),NGANG);
  // Tà Mạch: không còn hình người bị giữ, nền phòng vẫn còn
  const s={faction:'chanh',gender:'nu',event:'chua_thuong'};assert(P0.taMach.url(s));assert.equal(P1.taMach.url(s),null);assert.equal(P1.taMach.background('dia_lao').url,mang['ta_mach_nen_dia_lao.webp']);
  // mở mọi bảng của mod với chế độ bật: không URL tranh bị che nào được lọt ra
  const loc=u=>[...bi].find(f=>u.endsWith('/'+f));
  {const run=saves.song();run.nam=200.5;run.nhanVat.tuoi=30;for(const g of ['nam','nu'])run.npc['L'+g]={ten:'Liễu '+g,song:true,gioiTinh:g,danhPhan:'dao_lu',namSinh:150,haoCam:70,canhGioi:2};
    const e=make(run,{options:{kin_dao:true}}),d=e.state.run.modData[ROOT],scope=run.seed+'|'+run.kiep,npc=c=>({variant:'si_tinh',since:190,source:'ban',trust:80,obsession:10,careYear:199,careCount:1,countedUntil:199,chapter:c,chapterYear:200});
    d.benhKieuV1={scope,seen:{Lnam:'dao_lu',Lnu:'dao_lu'},npcs:{Lnam:npc(1),Lnu:npc(1)}};d.td120V1={scope,home:null,dreams:[],history:[{i:0,g:'nu',y:200,id:'Lnu'}],lastVisit:200};
    let tong=0,rem=0;for(const [id,p] of e.panels){let el;try{el=gan(e,id);}catch(x){continue;}await wait(5);for(const o of el.querySelectorAll('details')){o.open=true;o.dispatchEvent(new e.w.Event('toggle'));}await wait(5);for(const u of anh(el)){tong++;if(che(u))rem++;assert(!loc(u),id+' lọt tranh: '+u);}}
    assert(tong>40,'phải thấy nhiều tranh, được '+tong);assert(rem>0,'phải có tranh rèm');assert.deepStrictEqual([...e.bad,...e.errs],[]);
  }
  // chân dung gốc của game: bị che thì không ghi đè
  for(const [o,co] of [[{},true],[{kin_dao:true},false]]){const run=saves.song(),pet=run.nhanVat.familiars.find(f=>f.id==='C1');Object.assign(pet,{transformed:true,realm:5,bond:100,template:'enemy.cuu_vi_thien_ho'});(run.modData[ROOT].familiarGenders??={}).C1='nu';run.nhanVat.familiars=[pet];
    const u=(make(run,{options:o}).assetsSet||[]).filter(x=>x[0]==='portrait'&&/^familiar\./.test(x[1])).map(x=>x[2]);assert.equal(u.length>0,co,'chân dung gốc: '+u);}
  // Trung tâm: nhãn tuổi, ghi chú AI, trạng thái chế độ; đủ ba thứ tiếng
  for(const lang of ['vi','en','zh'])for(const on of [false,true]){const e=make(saves.song(),{options:{kin_dao:on},truoc:w=>{w.document.documentElement.lang=lang;}});e.w.vktTienDuyenHub.open('home');await wait(80);
    const goc=[...e.w.document.querySelectorAll('*')].map(x=>x.shadowRoot).find(Boolean)||e.w.document,t=goc.querySelector('[data-vkt-age]');assert(t,'thiếu nhãn tuổi');const chu=t.textContent+'\n'+t.nextSibling.textContent;assert.match(chu,/18\+/);assert.match(chu,/AI/);
    if(lang==='vi')assert.match(chu,on?/đang bật/:/bật Chế độ kín đáo/);else{assert(!VN.test(chu),lang+': '+chu);assert.match(chu,lang==='en'?/Discreet mode/:/低调模式/);}}
  console.log('PASS RC89 kín đáo che '+bi.size+' tranh, tắt thì y như cũ, nhãn 18+ đủ ba thứ tiếng');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
