'use strict';
// RC100. Khung giả lập, KHÔNG phải game thật. Hành vi giả lập ở đây chép theo số đo trên game 0.3.6f (KET_QUA_RC100.md):
// changeGrade, conceiveBlock, dạng ghi của Cầu Tự và cách mã bản đồ đổi sau khi game cập nhật.
const assert=require('node:assert/strict');
const {make,saves,ROOT}=require('./khung_gia_lap.cjs');
const KT='van_kiep_khai_tong_lap_thanh',PILL='item.van_kiep_tien_tai_am_duong_tao_hoa_dan',ARM='chuan_bi_tao_hoa_dan';
const same=(a,b,m)=>assert.equal(JSON.stringify(a),JSON.stringify(b),m); // đối tượng do jsdom tạo khác nguyên mẫu với Node
const wait=(ms=10)=>new Promise(ok=>setTimeout(ok,ms));
process.on('unhandledRejection',()=>{});

function lands(map,banDo){
  const r=saves.day();r.modData[KT].sect.map=map;r.banDo=banDo;
  const e=make(r);e.year(5);
  return {e,s:e.state.run.modData[KT].sect};
}
function pillLife({grade=null,block=()=>undefined,chance=.2,npcEdit,familyEdit}={}){
  const r=saves.song(),hooks=[],seen={grade:0,block:0};
  Object.assign(r.nhanVat,{canhGioi:3,phamChat:{2:'trung',3:'thuong'},kimDan:3,kinhMach:{manh:[],mastery:{},huyetThem:[4]},nurturedRealms:[2],familiars:[]});
  r.nhanVat.tuiDo={[PILL]:2};r.family={members:[],pending:[]};r.log=[{nam:1,text:'cũ'}];
  npcEdit?.(r);familyEdit?.(r);
  const e=make(r,{core:{
    'progress/grade':{GRADE_REALMS:[2,3,4,5],changeGrade:grade||((ctx,to)=>{
      seen.grade++;const nv=ctx.run.nhanVat;nv.phamChat[nv.canhGioi]=to;nv.kimDan=1;nv.kinhMach.huyetThem.push(9);
      // Game thật chép riêng từng câu vào nhật ký và vào lời kể của sự kiện đang mở.
      for(const l of [ctx.run.log,ctx.run.active?.transcript])l?.push({nam:2,text:'Ôn dưỡng 0 năm, kim đan Tam phẩm lên kim đan Nhất phẩm.'},{nam:2,text:'Căn cơ Hoàn Mỹ, kinh mạch mở thêm một huyệt.'});
    })},
    'progress/dot_pha':{phamDotPha:(nv,cg)=>nv.phamChat?.[cg]||'trung'},
    'character/family':{conceiveChance:()=>chance,conceiveBlock:(ctx,id)=>{seen.block++;return block(ctx,id);}},
    'character/dualCultivation':{dualGain:()=>120,afterIntimacy:hooks},
  }});
  const run=()=>e.state.run;
  return {e,run,seen,arm:child=>e.act(ARM,{scope:'s|1',child}),
    native(id='a'){run().nhanVat.dualYear=run().nam;for(const h of hooks)h(e.ctx(),'song_tu',id);}};
}
(async()=>{
  { // 1. Game cập nhật làm đổi mã bản đồ: lãnh địa vẫn là của mình, kết quả y như không đổi mã
    const base=lands('m','m').s,moved=lands('1677-9o29bl','1678-fkz91w').s;
    assert(base.year>200,'mốc so sánh phải có chạy theo năm');
    const strip=s=>{const {map,...q}=s;return JSON.stringify(q);};
    assert.equal(strip(moved),strip(base));
    assert.equal(lands('xa_xoi','m').s.year,200,'bản đồ khác hẳn thì vẫn khóa như cũ');
  }
  { // 2. Nâng phẩm: chỉ đúng cảnh giới hiện tại, một bậc, không đụng lượt Ôn Dưỡng, sửa câu "Ôn dưỡng 0 năm"
    const x=pillLife();await x.arm(false);const b=structuredClone(x.run());
    x.e.rnd=()=>.00009;x.native();const n=x.run().nhanVat;
    same(n.phamChat,{2:'trung',3:'hoan_my'});same(n.nurturedRealms,[2]);assert.equal(x.seen.grade,1);
    for(const k of ['canhGioi','tieuCanhGioi','tuoi'])assert.equal(n[k],b.nhanVat[k],k);
    const t=x.run().log.map(l=>l.text);assert(!t.some(s=>/Ôn dưỡng/.test(s)),t.join('|'));
    assert(t.some(s=>/^Âm Dương Tạo Hóa Đan: kim đan Tam phẩm/.test(s)));assert(t.includes('cũ'));
    x.native();assert.equal(x.seen.grade,1,'gọi lặp không nâng thêm');
  }
  { // 2b. Lên phẩm ngay trong sự kiện Song Tu: màn tổng kết cũng không còn câu "Ôn dưỡng 0 năm", câu cũ giữ nguyên
    const x=pillLife();await x.arm(false);x.run().active={id:'ev',transcript:[{text:'Ôn dưỡng 0 năm, câu có từ trước.'}]};
    x.e.rnd=()=>.00009;x.native();const t=x.run().active.transcript.map(l=>l.text);
    assert.equal(t[0],'Ôn dưỡng 0 năm, câu có từ trước.');assert(/^Âm Dương Tạo Hóa Đan: kim đan Tam phẩm/.test(t[1]),t.join('|'));
  }
  { // 3. changeGrade hỏng giữa chừng: trả dữ liệu phẩm về như cũ, hai hiệu ứng kia vẫn chạy
    const x=pillLife({chance:.9,grade:ctx=>{const nv=ctx.run.nhanVat;nv.phamChat[3]='hoan_my';nv.kimDan=1;nv.diTuong='loi';nv.kinhMach.huyetThem=[4,9];throw Error('hỏng');}});
    await x.arm(true);x.e.rnd=()=>.00001;x.native();const n=x.run().nhanVat;
    same([n.phamChat[3],n.kimDan,'diTuong' in n,n.kinhMach.huyetThem],['thuong',3,false,[4]]);
    assert.equal(x.run().family.pending.length,1);
  }
  { // 3b. RC105: thiếu API, không đổi, đổi sai bậc, đổi thêm thứ khác, ném lỗi sau khi ghi sổ: save về y như lúc chưa gọi, chỉ mất viên đan và hai hiệu ứng kia vẫn chạy
    const up=ctx=>{const nv=ctx.run.nhanVat;nv.phamChat[3]='hoan_my';nv.kimDan=1;nv.kinhMach.huyetThem.push(9);ctx.run.log.push({text:'Ôn dưỡng 0 năm, lên.'});(ctx.run.bienNien??={dauMoc:[]}).dauMoc.push({loai:'pham_doi'});};
    const bads={khongDoi:()=>{},saiBac:ctx=>{ctx.run.nhanVat.phamChat[3]='ha';},tuVi:ctx=>{up(ctx);ctx.run.nhanVat.tuVi+=5;},canhGioi:ctx=>{up(ctx);ctx.run.nhanVat.canhGioi=4;},
      phamCu:ctx=>{up(ctx);ctx.run.nhanVat.phamChat[2]='ha';},nam:ctx=>{up(ctx);ctx.run.nam+=1;},npc:ctx=>{up(ctx);ctx.run.npc.a.canhGioi=9;},onDuong:ctx=>{up(ctx);ctx.run.nhanVat.nurturedRealms.push(3);},
      kinhMach:ctx=>{up(ctx);ctx.run.nhanVat.kinhMach.manh.push('x');},nemLoi:ctx=>{up(ctx);throw Error('hỏng');}};
    const look=r=>{const {modData,npc,family,log,...q}=JSON.parse(JSON.stringify(r));delete q.nhanVat.tuiDo;delete q.nhanVat.dualYear;delete npc.a.conceiveYear;return JSON.stringify([q,npc,log.filter(l=>!/Âm Dương Tạo Hóa Đan · /.test(l.text))]);};
    for(const [k,grade] of Object.entries(bads)){
      const ok=pillLife({chance:.9,grade:()=>{}}),x=pillLife({chance:.9,grade});
      for(const y of [ok,x]){await y.arm(true);y.e.rnd=()=>.5;} // mẫu: cùng lượt nhưng không trúng nâng phẩm
      ok.native();const nv=x.run().nhanVat;x.e.rnd=(()=>{let n=0;return ()=>n++?.5:.00001;})();x.native();
      assert.equal(look(x.run()),look(ok.run()),k);assert.equal(x.run().nhanVat,nv,k+': giữ nguyên đối tượng');
      assert.equal(x.run().nhanVat.tuiDo[PILL],1,k);assert.equal(x.run().family.pending.length,1,k);
      x.native();assert.equal(x.run().family.pending.length,1,k+': gọi lặp không thêm thai');
    }
    const y=pillLife({grade:5});await y.arm(false);y.e.rnd=()=>.00001;y.native();assert.equal(y.run().nhanVat.phamChat[3],'thuong');
    // Phẩm tối đa và hai bên ngưỡng 0,0001
    for(const [roll,top,want] of [[.0000999,'thuong','hoan_my'],[.0001,'thuong','thuong'],[.00001,'hoan_my','hoan_my']]){
      const z=pillLife({npcEdit:r=>{r.nhanVat.phamChat[3]=top;}});await z.arm(false);z.e.rnd=()=>roll;z.native();
      assert.equal(z.run().nhanVat.phamChat[3],want);assert.equal(z.seen.grade,want===top?0:1);
    }
  }
  { // 4. Cầu Tự: đúng dạng ghi của game; hụt thì cộng, trúng thì xóa số lần hụt
    const y=pillLife({npcEdit:r=>{r.npc.a.conceiveFails=3;}});await y.arm(true);y.e.rnd=()=>.259;y.native();
    same(y.run().family.pending,[{partner:'a',due:y.run().nam+1}]);
    assert(!('conceiveFails' in y.run().npc.a));assert.equal(y.run().npc.a.conceiveYear,y.run().nam);
    const z=pillLife({npcEdit:r=>{r.npc.a.conceiveFails=3;}});await z.arm(true);z.e.rnd=()=>.261;z.native();
    assert.equal(z.run().family.pending.length,0);assert.equal(z.run().npc.a.conceiveFails,4);
  }
  { // 5. Game chặn thì không ghi gì, và nói đúng lý do của game
    const x=pillLife({block:()=>'đạo lữ không ở đây'});await x.arm(true);x.e.rnd=()=>.01;x.native();
    assert.equal(x.run().family.pending.length,0);assert(!('conceiveYear' in x.run().npc.a));
    assert(JSON.stringify(x.e.w.vktNotice._queue).includes('Chưa Cầu Tự được: đạo lữ không ở đây'));
  }
  { // 6. Không chọn Cầu Tự thì không hỏi, không ghi gì về thai
    const x=pillLife();await x.arm(false);x.e.rnd=()=>.5;x.native();
    assert.equal(x.seen.block,0);assert.equal(x.run().family.pending.length,0);assert(!('conceiveYear' in x.run().npc.a));
    assert.equal(x.run().nhanVat.tuiDo[PILL],1,'viên vẫn dùng cho hai hiệu ứng kia');
  }
  { // 7. Nam có hai đạo lữ: người kia đang mang thai thì vẫn theo luật game (game cho), không tự chặn thêm
    const x=pillLife({familyEdit:r=>{r.family.pending=[{partner:'z',due:201}];}});
    await x.arm(true);x.e.rnd=()=>.1;x.native();
    same(x.run().family.pending.map(p=>p.partner),['z','a']);
    // người đang mang thai thì conceiveBlock của game chặn
    const y=pillLife({block:(c,id)=>c.run.family.pending.some(p=>p.partner===id)?'đã có tin vui':undefined,familyEdit:r=>{r.family.pending=[{partner:'a',due:201}];}});
    await y.arm(true);y.e.rnd=()=>.1;y.native();assert.equal(y.run().family.pending.length,1);
  }
  { // 8. Cùng giới, chưa chuẩn bị, hoặc đã bán hết đan: không tiêu gì
    const x=pillLife();await x.arm(true);const keep=JSON.stringify(x.run().modData[ROOT].taoHoaV1);x.native('b');
    assert.equal(x.run().nhanVat.tuiDo[PILL],2);assert.equal(JSON.stringify(x.run().modData[ROOT].taoHoaV1),keep);
    const y=pillLife();await y.arm(true);y.run().nhanVat.tuiDo={};y.e.rnd=()=>0;y.native();
    assert.equal(y.seen.grade,0);assert.equal(y.run().family.pending.length,0);
    const z=pillLife();z.e.rnd=()=>0;z.native();assert.equal(z.run().nhanVat.tuiDo[PILL],2);assert.equal(z.seen.grade,0);
  }
  await wait();
  console.log('PASS RC100 · mã bản đồ đổi, nâng phẩm, hoàn tác, Cầu Tự theo luật game, không tiêu nhầm đan');
})().then(()=>process.exit(0),e=>{console.error(e);process.exit(1);});
