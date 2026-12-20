// RC72: khôi phục dữ liệu linh thú mồ côi (thuần dữ liệu).
const fs=require('fs');const s=fs.readFileSync(__dirname+'/base.js.part','utf8');
const grab=(start,end)=>{const a=s.indexOf(start),b=s.indexOf(end,a);if(a<0||b<0)throw Error('miss '+start);return s.slice(a,b);};
const src=grab('  function petCompanionScope(run) {','  function petCompanionMonth')+grab('  const VKT_PET_DATA_MAPS','  function beast20CopyObject');
const F=new Function(src+';return {scan:vktPetRestoreScan,targets:vktPetRestoreTargets,apply:vktPetRestoreApply,undo:vktPetRestoreUndo};')();
const norm=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).sort(([a],[b])=>a<b?-1:1)):x);
const eq=(x,y,m)=>{if(norm(x)!==norm(y)){console.error('FAIL',m,JSON.stringify(x),JSON.stringify(y));process.exit(1);}};
const LONG='enemy.van_kiep_tien_tai_ly_long';
const run={seed:'S',kiep:3,nam:1452,nhanVat:{familiars:[{id:'new1',template:LONG,name:'Ly Long Ấu Tử'},{id:'fox',template:'enemy.cuu_vi_thien_ho'}]}};
const sc='S|3';
const data={beastTrustV1:{old1:{scope:sc,template:LONG,trust:45,lastMonth:100,count:1},new1:{scope:sc,template:LONG,trust:5}},
  lyLongTamSuRc52:{old1:{scope:sc,year:1440,topic:'a'}},petMomentsV1:{old1:{moments:[{key:'a'},{key:'b'}]},fox:{moments:[{key:'x'}]}},
  familiarGenders:{old1:'nu',fox:'nu'},petNpcLinks:{old1:'npc9'},other:1};
let rows=F.scan(run,data);
eq(rows.map(r=>[r.id,r.alive,r.trust,r.moments,r.template]),[['old1',false,45,2,LONG]],'chỉ old1 mồ côi');
eq(F.targets(run,rows[0]).map(p=>p.id),['new1'],'chỉ linh thú cùng loài');
const {next,moved,undo}=F.apply(run,data,'old1','new1');
eq(moved,['beastTrustV1','lyLongTamSuRc52','petMomentsV1','familiarGenders'],'các bản ghi được chuyển');
eq(next.beastTrustV1.new1.trust,45,'Tín Nhiệm về đích');eq(next.beastTrustV1.old1,undefined,'xóa nguồn');
eq(next.familiarGenders.new1,'nu','giới tính');eq(next.petNpcLinks,data.petNpcLinks,'không chuyển liên kết NPC đã mất');
eq(next.other,1,'giữ dữ liệu khác');eq(data.beastTrustV1.new1.trust,5,'không sửa object gốc');
eq(F.scan(run,next),[],'sau khi chuyển: hết mồ côi');
const back=F.undo({...next,petRestoreUndoV1:{...undo,year:1452}});
eq(back.beastTrustV1,data.beastTrustV1,'hoàn tác Tín Nhiệm');eq(back.petMomentsV1,data.petMomentsV1,'hoàn tác ký ức');
eq(back.familiarGenders,data.familiarGenders,'hoàn tác giới tính');eq(back.petRestoreUndoV1,undefined,'xóa bản hoàn tác');
// linh thú còn nhưng dữ liệu thuộc scope cũ
const run2={...run,seed:'T'};const r2=F.scan(run2,{beastTrustV1:{new1:{scope:sc,template:LONG,trust:60}}});
eq(r2.map(r=>[r.id,r.alive,r.trust]),[['new1',true,60]],'scope cũ trên linh thú còn');
eq(F.targets(run2,r2[0]).map(p=>p.id),['new1'],'chỉ nhận lại cho chính nó');
const n2=F.apply(run2,{beastTrustV1:{new1:{scope:sc,template:LONG,trust:60}}},'new1','new1').next;
eq(n2.beastTrustV1.new1,{scope:'T|3',template:LONG,trust:60},'đổi scope sang kiếp hiện tại');
// khác loài không nhận
eq(F.targets(run,{id:'z',alive:false,template:'enemy.van_kiep_tien_tai_bach_hac'}),[],'khác loài');
// dữ liệu rác không làm vỡ
eq(F.scan(run,{beastTrustV1:[1,2],petMomentsV1:null,familiarGenders:'x'}),[],'dữ liệu rác');
eq(F.undo({}),null,'không có gì để hoàn tác');
console.log('PASS RC72 khôi phục dữ liệu linh thú');
