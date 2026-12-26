// RC75: sổ tranh mở rộng — mục pending không có URL, không đoán URL.
const fs=require('fs');const s=fs.readFileSync(__dirname+'/base.js.part','utf8');
const a=s.indexOf('  const VKT_ART_PLAN');const b=s.indexOf('  function vktSharedPortraitFile(');
// RC79: sổ tranh đọc URL từ CLOUDINARY_ART
const c=s.indexOf('  const CLOUDINARY_ART = Object.freeze({');const e=s.indexOf('\n  });',c)+6;
const F=new Function('const vktCovered=()=>false,vktCoverUrl=()=>null;'+s.slice(c,e)+s.slice(a,b)+';return {status:vktPlanArtStatus,url:vktPlanArtUrl,progress:vktPlanArtProgress,PLAN:VKT_ART_PLAN};')();
const assert=require('assert/strict');
const p=F.progress();
assert.equal(p.total,112);assert.equal(p.ready,112,'RC77: đủ 112 ảnh trên cloud');
for(const g of p.groups)assert.equal(g.named,g.total,g.id+' đủ tên');
assert.equal(F.status('phan_son_ho_nam_lap.webp'),'ready');assert.match(F.url('phan_son_ho_nam_lap.webp'),/\/v\d+\/tien_duyen_mo_rong_112\/phan_son_ho_nam_lap\.webp$/);
assert.equal(F.status('khong_co_trong_so.webp'),'unknown');
assert.ok(F.url('le_hoi_that_tich_nu.webp')&&F.url('tien_kiep_loi_hua_luan_hoi_nam.webp'));
assert.equal(F.status('ta_mach_om_chanh_dao_nu.webp'),'unknown','tranh cũ không nằm trong sổ mới');
assert.equal(new Set(F.PLAN.ngu_thu.files).size,36,'không trùng tên');
assert.equal(F.status('benh_kieu_on_nhu_nu_02.webp'),'ready');assert.equal(F.url('dong_phu_tam_dien_dem.webp'),'https://res.cloudinary.com/y9t6jwmc/image/upload/v1/dong_phu_tam_dien_dem.webp');
console.log('PASS RC75/76 sổ tranh mở rộng (112 mục, 112 sẵn sàng)');
