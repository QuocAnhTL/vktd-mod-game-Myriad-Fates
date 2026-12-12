'use strict';
// RC56: thông báo nhanh, chú thích vật phẩm, sổ lỗi.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const store={};const ls={getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
const win={};const sandbox={window:win,console,Map,Set,Date,localStorage:ls,setTimeout,queueMicrotask};
vm.runInNewContext(src,sandbox);
const N=win.vktNotice;assert(N,'thiếu vktNotice');
const entry=win.tuTienMods.find(m=>m.id==='van_kiep_tien_tai');
class LoiNguoiChoi extends Error{constructor(m){super(m);this.name='LoiNguoiChoi';}}
const actions=new Map(),mods=[];
const P='item.van_kiep_tien_tai_';
const items=new Map([[P+'dp_tam_giao_dan',{ten:'Tâm Giao Đan phương',loai:'don_phuong',day:'dp.x',pham_cap:3,canh_gioi:2,gia:2100}],[P+'am_thuc_linh_tuc_me',{ten:'Linh Túc Mễ'}],[P+'am_thuc_chao_linh_tuc',{ten:'Cháo'}]]);
let run={seed:'s',kiep:1,nam:10,nhanVat:{donPhuong:[],tuiDo:{},familiars:[]},npc:{},modData:{}};
const tt={core:{index:{LoiNguoiChoi},'kernel/context':{LoiNguoiChoi,baoNguoiChoi(){}},'character/tui_do':{nhanVaoTui(){}}},content:{items,enemies:new Map(),npc:new Map()},state:()=>({run}),game:{},gameVersion:'0.3.2'};
const mod={options:{ta_mach:true,khai_tong:false,am_thuc:true},ui:{toast(){}},log(){},addAction(k,f){actions.set(k,f)},addTickHook(){},modify(pt,fn){mods.push([pt,fn])},patchContent(){},addEffect(){},addCondition(){},setBalance(){},addRealm(){},addItemGainHook(){},addUiStrings(){},addTranslation(){}};
entry.boot(tt,mod);
// 1) chú thích vật phẩm
const tips=mods.filter(m=>m[0]==='itemTooltip').map(m=>m[1]);
assert(tips.length>=2,'thiếu modifier itemTooltip');
const tip=(item)=>tips.reduce((v,f)=>{const r=f({item,value:v},{data:()=>undefined});return r===undefined?v:r;},['gốc']);
assert.deepEqual([...tip('item.khac')],['gốc']);
assert.match(tip(P+'am_thuc_linh_tuc_me').join('|'),/Bếp Linh · dùng cho: Cháo Linh Túc ×2/);
assert.match(tip(P+'am_thuc_chao_linh_tuc').join('|'),/Linh thiện/);
assert.match(tip(P+'dp_tam_giao_dan').join('|'),/Chưa học/);
run={...run,nhanVat:{...run.nhanVat,donPhuong:['dp.x']}};
assert.match(tip(P+'dp_tam_giao_dan').join('|'),/Đã học/);
assert.equal(tip(P+'dp_tam_giao_dan')[0],'gốc','giữ dòng gốc');
// 2) sổ lỗi qua guard
const anyAction=[...actions.keys()][0];
N.clearErrors();
const bad=new Map();const m2={...mod,addAction(k,f){bad.set(k,f)}};
// gọi trực tiếp hàm error
N.error('action:x',new LoiNguoiChoi('thiếu linh thạch'),tt);assert.equal(N.errors.length,0,'không ghi lỗi người chơi');
N.error('action:x',new TypeError('cannot read'),tt);N.error('action:x',new TypeError('cannot read'),tt);
assert.equal(N.errors.length,1);assert.equal(N.errors[0].n,2);
assert.match(N.report(tt),/Tiên Duyên .*game 0\.3\.2[\s\S]*cannot read/);
assert(store['vkt-tien-duyen:errors:v1'],'lưu localStorage');
N.clearErrors();assert.equal(N.errors.length,0);
// guard: hành động ném TypeError được ghi, LoiNguoiChoi thì không
const f=actions.get('tang_phuong_doi_rc50');assert(f);
assert.throws(()=>f({run:null,content:tt.content},{}));// không có kiếp -> LoiNguoiChoi
assert.equal(N.errors.length,0);
assert.throws(()=>f({get run(){throw new TypeError('boom')}},{}),/boom/);// lỗi thật
assert.equal(N.errors.length,1);assert.match(N.errors[0].where,/tang_phuong_doi_rc50/);
N.clearErrors();
// 3) thông báo nhanh: chỉ hiện khi trạng thái đổi
const shown=[];N.setUi(t=>shown.push(t),false);
const ctx={run};
N.minor(tt,ctx,'A');            // trạng thái không đổi -> bỏ
setTimeout(()=>{
  assert.deepEqual(shown,[]);
  N.minor(tt,ctx,'B'); run={...run,nam:11}; // đổi trạng thái -> hiện
  setTimeout(()=>{
    assert.deepEqual(shown,['B']);
    let called=0;const tt2={...tt,core:{...tt.core,'kernel/context':{baoNguoiChoi(){called++}}}};
    N.setUi(t=>shown.push(t),true);N.minor(tt2,ctx,'C');assert.equal(called,1,'tắt tùy chọn -> khung gốc');
    console.log('PASS RC56 thông báo nhanh / chú thích / sổ lỗi');
  },5);
},5);
