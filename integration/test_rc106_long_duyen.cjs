'use strict';
// RC106: chuyện Long Đàm của Ly Long đi hết được 5 chương qua đúng các hành động mà nút bấm gọi, và mở khóa công pháp truyền thừa.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const window={},actions=new Map();
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
vm.runInNewContext(src,{window,console});
const root='van_kiep_tien_tai';
const core={'kernel/context':{LoiNguoiChoi:Error,baoNguoiChoi(){}},'familiar/pet':{currentMonth:nam=>Math.floor(nam*12)}};
const mod={options:{},ui:{},log(){},patchContent(){},addEffect(){},addCondition(){},setBalance(){},addAction(n,f){actions.set(n,f)},addTickHook(){},modify(){}};
window.tuTienMods[0].boot({game:{},core,content:{npc:new Map(),items:new Map(),enemies:new Map()}},mod);
const pet={id:'L',kind:'thu',template:'enemy.ly_long_au_tu',name:'Long'};
const run={seed:'S',kiep:1,nam:100,nhanVat:{tuoi:30,familiars:[pet]},npc:{},modData:{[root]:{}}};
let meta={};
const h=()=>({data:()=>run.modData[root],setData:d=>{run.modData[root]=d},metaData:()=>meta,setMetaData:d=>{meta=d},random:()=>0.5});
const A=(n,a={})=>actions.get(n)({run},{expectedSeed:'S',expectedKiep:1,id:'L',template:pet.template,...a},h());
const trust=()=>run.modData[root].beastTrustV1?.L?.trust||0;

// Còn nhỏ: chỉ chăm Thủy Trì, chưa Tâm Giao, chưa mở truyện.
A('ngu_thu_long_dam_20');
const truoc=JSON.stringify(run.modData);
assert.throws(()=>A('ngu_thu_tam_giao_20',{kind:'head'}),/ấu thú/);
assert.throws(()=>A('ngu_thu_chuong_1_20',{choice:'gently'}),/ấu thú/);
assert.equal(JSON.stringify(run.modData),truoc,'bị từ chối thì không đổi save');

// Trưởng thành: nuôi Tín Nhiệm theo tháng rồi đi từng chương, chưa đủ thì bị chặn.
pet.template='enemy.ly_long';
const flow=[['ngu_thu_chuong_1_20','gently',1],['ngu_thu_chuong_2_20',null,15],['ngu_thu_chuong_3_20',null,35],['ngu_thu_chuong_4_20','listen',65],['ngu_thu_chuong_5_20','together',85]];
// Lựa chọn của chương 2 và 3 đọc từ chính các nút trong màn Long Duyên.
const pick=n=>{const m=src.match(new RegExp(`id="beast20-story${n}-choices"[\\s\\S]*?<button[^>]*data-[a-z0-9-]+="([a-z_]+)"`));assert(m,'thiếu nút chương '+n);return m[1];};
let thang=0;
for(const [i,[act,choice,min]] of flow.entries()){
  const c=choice||pick(i+1);
  if(trust()<min)assert.throws(()=>A(act,{choice:c}),undefined,act+' khi chưa đủ Tín Nhiệm');
  while(trust()<min){
    assert(thang++<400,'Tín Nhiệm không tăng tới '+min);run.nam=100+(thang+0.5)/12;
    for(let k=0;k<2;k++)A('ngu_thu_tam_giao_20',{kind:k?'scale':'head'});
  }
  A(act,{choice:c});
  assert.throws(()=>A(act,{choice:c}),undefined,act+' chỉ một lần');
}
const done=run.modData[root].beastStoryV1.L.completed;
assert.equal(Object.keys(done).length,5);
assert.equal(Object.values(done).at(-1).ending,'dong_hanh');
assert.equal(meta.duyenLucV1.entries.length,5);

// Lời nhắc ở Công pháp truyền thừa phải chỉ đúng nút đang có.
assert(src.includes("banLong.id='vkt-ban-long-duyen'")&&src.includes('beast20OpenFromFamiliar(mod)'),'phải có nút mở màn Long Duyên');
console.log('PASS RC106 chuyện Long Đàm đủ 5 chương sau '+thang+' tháng');
