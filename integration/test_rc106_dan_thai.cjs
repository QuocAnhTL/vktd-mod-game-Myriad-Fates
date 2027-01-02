'use strict';
// Mô phỏng riêng API phẩm chất và Cầu Tự. Chỉ mở hàm nội bộ trong bản sao thử nghiệm.
// Không gọi game thật, không thử sinh con hoặc khẳng định API thật có cùng hành vi.
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const source=fs.readFileSync(require('node:path').join(__dirname,'tao_hoa_dan.js.part'),'utf8');
const P=vm.runInNewContext(source.replace('return {register,controls,activate,queueChild,chance,childBlock,improve,ID};','return {improve,conceive};')+';creationPill',{td120Text:s=>s,structuredClone,isLivingWorldRun:()=>true});
const orig={nam:198.75,log:[{text:'ABC'}],active:{transcript:[{text:'E'}]},family:{pending:[],members:[]},nhanVat:{canhGioi:3,tuVi:34,tuoi:37,gioiTinh:'nam',phamChat:{2:'ha',3:'trung'},tuiDo:{p:3}},npc:{a:{danhPhan:'dao_lu',gioiTinh:'nu',conceiveFails:2}}};
const ctx={run:structuredClone(orig)},grade={GRADE_REALMS:[2,3,4,5]},core={'progress/grade':grade,'progress/dot_pha':{phamDotPha:(nv,cg)=>nv.phamChat[cg]}};
for (const fault of [
 (r)=>{throw Error('X')},r=>r.nhanVat.tuVi++,r=>{r.nhanVat.phamChat[3]='hoan_my'},r=>{r.nhanVat.canhGioi++},
 r=>r.family.pending.push({partner:'a',due:221}),r=>r.npc.a.conceiveFails++,r=>{r.nhanVat.phamChat[2]='trung'},r=>{r.nhanVat.tuiDo.p=0},r=>{r.nhanVat.phamChat[3]='trung'}]){
 grade.changeGrade=({run},next)=>{run.nhanVat.phamChat[3]=next;run.log.push({text:'X'});run.active.transcript.push({text:'Y'});fault(run)};
 const nv=ctx.run.nhanVat;assert.throws(()=>P.improve(ctx,core,()=>0));assert.deepEqual(ctx.run,orig);assert.equal(nv,ctx.run.nhanVat);
}
grade.changeGrade=({run},next)=>{run.nhanVat.phamChat[3]=next;};
assert.equal(P.improve(ctx,core,()=>.0001),false);assert.deepEqual(ctx.run,orig);
assert.equal(P.improve(ctx,core,()=>.00009999999),true);assert.equal(ctx.run.nhanVat.phamChat[3],'thuong');
let draws=0;
core['character/family']={conceiveBlock:({run},id)=>run.family.pending.some(e=>e.partner===id)?'đã mang thai':null,conceiveChance:()=>.2};
// Mô phỏng game trả lý do chặn nếu người này đã có thai.
const test=(r,p)=>P.conceive({run:r},core,'a',()=>{draws++;return p});
assert.equal(test(ctx.run,.26).ok,false);assert.equal(ctx.run.family.pending.length,0);assert.equal(ctx.run.npc.a.conceiveFails,3);
ctx.run=structuredClone(orig);assert.equal(test(ctx.run,.259999).ok,true);
assert.equal(JSON.stringify(ctx.run.family.pending),JSON.stringify([{partner:'a',due:199.75}]));
assert.equal(ctx.run.npc.a.conceiveFails,undefined);
ctx.run=JSON.parse(JSON.stringify(ctx.run));assert.equal(test(ctx.run,0).why,'đã mang thai');assert.equal(draws,2);assert.equal(ctx.run.family.pending.length,1);
console.log('PASS · 9 rollback cases · 0.0001/0.26 boundaries · due with fractional year · pending block after restore (mock API)')
