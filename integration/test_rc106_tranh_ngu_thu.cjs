'use strict';
// Chạy bản dựng trong VM. Chỉ mở các hàm nội bộ trong bản sao dùng cho kiểm thử.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const window={},actions=new Map(),id='van_kiep_tien_tai';
const code=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const point='  const MONG_ANH_BY_TEMPLATE =';
assert.equal(code.split(point).length,2);
vm.runInNewContext(code.replace(point,`  window.test106=()=>({MONG_ANH_SPECIES, mongAnhSpeciesOf, banArtFile, PET_AFFECTION_APPROVED,
   petSceneArtFile,petPortraitArtFile,artSource,vktCovered,VKT_DISCREET,CLOUDINARY_ART});\n`+point),{window,console});
const mod={options:{},ui:{},log(){},patchContent(){},addEffect(){},addCondition(){},setBalance(){},addAction(n,f){actions.set(n,f)},addTickHook(){},modify(){}};
const core={'kernel/context':{LoiNguoiChoi:Error,baoNguoiChoi(){}},'familiar/pet':{currentMonth:y=>Math.floor(12*y)}};
window.tuTienMods[0].boot({game:{},core,content:{npc:new Map(),items:new Map(),enemies:new Map()}},mod);
const P=window.test106(),all=P.MONG_ANH_SPECIES,seen=new Set(),files=new Set(),base='https://res.cloudinary.com/y9t6jwmc/image/upload/';
let lang='vi';window.vktI18n={lang:()=>lang};
const groups={
  hoa_lan:['hoa_lan_au_tu','hoa_lan_thu'],
  thanh_loan:['thanh_loan_au_so','thanh_loan'],
  phe_nguyet_lang:['hac_phong_au_lang','hac_phong_lang','phe_nguyet_lang'],
  thien_huyen_ho:['xich_vi_au_ho','xich_vi_ho','thien_huyen_ho'],
  phien_giang_giao:['hac_thuy_au_giao','hac_thuy_giao','phien_giang_giao'],
  han_thien_bang:['bang_so','tuyet_vu_bang','han_thien_bang']
};
function file(f) {
  assert.equal(P.CLOUDINARY_ART[f],base+f);assert.equal(P.artSource(f),base+f);
  const b=fs.readFileSync(path.join(__dirname,'../docs/anh_goc_cloud',f));
  assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');
  assert(b.length<600000);files.add(f);
}
for(const [k,info] of Object.entries(all)){
  for(const t of info.templates){assert(!seen.has(t),'Trùng khuôn '+t);seen.add(t);assert.equal(P.mongAnhSpeciesOf(t),k);}
  for(const g of ['nu','nam']){
    for(const sc of Object.values(info[g]))assert(P.CLOUDINARY_ART[sc.art],sc.art);
    assert(P.CLOUDINARY_ART[info.art+'_hoa_hinh_'+g+'.webp']);
  }
  const f=P.banArtFile({kind:'thu',template:info.templates.at(-1)});
  assert.equal(f,info.art+'_thu_xoa_dau.webp');file(f);
}
for(const k of ['hon','thi','trung','khoi_loi']){
  const f=P.banArtFile({kind:k,template:'enemy.'+k});
  assert.equal(f,'bau_ban_'+k+'.webp');file(f);
}
assert.equal(P.banArtFile({kind:'thu',template:'enemy.unknown'}),null);
assert.equal(P.banArtFile(null),null);
for(const k of ['ngoc_tuy_tinh','sam_tinh','tuyet_lien_tinh'])assert.equal(P.mongAnhSpeciesOf('enemy.'+k),null);
for(const [sp,ids] of Object.entries(groups)){
  const info=all[sp];assert.deepEqual([...info.templates],ids.map(x=>'enemy.'+x));
  assert.equal(P.petPortraitArtFile(sp,null),null);
  for(const g of ['nu','nam']){
    const pat=sp+'_hoa_hinh_'+g+'_xoa_dau.webp',hug=sp+'_'+g+'_hug.webp';
    const pic=P.petPortraitArtFile(sp,g);assert.equal(pic,sp+'_hoa_hinh_'+g+'.webp');file(pic);
    assert.equal(info[g].xoa_dau.art,pat);assert.equal(info[g].om.art,hug);
    assert.equal(P.PET_AFFECTION_APPROVED[sp][g].hug,hug);
    file(pat);file(hug);
    const scene=(kind,transformed=true,gender=g)=>P.petSceneArtFile({species:sp,gender,kind,transformed});
    assert.equal(scene('head',false),sp+'_thu_xoa_dau.webp');assert.equal(scene('head'),pat);
    assert.equal(scene('hug'),hug);assert.equal(scene('hug',false),null);assert.equal(scene('lap'),null);
    assert.equal(scene('head',true,'?'),null);assert.equal(scene('tail'),null);
    P.VKT_DISCREET.on=true;
    assert(P.vktCovered(hug));assert.match(P.artSource(hug),/kin_dao_ngang.webp/);
    assert.equal(P.artSource(pat),base+pat);P.VKT_DISCREET.on=false;
    for(const sc of [info[g].xoa_dau,info[g].om]){
      const lines=['vi','en','zh'].map(l=>{lang=l;return sc.text;});lang='vi';
      assert.equal(new Set(lines).size,3);assert.match(lines[0],/bạn/i);assert.match(lines[1],/you/i);assert.match(lines[2],/你/);
    }
    const pet={id:'pet',kind:'thu',template:'enemy.'+ids[0],name:'A'};
    const run={seed:'A',kiep:1,nam:22.5,nhanVat:{tuoi:25,familiars:[pet]},modData:{[id]:{}}};
    const D=()=>run.modData[id],h={data:D,setData:d=>run.modData[id]=d,random:()=>.5};
    const call=(key,args)=>actions.get(key)({run},{id:pet.id,template:pet.template,expectedSeed:'A',expectedKiep:1,...args},h);
    const set=()=>call('mong_anh_gioi_tinh_rc77',{gender:g}),act=kind=>call('mong_anh_tri_giac_rc77',{kind});
    assert.equal(P.banArtFile(pet),null);
    assert.equal(P.petSceneArtFile({...pet,species:sp,gender:g,transformed:true,kind:'hug'}),null);
    assert.throws(set,/ấu thú/);assert.throws(()=>act('xoa_dau'),/ấu thú/);assert.equal(JSON.stringify(D()),'{}');
    pet.template='enemy.'+ids[1];run.nhanVat.tuoi=17;
    assert.throws(set,/18 tuổi/);assert.throws(()=>act('om'),/18 tuổi/);assert.equal(JSON.stringify(D()),'{}');
    run.nhanVat.tuoi=18;assert.throws(()=>act('xoa_dau'),/chọn giới tính/);set();
    // Bầu bạn dùng ảnh đúng khuôn, kể cả bậc giữa. Mộng Ảnh giữ chung loài như RC106.
    const stage=ids.length===3?ids[1]:sp;
    assert.equal(P.banArtFile(pet),stage+'_thu_xoa_dau.webp');
    assert.equal(P.mongAnhSpeciesOf(pet.template),sp);
    act('xoa_dau');assert.equal(D().beastCompanionRc36.pet.trust,1);
    assert.throws(()=>act('xoa_dau'),/tháng này/);
    run.nam+=1/12;pet.template='enemy.'+ids.at(-1);
    assert.equal(P.banArtFile(pet),sp+'_thu_xoa_dau.webp');
    D().beastCompanionRc36.pet.trust=49;assert.throws(()=>act('om'),/Tín Nhiệm 50/);
    D().beastCompanionRc36.pet.trust=50;act('om');assert.equal(D().beastCompanionRc36.pet.trust,51);
    const before=JSON.stringify(D());assert.throws(()=>act('xoa_dau'),/tháng này/);assert.throws(()=>act('om'),/tháng này/);
    assert.equal(JSON.stringify(D()),before);
  }
}
assert.equal(files.size,52);
console.log('PASS · 52 WebP · 16 khuôn mới · 2 giới · VI/EN/ZH · tuổi · mốc 0/49/50 · lượt theo tháng · kín đáo');
