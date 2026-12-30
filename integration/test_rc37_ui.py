"""Offline UI smoke; not a live-game test."""
from pathlib import Path
from playwright.sync_api import sync_playwright
r=Path(__file__).resolve().parent
module=(r/'module_menu.js.part').read_text()
module=module[module.index('  function installModuleShortcut'):module.index('  // game/mod/settings')]
base=(r/'base.js.part').read_text()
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
 # RC102: chủ mod yêu cầu xóa hẳn bốn truyện cũ, không còn nhóm gập nào của chúng.
 for gone in ('vkt-legacy-heritage-rc37','vkt-open-hoalan-rc17','vkt-open-huyenquy-rc18','vkt-open-hoaloan-rc19','vkt-open-thanhloan-rc20'):assert gone not in base,gone
 b.close()
print('PASS RC37 Chromium offline: collapsed utilities, navigation actions, 4 retired story panels gone')
