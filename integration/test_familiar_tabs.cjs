// Node + Playwright. Check the same lookup fragment that build.py inserts in main.js.
'use strict';
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
(async () => {
  const fragment = fs.readFileSync(path.join(__dirname, 'familiar_tabs.js.part'), 'utf8');
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium',args:['--no-sandbox']});
  try {
    const page = await browser.newPage();
    await page.addScriptTag({content:'window.findPetBar = () => {' + fragment + '\nreturn null;};'});
    const test = async (compact, pet, hidden, outside) => {
      const labels = [...compact ? ['信息'] : [], '养育','进阶','领悟', ...pet ? ['灵觉'] : [], '材料'];
      const buttons = labels.map(s => '<button role="tab">' + s +
        (s === '灵觉' || s === '领悟' ? '<i class="fam-pip"></i>' : '') + '</button>').join('');
      const result = await page.evaluate(({compact, hidden, outside, buttons}) => {
        document.body.innerHTML = '<div class="'+(outside?'other':'ui-familiar')+'"><div class="fam-lay"><div class="'+(compact?'fam-pane':'fam-work')+'"><div class="fam-tabs" role="tablist" '+(hidden?'hidden':'')+'>'+buttons+'</div></div></div></div>';
        const found = window.findPetBar();
        return !!found && found.root.matches('.ui-familiar') && found.bar.matches('.fam-tabs');
      }, {compact, hidden, outside, buttons});
      assert.equal(result, pet && !hidden && !outside);
    };
    for (const compact of [true, false]) {
      await test(compact,true,false,false);
      await test(compact,false,false,false);
      await test(compact,true,true,false);
      await test(compact,true,false,true);
    }
    console.log('PASS 8 familiar tab detection cases');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
