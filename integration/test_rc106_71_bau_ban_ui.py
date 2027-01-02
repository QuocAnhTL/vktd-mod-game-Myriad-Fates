"""RC107: tranh Bầu bạn trong gói thu về 960×540 vì ô hiện chỉ rộng chừng 270 px.
Duyệt 100 khuôn qua giao diện Bầu bạn. Chromium ngoại tuyến, dùng ảnh thật và game giả."""
from pathlib import Path
here=Path(__file__).resolve().parent
exec((here/'test_tuong_tac_linh_thu_ui.py').read_text(encoding='utf-8').split('with sync_playwright() as pw:')[0])
cases=json.loads((here/'test_rc106_mau_ngu_linh.json').read_text(encoding='utf-8'))
# Dùng cùng tên và ID. Mỗi lần giả lập thay khuôn, kể cả các nhánh xuất phát từ cùng một trứng.
fx=fx.replace("window.state={run:r,meta:{}};", """
 r.nhanVat.familiars=[{id:'pet',template:'enemy.moc_hau_khoi',kind:'khoi_loi',name:'Bạn đồng hành'}];
 window.state={run:r,meta:{}};
""")
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    for w,h,lang in [(390,844,'vi'),(1280,860,'en')]:
        page=browser.new_page(viewport={'width':w,'height':h},has_touch=w<600)
        page.set_default_timeout(7000)
        seen=[];errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        def load(r):
            if not r.request.url.startswith('https://res.cloudinary.com/y9t6jwmc/image/upload/'):return r.abort()
            f=r.request.url.rsplit('/',1)[-1]
            seen.append(f)
            path=here.parent/'docs/anh_goc_cloud'/f
            if not path.exists():return r.abort()
            return r.fulfill(path=str(path),content_type='image/webp')
        page.route('**/*',load)
        page.set_content(f'<html lang="{lang}"><head><base href="https://test.invalid/"></head><body style="margin:0"></body></html>')
        page.add_script_tag(content=src);page.evaluate(fx);page.wait_for_timeout(360)
        page.evaluate(native);page.evaluate('document.body.click()');page.wait_for_timeout(300)
        files={r[2] for r in cases if r[2]}
        assert not files.intersection(seen),seen
        page.locator('#vkt-beast-20-entry').click()
        box=page.locator('#vkt36-beast-compact');art=box.locator('#vkt-ban-art')
        art.wait_for(state='visible')
        assert art.get_attribute('src').endswith('/bau_ban_moc_hau_khoi.webp')
        assert len(files.intersection(seen))==1
        snap=page.evaluate('JSON.stringify(state.run.modData)')
        for template,kind,file,flag in cases:
            page.evaluate("""([template,kind])=>{
              const prev=window.state;window.state=structuredClone(prev);
              Object.assign(state.run.nhanVat.familiars[0],{template,kind});
              for(const f of [...listeners])f(state,prev);
              document.querySelector('#vkt36-beast-compact select').dispatchEvent(new Event('change',{bubbles:true}));
            }""",[template,kind])
            if not file:
                assert flag=='au'
                art.wait_for(state='detached')
                assert box.locator('#vkt-ban-art-slot').is_hidden()
                continue
            art.wait_for(state='visible')
            assert art.count()==1 and art.get_attribute('src').endswith('/'+file),(template,art.get_attribute('src'))
            assert art.evaluate('el=>el.naturalWidth===960&&el.naturalHeight===540')
            assert box.evaluate('el=>el.scrollWidth<=el.clientWidth+1')
            if flag=='moi' and kind!='thu':assert box.locator('#vkt77-mong-anh').is_hidden()
        assert len(files.intersection(seen))==83
        assert snap==page.evaluate('JSON.stringify(state.run.modData)')
        assert not errors,errors
        page.close()
        print('PASS',w,lang,'83 tranh, 17 ấu thú, giữ ID, đổi khuôn, không ghi save')
    browser.close()
