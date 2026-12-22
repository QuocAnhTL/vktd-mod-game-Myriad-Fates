"""TD120 · DH: giao diện Đại hôn (cầu hôn, chuẩn bị, kiểu Biển hoa, tân hôn, danh sách mốc chờ). Chromium + mock, KHÔNG phải game thật."""
from pathlib import Path
exec((Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0])
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for w, h in ((1280, 860), (390, 844)):
        page, errs = setup(browser, w, h)
        page.evaluate("""()=>{tt.core['familiar/pet']={currentMonth:y=>Math.floor(y*12)};
          state.run={seed:'s',kiep:1,nam:250.2,nhanVat:{ten:'Tần',canhGioi:2,tuoi:60,linhThach:10,tuiDo:{},familiars:[]},
          npc:{a:{ten:'Lâm Uyển',song:true,gioiTinh:'nu',danhPhan:'dao_lu',namSinh:40},b:{ten:'Bạch Vân',song:true,gioiTinh:'nam',danhPhan:'dao_lu',namSinh:40},
               c:{ten:'Chu Tước',song:true,gioiTinh:'nu',danhPhan:'dao_lu',namSinh:40}},
          modData:{van_kiep_tien_tai:{tienDuyenLeHoiV1:{scope:'s|1',fest:{},wed:{a:{year:100,style:'chanh_dao'}},
            dh:{b:{prop:{y:249,ok:true},prep:{y:249,venue:'bien_hoa'},honey:null,ms:{}}},past:{year:-99999,seen:{}},log:[]}}}};}""")
        page.evaluate("()=>{const el=document.createElement('div');el.id='lh';document.body.append(el);panels.get('le_hoi_rc77').mount(el);}")
        a=page.locator('#lh [data-vkt-dh="a"]');t=a.inner_text()
        assert 'Có 2 mốc kỷ niệm đang chờ' in t and a.get_by_role('button',name='Xem kỷ niệm 10 năm').count()==1 and a.get_by_role('button',name='Xem kỷ niệm 100 năm').count()==1, t
        assert a.get_by_role('button',name='Du ngoạn tân hôn').count()==0,'quá 3 năm sau cưới'
        a.get_by_role('button',name='Xem kỷ niệm 100 năm').click();page.wait_for_timeout(200)
        acts=[c for c in page.evaluate('calls') if c[0]=='action' and c[2]=='dai_hon_td120'];assert acts[-1][3]=={'npcId':'a','step':'moc','m':100}, acts
        b=page.locator('#lh [data-vkt-dh="b"]');t=b.inner_text();assert 'Đã nhận lời cầu hôn' in t, t
        opts=page.evaluate("[...document.querySelector('#lh select[data-vkt-wed-style=\"b\"]').options].map(o=>o.value)");assert opts==['bien_hoa','chanh_dao','ma_mon'], opts
        assert page.evaluate("document.querySelector('#lh select[data-vkt-wed-style=\"b\"]').value")=='bien_hoa'
        b.get_by_role('button',name='Cử hành Đại hôn').click();b.get_by_role('button',name='Xác nhận cử hành').click();page.wait_for_timeout(200)
        acts=[c for c in page.evaluate('calls') if c[0]=='action' and c[2]=='dai_hon_rc77'];assert acts[-1][3]=={'npcId':'b','style':'bien_hoa','confirmed':True}, acts
        c=page.locator('#lh [data-vkt-dh="c"]');c.get_by_role('button',name='Cầu hôn').click();page.wait_for_timeout(200)
        acts=[x for x in page.evaluate('calls') if x[0]=='action' and x[2]=='dai_hon_td120'];assert acts[-1][3]=={'npcId':'c','step':'cau_hon'}, acts
        opts=page.evaluate("[...document.querySelector('#lh select[data-vkt-wed-style=\"c\"]').options].map(o=>o.value)");assert opts==['chanh_dao','ma_mon'],'chưa chuẩn bị: chỉ kiểu cũ'
        assert not errs, errs
        page.close()
    browser.close()
print('PASS TD120 DH UI (mock)')
