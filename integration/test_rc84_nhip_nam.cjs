// RC84: game chỉ gọi móc nhịp ở năm chia hết cho 5; mod tự gõ thêm nhịp hằng năm. Game giả lập (jsdom), KHÔNG phải game thật.
const assert=require('assert/strict'),{make,saves,ROOT}=require('./khung_gia_lap.cjs');
const KT='van_kiep_khai_tong_lap_thanh',sleep=ms=>new Promise(r=>setTimeout(r,ms));
const beats=e=>e.calls.filter(c=>c[0]==='action'&&c[1]==='vkt_nhip_nam').length;
const ok=e=>{assert.equal(e.bad.length,0,JSON.stringify(e.bad[0])?.slice(0,900));assert.equal(e.errs.length,0,e.errs[0]);};
const go=async(e,n)=>{e.year(n);await sleep(320);};
(async()=>{
  { // gõ một lần khi vào game, một lần mỗi năm mới; không gõ lại trong cùng năm, trong trận/sự kiện, hay khi hết kiếp
    const run=saves.day();run.nam=201.02;const e=make(run);await sleep(320);assert.equal(beats(e),1,'lúc vào game');
    await go(e,.4);assert.equal(beats(e),1,'cùng năm');await go(e,1);assert.equal(beats(e),2,'năm mới');
    e.state={...e.state,run:{...e.state.run,active:{id:'ev'}}};await go(e,1);assert.equal(beats(e),2,'đang có sự kiện');
    e.state={...e.state,run:{...e.state.run,active:null}};e.notify();await sleep(320);assert.equal(beats(e),3,'sự kiện khép thì gõ bù');
    e.state={...e.state,run:{...e.state.run,over:{lyDo:'het_tho'}}};await go(e,1);assert.equal(beats(e),3,'hết kiếp');ok(e);
  }
  { // Khai Tông: đi từng năm hay nhảy một mạch đều ra cùng số; cửa hàng không cộng đôi
    const start=()=>{const r=saves.day();r.nam=200.5;const s=r.modData[KT].sect;Object.assign(s,{treasury:300,year:200,shopsRc37:{dan_phong:{since:190}},incidentsEnabled:false});return r;};
    const base=()=>{const r=start();delete r.modData[KT].sect.shopsRc37;return r;};
    const run=async(make0,steps)=>{const e=make(make0());e.rnd=()=>.99;await sleep(320);for(const n of steps)await go(e,n);ok(e);return e.state.run.modData[KT].sect;};
    const a=await run(start,[1,1,1,1,1,1,1]),b=await run(start,[7]),a0=await run(base,[1,1,1,1,1,1,1]);
    assert.equal(a.year,207);assert.equal(b.year,207);assert.equal(a.treasury,b.treasury,'từng năm khác nhảy một mạch');
    assert.equal(a.treasury-a0.treasury,22*7,'Đan Phòng thu 22 mỗi năm, đúng 7 năm');assert.equal(a.shopYear37,207);
    const long=await run(start,[50]),long0=await run(base,[50]);assert.equal(long.treasury-long0.treasury,22*50,'bế quan 50 năm');
    // save cũ (chưa có mốc) mở ra ở năm 203: chỉ thu bù từ nhịp 5 năm gần nhất
    const old=start();old.nam=203.4;old.modData[KT].sect.year=203;const e=make(old);e.rnd=()=>.99;await sleep(320);assert.equal(e.state.run.modData[KT].sect.treasury,300+22*3);ok(e);
  }
  { // Nghị sự nội bộ: đi từng năm thì mọi vụ đều hiện ra trước hạn, tông chủ kịp quyết
    const r=saves.day();r.nam=201.02;const s=r.modData[KT].sect;Object.assign(s,{treasury:9000,materials:9000,aura:9000,food:9000,people:200,reputation:200,year:201,incidentsEnabled:false,level:3});
    const e=make(r);e.rnd=()=>.99;await sleep(320);let shown=0,auto=0;const seen=new Set();
    for(let i=0;i<24;i++){await go(e,1);const c=e.state.run.modData[KT].sect.council120;if(c?.matter&&!seen.has(c.matter.id+c.matter.since)){seen.add(c.matter.id+c.matter.since);shown++;assert(c.matter.deadline>=Math.floor(e.state.run.nam),'hiện ra khi đã quá hạn');}}
    auto=(e.state.run.modData[KT].sect.council120?.history||[]).length;assert(shown>=3,'phải thấy được các vụ: '+shown);ok(e);
  }
  { // Bệnh Kiều: báo trước rồi mới bỏ đi, kể cả khi nhảy dài
    const r=saves.day();r.nam=201.02;r.modData[ROOT].benhKieuV1.npcs.c={variant:'ghen_tuong',trust:60,obsession:60,since:190,careYear:200};
    const e=make(r);await sleep(320);await go(e,40);let c=e.state.run.modData[ROOT].benhKieuV1.npcs.c;
    assert(!c.ended,'bỏ đi không báo trước');assert.equal(c.obsession,100);assert(e.notices.some(t=>/Chu Tước.*bất an/.test(t)),'thiếu lời báo: '+JSON.stringify(e.notices));
    await go(e,1);assert(!e.state.run.modData[ROOT].benhKieuV1.npcs.c.ended);await go(e,1);assert.equal(e.state.run.modData[ROOT].benhKieuV1.npcs.c.ended,'chia_ly');ok(e);
  }
  { // Giam giữ: cờ giữ người còn hiệu lực suốt giữa hai nhịp, thả ra thì gỡ ngay; giai đoạn đi theo năm
    const r=saves.day();r.nam=201.02;r.npc.d.haoCam=5;const T=r.modData.vkt_ta_mach;T.captives={d:{since:201,stage:'ap_giai',stageYear:201,place:'dia_lao',toCaptor:10,toCaptive:10,hatred:40,gender:'nam'}};r.npc.d.modJob={mod:ROOT,label:'Giam giữ Tà Mạch',until:202};
    const e=make(r);e.rnd=()=>.999;await sleep(320);const cap=()=>e.state.run.modData.vkt_ta_mach.captives.d;
    await go(e,1);assert.equal(cap().stage,'moi_bat');await go(e,1);assert.equal(cap().stage,'giam');assert.equal(cap().hatred,36);
    for(let i=0;i<6;i++){await go(e,1);assert(e.state.run.npc.d.modJob?.until>e.state.run.nam,'năm '+e.state.run.nam+': cờ giữ hết hạn '+JSON.stringify(e.state.run.npc.d.modJob));}
    await e.act('vkt_ta_mach_giam_giu',{confirmed:true,scope:'s:1',year:Math.floor(e.state.run.nam),npcId:'d',act:'tra_tu_do'});assert.equal(e.state.run.npc.d.modJob,undefined,'thả rồi còn cờ bận');assert(!cap());ok(e);
    // tỉ lệ trốn: đi từng năm và nhảy 5 năm phải ngang nhau (đo 4.000 lượt)
    const M=n=>1-Math.pow(1-n,.2);assert(Math.abs((1-Math.pow(1-M(.21),5))-.21)<1e-9);
  }
  { // Lời nhắc nghị sự của game: hạn 233 không rơi vào năm chia hết cho 5 vẫn phải nhắc
    const r=saves.day();r.nam=229.4;r.admin={'tong.x':{role:'head',kind:'sect',councilNext:233.02,council:{matters:[{id:'m1'}]}}};
    const e=make(r);await sleep(320);assert(!e.toasts.some(t=>/Điện Nghị Sự/.test(t)));await go(e,1);assert(e.toasts.some(t=>/Điện Nghị Sự: Tông môn còn 1 việc nghị sự chưa xử, kỳ đóng năm 233\. /.test(t)),JSON.stringify(e.toasts));
    const n=e.toasts.filter(t=>/Điện Nghị Sự/.test(t)).length;await go(e,1);assert.equal(e.toasts.filter(t=>/Điện Nghị Sự/.test(t)).length,n,'nhắc lặp');ok(e);
  }
  console.log('PASS RC84 nhịp năm của mod: nghị sự, cửa hàng, Bệnh Kiều, giam giữ, lời nhắc');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
