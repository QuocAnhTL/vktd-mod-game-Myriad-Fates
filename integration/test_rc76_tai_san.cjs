'use strict';
// RC76: sao lưu & khôi phục tài sản của mod khi game gỡ (mod lỗi lúc nạp save).
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const window={},actions=new Map();
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../main.js'),'utf8'),{window,console});
const root='van_kiep_tien_tai',T='item.van_kiep_tien_tai_am_duong_bo_nguyen_quyet',P='item.van_kiep_tien_tai_nhan_yeu_dong_sinh_dan',PET='enemy.van_kiep_tien_tai_ly_long';
const items=new Map([[T,{ten:'Âm Dương Bổ Nguyên Quyết'}],[P,{ten:'Đồng Sinh Đan'}]]),enemies=new Map([[PET,{ten:'Ly Long'}]]);
const said=[];
const core={'kernel/context':{LoiNguoiChoi:Error,baoNguoiChoi:(c,m)=>said.push(m)}};
const mod={options:{},ui:{},log(){},patchContent(){},addEffect(){},addCondition(){},setBalance(){},addAction(n,f){actions.set(n,f)},addTickHook(){},modify(){}};
window.tuTienMods[0].boot({game:{},core,content:{npc:new Map(),items,enemies}},mod);
const mk=()=>({seed:'S',kiep:2,nam:100,nhanVat:{tuiDo:{[P]:3,'item.thuong':5},kinhMach:{manh:[{item:T}],mastery:{[T]:0.6,'item.khac':0.2}},trangBi:{},
  familiars:[{id:'pet1',template:PET,name:'Ly Long Ấu Tử',bond:40},{id:'fox',template:'enemy.cuu_vi'}]},
  noiChon:{'slot.a':{dongPhu:{kho:{[P]:1}}}},modData:{[root]:{}}});
let run=mk();const ctx=()=>({run,content:{items,enemies}});
const h=()=>({data:()=>run.modData[root],setData:d=>run.modData[root]=d,random:()=>0});
const snap=(boot)=>actions.get('sao_luu_tai_san_rc76')(ctx(),{boot},h());
const D=()=>run.modData[root];
snap(true);
assert.equal(D().modAssetsV1.items[P],4,'đếm cả kho động phủ');assert.equal(D().modAssetsV1.items[T],1,'đếm công pháp trên kinh mạch');
assert.equal(D().modAssetsV1.pets.length,1);assert.equal(D().modAssetsLostV1,undefined);
// trong phiên: dùng 1 đan (hợp lệ) → cập nhật, không coi là mất
run.nhanVat.tuiDo[P]=2;snap(false);assert.equal(D().modAssetsV1.items[P],3);assert.equal(D().modAssetsLostV1,undefined);
// cất đan vào kho: tổng không đổi
run.nhanVat.tuiDo[P]=1;run.noiChon['slot.a'].dongPhu.kho[P]=2;snap(true);assert.equal(D().modAssetsLostV1,undefined,'cất kho không phải mất');
// game gỡ đồ mod lúc nạp save (mod lỗi): xóa khỏi túi, kinh mạch, kho, thuần thục, linh thú
delete run.nhanVat.tuiDo[P];run.nhanVat.kinhMach.manh=[];delete run.nhanVat.kinhMach.mastery[T];
delete run.noiChon['slot.a'].dongPhu.kho[P];run.nhanVat.familiars=run.nhanVat.familiars.filter(f=>f.id!=='pet1');
snap(true);
const L=D().modAssetsLostV1;
assert.equal(L.items[P],3);assert.equal(L.items[T],1);assert.equal(L.mastery[T],0.6);assert.equal(L.pets[0].id,'pet1');
// sau đó trong phiên: bản sao lưu thường cập nhật theo hiện trạng nhưng danh sách mất vẫn giữ
snap(false);assert.equal(D().modAssetsV1.items[P],undefined);assert.equal(D().modAssetsLostV1.items[P],3);
// khôi phục
assert.throws(()=>actions.get('khoi_phuc_tai_san_rc76')(ctx(),{},h()),/xác nhận/);
actions.get('khoi_phuc_tai_san_rc76')(ctx(),{confirmed:true},h());
assert.equal(run.nhanVat.tuiDo[P],3);assert.equal(run.nhanVat.tuiDo[T],1,'công pháp về túi');assert.equal(run.nhanVat.kinhMach.mastery[T],0.6);
assert.equal(run.nhanVat.familiars.find(f=>f.id==='pet1').bond,40,'linh thú về nguyên con');assert.equal(D().modAssetsLostV1,undefined);
assert.throws(()=>actions.get('khoi_phuc_tai_san_rc76')(ctx(),{confirmed:true},h()),/Không có gì/,'không khôi phục 2 lần');
assert.equal(run.nhanVat.tuiDo['item.thuong'],5,'không đụng đồ game');
// bỏ qua
delete run.nhanVat.tuiDo[P];snap(true);assert.equal(D().modAssetsLostV1.items[P],3);
actions.get('khoi_phuc_tai_san_rc76')(ctx(),{confirmed:true,dismiss:true},h());assert.equal(D().modAssetsLostV1,undefined);assert.equal(run.nhanVat.tuiDo[P],undefined);
// kiếp mới: không mang đồ kiếp cũ sang
run.nhanVat.tuiDo[P]=3;snap(false);run.kiep=3;delete run.nhanVat.tuiDo[P];snap(true);assert.equal(D().modAssetsLostV1,undefined,'khác kiếp không tính mất');
// món không còn trong nội dung mod thì không khôi phục
run.kiep=2;run.nhanVat.tuiDo['item.van_kiep_tien_tai_da_xoa']=2;snap(false);delete run.nhanVat.tuiDo['item.van_kiep_tien_tai_da_xoa'];snap(true);
assert.equal(D().modAssetsLostV1,undefined,'món không còn trong mod thì bỏ qua');
console.log('PASS RC76 sao lưu & khôi phục tài sản mod');
