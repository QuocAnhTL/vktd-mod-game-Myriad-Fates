"""Offline Chromium test: actual packaged ready/mount callbacks with mocked game UI/state.
Does not test the live game, native save validation, or other mods loaded concurrently.
"""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
r=Path(__file__).resolve().parent
src=(r.parent/'main.js').read_text()
fixture=r'''()=>{
 window.logs=[];window.panels=new Map();window.listeners=new Set();window.calls=[];window.prefWrites=[];
 const storage=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>storage.get(k)??null,setItem(k,v){prefWrites.push(k);storage.set(k,v)},removeItem:k=>storage.delete(k)}});
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const kit=new Proxy({button(o){const b=el('button',o.text),x=el('span');x.className='mod-kit mod-kit-button';b.disabled=!!o.disabled;b.onclick=o.onClick;setTimeout(()=>x.append(b),0);return x;/* game thật: vỏ <span>, nút vẽ trễ một nhịp */},section(o){return el('h3',o.title)},row(o){const d=el('div'),a=el('span',o.label),b=el('b',o.value);d.className='mod-kit mod-kit-row';a.className='hud-phu';setTimeout(()=>d.append(a,b),0);return d;},modal(o){calls.push(['modal',o.title]);let e=el('div');document.body.append(e);o.mount?.(e);return {close(){e.remove()}};}},{get(t,k){return t[k]||((o={})=>el('div',o.text||o.title));}});
 const ui={kit,toast(t){calls.push(['toast',t]);},confirm(){return Promise.resolve(true)},gamePanel(){calls.push(['native'])}};
 window.state={run:null};window.tt={on(){return()=>{}},state:()=>state,subscribe(f){listeners.add(f);return()=>listeners.delete(f)},ui,core:{'kernel/realms':{tenCanhGioi:()=> 'Hóa Thần Hậu kỳ'}},content:{items:new Map(),enemies:new Map(),npc:new Map()},game:{modAction(...args){calls.push(['action',...args]);return {ok:true}}},hud:{getState:()=>({}),subscribe(){return()=>{}}},mods:[]};
 window.mod={options:{},ui:{...ui,addPanel(d){panels.set(d.id,d)},addSlot(){},addDock(){return {setValue(){}}},openPanel(id){calls.push(['panel',id])}},log(...x){logs.push(x.map(String).join(' '))}};
 tuTienMods[0].ready(tt,mod);window.baseListeners=listeners.size;
}'''

def setup(browser,width,height):
    page=browser.new_page(viewport={'width':width,'height':height},device_scale_factor=1)
    page.set_default_timeout(4000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content('<html><head><meta charset="utf-8"></head><body style="background:#e3ddcb"><button id="outside">Game</button></body></html>')
    page.add_script_tag(content=src);page.evaluate(fixture)
    return page,errors

def nav(page,name):
    page.locator('.nav-btn').filter(has_text=name).first.click()

def check_bounds(page):
    bounds=page.locator('.window').bounding_box();v=page.viewport_size
    assert bounds and bounds['x']>=-1 and bounds['y']>=-1 and bounds['x']+bounds['width']<=v['width']+1 and bounds['y']+bounds['height']<=v['height']+1,(bounds,v)
    assert page.locator('.content').evaluate('(e)=>e.scrollWidth-e.clientWidth')<=4
    body=page.locator('.content').bounding_box();assert body['x']>=bounds['x']-1 and body['x']+body['width']<=bounds['x']+bounds['width']+1,(body,bounds)

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    page,errs=setup(browser,1280,860)
    _n=len(page.evaluate("[...panels.keys()]"));assert _n==19,_n  # RC104 thêm tu_lam_mod · thêm goi_y_cong_phap · TD120 thêm td120_home · RC77 thêm le_hoi_rc77 · RC76 thêm benh_kieu_rc76 · RC72 thêm khoi_phuc_rc72 · 8 gốc + cap_nhat_rc45 + dien_nghi_su_rc46 + ban_dich_rc48 + tang_phuong_rc50 (RC49 gỡ tien_lo)
    page.get_by_role('button',name='Mở Trung tâm Tiên Duyên',exact=True).click()
    assert page.get_by_text('HÀNH TRÌNH CỦA BẠN').is_visible() and page.get_by_text('Mở nhanh',exact=True).is_visible()  # RC53: trang chủ mới
    for name in ['Tiên Tài · Tất cả','Đạo Lữ & Nhân Mạch','Gia thất & Gia phả','Ngự Thú & Họa Quyển','Ảnh tùy chỉnh','Gợi ý công pháp','Ẩm Thực · Ngự Trù','Khai Tông · Lãnh địa','Thương Phường','Tà Mạch','Đoạt Xá & Huyết Tế','Vật phẩm & tiện ích','Bật / tắt mod con']:
        nav(page,name);assert page.locator('.embedded').count()==1,name
        assert page.locator('.embedded').inner_text().strip(),name
        assert page.evaluate('listeners.size-baseListeners') in (0,1),name
    assert not any('Mount ' in log for log in page.evaluate('logs'))
    assert not page.evaluate('calls.some(c=>c[0]==="action")')
    assert set(page.evaluate('prefWrites'))<={'vkt-tien-duyen:hub-ui:v1','vkt-tien-duyen:polls:v1'}  # RC49: chỉ ghi mục đang xem vào khóa UI
    # Select exact core sub-tab, not a link to a second window.
    nav(page,'Đạo Lữ & Nhân Mạch');assert page.locator('[data-vkt-ui-tab=nhan]').get_attribute('aria-selected')=='true'
    assert page.locator('#vkt-npc-search').is_visible()
    nav(page,'Gia thất & Gia phả');assert page.locator('#vkt-family-fold').evaluate('(e)=>e.open')
    nav(page,'Ngự Thú & Họa Quyển');assert page.locator('#vkt-pet-results').is_visible()
    page.get_by_placeholder('Tìm chức năng…').fill('huyet te');page.get_by_placeholder('Tìm chức năng…').press('Enter')
    assert page.get_by_role('heading',name='Đoạt Xá & Huyết Tế').is_visible()
    page.get_by_role('button',name='Mở bảng gốc ↗').click();assert page.evaluate('calls.at(-1)')==['panel','ta_thuat_rc37'];assert not page.locator('.window').is_visible()
    assert page.evaluate('listeners.size')==page.evaluate('baseListeners')
    page.keyboard.press('Alt+Shift+T');assert page.locator('.window').is_visible()
    page.get_by_placeholder('Tìm chức năng…').fill('');nav(page,'Tổng quan')
    # Simulated active run: overview and actual Bếp Linh with recipes.
    page.evaluate("state.run={seed:99,kiep:36,nam:1451,nhanVat:{ten:'Tần Hàn',canhGioi:5,tieuCanhGioi:2,tuoi:463,linhThach:24298,tuVi:5348,tuiDo:{},familiars:[]},npc:{},modData:{}}")
    page.get_by_role('button',name='Làm mới',exact=True).click();assert page.get_by_text('Tần Hàn',exact=True).is_visible();check_bounds(page)
    page.screenshot(path=str(r.parent/'RC40_giao_dien_desktop.png'))
    nav(page,'Ẩm Thực · Ngự Trù');assert page.locator('.nt-head').get_by_text('kinh nghiệm').is_visible();assert page.get_by_text('Số mẻ',exact=True).is_visible()
    page.screenshot(path=str(r.parent/'RC40_giao_dien_bep.png'))
    # UI-only preferences. Test scale clamps and theme on a real viewport.
    page.get_by_role('button',name='Chủ đề và cỡ giao diện').click();page.get_by_role('combobox',name='Chủ đề giao diện').select_option('night');assert page.locator('.window').get_attribute('data-theme')=='night'
    for scale in [50,200,125]:
        page.get_by_role('slider',name='Cỡ giao diện').evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("change",{bubbles:true}));}',scale);check_bounds(page)
    page.get_by_role('combobox',name='Vị trí nút nổi').select_option('left');assert page.locator('.launcher').evaluate('(e)=>e.style.left')=='16px'
    page.get_by_role('button',name='Cỡ 100%').click();page.get_by_role('button',name='Bật/tắt làm mờ nền').click();assert page.locator('.backdrop').evaluate('(e)=>e.style.backdropFilter')=='blur(3px)'  # RC74: mặc định tắt, bấm thì bật
    page.get_by_role('button',name='Phóng rộng cửa sổ').click();check_bounds(page)
    page.screenshot(path=str(r.parent/'RC40_giao_dien_tuy_chinh.png'))
    assert {'vkt-tien-duyen:hub-ui:v1'} <= set(page.evaluate('prefWrites')) <= {'vkt-tien-duyen:hub-ui:v1','vkt-tien-duyen:polls:v1'}
    page.keyboard.press('Escape');assert not page.locator('.settings').is_visible();assert page.locator('.window').is_visible()
    page.keyboard.press('Escape');assert not page.locator('.window').is_visible();assert page.evaluate('listeners.size')==page.evaluate('baseListeners')
    # Reinstall hub alone from source; stored appearance survives, listeners not duplicated.
    hub='const vkt99Text=(s)=>s;'+(r/'polls.js.part').read_text()+'\n'+(r/'tu_lam_mod.js.part').read_text()+'\n'+(r/'rc39_hub.js.part').read_text();page.add_script_tag(content=hub+'\ninstallVkt39Hub(tt,mod,panels);');page.evaluate('vktTienDuyenHub.open()');assert page.locator('.window').get_attribute('data-theme')=='night'
    page.evaluate('mod.options.ta_mach=false');nav(page,'Đoạt Xá & Huyết Tế');assert page.get_by_text('Mod con này đang tắt.',exact=False).is_visible();assert page.locator('.embedded').count()==0
    page.get_by_role('button',name='Mở cài đặt mod con →').click();assert page.get_by_role('heading',name='Bật / tắt mod con').is_visible()
    # Check the adapter's native confirmation: hide hub without dropping subscriptions, then restore.
    compose=(r/'compose.js.part').read_text();a=compose.index('  function vkt40UiAdapter(');z=compose.index('  function start(',a)
    page.add_script_tag(content=compose[a:z]+'''
window.testAdapter=vkt40UiAdapter({confirm(){return new Promise(resolve=>window.resolveConfirm=resolve);},kit:{modal(){window.modalOpened=true;return {};}}});''')
    page.evaluate('window.testConfirm=testAdapter.confirm({title:"test"}) && true');assert not page.locator('.window').is_visible()
    page.evaluate('resolveConfirm(true)');page.wait_for_function('vktTienDuyenHub.active()');assert page.locator('.window').is_visible()
    page.evaluate('testAdapter.kit.modal({})');assert page.evaluate('window.modalOpened')  # RC84: trung tâm chỉ lùi khi game thật sự mở hộp thoại (test_rc84_ui.py)
    assert not errs,errs
    mobile,merrs=setup(browser,390,844);mobile.get_by_role('button',name='Mở Trung tâm Tiên Duyên',exact=True).click();check_bounds(mobile)
    mobile.screenshot(path=str(r.parent/'RC40_giao_dien_mobile.png'))
    mobile.get_by_role('button',name='Chủ đề và cỡ giao diện').click();mobile.get_by_role('slider',name='Cỡ giao diện').evaluate('(e)=>{e.value=200;e.dispatchEvent(new Event("change",{bubbles:true}));}');check_bounds(mobile)
    assert 'thực tế' in mobile.locator('.settings').inner_text();mobile.get_by_role('button',name='Đặt lại giao diện').click();mobile.keyboard.press('Escape');nav(mobile,'Gia thất & Gia phả');check_bounds(mobile);assert not merrs,merrs
    browser.close()
print('PASS RC40: actual full ready, 18 panels including polls and the technique guide, lifecycle cleanup, direct tab selection, native fallback, active mock kitchen, UI preferences, search, hotkey, mobile scale clamp, no automatic game actions.')
