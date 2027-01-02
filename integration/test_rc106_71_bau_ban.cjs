'use strict';
// Bản dựng RC106 · bảng mẫu từ 72 công thức và các nhánh tiến hóa của bộ dữ liệu 0.3.6a.
// Chạy trong máy ảo, không cần khởi động game, không thêm hàm thử vào bản phát hành.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const rows=require('./test_rc106_mau_ngu_linh.json');
const code=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const marker='  const MONG_ANH_BY_TEMPLATE =';
const window={};
assert.equal(code.split(marker).length,2);
vm.runInNewContext(code.replace(marker,'  window.probe=()=>({banArtFile,artSource,BAN_ART_BY_TEMPLATE,CLOUDINARY_ART,VKT_DISCREET,MONG_ANH_SPECIES,vktYoungPet});\n'+marker),{window,console});
const api=window.probe();
const next=rows.filter(r=>r[3]==='moi');
assert.equal(Object.keys(api.BAN_ART_BY_TEMPLATE).length,71);
assert.equal(new Set(rows.map(r=>r[0])).size,100);
assert.equal(next.length,71);
assert.equal(rows.filter(r=>r[3]==='au').length,17);
assert.equal(rows.filter(r=>r[3]==='cu').length,12);
assert.equal(Object.keys(api.MONG_ANH_SPECIES).length,12,'tranh Bầu bạn không thêm loài Mộng Ảnh');
const totals={khoi_loi:10,hon:7,thi:10,trung:20,thu:24};
for(const [t,num] of Object.entries(totals))assert.equal(next.filter(r=>r[1]===t).length,num);
const known=new Set();
for(const [template,kind,file,flag] of rows){
 const p=Object.freeze({id:'A',template,kind,name:'Cùng tên'});
 assert.equal(api.vktYoungPet(p),flag==='au',template);
 assert.equal(api.banArtFile(p),file,template);
 if(!file)continue;
 assert(!known.has(file),file);known.add(file);
 const url='https://res.cloudinary.com/y9t6jwmc/image/upload/'+file; // RC108: tranh trên Cloudinary
 assert.equal(api.CLOUDINARY_ART[file],url);assert.equal(api.artSource(file),url);
 const bytes=fs.readFileSync(path.join(__dirname,'../docs/anh_goc_cloud/',file));
 assert.equal(bytes.toString('ascii',8,12),'WEBP');assert(bytes.length<600000);
 if(flag!=='moi')continue;
 assert.equal(api.banArtFile({...p,kind:kind==='thu'?'trung':'thu'}),null,template+' sai loại');
 assert.equal(api.banArtFile({...p,name:'Đã đổi tên'}),file);
 assert.equal(api.banArtFile(p,{enemies:new Map([[template,{ten:'Ấu mới'}]])}),null);
 api.VKT_DISCREET.on=true;
 assert.equal(api.artSource(file),url);
 api.VKT_DISCREET.on=false;
}
assert.equal(known.size,83);
assert.equal(api.banArtFile({kind:'thu',template:'enemy.khong_co',name:'Hắc Phong Báo'}),null);
assert.equal(api.banArtFile({kind:'thu',template:'__proto__'}),null);
assert.equal(api.banArtFile({kind:'thu',template:'enemy.bang_so'}),null);
assert.equal(api.banArtFile(null),null);
console.log('PASS · 71 tranh mới + 12 tranh cũ · 17 khuôn ấu thú bị ẩn · 100 khuôn · loại, tên, Kín đáo và tệp thật');
