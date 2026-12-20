'use strict';
// RC73: Nhân Yêu Đồng Sinh Đan · Cầu tự cho cả cặp cùng giới (game tự sinh con qua family.pending).
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const window={},actions=new Map();
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../main.js'),'utf8'),{window,console});
const pill='item.van_kiep_tien_tai_nhan_yeu_dong_sinh_dan',root='van_kiep_tien_tai';
const core={'character/family':{conceiveChance:()=>0.3},'kernel/context':{LoiNguoiChoi:Error}};
const mod={options:{},ui:{},log(){},patchContent(){},addEffect(){},addCondition(){},setBalance(){},addAction(n,fn){actions.set(n,fn)},addTickHook(){},modify(){}};
window.tuTienMods[0].boot({game:{},core,content:{npc:new Map(),items:new Map(),enemies:new Map()}},mod);
const fx=(player,partner)=>{
  const run={contentEra:3,seed:1,kiep:1,nam:80,family:{pending:[],members:[]},
    npc:{n:{ten:'Bạn đời',song:true,namSinh:40,gioiTinh:partner,danhPhan:'dao_lu'}},
    nhanVat:{tuoi:30,gioiTinh:player,familiars:[],tuiDo:{[pill]:1}},modData:{[root]:{}}};
  return {run,ctx:{run,rngFor:()=>({next:()=>0})}};
};
const go=(ctx,run)=>actions.get('dong_sinh_cau_tu_2016')(ctx,{id:'n'},{data:()=>run.modData[root],setData:d=>run.modData[root]=d,random:()=>0});
for(const [a,b] of [['nam','nam'],['nu','nu'],['nam','nu'],['nu','nam']]){
  const {run,ctx}=fx(a,b);go(ctx,run);
  assert.equal(run.family.pending.length,1,a+'/'+b+' phải có thai kỳ');assert.equal(run.family.pending[0].partner,'n');
  assert.equal(run.nhanVat.tuiDo[pill]||0,0,'tiêu 1 viên');
}
{const {run,ctx}=fx('nam',undefined);assert.throws(()=>go(ctx,run),/giới tính/);assert.equal(run.nhanVat.tuiDo[pill],1,'không tiêu đan khi lỗi');}
console.log('PASS RC73 Đồng Sinh Đan · Cầu tự cùng giới');
