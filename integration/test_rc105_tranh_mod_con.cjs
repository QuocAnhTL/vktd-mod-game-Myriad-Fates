'use strict';
// RC105 (giả lập): tranh Linh Miêu, Kim Mao Thử (RC108: trên Cloudinary); cổng mod con đọc Tín Nhiệm của năm loại ngự linh.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {make,saves,ROOT}=require('./khung_gia_lap.cjs');
const root=path.join(__dirname,'..'),src=fs.readFileSync(root+'/main.js','utf8');
// Lấy đúng các hàm chọn tranh trong bản dựng, không chép lại.
const grab=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>0&&j>i,a);return src.slice(i,j);};
const api=new Function('petAddonByKey','petAddonByTemplate','MOD_ID','TU_HUNG_NAMES','customPetScene','tuHungPortraitUrl','TU_HUNG_ID',
  'let FOX_ART_BASE="/mods/van_kiep_tien_tai/ui/";'+grab('const CLOUDINARY_ART = Object.freeze({','  // Alpha.18: vkt-framework/1').replace(/^[\s\S]*?(?=const CLOUDINARY_ART)/,'')
  +grab('  const PET_AFFECTION_APPROVED = Object.freeze({','  // No guessed fallback from a pet nickname')+grab('  const DA_ANH_KIEU_SCENES','  // 1.9.38:')
  +grab('  const MONG_ANH_PAT =','  function petSceneArtFile(scene) {')
  +grab('  function petSceneArtFile(scene) {','\n  }\n')+'\n  }\n'+grab('  function petPortraitArtFile(species, gender) {','\n  }\n')+'\n  }\n'
  +'return {artSource,petSceneArtFile,petPortraitArtFile,affectionArt,VKT_DISCREET,PET_ART_PENDING,CLOUDINARY_ART};')(new Map(),new Map(),'van_kiep_tien_tai',{},()=>null,()=>null,'x');
const has=url=>{assert.match(url,/^https:\/\/res\.cloudinary\.com\/y9t6jwmc\/image\/upload\/[a-z0-9_]+\.webp$/);const f=root+'/docs/anh_goc_cloud/'+url.split('/').pop();assert(fs.existsSync(f),f);return fs.statSync(f).size;};
{
  const used=new Set();
  for(const [species,acts] of [['linh_mieu',['head','ear','tail','hug','lap']],['kim_mao_thu',['head','tail','hug','lap']]])
    for(const [transformed,gender] of [[false,null],[true,'nam'],[true,'nu']])for(const kind of acts){
      const f=api.petSceneArtFile({species,transformed,gender,kind});
      if(!transformed&&['hug','lap'].includes(kind)){assert.equal(f,null,'dạng thú không có Ôm, Gối đùi');continue;}
      assert(f,species+kind+gender);used.add(f);if(species==='linh_mieu'||!transformed||['hug','lap'].includes(kind))has(api.artSource(f));
      if(transformed)assert(f.includes('_'+gender+'_'),f);
    }
  for(const g of ['nam','nu']){const f=api.petPortraitArtFile('linh_mieu',g);used.add(f);has(api.artSource(f));}
  assert.equal(api.petPortraitArtFile('linh_mieu',null),null);
  assert.equal(api.petSceneArtFile({species:'linh_mieu',transformed:true,gender:null,kind:'head'}),null,'chưa rõ giới tính thì không mượn tranh');
  // RC108: 21 tranh này rời gói cài, bản gốc nằm ở docs/anh_goc_cloud.
  const local=fs.readdirSync(root+'/docs/anh_goc_cloud').filter(k=>/^(linh_mieu|kim_mao_thu)_/.test(k));
  for(const k of local)assert(api.CLOUDINARY_ART[k],k);
  assert.equal(local.length,21);for(const k of local)assert(used.has(k),'tranh không ai dùng: '+k);
  assert.deepEqual(Object.keys(api.PET_ART_PENDING),[]);
  // Kín đáo: che tám tranh Ôm, Gối đùi; tranh mặc kín khác vẫn hiện
  api.VKT_DISCREET.on=true;
  const hidden=local.filter(k=>/\/ui\/kin_dao_/.test(api.artSource(k)));
  assert.deepEqual(hidden.sort(),local.filter(k=>/_(hug|lap)\.webp$/.test(k)).sort());assert.equal(hidden.length,8);
  for(const f of ['am_duong_tao_hoa_dan','dp_am_duong_tao_hoa_dan'])assert(fs.existsSync(root+'/img/vat/van_kiep_tien_tai_'+f+'.webp'));
}
(async()=>{
  const r=saves.day(),kinds=['hon','thi','khoi_loi','trung'];
  for(const k of kinds)r.nhanVat.familiars.push({id:'n_'+k,kind:k,template:'enemy.ly_long',name:k});
  const scope=r.seed+'|'+r.kiep;
  (r.modData[ROOT]??={}).nguLinhBanV1=Object.fromEntries(kinds.map((k,i)=>['n_'+k,{scope:i===3?'kiep-cu|0':scope,month:1,trust:[34,61,250,90][i],history:[]}]));
  const e=make(r),fw=e.w.vktTienTaiFramework,p=()=>Object.fromEntries(fw.pets().map(x=>[x.id,x.trust]));
  assert(fw.capabilities.includes('companion-trust'));assert.equal(fw.version,'1.5.0');
  assert.equal(p().n_hon,34);assert.equal(p().n_thi,61);assert.equal(p().n_khoi_loi,100,'số quá trần thì kẹp về 100');assert.equal(p().n_trung,0,'Tín Nhiệm của kiếp khác không tính');
  assert.equal(p().U1,80,'Ngự Thú vẫn đọc sổ cũ');assert.equal(p().B1,0);
  delete e.state.run.modData[ROOT].nguLinhBanV1;assert.equal(p().n_hon,0,'save cũ chưa có ô mới');
  e.state.run.modData[ROOT].nguLinhBanV1='hỏng';assert.equal(p().n_hon,0,'ô hỏng không làm lỗi');
  for(const [lang,want] of [['zh',/^万劫·仙缘:\s*仙缘双修：\+3772额外修为（境界350%×功法120%）。$/],['en',/^[^:]+: Immortal Affinity Dual Cultivation: \+3772 bonus cultivation \(realm 350% × technique 120%\)\.$/]]){
    const z=make(saves.day(),{truoc:w=>{w.document.documentElement.lang=lang;}}),tx=z.w.vktI18n.tx;
    assert.match(tx('Vạn Kiếp · Tiên Duyên: Tiên Duyên Song Tu: +3772 tu vi bổ sung (cảnh giới 350% × công pháp 120%).'),want,lang+': thông báo nhanh có tên mod đứng trước');
    assert.doesNotMatch(tx('Vạn Kiếp · Tiên Duyên'),/[ạấế]/);
  }
  console.log('PASS RC105: 21 tranh Linh Miêu, Kim Mao Thử, kín đáo, Tín Nhiệm năm loại cho mod con (giả lập)');
})().then(()=>process.exit(0),x=>{console.error(x);process.exit(1);});
