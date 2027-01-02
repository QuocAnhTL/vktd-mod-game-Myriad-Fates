'use strict';
// RC107: ảnh trong gói phải lấy địa chỉ do game cấp (app Windows / Android không có đường /mods/<mã>/…), và ảnh nào đăng ký thì phải có tệp.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),src=fs.readFileSync(path.join(root,'main.js'),'utf8');
const cut=(a,b)=>{const i=src.indexOf(a);assert(i>=0,a);const j=src.indexOf(b,i);assert(j>i,b);return src.slice(i,j);};
const grabArt=src.slice(src.indexOf('  const CLOUDINARY_ART = Object.freeze({'));
const art=vm.runInNewContext('('+grabArt.slice(grabArt.indexOf('({')+1,grabArt.indexOf('\n  });')+4)+')');
const local=Object.entries(art).filter(([,u])=>u.startsWith('/mods/'));
assert(local.length>=144,'số ảnh trong gói '+local.length);
for(const [name,url] of local){
  assert.equal(url,'/mods/van_kiep_tien_tai/ui/'+name);
  assert(fs.existsSync(path.join(root,'ui',name)),'thiếu tệp '+name);
}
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
console.log('PASS RC107 địa chỉ ảnh: '+local.length+' ảnh trong gói, web và app');
