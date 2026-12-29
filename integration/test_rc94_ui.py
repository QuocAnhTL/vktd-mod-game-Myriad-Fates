"""RC94: nút Tẩy Huyết hiện và bảng nằm gọn trong màn, cả điện thoại lẫn máy tính. Chromium + mock game, KHÔNG phải game thật."""
from pathlib import Path
src=(Path(__file__).resolve().parent/'test_rc50_ui.py').read_text(encoding='utf-8')
exec(src.split("P='item.van_kiep_tien_tai_dp_'")[0])
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in ((1280,860),(390,844),(360,640)):
        page,errs=setup(browser,w,h)
        page.evaluate("""()=>{state.run={seed:'s',kiep:1,nam:70,npc:{},modData:{},nhanVat:{ten:'A',canhGioi:4,tuoi:60,linhThach:5,tuiDo:{'item.van_kiep_tien_tai_tay_huyet_dan':2},
          familiars:[{id:'f1',kind:'linh_thu',template:'enemy.cuu_vi_thien_ho',name:'Hồ',realm:4,stage:0,aptitude:4,bond:90}]}}}""")
        page.evaluate(FAM);page.evaluate("document.getElementById('outside').click()");page.wait_for_timeout(700)
        b=page.locator('#vkt-tay-huyet-duong-entry');assert b.is_visible(),w
        r=b.bounding_box();assert r['x']>=0 and r['x']+r['width']<=w and r['y']+r['height']<=h,(w,r)
        if w<700: assert b.inner_text().strip()=='🩸' and r['width']<=42
        b.click();page.wait_for_timeout(400)
        box=page.locator('#vkt-tay-huyet-duong-box');q=box.bounding_box()
        assert q['x']>=0 and q['x']+q['width']<=w+0.5 and q['y']+q['height']<=h+0.5,(w,q)
        assert box.get_by_role('button',name='Dùng 1 Tẩy Huyết Đan').is_enabled()
        page.screenshot(path=f'/home/claude/work_tmp/shots48/rc94_tay_huyet_{w}.png')
        assert not errs,errs
    browser.close()
print('PASS RC94 UI')
