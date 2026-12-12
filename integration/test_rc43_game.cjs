// Usage: node integration/test_rc43_game.cjs GAME_URL MOD_ZIP SAVE_COPY
const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
(async () => {
  const [url, zip, save] = process.argv.slice(2);
  const browser = await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
  try {
    const page = await browser.newPage({serviceWorkers:'block'});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const ready = () => page.waitForFunction(() => window.tuTien?.phase === 'ready');
    await page.goto(url,{waitUntil:'domcontentloaded'});
    const lang=page.getByText('Tiếng Việt',{exact:true});
    await Promise.race([lang.waitFor(),ready()]);
    if (await lang.isVisible()) { await lang.click(); await page.getByRole('button',{name:'Vào game',exact:true}).click(); }
    await ready();
    await page.evaluate(() => tuTien.hud.getState().moHopPhu('mods'));
    await page.getByRole('button',{name:'Cài mod',exact:true}).click();
    await page.locator('input[type=file]').setInputFiles(zip);
    await page.locator('button:enabled').filter({hasText:/^Cài$/}).last().click();
    await page.getByRole('button',{name:'Tải lại',exact:true}).waitFor();
    await page.reload({waitUntil:'domcontentloaded'}); await ready();
    const result=await page.evaluate(s => {
      game.importSave(s);
      const run=game.store.getState().run;
      if(!run?.npc || !Object.keys(run.npc).length) throw Error('Save chưa nạp');
      const before=JSON.stringify(run), rows=[];
      for(const [key,seats] of Object.entries(run.factionSeats || {})){
        if(!Object.values(seats).some(id=>run.npc[id]?.factionRank==='core_disciple'))continue;
        const view=game.staffView(key);
        if(!view || view.destroyed || !['mon_phai','tong_mon','dai_tong_mon'].includes(view.prosperity?.tier ?? run.factionLive?.[key]?.tier))continue;
        for(const r of view.rows){
          const explicit=r.npcId||r.meetId,id=explicit||seats[r.seat],n=run.npc[id];
          if(!r.self && !r.meetSeat && n?.song && n.theLuc && (explicit || (n.chuaGap && n.ten===r.name)) && n.factionRank==='core_disciple' && r.rank===n.factionRank &&
            n.seat===r.seat && seats[r.seat]===id && r.title) rows.push(n.ten+' · '+r.title);
        }
      }
      if(before!==JSON.stringify(game.store.getState().run))throw Error('staffView changed the save');
      window.vktTienDuyenHub.open(); window.vktTienDuyenHub.navigatePanel('ta_mach');
      return {game:tuTien.gameVersion,version:tuTien.mods.find(m=>m.id==='van_kiep_tien_tai')?.version,npcs:Object.keys(run.npc).length,rows};
    },fs.readFileSync(save,'utf8'));
    assert.equal(result.version,'2.0.0-beta.2-rc.43');
    const before=await page.evaluate(()=>JSON.stringify(game.store.getState().run));
    await page.getByRole('button',{name:'Tông Môn Kiêu Tử',exact:true}).click();
    if(result.rows.length) {
      const box=page.locator('section').filter({has:page.getByRole('heading',{name:'Tông Môn Kiêu Tử',exact:true})}).last();
      const shown=[];
      for (let pageIndex=0; pageIndex<Math.ceil(result.rows.length/6); pageIndex++) {
        shown.push(...await box.locator('strong').allTextContents());
        if(pageIndex+1<Math.ceil(result.rows.length/6))await box.getByRole('button',{name:'Sau →'}).click();
      }
      assert.deepEqual(shown.sort(),result.rows.sort());
    }
    else await page.getByText('Chưa tìm thấy NPC thật',{exact:false}).waitFor();
    assert.equal(await page.evaluate(()=>JSON.stringify(game.store.getState().run))===before,true);
    assert.deepEqual(errors,[]);
    console.log('PASS game',result.game,'mod',result.version,'NPC',result.npcs,'hàng được xác nhận',result.rows.length);
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
