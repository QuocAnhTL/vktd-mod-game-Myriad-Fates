"""RC52: menu gắn cạnh (máy tính) + Tâm sự Ly Long trong hộp Ngự thú. Chromium + mock game, KHÔNG phải game thật."""
from pathlib import Path
import re
exec((Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0])
FAM=re.search(r"FAM = r'''(.*?)'''",(Path(__file__).resolve().parent/'test_rc50_ui.py').read_text(),re.S).group(1)
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    # 1) Gắn cạnh
    page, errs = setup(browser, 1440, 900)
    page.get_by_role('button', name='Mở Trung tâm Tiên Duyên', exact=True).click()
    info = page.evaluate("""()=>{const r=document.getElementById('vkt-tien-duyen-hub-rc39').shadowRoot;
      const b=[...r.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')==='Gắn cạnh phải (máy tính)');b.click();
      const w=r.querySelector('.window'),bd=r.querySelector('.backdrop'),box=w.getBoundingClientRect();
      return {docked:w.classList.contains('docked'),right:Math.round(box.right),left:Math.round(box.left),h:Math.round(box.height),bd:bd.hidden,pressed:b.getAttribute('aria-pressed')}}""")
    assert info['docked'] and info['bd'] and info['pressed']=='true' and abs(info['right']-1440)<=2 and info['left']>=700 and info['h']>=880, info
    hit = page.evaluate("document.elementFromPoint(200,450)?.id||document.elementFromPoint(200,450)?.tagName")
    assert hit != 'vkt-tien-duyen-hub-rc39', hit
    page.screenshot(path='/tmp/claude-0/s/982209733680/scratchpad/shots48/rc52_dock_1440.png')
    page.set_viewport_size({'width':900,'height':800}); page.wait_for_timeout(150)
    small_ = page.evaluate("""()=>{const r=document.getElementById('vkt-tien-duyen-hub-rc39').shadowRoot;return {docked:r.querySelector('.window').classList.contains('docked'),bd:r.querySelector('.backdrop').hidden}}""")
    assert not small_['docked'] and not small_['bd'], small_
    page.reload(); page.wait_for_timeout(300)
    assert not errs, errs
    page.close()
    # 2) Tâm sự Ly Long
    for w, h in ((1280, 860), (390, 844)):
        page, errs = setup(browser, w, h)
        page.evaluate("""()=>{tt.core['familiar/pet']={currentMonth:y=>y*12};
          state.run={seed:'s',kiep:1,nam:70,nhanVat:{ten:'Tần Hàn',canhGioi:2,tuoi:60,linhThach:10,tuiDo:{},familiars:[{id:'L1',kind:'thu',template:'enemy.ly_long',name:'Ly Long'}]},npc:{},
          modData:{van_kiep_tien_tai:{beastTrustV1:{L1:{scope:'s|1',template:'enemy.ly_long',trust:20}}}}};}""")
        page.evaluate(FAM); page.evaluate("document.getElementById('outside').click()"); page.wait_for_timeout(250)
        page.locator('#vkt-native-familiar-bridge button').nth(1).click(); page.wait_for_timeout(200)
        talk = page.locator('#vkt52-ly-long-tam-su')
        assert talk.is_visible() and 'Tâm sự · Ly Long' in talk.inner_text(), talk.inner_text()
        btns = talk.locator('button'); assert btns.count()==3
        btns.first.click(); page.wait_for_timeout(200)
        acts=[c for c in page.evaluate('calls') if c[0]=='action']
        assert acts[-1][2]=='ly_long_tam_su_rc52' and acts[-1][3]['topic'] and acts[-1][3]['choice'], acts
        box = page.locator('#vkt36-beast-compact').bounding_box(); assert box['x']>=-1 and box['x']+box['width']<=w+1, box
        page.screenshot(path=f'/tmp/claude-0/s/982209733680/scratchpad/shots48/rc52_tam_su_{w}.png')
        assert not errs, errs
        page.close()
    browser.close()
print('PASS RC52 UI (mock)')
