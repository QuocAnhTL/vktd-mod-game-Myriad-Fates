"""RC97: thẻ "Góp ý cho mod" ở Tổng quan. Đúng link trả lời (không lộ link sửa), nằm gọn trong màn. Chromium + mock, KHÔNG phải game thật."""
from pathlib import Path
exec((Path(__file__).resolve().parent/'test_rc40_ui.py').read_text(encoding='utf-8').split('with sync_playwright() as p:')[0])
URL='https://docs.google.com/forms/d/e/1FAIpQLSd-sry_WsGr9cqPSEqAz6pNfi1bysywGefdObmW78_8jXuYMQ/viewform'
assert '1ofagZQGO' not in src,'lộ mã sửa của biểu mẫu'
import sys
out=Path(sys.argv[1]) if len(sys.argv)>1 else None
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in ((1280,860),(390,844),(360,640)):
        page=b.new_page(viewport={'width':w,'height':h});errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
        page.route('http://game.test/**',lambda r:r.fulfill(status=200,body='<html><body></body></html>',headers={'content-type':'text/html'}))
        page.goto('http://game.test/');page.add_script_tag(content=src);page.evaluate(fixture);page.evaluate("()=>window.vktTienDuyenHub.open()")
        a=page.locator('.survey a.large-action');a.scroll_into_view_if_needed()
        assert a.get_attribute('href')==URL and a.get_attribute('target')=='_blank' and a.get_attribute('rel')=='noopener noreferrer'
        c=page.locator('.survey button');assert c.inner_text().strip()=='Sao chép link'
        for q in (a.bounding_box(),c.bounding_box()): assert q['x']>=0 and q['x']+q['width']<=w and q['height']>=36,(w,q)
        # Không có quyền clipboard thì đi đường dự phòng, vẫn chép đúng link.
        page.evaluate("()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('chặn'))}});window.__c='';document.execCommand=()=>{window.__c=document.activeElement?.value||[...document.querySelectorAll('textarea')].at(-1)?.value;return true;};}")
        c.click();page.wait_for_timeout(150);assert page.evaluate('window.__c')==URL
        if out: page.screenshot(path=str(out/f'rc97_{w}.png'))
        assert not errs,errs
        page.close()
    b.close()
print('PASS RC97 phiếu khảo sát (mock)')
