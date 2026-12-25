"""RC51: phần Tri giác Ly Long trong hộp Tương tác Ngự thú (Chromium + mock game, KHÔNG phải game thật)."""
from pathlib import Path
import re
exec((Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0])
src50=(Path(__file__).resolve().parent/'test_rc50_ui.py').read_text()
FAM=re.search(r"FAM = r'''(.*?)'''",src50,re.S).group(1)
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for w, h in ((1280, 860), (390, 844)):
        page, errs = setup(browser, w, h)
        page.evaluate("""()=>{tt.core['familiar/pet']={currentMonth:y=>y*12};
          state.run={seed:'s',kiep:1,nam:70,nhanVat:{ten:'Tần Hàn',canhGioi:2,tuoi:60,linhThach:10,tuiDo:{},familiars:[{id:'L1',kind:'thu',template:'enemy.ly_long',name:'Ly Long'},{id:'S1',kind:'thu',template:'enemy.soi',name:'Sói'}]},npc:{},
          modData:{van_kiep_tien_tai:{beastTrustV1:{L1:{scope:'s|1',template:'enemy.ly_long',trust:55}}}}};}""")
        scope = page.evaluate("1")
        page.evaluate(FAM); page.evaluate("document.getElementById('outside').click()"); page.wait_for_timeout(250)
        # đặt đúng scope theo cách mod tính
        page.locator('#vkt-native-familiar-bridge button').nth(1).click(); page.wait_for_timeout(200)
        box = page.locator('#vkt36-beast-compact'); assert box.is_visible()
        tg = page.locator('#vkt51-ly-long-tri-giac')
        st = tg.inner_text()
        if 'Tín Nhiệm Tâm Giao 0/100' in st:  # scope mock khác: sửa theo scope thật rồi làm mới
            real = page.evaluate("Object.keys(state.run.modData.van_kiep_tien_tai)")
            raise SystemExit('scope mismatch '+st+str(real))
        assert tg.is_visible() and 'Tín Nhiệm Tâm Giao 55/100' in st, st
        assert tg.get_by_role('button', name='Gối đùi · cần 70').is_disabled()
        assert tg.get_by_role('button', name='Ôm', exact=True).is_enabled()
        tg.get_by_role('button', name='Ôm', exact=True).click(); page.wait_for_timeout(200)
        calls = page.evaluate('calls')
        acts = [c for c in calls if c[0]=='action']
        assert acts[-1][2]=='ly_long_tri_giac_rc51' and acts[-1][3]['kind']=='om', acts
        assert ['modal','Ly Long · Ôm'] in calls, calls
        # Ảnh ngoài mạng có thể lỗi và tự gỡ bất cứ lúc nào, nên đọc một lượt trong trang.
        srcs = page.evaluate("[...document.querySelectorAll('img')].filter(x=>x.alt==='Ly Long · Ôm').map(x=>x.getAttribute('src')||'')")
        assert all('ly_long_nu_hug.webp' in s for s in srcs), srcs
        # chọn Sói: ẩn phần Tri giác
        box.locator('select').select_option('S1'); page.wait_for_timeout(100)
        assert not tg.is_visible()
        b = box.bounding_box(); assert b['x']>=-1 and b['x']+b['width']<=w+1, b
        page.screenshot(path=f'/home/claude/work_tmp/shots48/rc51_tri_giac_{w}.png')
        assert not errs, errs
        page.close()
    browser.close()
print('PASS RC51 UI (mock)')
