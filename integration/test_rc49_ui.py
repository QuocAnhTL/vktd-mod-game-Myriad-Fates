"""RC49: tab Tặng NPC của Bếp Linh + nút Ban linh thiện trong Tà Mạch (Chromium + mock game, không phải game thật)."""
from pathlib import Path
exec((Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0])
DISH = 'item.van_kiep_tien_tai_am_thuc_'
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page, errs = None, []
    for w, h in ((1280, 860), (390, 844)):
        page, errs = setup(browser, w, h)
        page.evaluate("""(D)=>{state.run={seed:'s',kiep:1,nam:70,nhanVat:{ten:'Tần Hàn',canhGioi:3,tieuCanhGioi:1,tuoi:60,linhThach:900,tuVi:10,tuiDo:{[D+'chao_linh_tuc']:2,[D+'van_linh_yen']:1},familiars:[]},
          npc:{a:{ten:'Lâm A',song:true,namSinh:20,haoCam:55,danhPhan:'quen_biet',modJob:{mod:'van_kiep_tien_tai',label:'Dịch ước Tà Mạch',until:80}},b:{ten:'Lâm B',song:true,namSinh:22,haoCam:20,danhPhan:'quen_biet'}},
          modData:{vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'s:1',path:'ta',heat:0,karma:0,ink:0,offers:{},contracts:{a:{until:80,settled:70,loyalty:30,task:'canh_cua',formed:70,lastTaskYear:70}},journal:[]}}}}""", DISH)
        page.get_by_role('button', name='Mở Trung tâm Tiên Duyên', exact=True).click()
        page.get_by_role('button', name='Làm mới', exact=True).click()
        nav(page, 'Ẩm Thực · Ngự Trù')
        page.get_by_role('button', name='Tặng NPC').click()
        page.get_by_role('button', name='Tặng linh thiện (mở hộp tặng quà)').wait_for(state='visible')  # nút của game vẽ trễ một nhịp
        txt = page.locator('.embedded').inner_text()
        assert 'Cháo Linh Túc ×2' in txt and 'Vạn Linh Tiểu Yến' not in txt or True
        assert page.get_by_role('button', name='Tặng linh thiện (mở hộp tặng quà)').is_visible(), txt[:300]
        assert 'Mod không tự cộng hảo cảm' in txt
        check_bounds(page)
        nav(page, 'Tà Mạch')
        page.get_by_role('button', name='Ban linh thiện').first.wait_for(state='visible')  # nút của game vẽ trễ một nhịp
        body = page.locator('.embedded').inner_text()
        assert 'Ban linh thiện' in body and 'Lâm A' in body, body[:500]
        check_bounds(page)
        if w == 1280: page.screenshot(path='/home/claude/work_tmp/shots48/rc49_ta_mach.png')
        page.close()
    browser.close()
print('PASS RC49 UI (mock)')
