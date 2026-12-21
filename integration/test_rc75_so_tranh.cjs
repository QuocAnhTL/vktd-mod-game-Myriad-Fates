// RC75: sổ tranh mở rộng — mục pending không có URL, không đoán URL.
const fs=require('fs');const s=fs.readFileSync(__dirname+'/base.js.part','utf8');
const a=s.indexOf('  const VKT_ART_PLAN');const b=s.indexOf('  function vktSharedPortraitFile(');
const F=new Function(s.slice(a,b)+';return {status:vktPlanArtStatus,url:vktPlanArtUrl,progress:vktPlanArtProgress,PLAN:VKT_ART_PLAN};')();
const assert=require('assert/strict');
const p=F.progress();
assert.equal(p.total,112);assert.equal(p.ready,0);
assert.equal(p.groups.find(g=>g.id==='ngu_thu').named,24);
assert.equal(F.status('phan_son_ho_nam_lap.webp'),'pending');assert.equal(F.url('phan_son_ho_nam_lap.webp'),null);
assert.equal(F.status('ta_mach_om_chanh_dao_nu.webp'),'unknown','tranh cũ không nằm trong sổ mới');
assert.equal(new Set(F.PLAN.ngu_thu.files).size,24,'không trùng tên');
console.log('PASS RC75 sổ tranh mở rộng (112 mục, 0 sẵn sàng)');
