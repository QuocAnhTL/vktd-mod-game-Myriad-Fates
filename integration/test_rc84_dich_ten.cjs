// RC84 · Bản Anh/Trung: tên người phải giống tên game đang hiện, ô tìm NPC hiểu tên ấy, và các câu ghép không còn nửa Việt nửa Anh.
const {make,saves}=require('./khung_gia_lap.cjs'),assert=require('assert');
const TEN={'Tào Liên':{en:'Cao Lian',zh:'曹莲'},'Bạch Hồng':{en:'Bai Hong',zh:'白虹'},'Lam Nhi':{en:'Lan Er',zh:'蓝儿'}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  for(const L of ['en','zh','vi']){
    const run=saves.day(),ids=Object.keys(run.npc);const [a,b,c]=ids;run.npc[a].ten='Tào Liên';run.npc[b].ten='Bạch Hồng';run.npc[c].ten='Đoan Mộc Thu';
    const env=make(run,{truoc:w=>{w.document.documentElement.lang=L;}}),tx=env.w.vktI18n.tx;
    env.tt.core['character/person_name']={personName:n=>TEN[n.ten]?.[L]||n.ten};
    env.tt.content.npc={get:id=>id===c?{ten:{en:'Duanmu Qiu',zh:'端木秋',vi:'Đoan Mộc Thu'}[L]}:undefined};
    env.w.vktI18n.usePeople(env.tt);
    if(L==='vi'){for(const s of ['Tào Liên','Tào Liên · Đạo Lữ'])assert.strictEqual(tx(s),s,'tiếng Việt giữ nguyên');continue;}
    const n=TEN['Tào Liên'][L];
    assert.strictEqual(tx('Tào Liên'),n);assert.strictEqual(tx('  Tào Liên '),'  '+n+' ');
    assert.strictEqual(tx('Đoan Mộc Thu'),L==='en'?'Duanmu Qiu':'端木秋','người có sẵn trong nội dung game lấy tên đã dịch của game');
    assert(tx('Tào Liên · Đạo Lữ · Hảo cảm 72').startsWith(n));assert(!/[ăâđêôơưẠ-ỹ]/.test(tx('Tào Liên · Đạo Lữ · Hảo cảm 72')));
    assert.strictEqual(tx('Bạch Hồng Kiếm ×2'),'Bạch Hồng Kiếm ×2','tên người nằm trong tên dài hơn thì không được đụng');
    assert.strictEqual(tx('Tào Liêng'),'Tào Liêng');
    // người mới sinh ra sau khi mở bảng cũng được nhận
    await env.act('vkt_nhip_nam',{}).catch(()=>{});env.state={...env.state,run:{...env.state.run,npc:{...env.state.run.npc,moi:{ten:'Lam Nhi',gioiTinh:'nu',song:true,danhPhan:'quen_biet',namSinh:150,haoCam:5,canhGioi:0}}}};env.notify();
    assert.strictEqual(tx('Lam Nhi'),TEN['Lam Nhi'][L]);
    // câu ghép: số đứng trước "/100", giới tính cuối câu, mẫu lồng nhau
    const VI=/[ăâđêôơưĂÂĐÊÔƠƯ\u1EA0-\u1EF9]/;
    for(const s of ['Bạch Hồ · Tri Kỷ 80/100 · Chưa Hóa Hình · cần Tam giai · Thân thiết 80/100 · Đang hiện dạng thú · Tri Giác 0/2 lần tháng này · Chưa kết duyên · Chưa có hồ sơ NPC · Chưa liên kết Đạo Lữ nên chưa có trạng thái mang thai.',
      'Tập trung chế tác — +14 vật liệu, chi 5 linh thạch/năm','Năm 200 · Giam giữ · Mất dấu','Tranh sự kiện, hậu truyện, Bệnh Kiều, động phủ (100 ảnh, chỉ xem)','Hậu truyện · Thánh tử tà đạo · tái ngộ','Động phủ · Tẩm điện · đêm'])
      assert(!VI.test(tx(s).replace('Bạch Hồ','')),L+' còn sót: '+tx(s));
    assert(!/ nam$/.test(tx('Lễ hội · Nguyên Tiêu · nam')),tx('Lễ hội · Nguyên Tiêu · nam'));
    // ô tìm NPC: gõ tên như người chơi EN/ZH thấy trong game
    env.w.vktTienDuyenHub.open();env.w.vktTienDuyenHub.navigatePanel('bang_tien_tai','npc');await wait(80);
    const all=()=>{const o=[];const go=r=>{for(const x of r.querySelectorAll('*')){o.push(x);if(x.shadowRoot)go(x.shadowRoot);}};go(env.w.document);return o;};
    let box=all().find(x=>x.id==='vkt-npc-search');
    if(!box){const el=env.w.document.createElement('div');env.w.document.body.append(el);env.panels.get('bang_tien_tai').mount(el);await wait(50);box=all().find(x=>x.id==='vkt-npc-search');}
    assert(box,'không thấy ô tìm NPC');box.value=L==='en'?'cao li':'曹';box.dispatchEvent(new env.w.Event('input',{bubbles:true}));await wait(500);
    const list=all().filter(x=>x.tagName==='BUTTON'&&x.hasAttribute('aria-pressed')&&x.textContent.includes(n));assert(list.length>=1,'gõ tên '+L+' phải tìm ra người');
    assert.deepStrictEqual([...env.bad,...env.errs],[]);
  }
  console.log('PASS RC84 tên người EN/ZH giống game, tìm được bằng tên ấy, câu ghép dịch trọn');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
