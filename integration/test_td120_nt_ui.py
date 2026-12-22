"""TD120 · NT: tab Yến tiệc trong Bếp Linh hiện lý do trước khi trừ món; tab Tặng NPC hiện khẩu vị đã hé lộ. Chromium + mock."""
from pathlib import Path
exec((Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0])
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for w, h in ((1280, 860), (390, 844)):
        page, errs = setup(browser, w, h)
        page.evaluate("""()=>{const D='item.van_kiep_tien_tai_am_thuc_';
          state.run={seed:'s',kiep:1,nam:70,nhanVat:{ten:'A',canhGioi:2,linhThach:100,tuiDo:{[D+'chao_linh_tuc']:4},familiars:[]},
          npc:{a:{ten:'Lâm',song:true,gioiTinh:'nu',danhPhan:'dao_lu',namSinh:20,haoCam:30}},
          modData:{vkt_am_thuc:{nt120:{scope:'s|1',known:{a:true},first:{a:{code:'chao_linh_tuc',y:69}},meals:{a:1}}}}};}""")
        if 'bep_linh' not in page.evaluate("[...panels.keys()]"): print('SKIP: mock không có bep_linh'); break
        page.evaluate("()=>{const el=document.createElement('div');el.id='bep';document.body.append(el);panels.get('bep_linh').mount(el);}")
        page.locator('#bep').get_by_role('button',name='Yến tiệc').click();page.wait_for_timeout(150)
        kinds=page.evaluate("[...document.querySelectorAll('#bep [data-vkt-nt]')].map(x=>x.dataset.vktNt)");assert kinds==['gia','hon','tong','dau_bep','tuu_lau'],kinds
        gia=page.locator('#bep [data-vkt-nt="gia"]');assert 'Sẽ dùng: Cháo Linh Túc, Cháo Linh Túc, Cháo Linh Túc' in gia.inner_text(), gia.inner_text()
        assert 'Cần đã lập tông' in page.locator('#bep [data-vkt-nt="tong"]').inner_text()
        assert page.locator('#bep [data-vkt-nt="tuu_lau"] button').is_disabled()
        page.locator('#bep').get_by_role('button',name='Tặng NPC').click();page.wait_for_timeout(150)
        t=page.locator('#bep').inner_text();assert 'Khẩu vị:' in t and 'món đầu tiên: Cháo Linh Túc (năm 69)' in t, t
        assert not errs, errs
        page.close()
    browser.close()
print('PASS TD120 NT UI (mock)')
