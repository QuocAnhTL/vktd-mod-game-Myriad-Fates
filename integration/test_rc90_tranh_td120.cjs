// RC90 · đủ 120 tranh TD120: mở đúng bảng, đúng sự kiện thì đúng tệp (Duyên mộng, Dịch Ước, Tà Mạch, Đại Hôn, Ngự Trù, Khai Tông). DP và BK: test_rc86_tranh_td120.cjs.
const {make,saves,ROOT}=require('./khung_gia_lap.cjs'),assert=require('assert'),fs=require('fs'),path=require('path'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const man=JSON.parse(fs.readFileSync(path.join(__dirname,'../docs/phat_trien/TD120_MANIFEST_120.json'),'utf8')),UI=path.join(__dirname,'../ui');
const VN=/[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;
const U=f=>man.find(x=>x.file===f).url,can=new Set(man.filter(x=>!/^(DP|BK)/.test(x.id)).map(x=>x.file)),thay=new Set();
const src=el=>[...el.querySelectorAll('img')].map(i=>i.getAttribute('src'));
const co=(el,f,ghi)=>{assert(can.has(f),'tên lạ '+f);assert(src(el).includes(U(f)),ghi+': thiếu '+f+' ← '+src(el).filter(s=>/td120/.test(s)));thay.add(f);};
const gan=(e,id)=>{const el=e.w.document.createElement('div');e.w.document.body.append(el);assert(e.panels.get(id),'không có bảng '+id);e.panels.get(id).mount(el);return el;};
const nguoi=(g,x={})=>({ten:'Liễu Yên',song:true,gioiTinh:g,danhPhan:'dao_lu',namSinh:150,haoCam:70,canhGioi:2,...x});
const sach=e=>assert.deepStrictEqual([...e.bad,...e.errs],[]);
(async()=>{
  assert.equal(man.length,120);const cloud=man.filter(x=>x.url),V=new Set();assert.equal(cloud.length,88);
  for(const x of cloud){assert.match(x.url,/^https:\/\/res\.cloudinary\.com\/y9t6jwmc\/image\/upload\/v\d{10}\/td120_[a-z0-9_]+\.webp$/);assert(x.url.endsWith('/'+x.file));V.add(x.url);assert(!fs.existsSync(path.join(UI,x.file)),'tranh trên cloud thì không kèm trong gói');}
  assert.equal(V.size,88);
  const goc=()=>{const run=saves.day();Object.assign(run,{banDo:'map',viTri:'home',noiChon:{home:{dongPhu:{}}},});run.nam=200.5;run.nhanVat.tuoi=30;return run;},ma=['quen_thuoc','mong_vo','di_vat','ky_uc','tiep_duyen','buong_bo'];
  for(const g of ['nam','nu']){
    // Duyên mộng
    for(let k=0;k<6;k++){const run=goc(),e=make(run),d=e.state.run.modData[ROOT];d.td120V1={scope:run.seed+'|'+run.kiep,home:null,dreams:[{g,step:k+1}],history:[{i:24+k,g,y:199,id:''}],lastVisit:null};
      const el=gan(e,'td120_home');[...el.querySelectorAll('button')].find(b=>b.textContent==='Duyên mộng').click();co(el,`td120_lh_${ma[k]}_${g}.webp`,'Duyên mộng '+k);sach(e);}
    // Dịch Ước: tranh hiện ngay lúc sự kiện đang chờ, và sau khi đã chọn
    const tm=(x)=>{const run=goc();run.npc.L=nguoi(g,{danhPhan:'quen_biet'});const e=make(run);e.state.run.modData.vkt_ta_mach={schema:'vkt-ta-mach/1',scope:run.seed+':'+run.kiep,path:'ta',heat:0,karma:0,ink:0,offers:{},contracts:{},journal:[],...x};return [e,gan(e,'ta_mach')];};
    {const [e,el]=tm({duProfiles:{L:{name:'Liễu Yên',gender:g,outcome:'man_han',end:199,loyalty:90,promises:{ve_que:true,tra_quan:true},events:{},contact:'',touched:199}}});
      const cho=[...el.querySelectorAll('[data-vkt-du]')];assert(cho.length>=3);assert.equal(cho[0].dataset.vktDu,'ve_que');co(cho[0],`td120_du_ve_que_${g}.webp`,'đang chờ');
      assert(el.querySelectorAll('[data-vkt-du] [data-vkt-canh]').length<=3);sach(e);}
    for(const [k,f] of [['ve_que','ve_que'],['tra_quan','tra_quan'],['tra_quan_den','tra_quan'],['khach_khanh','khach_khanh'],['that_hua','that_hua'],['doi_thu','doi_thu'],['bao_tin','bao_tin']]){
      const [e,el]=tm({duProfiles:{L:{name:'Liễu Yên',gender:g,outcome:'man_han',end:120,loyalty:10,promises:{},events:{},contact:'cat_dut',touched:120}},duScenes:[{key:k,name:'Liễu Yên',gender:g,year:199}]});co(el,`td120_du_${f}_${g}.webp`,'Dịch Ước '+k);sach(e);}
    // Tà Mạch hậu truyện
    for(const [fa,t] of [['chanh','chanh_dao'],['ta','ma_mon']])for(const b of ['van_toi','bao_oan','luong_thanh','hop_tac']){
      const [e,el]=tm({tmEvents:[{npcId:'L',branch:b,name:'Liễu Yên',faction:fa,gender:g,year:199}],captiveHistory:{L:{site:{map:'map',slot:'home'},name:'Liễu Yên',faction:fa,gender:g,times:1,firstYear:190,lastYear:192,outcome:'phan_kich',outcomeYear:192,toCaptor:30,toCaptive:20,hatred:72,reunions:0,lastReunion:-999}}});
      co(el,`td120_tm_${t}_${b}_${g}.webp`,'Tà Mạch '+b);const cho=[...el.querySelectorAll('[data-vkt-tm]')];assert(cho.length,'phải có nhánh đang chờ');
      for(const c of cho)co(c,`td120_tm_${t}_${c.dataset.vktTm}_${g}.webp`,'nhánh đang chờ');sach(e);}
    // Đại Hôn
    const dh=(td)=>{const run=goc();run.npc.L=nguoi(g);const e=make(run);e.state.run.modData[ROOT].tienDuyenLeHoiV1={scope:run.seed+'|'+run.kiep,...td};const id=[...e.panels.keys()].find(k=>/le_hoi|dai_hon/.test(k));return [e,gan(e,id)];};
    for(const [td,f] of [[{dh:{L:{prop:{ok:true,y:199}}}},'cau_hon'],[{dh:{L:{prop:{ok:true,y:198},prep:{venue:'bien_hoa',y:199}}}},'chuan_bi'],
      [{wed:{L:{style:'bien_hoa',year:199}}},'bien_hoa'],[{wed:{L:{style:'bi_mat',year:199}}},'bi_mat'],[{wed:{L:{style:'bi_mat',year:198}},dh:{L:{honey:199}}},'tan_hon'],
      [{wed:{L:{style:'chanh_dao',year:180}},dh:{L:{ms:{10:191}}}},'muoi_nam'],[{wed:{L:{style:'chanh_dao',year:90}},dh:{L:{ms:{10:101,100:195}}}},'tram_nam'],[{wed:{L:{style:'chanh_dao',year:-900}},dh:{L:{ms:{1000:150}}}},'nghin_nam']]){
      const [e,el]=dh(td),o=el.querySelector('[data-vkt-dh="L"]');assert(o,'thiếu dòng Đại Hôn');co(o,`td120_dh_${f}_${g}.webp`,'Đại Hôn '+f);
      assert([...o.querySelectorAll('*')].some(x=>/italic/.test(x.style.cssText)&&x.textContent.length>25),'tranh '+f+' phải kèm lời kể');sach(e);}
  }
  // Ngự Trù: ba cảnh mời cơm ở tab Tặng NPC, năm cảnh tiệc ở tab Yến tiệc, có chú thích; đủ ba thứ tiếng
  const T={thu_vi:'qua',mon_cu:'qua',dap_le:'qua',gia_yen:'yen',hon_yen:'yen',tong_yen:'yen',dau_bep:'yen',tuu_lau:'yen'},NUT={qua:'Tặng NPC',yen:'Yến tiệc'};
  for(const [k,tab] of Object.entries(T)){const run=goc(),e=make(run);const khoi=e.state.run.modData.vkt_am_thuc??={};khoi.nt120={scope:run.seed+'|'+run.kiep,scenes:[{k:tab==='qua'?'gia_yen':'thu_vi',y:198},{k,y:199}]};
    const el=gan(e,'bep_linh'),bam=t=>[...el.querySelectorAll('button')].find(b=>b.textContent.replace('● ','')===t).click();bam(NUT[tab]);co(el,`td120_nt_${k}.webp`,'Ngự Trù '+k);
    assert.match(el.querySelector('[data-vkt-nt-canh] figcaption').textContent,/· năm 199$/);bam(NUT[tab==='qua'?'yen':'qua']);assert(!src(el).includes(U(`td120_nt_${k}.webp`)),'không lạc sang tab khác');sach(e);}
  for(const lang of ['en','zh'])for(const k of Object.keys(T)){const run=goc(),e=make(run,{truoc:w=>{w.document.documentElement.lang=lang;}});(e.state.run.modData.vkt_am_thuc??={}).nt120={scope:run.seed+'|'+run.kiep,scenes:[{k,y:199}]};
    const el=gan(e,'bep_linh');await wait(20);const nut={qua:{en:/gift/i,zh:/赠/},yen:{en:/feast|banquet/i,zh:/宴/}}[T[k]][lang];const b=[...el.querySelectorAll('button')].find(b=>nut.test(b.textContent));assert(b,lang+' thiếu tab '+T[k]+': '+[...el.querySelectorAll('button')].slice(0,8).map(b=>b.textContent));b.click();await wait(40);
    const c=el.querySelector('[data-vkt-nt-canh] figcaption').textContent;assert(!VN.test(c)&&/199/.test(c),lang+' '+c);}
  // Khai Tông: tám vụ nghị sự
  for(const k of ['ke_vi','chieu_mo','thuong_hoi','doc_lap','be_quan','lien_minh','co_do','quyet_nghi']){const e=make(goc());const f=`td120_kt_${k}.webp`;assert.equal(e.w.vktTienDuyenPortraits.art(f),U(f));thay.add(f);}
  // kín đáo: hỉ phục và Chính Đạo mặc kín thì không che; các tranh nữ hở vai thì che
  {const P=make(goc(),{options:{kin_dao:true}}).w.vktTienDuyenPortraits;for(const f of ['td120_dh_cau_hon_nu','td120_tm_chanh_dao_hop_tac_nu','td120_nt_gia_yen','td120_kt_ke_vi','td120_lh_ky_uc_nam'])assert.equal(P.art(f+'.webp'),U(f+'.webp'));
    for(const f of ['td120_lh_ky_uc_nu','td120_tm_ma_mon_bao_oan_nu','td120_du_ve_que_nu','td120_bk_dien_cuong_ac_mong_nu'])assert.match(P.art(f+'.webp'),/kin_dao_ngang/);}
  assert.deepEqual([...can].filter(f=>!thay.has(f)),[],'tranh chưa bảng nào hiện');
  console.log('PASS RC90 '+thay.size+' tranh TD120 hiện đúng bảng, đúng sự kiện; đủ 120/120 (32 trong gói, 88 trên Cloudinary)');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
