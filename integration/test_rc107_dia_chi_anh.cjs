'use strict';
// RC107: ảnh trong gói phải lấy địa chỉ do game cấp (app Windows / Android không có đường /mods/<mã>/…), và ảnh nào đăng ký thì phải có tệp.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),src=fs.readFileSync(path.join(root,'main.js'),'utf8');
const cut=(a,b)=>{const i=src.indexOf(a);assert(i>=0,a);const j=src.indexOf(b,i);assert(j>i,b);return src.slice(i,j);};
const grabArt=src.slice(src.indexOf('  const CLOUDINARY_ART = Object.freeze({'));
const art=vm.runInNewContext('('+grabArt.slice(grabArt.indexOf('({')+1,grabArt.indexOf('\n  });')+4)+')');
// RC108: mọi tranh đều ở Cloudinary, có bản gốc trong docs/anh_goc_cloud; gói cài chỉ giữ biểu tượng và bìa Kín đáo.
const local=Object.entries(art).filter(([,u])=>u.startsWith('/mods/'));
assert.deepEqual(local,[],'không còn tranh nào trong gói');
const cloud=Object.entries(art);assert(cloud.length>=709,'số tranh '+cloud.length);
for(const [name,url] of cloud)assert(url.startsWith('https://res.cloudinary.com/y9t6jwmc/')&&url.endsWith('/'+name),name);
const ui=fs.readdirSync(path.join(root,'ui'));
for(const f of ui)assert(src.includes(f)||/^kin_dao_/.test(f),'tệp thừa trong gói '+f);
for(const m of src.matchAll(/\]: '([a-z0-9_]+\.webp)'/g))assert(art[m[1]]||ui.includes(m[1]),'vật phẩm thiếu biểu tượng '+m[1]);
assert(ui.reduce((n,f)=>n+fs.statSync(path.join(root,'ui',f)).size,0)<1024*1024,'ui/ phải nhẹ');
const code=cut('  let vktAssetUrl = null;','  const vktCoverUrl');
const run=asset=>vm.runInNewContext(`const MOD_ID='van_kiep_tien_tai';${code};vktAssetUrl=asset;vktLocalUrl`,{asset});
const p='/mods/van_kiep_tien_tai/ui/a.webp';
assert.equal(run(null)(p),p,'game cũ chưa có hàm');
assert.equal(run(x=>'blob:'+x)(p),'blob:ui/a.webp','app dùng blob');
assert.equal(run(()=>undefined)(p),p);
assert.equal(run(()=>{throw new Error('x')})(p),p);
assert.equal(run(x=>'blob:'+x)('https://res.cloudinary.com/x.webp'),'https://res.cloudinary.com/x.webp');
assert.equal(run(x=>'blob:'+x)('/mods/mod_khac/ui/a.webp'),'/mods/mod_khac/ui/a.webp','không đụng mod khác');
assert(/boot\(tt, mod\) \{\n\s+vktAssetUrl = typeof mod\.assetUrl === 'function'/.test(src),'phải gán lúc boot');
console.log('PASS RC107+108 địa chỉ ảnh: '+cloud.length+' tranh Cloudinary, '+ui.length+' tệp trong gói, web và app');
