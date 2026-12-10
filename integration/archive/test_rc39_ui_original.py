"""Offline Chromium smoke: RC39 navigation. No live game or writes to save."""
from pathlib import Path
import json, tempfile
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
source=(root/'rc39_hub.js.part').read_text()
mock='''
window.openedPanels=[];window.savedWrites=0;
const storageSet=Storage.prototype.setItem;
Storage.prototype.setItem=function(...xs){window.savedWrites++;return storageSet.apply(this,xs);};
const tt={state(){return {run:{nam:1451,kiep:36,nhanVat:{ten:'Tần Hàn',canhGioi:'Hóa Thần Hậu kỳ',familiars:[{kind:'linh_thu'},{kind:'linh_thu'}]}}};}};
const mod={options:{ta_mach:true,khai_tong:true,am_thuc:true,phi_thang:true},ui:{openPanel(id){window.openedPanels.push(id)},toast(msg){window.errorToast=msg}},log(){}};
installVkt39Hub(tt,mod);
window.vktTienDuyenHub.open();
'''
html='<html lang="vi"><head><meta charset="utf-8"></head><body><button id="before">Before</button><script>'+source+'\n'+mock+'</script></body></html>'
fixture=root/'rc39_preview.html';fixture.write_text(html,encoding='utf-8')
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1280,'height':860},device_scale_factor=1)
    errs=[]
    page.on('pageerror',lambda e:errs.append(str(e)))
    page.set_content(html)
    assert page.locator('#vkt-tien-duyen-hub-rc39').count()==1
    assert page.get_by_text('Đồng hành trên con đường tu tiên').is_visible()
    assert page.get_by_text('Tần Hàn').is_visible()
    assert page.get_by_text('2 / 4').count()==0  # should be 4/4
    assert page.get_by_text('4 / 4').is_visible()
    assert page.evaluate('window.savedWrites')==0
    page.screenshot(path=str(root.parent/'RC39_giao_dien_desktop.png'))
    page.get_by_placeholder('Tìm chức năng…').fill('huyet te')
    assert page.get_by_role('button',name='♜ Đoạt Xá & Huyết Tế').count() == 1
    page.get_by_role('button',name='♜ Đoạt Xá & Huyết Tế').click()
    assert page.get_by_role('heading',name='Đoạt Xá & Huyết Tế').is_visible()
    page.get_by_role('button',name='Mở chức năng →').click()
    assert page.evaluate('window.openedPanels.at(-1)')=='ta_thuat_rc37'
    assert page.locator('#vkt-tien-duyen-hub-rc39').evaluate('(node)=>node.style.display')=='none'
    page.evaluate('window.vktTienDuyenHub.open()')
    page.get_by_role('button',name='Đóng').click()
    assert page.locator('#vkt-tien-duyen-hub-rc39').evaluate('(node)=>node.style.display')=='none'
    page.evaluate("mod.options.ta_mach=false; window.vktTienDuyenHub.open()")
    page.get_by_placeholder('Tìm chức năng…').fill('huyet te')
    page.get_by_role('button',name='♜ Đoạt Xá & Huyết Tế').click()
    page.get_by_role('button',name='Mở cài đặt mod con →').click()
    assert page.evaluate('window.openedPanels.at(-1)')=='mod_phu'
    assert page.evaluate('window.savedWrites')==0
    assert not errs,errs
    mobile=browser.new_page(viewport={'width':390,'height':844},device_scale_factor=1)
    mobile_errors=[];mobile.on('pageerror',lambda e:mobile_errors.append(str(e)))
    mobile.set_content(html)
    assert mobile.get_by_text('Đồng hành trên con đường tu tiên').is_visible()
    mobile.screenshot(path=str(root.parent/'RC39_giao_dien_mobile.png'))
    overflow=mobile.evaluate('''()=>{
       const root=document.querySelector('#vkt-tien-duyen-hub-rc39').shadowRoot;
       const c=root.querySelector('.content');return c.scrollWidth-c.clientWidth;
    }''')
    assert overflow<8,f'Mobile content overflow: {overflow}'
    assert not mobile_errors,mobile_errors
    browser.close()
print('PASS RC39 desktop/mobile Chromium; navigation, no save writes, modal close, inactive module redirects to settings')
