"""RC107: tranh Bầu bạn trong gói thu về 960×540 vì ô hiện chỉ rộng chừng 270 px.
Kiểm tra UI RC106 bằng Chromium với game giả lập, đọc WebP thật từ ui/."""
from pathlib import Path
here=Path(__file__).resolve().parent
exec((here/'test_tuong_tac_linh_thu_ui.py').read_text(encoding='utf8').split('with sync_playwright() as pw:')[0])
fx=fx.replace("name!=='linh_thu_cham_soc_tri_giac'", "name!=='mong_anh_tri_giac_rc77'").replace("o.buttons[0].text","o.buttons?.[0]?.text||'OK'")
fx=fx.replace('window.state={run:r,meta:{}};',"""
 const data=r.modData[id];
 data.familiarGenders.lan='nu';data.familiarGenders.bang='nam';
 data.beastCompanionRc36={lan:{scope:'UI|1',month:-1,trust:50,history:[]}};
 for(const [k,t] of Object.entries({lan:'hoa_lan_thu',non:'hoa_lan_au_tu',bang:'han_thien_bang',
   chim:'bang_so',chua:'ngoc_tuy_tinh',long:'ly_long',ho:'thien_huyen_ho'})){
   r.nhanVat.familiars.push({kind:'thu',id:k,template:'enemy.'+t,name:k});
 }
 for(const k of ['trung','hon','thi','khoi_loi'])r.nhanVat.familiars.push({kind:k,id:k,template:'enemy.'+k,name:k});
 window.state={run:r,meta:{}};
""")
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    for w,h,lang,text in [(1280,860,'vi','Nàng ôm bạn'),(390,844,'en','She embraces you'),(320,568,'zh','她在草甸上')]:
        page=browser.new_page(viewport={'width':w,'height':h},has_touch=w<600)
        page.set_default_timeout(5000)
        errors=[];seen=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        def route(r):
            url=r.request.url
            goi=url.startswith('https://test.invalid/mods/van_kiep_tien_tai/ui/')  # bìa Kín đáo vẫn nằm trong gói
            if not goi and not url.startswith('https://res.cloudinary.com/y9t6jwmc/image/upload/'):
                return r.abort()
            f=url.split('/')[-1];seen.append(f)
            if f=='bau_ban_thi.webp':return r.fulfill(status=404,body='missing')
            file=here.parent/('ui' if goi else 'docs/anh_goc_cloud')/f
            if not file.is_file():return r.abort()
            return r.fulfill(path=str(file),content_type='image/webp')
        page.route('**/*',route)
        page.set_content(f'<html lang="{lang}"><head><base href="https://test.invalid/"></head><body style="margin:0"></body></html>')
        page.add_script_tag(content=src)
        discreet=lang=='zh'
        page.evaluate(fx if discreet else fx.replace('kin_dao:true','kin_dao:false'));page.wait_for_timeout(350);page.evaluate(native)
        page.evaluate("document.body.click()");page.wait_for_timeout(280)
        assert not any('_thu_xoa_dau' in f or 'bau_ban_' in f for f in seen),seen
        page.locator('#vkt-beast-20-entry').click()
        box=page.locator('#vkt36-beast-compact');select=box.locator('select')
        art=box.locator('#vkt-ban-art');slot=box.locator('#vkt-ban-art-slot')
        dream=box.locator('#vkt77-mong-anh')
        def check(k,f):
            select.select_option(k)
            art.wait_for(state='visible')
            assert art.count()==1 and art.get_attribute('src').endswith('/'+f+'.webp'),(k,art.get_attribute('src'))
            assert art.evaluate('e=>e.naturalWidth===960 && e.naturalHeight===540')
            assert box.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
            assert box.locator('#vkt-ban-long-duyen').is_visible()==(k=='long')
        for k in ['hon','trung','khoi_loi']:
            check(k,'bau_ban_'+k)
            assert dream.is_hidden()
        select.select_option('thi')
        art.wait_for(state='detached')
        assert slot.is_hidden() and slot.evaluate('e=>e.offsetHeight')==0
        assert box.locator('[data-vkt36-beast]').first.is_visible()
        check('long','ly_long_v2_thu_xoa_dau')
        check('lan','hoa_lan_thu_xoa_dau')
        for k in ['non','chim','chua']:
            select.select_option(k)
            assert art.count()==0 and slot.is_hidden()
            if k=='chua':
                assert dream.is_hidden()
            else:
                assert dream.is_visible() and dream.locator('img').is_hidden() and not dream.locator('img').get_attribute('src')
                assert dream.locator('button').count()==0
            check('lan','hoa_lan_thu_xoa_dau')
            assert dream.locator('img').is_visible()
        select.evaluate("""s=>{for(const id of ['ho','chim','khoi_loi','non','bang']){
            s.value=id;s.dispatchEvent(new Event('change',{bubbles:true}))}}""")
        art.wait_for(state='visible')
        assert art.get_attribute('src').endswith('/han_thien_bang_thu_xoa_dau.webp')
        assert dream.locator('img').get_attribute('src').endswith('/han_thien_bang_hoa_hinh_nam.webp')
        assert dream.locator('[data-vkt77-kind=om]').is_disabled()
        check('lan','hoa_lan_thu_xoa_dau')
        dream.locator('[data-vkt77-kind=om]').click()
        modal=page.locator('.result')
        modal.wait_for(state='visible')
        assert text in modal.inner_text(),(lang,modal.inner_text())
        expected='kin_dao_ngang.webp' if discreet else 'hoa_lan_nu_hug.webp'
        assert modal.locator('img').get_attribute('src').endswith('/'+expected)
        page.wait_for_function("document.querySelector('.result img')?.naturalWidth>0")
        if discreet:assert 'hoa_lan_nu_hug.webp' not in seen
        assert dream.locator('[data-vkt77-kind=xoa_dau]').is_disabled()
        assert not errors and not page.evaluate('window.errors'),(errors,page.evaluate('window.errors'))
        page.close()
    browser.close()
print('PASS · VI/EN/ZH · 1280, 390, 320 px · WebP · 404 · đổi nhanh · ấu thú · Ly Long · Ôm')
