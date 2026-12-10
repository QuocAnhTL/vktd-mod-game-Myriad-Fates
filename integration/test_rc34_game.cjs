'use strict';
// Run against an isolated copy of the game. The save is read into a new browser profile.
const {chromium}=require('playwright'), fs=require('node:fs'), assert=require('node:assert/strict');
const [url, zip, saveFile, peerZip]=process.argv.slice(2);
if (!url || !zip || !saveFile) throw Error('Usage: node test_rc34_game.cjs GAME_URL MOD_ZIP SAVE_COPY [DA_DUYEN_ZIP]');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
 const context=await browser.newContext({serviceWorkers:'block',viewport:{width:1280,height:900}});
 const p=await context.newPage();p.setDefaultTimeout(12000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const ready=()=>p.waitForFunction(()=>window.tuTien?.phase==='ready');
 try {
  await p.goto(url,{waitUntil:'domcontentloaded'});
  const lang=p.getByText('Tiếng Việt',{exact:true});await Promise.race([lang.waitFor(),ready()]);
  if(await lang.isVisible()){await lang.click();await p.getByRole('button',{name:'Vào game',exact:true}).click();}
  await ready();
  async function install(file){
    await p.evaluate(()=>tuTien.hud.getState().moHopPhu('mods'));
    await p.getByRole('button',{name:'Cài mod',exact:true}).click();
    await p.locator('input[type=file]').setInputFiles(file);
    await p.locator('button:enabled').filter({hasText:/^Cài$/}).last().click();
    await p.getByRole('button',{name:'Tải lại',exact:true}).waitFor();await p.reload({waitUntil:'domcontentloaded'});await ready();
  }
  await install(zip);if(peerZip)await install(peerZip);
  await p.evaluate(s=>game.importSave(s),fs.readFileSync(saveFile,'utf8'));
  const outcome=await p.evaluate(()=>{
    const root='van_kiep_tien_tai',core=tuTien.core,r=()=>game.store.getState().run;
    const version=tuTien.mods.map(m=>[m.id,m.version]);
    const act=(action,args)=>game.modAction(root,action,{confirmed:true,scope:r().seed+':'+r().kiep,year:Math.floor(r().nam),...args});
    const ids=Object.keys(r().npc).sort().join(),family=JSON.stringify(r().family),dd=JSON.stringify(r().modData.dao_lu_tuong_tro);
    const spouses=Object.keys(r().npc).filter(id=>r().npc[id].danhPhan==='dao_lu');
    const results=[];
    act('vkt_ta_mach_chon_duong',{direction:'ta'});
    for(const tie of ['de_tu','su_phu']){
      let id;
      game.familiarAct(ctx=>{
        id=Object.keys(ctx.run.npc).find(k=>{
          const n=ctx.run.npc[k];
          return n.song && n.ten && n.danhPhan==='quen_biet' && !n.byMod && !core['character/npc'].bondBlock(ctx,k,'dao_lu')
            && !core['character/npc_bonds'].hasConsort(ctx,n) && !core['character/family_kin'].isKinOfPlayer(ctx.run,k);
        });
        if(!id)throw Error('Missing NPC fixture');
        const n=ctx.run.npc[id];n.chuaGap=false;n.haoCam=100;n.gioiTinh=ctx.run.nhanVat.gioiTinh==='nam'?'nu':'nam';
        n.namSinh=Math.floor(ctx.run.nam)-30;n.danhPhan=tie;if(tie==='de_tu')n.master='player';
        ctx.run.viTri=core['character/npc_place'].npcLocation(ctx,n);
      });
      const ask=()=>act('vkt_ta_mach_duyen_su_mon',{npcId:id,tie});
      // A stale request must be rejected before touching the current school.
      act('vkt_ta_mach_duyen_su_mon',{npcId:id,tie,scope:'old'});
      if(r().npc[id].danhPhan!==tie)throw Error('Stale request changed NPC');
      // Simulate another mod denying the second native step after departure.
      // A rejected transaction must leave both the NPC and the yearly attempt intact.
      const hooks=core['character/npc'].bondBlockers;
      const block=(ctx,n,title)=>n===ctx.run.npc[id] && title==='dao_lu' && n.danhPhan==='quen_biet' ? 'RC34 fixture' : undefined;
      hooks.push(block);
      const oldNpc=JSON.stringify(r().npc[id]);
      try {ask();} finally {hooks.splice(hooks.indexOf(block),1);}
      if(JSON.stringify(r().npc[id])!==oldNpc)throw Error('Partial change after blocked proposal');
      if(r().modData.vkt_ta_mach?.schoolProposal?.ids.includes(id)){
        game.familiarAct(ctx=>{ctx.run.nam+=1});
      } else if(!String(r().thongBao).includes('từ chối')) throw Error('Missing transaction refusal: '+r().thongBao);
      ask();
      if(r().npc[id].danhPhan===tie && r().modData.vkt_ta_mach?.schoolProposal?.ids.includes(id)){
        ask();if(r().npc[id].danhPhan!==tie)throw Error('Repeated roll');
        game.familiarAct(ctx=>{ctx.run.nam+=1});ask();
      }
      const n=r().npc[id];
      if(n.danhPhan!=='dao_lu' || !n[tie==='de_tu'?'exPupil':'exMaster'] || n.master ||
         !n.annals?.some(a=>a.kind==='ket_duyen'&&a.ref==='nguoi_choi'))
        throw Error(tie+' marriage: '+(r().thongBao||game.store.getState().error||n.danhPhan));
      results.push(id);
    }
    if(spouses.some(id=>r().npc[id].danhPhan!=='dao_lu') || Object.keys(r().npc).sort().join()!==ids ||
       JSON.stringify(r().family)!==family || JSON.stringify(r().modData.dao_lu_tuong_tro)!==dd)throw Error('Collateral change');
    game.familiarAct(ctx=>{
      const key=Object.keys(ctx.run.admin).find(k=>ctx.run.admin[k].kind==='clan');
      ctx.run.viTri=core['world/faction'].factionHome(ctx,key);ctx.run.admin[key].role='ancestor';
    });
    game.flushSave();return {version,results};
  });
  assert(outcome.version.some(([id,v])=>id==='van_kiep_tien_tai'&&v.endsWith('.34')));
  if(peerZip)assert(outcome.version.some(([id,v])=>id==='dao_lu_tuong_tro'&&v==='1.3.0'));
  await p.reload({waitUntil:'domcontentloaded'});await ready();
  assert(await p.evaluate(ids=>ids.every(id=>game.store.getState().run.npc[id]?.danhPhan==='dao_lu'),outcome.results));
  const money=()=>p.evaluate(()=>{const v=game.adminView('clan');return [v.treasury.stones,v.treasury.purse,JSON.stringify(game.store.getState().run.modData.van_kiep_khai_tong_lap_thanh)]});
  const before=await money();
  await p.getByRole('button',{name:'Mod',exact:true}).click();await p.getByRole('button',{name:/^Khai Tông · Lập Thành/}).click();
  await p.locator('summary').filter({hasText:/Kho nhà của game/}).click();await p.getByRole('spinbutton',{name:'Số linh thạch'}).fill('10');
  await p.getByRole('button',{name:'Nộp linh thạch',exact:true}).click();await p.getByRole('button',{name:'Nộp kho',exact:true}).click();
  assert.deepEqual(await money(),[before[0]+10,before[1]-10,before[2]]);assert.deepEqual(errors,[]);
  const pillResult=await p.evaluate(id=>{
    const item='item.van_kiep_tien_tai_nhan_yeu_dong_sinh_dan', read=()=>game.store.getState().run;
    game.familiarAct(ctx=>{
      if(ctx.run.dev) ctx.run.dev.infinite=false;
      ctx.run.nhanVat.tuiDo[item]=2;
    });
    const chance=Math.min(.95,2*tuTien.core['character/family'].conceiveChance({run:read()},read().npc[id]));
    const act=()=>game.modAction('van_kiep_tien_tai','dong_sinh_cau_tu_2016',{id});
    act();const first=read().thongBao, left=read().nhanVat.tuiDo[item], pending=read().family?.pending?.length??0;
    act();
    return {first,percentage:Math.round(chance*1000)/10+'%',left,after:read().nhanVat.tuiDo[item],pending};
  },outcome.results[0]);
  assert.equal(pillResult.left,1);assert.equal(pillResult.after,1);assert(pillResult.first.includes(pillResult.percentage));
  assert(pillResult.pending<=1);
  console.log('PASS installed ZIP, both school bonds, stale request, save reload, Gia Phả, existing IDs, native Lão Tổ deposit via UI'+(peerZip?', with Đa Duyên 1.3.0':''));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
