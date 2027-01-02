'use strict';
// RC77: Mộng Ảnh 6 loài Ngự thú gốc, Lễ hội theo tháng game, Đại hôn cho Đạo Lữ, Mộng Ảnh tiền kiếp.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const window={},actions=new Map(),ticks=[];
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../main.js'),'utf8'),{window,console});
const root='van_kiep_tien_tai',said=[];
const core={'kernel/context':{LoiNguoiChoi:Error,baoNguoiChoi:(c,m)=>said.push(m)},'familiar/pet':{currentMonth:(nam)=>Math.floor(nam*12)}};
const mod={options:{},ui:{},log(){},patchContent(){},addEffect(){},addCondition(){},setBalance(){},addAction(n,f){actions.set(n,f)},addTickHook(f){ticks.push(f)},modify(){}};
window.tuTienMods[0].boot({game:{},core,content:{npc:new Map(),items:new Map(),enemies:new Map()}},mod);
const jeq=(a,b,m)=>assert.equal(JSON.stringify(a),JSON.stringify(b),m);
const pets=[{id:'p1',kind:'thu',template:'enemy.liet_khong_ung',name:'Ưng'},{id:'p2',kind:'thu',template:'enemy.huyen_quy',name:'Quy'},
  {id:'p3',kind:'thu',template:'enemy.ly_long',name:'Long'},{id:'p4',kind:'thu',template:'enemy.bach_linh_ho',name:'Hồ'},
  {id:'p5',kind:'thu',template:'enemy.bich_lan_xa',name:'Xà'}];
const run={seed:'S',kiep:1,nam:100+6/12,nhanVat:{tuoi:30,familiars:pets},
  npc:{d:{ten:'Dao',song:true,gioiTinh:'nam',danhPhan:'dao_lu',namSinh:60},e:{ten:'Em',song:true,gioiTinh:'nu',danhPhan:'tri_ky',namSinh:70},
    x:{ten:'Mất',song:false,gioiTinh:'nu',danhPhan:'dao_lu',namSinh:50}},modData:{[root]:{}}};
const h=()=>({data:()=>run.modData[root],setData:d=>run.modData[root]=d,random:()=>0.5});
const ctx={run};const A=(n,a)=>actions.get(n)(ctx,{expectedSeed:'S',expectedKiep:1,...a},h());const D=()=>run.modData[root];
// ---- Mộng Ảnh Ngự thú
assert.throws(()=>A('mong_anh_tri_giac_rc77',{id:'p4',template:'enemy.bach_linh_ho',kind:'xoa_dau'}),/loài có Mộng Ảnh/,'loài khác không có Mộng Ảnh');
assert.throws(()=>A('mong_anh_tri_giac_rc77',{id:'p1',template:'enemy.liet_khong_ung',kind:'xoa_dau'}),/chọn giới tính/);
A('mong_anh_gioi_tinh_rc77',{id:'p1',template:'enemy.liet_khong_ung',gender:'nu'});
assert.throws(()=>A('mong_anh_gioi_tinh_rc77',{id:'p1',template:'enemy.liet_khong_ung',gender:'nam'}),/Đã chọn/,'không đổi giới sau khi chọn');
assert.throws(()=>A('mong_anh_tri_giac_rc77',{id:'p1',template:'enemy.liet_khong_ung',kind:'om'}),/không hợp lệ/,'cảnh nam không dùng cho Mộng Ảnh nữ');
assert.throws(()=>A('mong_anh_tri_giac_rc77',{id:'p1',template:'enemy.liet_khong_ung',kind:'so_canh'}),/Tín Nhiệm 30/);
A('mong_anh_tri_giac_rc77',{id:'p1',template:'enemy.liet_khong_ung',kind:'xoa_dau'});
assert.equal(D().beastCompanionRc36.p1.trust,1);assert.equal(D().mongAnhRc77.p1.kind,'xoa_dau');
assert.throws(()=>A('mong_anh_tri_giac_rc77',{id:'p1',template:'enemy.liet_khong_ung',kind:'xoa_dau'}),/tháng này/);
// giới tính cá thể đã có thì khóa theo cá thể
D().familiarGenders={p2:'nam'};
assert.throws(()=>A('mong_anh_gioi_tinh_rc77',{id:'p2',template:'enemy.huyen_quy',gender:'nu'}),/giới tính trong game/);
D().beastCompanionRc36.p2={scope:D().beastCompanionRc36.p1.scope,month:-1,trust:25,history:[]};
A('mong_anh_tri_giac_rc77',{id:'p2',template:'enemy.huyen_quy',kind:'luan_dao'});assert.equal(D().mongAnhRc77.p2.gender,'nam');
// Ly Long: mặc định nữ, chung lượt tháng với Tri giác cũ, Tín Nhiệm Tâm Giao
D().beastTrustV1={p3:{scope:D().beastCompanionRc36.p1.scope,template:'enemy.ly_long',trust:40}};
A('mong_anh_tri_giac_rc77',{id:'p3',template:'enemy.ly_long',kind:'thuy_lien'});assert.equal(D().beastTrustV1.p3.trust,41);
assert.throws(()=>A('ly_long_tri_giac_rc51',{id:'p3',template:'enemy.ly_long',kind:'xoa_dau'}),/tháng này/,'dùng chung 1 lượt/tháng với Tri giác Ly Long');
// Bích Lân Xà (giai đoạn giữa) cũng thuộc loài Bích Lân Mãng
A('mong_anh_gioi_tinh_rc77',{id:'p5',template:'enemy.bich_lan_xa',gender:'nam'});
// RC106: ấu thú và người chơi dưới 18 tuổi không mở được Mộng Ảnh, không đổi save; lớn lên thì mở lại, Tín Nhiệm còn nguyên
for(const [id,con] of [['p1','enemy.liet_khong_au_ung'],['p3','enemy.ly_long_au_tu'],['p5','enemy.bich_lan_au_mang']]){
  const pet=pets.find(x=>x.id===id),lon=pet.template,truoc=JSON.stringify(run.modData);pet.template=con;
  for(const [act,a] of [['mong_anh_gioi_tinh_rc77',{gender:'nu'}],['mong_anh_tri_giac_rc77',{kind:'xoa_dau'}],...(id==='p3'?[['ly_long_tri_giac_rc51',{kind:'xoa_dau'}],['ngu_thu_tam_giao_20',{kind:'head'}]]:[])])
    assert.throws(()=>A(act,{id,template:con,...a}),/ấu thú/,act+' '+con);
  assert.equal(JSON.stringify(run.modData),truoc);pet.template=lon;
}
run.nhanVat.tuoi=17;assert.throws(()=>A('mong_anh_tri_giac_rc77',{id:'p2',template:'enemy.huyen_quy',kind:'luan_dao'}),/18 tuổi/);run.nhanVat.tuoi=30;
// ---- Lễ hội: tháng 7 = Thất Tịch
const moy=(Math.floor(run.nam*12)%12)+1;assert.equal(moy,7);
assert.throws(()=>A('le_hoi_rc77',{fest:'trung_thu',npcId:'d'}),/tháng 8/);
assert.throws(()=>A('le_hoi_rc77',{fest:'that_tich',npcId:'e'}),/Đạo Lữ/,'tri kỷ chưa phải Đạo Lữ');
assert.throws(()=>A('le_hoi_rc77',{fest:'that_tich',npcId:'x'}),/không còn trên đời/);
const before=JSON.stringify(run.npc.d);
A('le_hoi_rc77',{fest:'that_tich',npcId:'d',choice:'nhan'});assert.equal(JSON.stringify(run.npc.d),before,'không đổi NPC game');
assert.ok(said.at(-1).includes('Dao'));assert.throws(()=>A('le_hoi_rc77',{fest:'that_tich',npcId:'d'}),/Năm nay đã qua/);
run.nam=101+6/12;A('le_hoi_rc77',{fest:'that_tich',npcId:'d',choice:'tu_choi'});
assert.equal(Object.keys(D().tienDuyenLeHoiV1.fest).length,1);jeq(D().tienDuyenLeHoiV1.declined,{'101|that_tich':['d']},'TD120: từ chối lưu riêng, năm này vẫn mời được người khác');
// ---- Đại hôn
assert.throws(()=>A('dai_hon_rc77',{npcId:'d',style:'ma_mon'}),/xác nhận/);
assert.throws(()=>A('dai_hon_rc77',{npcId:'e',style:'ma_mon',confirmed:true}),/Đạo Lữ/);
A('dai_hon_rc77',{npcId:'d',style:'ma_mon',confirmed:true});jeq(D().tienDuyenLeHoiV1.wed.d,{year:101,style:'ma_mon'});
assert.equal(run.npc.d.danhPhan,'dao_lu');assert.throws(()=>A('dai_hon_rc77',{npcId:'d',style:'chanh_dao',confirmed:true}),/Đã cử hành/);
// ---- Tiền kiếp
assert.throws(()=>A('tien_kiep_rc77',{theme:'co_nhan_tai_ngo'}),/nam hay nữ/);
assert.throws(()=>A('tien_kiep_rc77',{theme:'co_nhan_tai_ngo',gender:'nu',link:'e'}),/Đạo Lữ/,'chỉ liên tưởng tới Đạo Lữ');
A('tien_kiep_rc77',{theme:'co_nhan_tai_ngo',gender:'nu',link:'d'});
assert.throws(()=>A('tien_kiep_rc77',{theme:'loi_hua_luan_hoi',gender:'nu'}),/Mỗi năm/);
run.nam=102.1;A('tien_kiep_rc77',{theme:'linh_thu_doi_chu',gender:'nu'});
assert.equal(D().tienDuyenLeHoiV1.past.seen.linh_thu_doi_chu.gender,'nam','Huyền Quy theo giới tính cá thể');
const saveP=run.nhanVat.familiars;run.nhanVat.familiars=[];run.nam=103.1;
assert.throws(()=>A('tien_kiep_rc77',{theme:'linh_thu_doi_chu',gender:'nu'}),/Huyền Quy/);run.nhanVat.familiars=saveP;
// ---- ảnh: mọi tên file tham chiếu đều có trong CLOUDINARY_ART
const src=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
const art=new Set([...src.matchAll(/'([a-z0-9_]+\.webp)':'https:\/\/res\.cloudinary\.com\/y9t6jwmc\/image\/upload\/v\d+\/tien_duyen_mo_rong_112\//g)].map(m=>m[1]));
assert.equal(art.size,56);
const used=new Set([...src.matchAll(/art:'((?:liet_khong|phan_son|bich_lan|huyen_quy|hoa_loan|ly_long_v2)[a-z0-9_]*\.webp)'/g)].map(m=>m[1]));
assert.equal(used.size,24);for(const f of used)assert.ok(art.has(f),f);
for(const sp of ['liet_khong_ung','phan_son_ho','bich_lan_mang','huyen_quy','hoa_loan','ly_long_v2'])for(const g of ['nam','nu'])assert.ok(art.has(`${sp}_hoa_hinh_${g}.webp`));
for(const f of ['nguyen_tieu','hoa_dang_xuan','that_tich','trung_thu'])for(const g of ['nam','nu'])assert.ok(art.has(`le_hoi_${f}_${g}.webp`));
for(const t of ['co_nhan_tai_ngo','di_vat_tinh_thuc','linh_thu_doi_chu','loi_hua_luan_hoi'])for(const g of ['nam','nu'])assert.ok(art.has(`tien_kiep_${t}_${g}.webp`));
console.log('PASS RC77 Mộng Ảnh Ngự thú, Lễ hội, Đại hôn, Tiền kiếp');
