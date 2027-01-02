// RC86 + RC90 · TD120: RC108: cả 120 tệp trên Cloudinary (32 tệp của RC86 đã rời gói); Động Phủ (DP) và Bệnh Kiều (BK) đúng cảnh, đúng giới tính. Các nhóm khác: test_rc90_tranh_td120.cjs.
const {make,saves,ROOT}=require('./khung_gia_lap.cjs'),assert=require('assert'),fs=require('fs'),path=require('path'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const UI=path.join(__dirname,'../docs/anh_goc_cloud'),man=JSON.parse(fs.readFileSync(path.join(__dirname,'../docs/phat_trien/TD120_MANIFEST_120.json'),'utf8'));
const co=man.filter(x=>/^integrated_rc(86|90)$/.test(x.status));assert.equal(co.length,120,'RC90: đủ 120');
const goi=co.filter(x=>x.status==='integrated_rc86'),url=f=>{const x=co.find(x=>x.file===f);return x.status==='integrated_rc86'?`https://res.cloudinary.com/y9t6jwmc/image/upload/${f}`:x.url;};assert.equal(goi.length,32);
for(const x of goi){const b=fs.readFileSync(path.join(UI,x.file));assert.equal(b.toString('latin1',0,4)+b.toString('latin1',8,12),'RIFFWEBP',x.file);assert(b.length<1024*1024,x.file+' quá 1 MB');}
assert.deepEqual(fs.readdirSync(path.join(__dirname,'../ui')).filter(f=>f.startsWith('td120_')),[],'gói cài không còn tranh TD120');
const tep=(id)=>man.find(x=>x.id===id).file,src=el=>[...el.querySelectorAll('img')].map(i=>i.getAttribute('src'));
(async()=>{
  const nguoi=(g)=>({ten:'Liễu Yên',song:true,gioiTinh:g,danhPhan:'dao_lu',namSinh:150,haoCam:70,canhGioi:2});
  for(const g of ['nam','nu']){
    // Bệnh Kiều: đọc chương ngay trong thẻ → tranh và lời kể đúng chương
    for(const [v,k] of [['si_tinh',0],['ghen_tuong',1],['kiem_soat',2],['tu_huy',3]])for(let c=0;c<4;c++){
      const run=saves.day();run.nam=200.5;run.nhanVat.tuoi=30;run.npc.L=nguoi(g);const e=make(run),d=e.state.run.modData[ROOT],scope=run.seed+'|'+run.kiep;
      d.benhKieuV1={scope,seen:{L:'dao_lu'},npcs:{L:{variant:v,since:190,source:'ban',trust:80,obsession:10,careYear:199,careCount:1,countedUntil:199,chapter:c,chapterYear:198}}};
      const el=e.w.document.createElement('div');e.w.document.body.append(el);e.panels.get('benh_kieu_rc76').mount(el);
      const b=()=>el.querySelector('[data-vkt-doc-chuong]');assert.equal(b().textContent,`Chương ${c+1}/4`);assert(!b().disabled);b().click();await wait(30);
      assert.equal(e.state.run.modData[ROOT].benhKieuV1.npcs.L.chapter,c+1);assert(b().disabled);
      const ke=el.querySelector('[data-vkt-chuong]');assert(ke&&ke.textContent.length>20,'thiếu lời kể');
      const want=url(tep('BK'+String(k*8+c*2+(g==='nam'?1:2)).padStart(2,'0')));
      assert(src(el).includes(want),want+' ← '+src(el));
      assert.deepStrictEqual([...e.bad,...e.errs],[]);
    }
    // Động Phủ: tám phòng
    for(let i=0;i<8;i++){
      const run=saves.day();run.nam=200.5;run.nhanVat.tuoi=30;run.npc.L=nguoi(g);const e=make(run),d=e.state.run.modData[ROOT],scope=run.seed+'|'+run.kiep;
      d.td120V1={scope,home:null,dreams:[],history:[{i,g,y:200,id:'L'}],lastVisit:200};
      const el=e.w.document.createElement('div');e.w.document.body.append(el);e.panels.get('td120_home').mount(el);
      const want=`https://res.cloudinary.com/y9t6jwmc/image/upload/${tep('DP'+String(i*2+(g==='nam'?1:2)).padStart(2,'0'))}`;assert(src(el).includes(want),want+' ← '+src(el));
    }
  }
  { // chương bị khóa thì nói rõ lý do
    const run=saves.day();run.nam=200.5;run.nhanVat.tuoi=30;run.npc.L=nguoi('nu');const e=make(run),d=e.state.run.modData[ROOT];
    const xem=o=>{d.benhKieuV1={scope:run.seed+'|'+run.kiep,seen:{L:'dao_lu'},npcs:{L:{variant:'si_tinh',since:190,source:'ban',trust:80,obsession:10,careYear:199,careCount:1,countedUntil:199,chapter:0,...o}}};const el=e.w.document.createElement('div');e.panels.get('benh_kieu_rc76').mount(el);const b=el.querySelector('[data-vkt-doc-chuong]');assert(b.disabled);return b.textContent;};
    assert.equal(xem({chapter:1,trust:30}),'Chương 2/4 (cần tin cậy 40)');assert.equal(xem({chapter:3,obsession:40}),'Chương 4/4 (cần chấp niệm ≤ 15)');
    assert.equal(xem({chapter:1,chapterYear:200}),'Chương 2/4 (chờ năm sau)');assert.equal(xem({careYear:200,careCount:2}),'Chương 1/4 (hết lượt gặp)');assert.equal(xem({chapter:4}),'Đã đọc trọn bốn chương');
  }
  console.log('PASS RC86 tranh Động Phủ + Bệnh Kiều (48/120) đúng cảnh, đúng giới tính / đọc chương ngay trong thẻ Bệnh Kiều');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
