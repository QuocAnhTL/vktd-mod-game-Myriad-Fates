'use strict';
// Run with Playwright and Chromium available. The fixture uses an isolated origin.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium', args:['--no-sandbox']});
  try {
    const page = await browser.newPage();
    await page.route('https://menu.test/**', r => r.fulfill({body:'<main></main>',contentType:'text/html'}));
    await page.goto('https://menu.test/');
    const ui = fs.readFileSync(path.join(__dirname,'module_menu.js.part'),'utf8');
    await page.addScriptTag({content: ui + `
      const ROOT_ID='van_kiep_tien_tai';
      const children=[{option:'ta_mach',label:'Tà Mạch',panel:'ta_mach'}, {option:'khai_tong',label:'Khai Tông',panel:'lanh_dia'}];
      const isOn=()=>true;
      window.openMenu=()=>mountModuleSettings(document.querySelector('main'),{
        game:{flushSave(){if(window.fail)throw Error('test')}},
        hud:{getState(){return {moHopPhu(){window.nativeOpened=true}}}}
      },{ui:{openPanel(){}}});
    `});
    for (const raw of ['{bad','{"options":[]}', '{"options":{"van_kiep_tien_tai":null}}']) {
      await page.evaluate(value=>{localStorage.setItem('tu-tien:mods',value);openMenu()},raw);
      assert(await page.getByRole('switch').first().isDisabled());
      assert(await page.getByRole('button',{name:'Áp dụng và tải lại'}).isDisabled());
      await page.getByRole('button',{name:'Cấu hình Mods của game'}).click();
      assert(await page.evaluate(()=>window.nativeOpened));
      assert.equal(await page.evaluate(()=>localStorage.getItem('tu-tien:mods')),raw);
    }
    await page.evaluate(()=>{localStorage.removeItem('tu-tien:mods');window.fail=true;openMenu()});
    await page.getByRole('switch').first().click();
    await page.getByRole('button',{name:'Áp dụng và tải lại'}).click();
    assert(await page.getByText('Chưa áp dụng được.',{exact:false}).isVisible());
    assert.equal(await page.evaluate(()=>localStorage.getItem('tu-tien:mods')),null);
    console.log('PASS malformed preferences, native fallback, failed save leaves settings intact');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
