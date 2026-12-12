// Trích chuỗi tiếng Việt người chơi thấy trong main.js (AST, không regex), phân loại theo ngữ cảnh.
const fs=require('fs'),acorn=require('acorn'),walk=require('acorn-walk');
const [,,src,out]=process.argv;
const code=fs.readFileSync(src,'utf8');
const VI=/[ăâđêôơưàáạảãằắặẳẵầấậẩẫèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ]/i;
const ast=acorn.parse(code,{ecmaVersion:'latest',sourceType:'script',locations:true,allowReturnOutsideFunction:true,allowHashBang:true});
const lines=code.split('\n');
const items=new Map();let skipped={};
const KEYISH=/^(id|key|code|ma|type|kind|loai|slot|tag|path|ns|scope|schema|owner|cls|className|role|name_id)$/;
function phName(expr){
  const t=code.slice(expr.start,expr.end).trim();
  let m=t.match(/([A-Za-z_$][\w$]*)\s*(\(\s*\))?\s*$/);
  if(/^[A-Za-z_$][\w$.?]*$/.test(t)) return t.split(/\??\./).pop();
  if(m) return m[1];
  return null;
}
function add(text,kind,node,parentInfo,phs){
  if(!VI.test(text)) return;
  const k=text;
  let it=items.get(k);
  if(!it){it={vi:text,loai:kind,so_lan:0,dong:[],bien:phs||{},nguong:parentInfo};items.set(k,it);}
  it.so_lan++; if(it.dong.length<3) it.dong.push(node.loc.start.line);
}
function skip(r){skipped[r]=(skipped[r]||0)+1;}
walk.fullAncestor(ast,(node,_s,anc)=>{
  const isStr=node.type==='Literal'&&typeof node.value==='string';
  const isTpl=node.type==='TemplateLiteral';
  if(!isStr&&!isTpl) return;
  const parent=anc[anc.length-2], gp=anc[anc.length-3];
  if(parent&&parent.type==='TaggedTemplateExpression') return skip('tagged');
  if(parent&&parent.type==='Property'&&parent.key===node&&!parent.computed) return skip('khoa_object');
  if(parent&&parent.type==='MemberExpression'&&parent.property===node) return skip('chi_so');
  if(parent&&parent.type==='BinaryExpression'&&/^[!=]==?$/.test(parent.operator)) return skip('so_sanh');
  if(parent&&parent.type==='SwitchCase') return skip('case');
  if(parent&&parent.type==='Property'&&parent.value===node&&!parent.computed&&parent.key&&KEYISH.test(parent.key.name||parent.key.value||'')) return skip('gia_tri_khoa');
  if(parent&&parent.type==='CallExpression'&&parent.callee.type==='MemberExpression'){
    const o=parent.callee.object, p=parent.callee.property.name;
    if(o.type==='Identifier'&&o.name==='console') return skip('console');
    if(['has','get','set','delete','startsWith','endsWith','querySelector','querySelectorAll','getElementById','getItem','setItem','removeItem','matches','closest','split','replace','replaceAll','indexOf'].includes(p)&&parent.arguments[0]===node) return skip('doi_so_khoa');
  }
  if(parent&&parent.type==='CallExpression'&&parent.callee.type==='Identifier'&&/^(require|RegExp)$/.test(parent.callee.name)) return skip('regex');
  // template nằm trong ${} của template khác: vẫn trích riêng
  if(isStr){ add(node.value,'chuoi',node,null); return; }
  // Template: ghép phần tĩnh, ${expr} -> {ten}
  let text='',phs={},used=new Set(),n=0;
  node.quasis.forEach((q,i)=>{text+=q.value.cooked??q.value.raw; if(i<node.expressions.length){
    const e=node.expressions[i]; let nm=phName(e); if(!nm||used.has(nm)) nm=(nm?nm+'_':'v')+(++n); nm=nm.replace(/[^\w]/g,'_'); used.add(nm);
    phs[nm]=code.slice(e.start,e.end).slice(0,120); text+='{'+nm+'}';}});
  const staticPart=node.quasis.map(q=>q.value.cooked||'').join('');
  if(!VI.test(staticPart)) return skip('template_khong_chu_viet');
  add(text,node.expressions.length?'mau_co_bien':'chuoi',node,null,phs);
});
const arr=[...items.values()];
// đoán: có thẻ HTML / CSS
for(const it of arr){ if(/<[a-z][^>]*>/i.test(it.vi)) it.co_html=true; if(/[{};]\s*[a-z-]+\s*:/.test(it.vi)&&/px|em|%|var\(/.test(it.vi)) it.nghi_css=true; }
fs.writeFileSync(out,JSON.stringify(arr,null,1));
console.log('chuỗi giữ:',arr.length,'mẫu có biến:',arr.filter(x=>x.loai==='mau_co_bien').length,'có HTML:',arr.filter(x=>x.co_html).length,'nghi CSS:',arr.filter(x=>x.nghi_css).length);
console.log('bỏ qua:',JSON.stringify(skipped));
