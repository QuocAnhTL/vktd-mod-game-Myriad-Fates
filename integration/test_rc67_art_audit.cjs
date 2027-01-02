const fs=require('fs');const s=fs.readFileSync(require('path').join(__dirname,'base.js.part'),'utf8');
const grabFn=(name)=>{const i=s.indexOf('function '+name+'(');if(i<0)throw name;let d=0,j=s.indexOf('{',i);for(let k=j;k<s.length;k++){if(s[k]==='{')d++;else if(s[k]==='}'&&--d===0)return s.slice(i,k+1);}};
const grabConst=(name)=>{const i=s.indexOf('const '+name+' = ');if(i<0)throw name;let d=0,j=s.indexOf('(',i);let k=j;for(;k<s.length;k++){if(s[k]==='(')d++;else if(s[k]===')'&&--d===0)break;}return s.slice(i,k+2);};
const code=[grabConst('MONG_ANH_PAT'),grabConst('PET_AFFECTION_APPROVED'),grabConst('DA_ANH_KIEU_SCENES'),grabConst('PET_ART_PENDING'),'const petAddonByKey=new Map();const TU_HUNG_NAMES={};const TU_HUNG_ID="x";function tuHungPortraitUrl(){return null}function customPetScene(){return null}',
 grabFn('affectionArt'),grabFn('petSceneArtFile'),grabFn('petPortraitArtFile'),'return {petSceneArtFile,petPortraitArtFile};'].join('\n');
const f=new Function(code)();
const i=s.indexOf('CLOUDINARY_ART');const art=new Set([...s.slice(i,s.indexOf('});',i)).matchAll(/'([a-z0-9_]+\.webp)':/g)].map(m=>m[1]));
const local=new Set(fs.readdirSync(require('path').join(__dirname,'../ui')));
const has=n=>art.has(n)||local.has(n);
const species=['bach_van_ho','xich_diem_cau','tam_bao_dieu','tu_dien_hau','thanh_nguu','hoa_nha','kim_mao_thu','cam_ly','da_anh_kieu','huyen_duc_buc','ngan_giac_loc','ngan_nguyet_lang','thanh_dieu','bach_hac','ngoc_tho','thuc_thiet_thu','bach_trach','thanh_ngoc_linh_xa','thien_ho','ly_long'];
const kinds=['head','ear','tail','wing','horn','mane','hug','lap'];
const out={};
for(const sp of species){const r={missingFile:[],noArt:[]};
  for(const g of ['nam','nu']){const p=f.petPortraitArtFile(sp,g);if(p===null)r.noArt.push('portrait_'+g);else if(!has(p))r.missingFile.push(p);}
  for(const tr of [false,true])for(const g of (tr?['nam','nu']:['nu']))for(const k of kinds){
    const n=f.petSceneArtFile({species:sp,gender:g,kind:k,transformed:tr});
    if(n===null){ if(tr&&(k==='hug'||k==='lap')) r.noArt.push(`${g}_${k}`); continue;}
    if(!has(n)&&!r.missingFile.includes(n)) r.missingFile.push(n);}
  out[sp]=r;}
for(const [sp,r] of Object.entries(out)) if(r.missingFile.length||r.noArt.length) console.log(sp,'| FILE THIẾU:',r.missingFile.join(', ')||'-','| không có ảnh:',r.noArt.join(', ')||'-');
// RC67: mọi tên ảnh mà bộ chọn ảnh trả về phải có thật (Cloudinary hoặc ui/). Ảnh "chưa có" (null) được phép.
const bad=Object.entries(out).filter(([,r])=>r.missingFile.length);
if(bad.length){console.error('Ảnh được gọi nhưng không có file:',JSON.stringify(bad));process.exit(1);}
if(out.huyen_duc_buc.noArt.some(x=>x.startsWith('portrait'))){console.error('Huyền Dực Bức thiếu chân dung');process.exit(1);}
console.log('PASS RC67 rà ảnh linh thú: không có tên ảnh trỏ vào file thiếu');
// RC68: 7 cảnh Ôm/Gối đùi mới đã có tranh, đúng file.
const want={ngan_giac_loc:['nam_hug','nu_hug'],thuc_thiet_thu:['nu_hug','nu_lap'],bach_hac:['nu_lap'],ngan_nguyet_lang:['nam_lap'],ngoc_tho:['nu_lap']};
for(const [sp,list] of Object.entries(want))for(const k of list){
  if(out[sp].noArt.includes(k)){console.error('Vẫn thiếu',sp,k);process.exit(1);}
  const [g,kind]=k.split('_');const n=f.petSceneArtFile({species:sp,gender:g,kind,transformed:true});
  if(n!==`${sp}_${g}_${kind}.webp`){console.error('Sai file',sp,k,n);process.exit(1);}
}
console.log('PASS RC68 7 cảnh Ôm/Gối đùi mới');
