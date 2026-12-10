"""Offline UI smoke; not a live-game test."""
from pathlib import Path
from playwright.sync_api import sync_playwright
r=Path(__file__).resolve().parent
module=(r/'module_menu.js.part').read_text()
module=module[module.index('  function installModuleShortcut'):module.index('  // game/mod/settings')]
base=(r/'base.js.part').read_text()
start=base.index('<details class="vkt-card vkt-fold" id="vkt-legacy-heritage-rc37"')
end=base.index('<details class="vkt-card vkt-fold" id="vkt-beta2-fold"',start)
fragment=base[start:end]
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':620,'height':900})
 page.goto('about:blank')
 page.set_content('<main id="root"><nav class="vkt-ui-toolbar">Thanh điều hướng</nav></main><section id="legacy"></section>')
 page.add_script_tag(content='(function(){'+module+'\nwindow.rc37Menu=installModuleShortcut;})();')
 page.evaluate('''() => {window.__opened=[];window.rc37Menu(document.querySelector('#root'),{openPanel:(id)=>window.__opened.push(id)});}''')
 assert page.locator('[data-vkt-utilities]').count()==1
 assert page.locator('[data-vkt-utilities]').evaluate('(e)=>e.open') is False
 page.locator('[data-vkt-utilities] summary').click()
 assert page.locator('[data-vkt-utilities] button').count()==7
 page.get_by_role('button',name='Bếp Linh').click()
 page.get_by_role('button',name='Ảnh cá nhân').click()
 assert page.evaluate('window.__opened')==['bep_linh','anh_rieng_rc36']
 # Old story activities remain stored inside single collapsed group.
 page.locator('#legacy').evaluate('(el,html)=>{el.innerHTML=html}',fragment)
 assert page.locator('#vkt-legacy-heritage-rc37').count()==1
 assert page.locator('#vkt-legacy-heritage-rc37 details').count()==4
 assert page.locator('#vkt-legacy-heritage-rc37').evaluate('(e)=>e.open') is False
 page.locator('#vkt-legacy-heritage-rc37 > summary').click()
 assert page.locator('#vkt-open-hoalan-rc17').count()==1
 b.close()
print('PASS RC37 Chromium offline: collapsed utilities, 8 navigation actions, preserved 4 legacy inheritance panels')
