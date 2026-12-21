"""RC74: làm mờ nền trung tâm mặc định TẮT (máy yếu bị đơ khi mở). Thiết lập cũ blur:true bị bỏ; chỉ giữ khi người chơi tự bật lại.
Chromium + mock, KHÔNG phải game thật."""
from pathlib import Path
exec((Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0])
KEY='vkt-tien-duyen:hub-ui:v1'
def backdrop(page):
    return page.evaluate("()=>{const r=document.getElementById('vkt-tien-duyen-hub-rc39').shadowRoot;const b=r.querySelector('.backdrop');return [b.style.backdropFilter,getComputedStyle(b).backdropFilter]}")
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for stored,expect in ((None,'none'),('{"blur":true,"theme":"paper"}','none'),('{"blur":true,"blurChosen":true}','blur(3px)'),('{"blur":false,"blurChosen":true}','none')):
        page=b.new_page();page.route('http://game.test/**',lambda r:r.fulfill(status=200,body='<html><body></body></html>',headers={'content-type':'text/html'}))
        page.goto('http://game.test/')
        fx=fixture.replace("const storage=new Map();","const storage=new Map(window.__seed||[]);",1)
        assert fx!=fixture
        page.evaluate("([k,v])=>{window.__seed=v?[[k,v]]:[];}",[KEY,stored])
        page.add_script_tag(content=src);page.evaluate(fx);page.evaluate("()=>window.vktTienDuyenHub.open()")
        inline,comp=backdrop(page)
        assert inline==expect and comp==expect,(stored,inline,comp)
        if stored is None:
            page.evaluate("()=>{const r=document.getElementById('vkt-tien-duyen-hub-rc39').shadowRoot;[...r.querySelectorAll('button')].find(x=>(x.title||x.getAttribute('aria-label')||'').startsWith('Bật/tắt làm mờ')).click()}")
            assert backdrop(page)[0]=='blur(3px)'
            saved=page.evaluate("(k)=>JSON.parse(localStorage.getItem(k))",KEY);assert saved['blur'] is True and saved['blurChosen'] is True,saved
        page.close()
    b.close()
print('PASS RC74 làm mờ nền mặc định tắt (mock)')
