'use strict';
// RC92: loài linh thú nào cũng có thưởng song tu và lời kể; duyên ngộ khí huyết / linh lực cộng thật; tâm đắc có tác dụng.
// Kiểm bằng hàm tách ra từ mã nguồn, KHÔNG phải game thật.
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'base.js.part'),'utf8');
const between=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i,a);return src.slice(i,j);};
const grab=name=>{const i=src.indexOf('  function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf(') {',i)+2;for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'&&--d===0)return src.slice(i,k+1);}};
const obj=name=>{const i=src.indexOf('  const '+name+' = Object.freeze({');assert(i>=0,name);const j=src.indexOf('\n  });',i);return src.slice(i,j+6);};
const MOD_ID='van_kiep_tien_tai';
const block=between('  // RC92 · Thưởng song tu theo loài.','  // Tính toán độc lập để dùng lại cho song tu gốc');
const changeStat=(ctx,key,d)=>{ctx.run.nhanVat.chiSo[key]=(ctx.run.nhanVat.chiSo[key]||0)+d;return d;};
const api=new Function('MOD_ID','PET_GIFT_CHANCE','petCompanionRecord','vktCoreFn','frameworkRuntime',block+`
  return {PET_DUAL_BOONS,petDualBoon,petDualGiftChance,petDualPetFactor,petDualInsight,petDualExtra,petDualMaxBonus,rollPetDualRewards,petDualBoonLines,PET_DUAL_HP_CAP,PET_DUAL_LL_CAP,PET_DUAL_STONES};`)(
  MOD_ID,0.25,(run,pet)=>run?.modData?.[MOD_ID]?.petCompanionV1?.[pet?.id]||null,()=>changeStat,{core:{}});
const names=new Function(obj('PET_NPC_SPECIES')+'\nreturn PET_NPC_SPECIES;')();
const species=Object.keys(names);
const run=(o={})=>({nam:50,nhanVat:{canhGioi:2,thuongThe:2,linhThach:100,chiSo:{},...o},modData:{[MOD_ID]:{}}});
const seq=(...v)=>{let i=0;return()=>i<v.length?v[i++]:0.999;};

assert.equal(species.length,25);
for(const s of species){ // 1. đủ loài, đủ hai phần thưởng, dòng mô tả sạch
  assert(Object.hasOwn(api.PET_DUAL_BOONS,s),'chưa có thưởng: '+s);
  const b=api.PET_DUAL_BOONS[s];assert.equal(Object.keys(b.each).length,s==='thien_ho'?4:1,s);assert(b.rare.length>=1,s);
  for(const x of b.rare)assert(x.p>0&&x.p<=0.01,s+' tỉ lệ '+x.p);
  const lines=api.petDualBoonLines(run(),s,{id:'P'});assert.equal(lines.length,s==='thien_ho'?8:4,s);
  for(const t of lines)assert(!/undefined|NaN|null|\[object/.test(t),s+': '+t);
}
for(const s of Object.keys(api.PET_DUAL_BOONS))assert(species.includes(s),'thưởng cho loài lạ: '+s);
{ // 2. chín loài cũ giữ đúng tỉ lệ
  const rare=s=>JSON.stringify(api.PET_DUAL_BOONS[s].rare);
  assert.deepEqual(api.PET_DUAL_BOONS.thien_ho.each.tuvi,[5,10]);assert.deepEqual(api.PET_DUAL_BOONS.ngoc_tho.each.tuvi,[2,5]);
  assert.equal(rare('thanh_dieu'),'[{"p":0.005,"stat":"than_phap"}]');assert.equal(rare('ngoc_tho'),'[{"p":0.003,"stat":"than_phap"}]');
  assert.equal(rare('bach_hac'),'[{"p":0.005,"stat":"than_phap"},{"p":0.001,"stat":"khi_van"}]');
  assert.equal(rare('thanh_ngoc_linh_xa'),'[{"p":0.001,"stat":"tam_ma","delta":-1},{"p":0.01,"max":["phapLucToiDa"]}]');
}
{ // 3. phần chắc chắn có: chữa thương, linh thạch; không đụng khi chẳng có gì để chữa
  let r=run(),x=api.rollPetDualRewards({run:r},{},'thanh_nguu',seq(),null);assert.equal(r.nhanVat.thuongThe,1);assert(x.changed);assert.match(x.messages.join(),/Thương thế/);
  r=run({thuongThe:0});x=api.rollPetDualRewards({run:r},{},'thanh_nguu',seq(),null);assert.equal(r.nhanVat.thuongThe,0);assert.equal(x.changed,false);
  r=run({canhGioi:0});api.rollPetDualRewards({run:r},{},'kim_mao_thu',seq(),null);assert.equal(r.nhanVat.linhThach,115);
  r=run({canhGioi:99});api.rollPetDualRewards({run:r},{},'linh_mieu',seq(),null);assert.equal(r.nhanVat.linhThach,2100);
  r=run({linhThach:undefined});api.rollPetDualRewards({run:r},{},'linh_mieu',seq(),null);assert.equal(r.nhanVat.linhThach,undefined);
}
{ // 4. duyên ngộ hiếm: 'one' loại trừ nhau; các mục độc lập có thể cùng nổ
  let r=run(),x=api.rollPetDualRewards({run:r},{},'bach_van_ho',seq(0),null);assert.equal(r.nhanVat.chiSo.can_cot,1);assert.equal(x.data.petDualRewards.khiHuyetToiDa,undefined);
  r=run();x=api.rollPetDualRewards({run:r},{},'bach_van_ho',seq(0.005),null);assert.equal(r.nhanVat.chiSo.can_cot,undefined);assert.equal(x.data.petDualRewards.khiHuyetToiDa,1);
  r=run();x=api.rollPetDualRewards({run:r},{},'bach_van_ho',seq(0.0111),null);assert.deepEqual(x.data.petDualRewards,{});
  r=run();api.rollPetDualRewards({run:r},{},'bach_hac',seq(0,0),null);assert.deepEqual(r.nhanVat.chiSo,{than_phap:1,khi_van:1});
  r=run();api.rollPetDualRewards({run:r},{},'thanh_ngoc_linh_xa',seq(0),null);assert.equal(r.nhanVat.chiSo.tam_ma,-1);
  // bộ sinh số hỏng (luôn 1) thì không bao giờ trúng
  // RC99 · 0,5% × 1,2. 0,55% trượt ở bản gốc và trúng khi dùng đan.
  r=run();api.rollPetDualRewards({run:r},{},'bach_hac',seq(.0055,.5),null);
  assert.deepEqual(r.nhanVat.chiSo,{});
  r=run();api.rollPetDualRewards({run:r},{},'bach_hac',seq(.0055,.5),null,1.2);
  assert.deepEqual(r.nhanVat.chiSo,{than_phap:1});
  let rolls=0;r=run();api.rollPetDualRewards({run:r},{},'bach_van_ho',()=>{rolls++;return .012;},null,1.2);
  assert.equal(rolls,1);
  for(const s of species){r=run();x=api.rollPetDualRewards({run:r},{},s,()=>1,null);assert.deepEqual(r.nhanVat.chiSo,{},s);assert.deepEqual(x.data.petDualRewards,{},s);}
}
{ // RC93: Bạch Hồ có đủ mọi loại thưởng và không loài nào hơn nó về số loại
  const kinds=s=>{const b=api.PET_DUAL_BOONS[s];return new Set([...Object.keys(b.each),...b.rare.flatMap(x=>x.max||x.any||[x.stat])]);},all=new Set(species.flatMap(s=>[...kinds(s)])),fox=kinds('thien_ho');
  for(const k of all)assert(fox.has(k),'Bạch Hồ thiếu '+k);for(const s of species)if(s!=='thien_ho'){assert(kinds(s).size<fox.size,s);assert(api.petDualGiftChance(s)<=api.petDualGiftChance('thien_ho'),s);}
  let r=run(),x=api.rollPetDualRewards({run:r},{},'thien_ho',seq(),null);assert.equal(r.nhanVat.thuongThe,1);assert.equal(r.nhanVat.linhThach,250);assert.deepEqual(r.nhanVat.chiSo,{});
  r=run();x=api.rollPetDualRewards({run:r},{},'thien_ho',()=>0,null);assert.deepEqual(r.nhanVat.chiSo,{can_cot:1,than_phap:1,tam_ma:-1});assert.deepEqual(x.data.petDualRewards,{khiHuyetToiDa:1,phapLucToiDa:1});assert.equal(x.messages.length,7);
}
{ // 5. trần cộng dồn; save cũ có số lớn hoặc hỏng vẫn an toàn
  let d={petDualRewards:{khiHuyetToiDa:9}},r=run();
  d=api.rollPetDualRewards({run:r},d,'linh_thu',seq(0),null).data;assert.equal(d.petDualRewards.khiHuyetToiDa,10);
  const x=api.rollPetDualRewards({run:r},d,'linh_thu',seq(0),null);assert.equal(x.data.petDualRewards.khiHuyetToiDa,10);assert.equal(x.messages.length,0);
  const m=v=>api.petDualMaxBonus({modData:{[MOD_ID]:{petDualRewards:v}}});
  assert.deepEqual(m({khiHuyetToiDa:500,phapLucToiDa:77}),{hp:10,ll:5});assert.deepEqual(m({khiHuyetToiDa:3,phapLucToiDa:2}),{hp:3,ll:2});
  for(const v of [undefined,null,{},{khiHuyetToiDa:-4,phapLucToiDa:'x'},{khiHuyetToiDa:NaN}])assert.deepEqual(m(v),{hp:0,ll:0});assert.deepEqual(api.petDualMaxBonus(null),{hp:0,ll:0});
}
{ // 6. tâm đắc: 10 điểm = +1%, đúng linh thú đó mới tính, tối đa +9%
  const r=run();r.modData[MOD_ID].petCompanionV1={P:{insight:57},Q:{insight:9999}};
  assert.equal(api.petDualExtra(r,'thanh_nguu',{id:'P'},seq(0)),5);assert.equal(api.petDualExtra(r,'thanh_nguu',{id:'Q'},seq(0)),9);assert.equal(api.petDualExtra(r,'thanh_nguu',{id:'Z'},seq(0)),0);
  assert.equal(api.petDualExtra(r,'thien_ho',{id:'Z'},()=>0),5);assert.equal(api.petDualExtra(r,'thien_ho',{id:'Z'},()=>1),10);assert.equal(api.petDualExtra(r,'thien_ho',{id:'Z'},()=>0.999),10);
  for(const s of species)for(const v of [0,0.5,1])assert(api.petDualExtra(r,s,{id:'Q'},()=>v)<=19,s);
}
{ // 7. quà và tu vi linh thú
  assert.equal(api.petDualGiftChance('thien_ho'),0.45);assert.equal(api.petDualGiftChance('ngoc_tho'),0.25);assert.equal(api.petDualGiftChance('tam_bao_dieu'),0.45);assert.equal(api.petDualGiftChance('khong_co'),0.25);
  assert.equal(api.petDualPetFactor('bach_van_ho'),1.3);assert.equal(api.petDualPetFactor('thien_ho'),1.25);assert.equal(api.petDualPetFactor('ngoc_tho'),1);
}
{ // 8. mọi loài có lời kể ở đồng hành, nơi ở, trò chuyện; mọi khuôn NPC có trong content
  const comp=between('const PET_COMPANION_SPECIES','function '),zone=between('const PET_RESIDENCE_PREFERENCES','});'),note=between('const PET_RESIDENCE_SPECIES_NOTES','});'),talk=between('function daoLuDialogueText','[species]');
  for(const s of species.filter(x=>x!=='linh_thu'))for(const [n,t] of [['đồng hành',comp],['nơi ở',zone],['ghi chú nơi ở',note]])assert(new RegExp('\\b'+s+' ?:').test(t),n+' thiếu '+s);
  for(const s of ['bach_van_ho','xich_diem_cau','tam_bao_dieu','tu_dien_hau','thanh_nguu','hoa_nha','kim_mao_thu','linh_mieu','tu_hung_dao_ngot','tu_hung_hon_don','tu_hung_cung_ky','tu_hung_thao_thiet'])assert(talk.includes(s+':'),'trò chuyện thiếu '+s);
  assert(!/Bạch Vân Hồ|Kim Mao Thú(?![a-zà-ỹ])/.test(note));
  const npc=JSON.parse(fs.readFileSync(path.join(__dirname,'../content/npc/van_kiep_tien_tai_linh_thu.yaml'),'utf8')),ids=new Set(npc.map(x=>x.id));
  assert.equal(ids.size,npc.length);for(const s of species)for(const g of ['nam','nu'])assert(ids.has(`npc.van_kiep_tien_tai_${s}_${g}`),s+' '+g);
  for(const n of npc)assert(n.tuoi[0]>=18,n.id);
}
{ // 9. nhận đúng dòng Linh Miêu, không nhầm loài khác
  const re=new RegExp(src.match(/if \(\/(\^enemy.+?mieu\$)\/\.test\(speciesTemplate\)\) return 'linh_mieu'/)[1]);
  for(const t of ['enemy.mac_ngoc_linh_mieu','enemy.tam_menh_linh_mieu','enemy.luc_menh_linh_mieu','enemy.cuu_menh_huyen_mieu'])assert(re.test(t),t);
  for(const t of ['enemy.linh_ho','enemy.yeu_mieu_vuong','item.linh_mieu','enemy.linh_mieu_x'])assert(!re.test(t),t);
}
{ // 10. ba nhánh song tu dùng chung một hàm; ấu thú bị chặn ở cả ba
  assert.equal(src.split('petDualExtra(').length-1,4,'1 khai báo + 3 chỗ gọi');assert.equal(src.split("species==='thien_ho'").length-1,0);
  assert(!src.includes('chờ API game áp dụng'));
  assert(between("mod.addAction('linh_thu_song_tu'",'const bond').includes('vktYoungPet'));assert(between('        prepare(ctx,args) {','const species=').includes('vktYoungPet'));
  assert(between('const vktOnNativeIntimacy','const partner=').includes('vktYoungPet'));
}
{ // 11. bảng rơi trống: lấy bậc gần nhất bên dưới, rồi bên trên, rồi khuôn cùng dòng tiến hóa
  const f=new Function('familiarGiftPoolOf','petLineage',grab('familiarGiftPool')+'\nreturn familiarGiftPool;')((c,p)=>c[p.template]?.[p.realm]||[],t=>t==='enemy.au'?['enemy.giua','enemy.lon']:[]);
  const A=[{id:'a'}],B=[{id:'b'}];
  assert.deepEqual(f({'enemy.x':{2:A,4:B}},{template:'enemy.x',realm:5}),B,'gần nhất bên dưới');assert.deepEqual(f({'enemy.x':{2:A,4:B}},{template:'enemy.x',realm:2}),A,'đúng bậc thì giữ nguyên');
  assert.deepEqual(f({'enemy.x':{2:A,4:B}},{template:'enemy.x',realm:0}),A,'không có bên dưới thì lên trên');
  assert.deepEqual(f({'enemy.lon':{3:A}},{template:'enemy.au',realm:1}),A);assert.deepEqual(f({'enemy.au':{7:B},'enemy.lon':{1:A}},{template:'enemy.au',realm:1}),B);
  for(const p of [null,{},{template:'enemy.la'},{template:'enemy.la',realm:NaN},{template:'enemy.la',realm:99}])assert.deepEqual(f({},p),[]);
}
{ // 12. câu ghép dịch trọn sang EN/ZH, kể cả khi nhiều câu nằm chung một chỗ điền
  const {make,saves}=require('./khung_gia_lap.cjs'),VI=/[ạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹăđơư]/i;
  for(const lang of ['en','zh']){
    const e=make(saves.song(),{truoc:w=>{w.document.documentElement.lang=lang;}}),I=e.w.vktI18n;
    for(const s of species)for(const t of api.petDualBoonLines(run(),s,{id:'P'}))assert(!VI.test(I.tx(t)),lang+' '+t+' => '+I.tx(t));
    for(const t of ['Song tu Tâm Khế · X: bạn +1.224 tu vi, linh thú +1.224 tu vi (cảnh giới ×5). Duyên ngộ +4%. Linh thạch +900; Thần thức +1. Không có quà lần này. Không phát sinh thai kỳ.',
      'Song tu Tâm Khế · X: bạn +9 tu vi, linh thú +9 tu vi (cảnh giới ×5). Thương thế nhẹ đi một bậc; Khí huyết tối đa +1%. May mắn nhận Y từ bảng rơi loài. Không phát sinh thai kỳ.',
      'Tiên Duyên: Song Tu +12 tu vi; cảnh giới 500% × công pháp 100% ×105% duyên ngộ. Duyên ngộ: Linh thạch +900; Linh thú +300 tu vi; Được tặng Y ×1'])assert(!VI.test(I.tx(t)),lang+' => '+I.tx(t));
  }
}
console.log('PASS RC92 thưởng song tu đủ '+species.length+' loài');process.exit(0);
