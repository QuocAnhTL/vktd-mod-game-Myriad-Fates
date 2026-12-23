"""TD120 · KT: khối Nghị sự nội bộ trong bảng Khai Tông (phe, vụ việc, giá, hạn, lựa chọn của trưởng lão). Chromium + mock."""
from pathlib import Path
exec((Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0])
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for w, h in ((1280, 860), (390, 844)):
        page, errs = setup(browser, w, h)
        page.evaluate("""()=>{state.run={seed:'k',kiep:1,nam:204,banDo:'m',viTri:'p1',noiChon:{p1:{dongPhu:{}}},nhanVat:{ten:'X',canhGioi:3,linhThach:100,tuiDo:{},familiars:[]},npc:{},
          modData:{van_kiep_khai_tong_lap_thanh:{schema:2,sect:{level:1,map:'m',slot:'p1',place:'Núi',origin:'dong_phu',name:'Thanh Vân',kind:'sect',treasury:20,aura:100,food:0,materials:20,morale:50,defense:30,reputation:10,people:12,buildings:{},history:[],year:204,
            council120:{support:{bao_thu:60,khai_phai:40,thuong_dao:50,truyen_thua:50,am_phai:30},matter:{id:'thuong_hoi',since:203,deadline:205},done:{},last:203,auto:0,history:[]}}}}};}""")
        if 'lanh_dia' not in page.evaluate("[...panels.keys()]"): print('SKIP: mock không có lanh_dia'); break
        page.evaluate("()=>{const el=document.createElement('div');el.id='kt';document.body.append(el);panels.get('lanh_dia').mount(el);}")
        page.locator('#kt').get_by_role('button',name='Tông → Thánh địa').click();page.wait_for_timeout(300)
        page.locator('#kt [data-vkt-kt-tab="nghi_su"]').click();page.wait_for_timeout(100)
        box=page.locator('#kt [data-vkt-kt="council"]');assert box.count()==1
        t=box.inner_text();assert 'Bảo Thủ (ổn định) 60' in t and 'Kho hàng sắp cạn' in t and 'Hạn chót: hết năm 205' in t and 'trưởng lão tự chọn: "Thắt lưng buộc bụng"' in t, t
        assert 'Thiếu ngân khố (cần 60, có 20)' in t, t
        assert box.get_by_role('button',name='Mua gấp từ thương hội').is_disabled()
        box.get_by_role('button',name='Thắt lưng buộc bụng').click();page.wait_for_timeout(200)
        acts=[c for c in page.evaluate('calls') if c[0]=='action' and c[2]=='kt120_nghi_su'];assert acts and acts[-1][3]=={'id':'thuong_hoi','choice':'tiet_kiem'}, page.evaluate('calls')[-4:]
        assert not errs, errs
        page.close()
    browser.close()
print('PASS TD120 KT UI (mock)')
