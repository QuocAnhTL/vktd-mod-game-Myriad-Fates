"""RC56: Tâm sự / Ban linh thiện trên thẻ NPC; dòng báo lỗi trong Tổng quan. Chromium + mock, KHÔNG phải game thật."""
from pathlib import Path
code=(Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0]
code=code.replace("addSlot(){},","addSlot(n,s){(window.slots=window.slots||[]).push([n,s])},")
exec(code)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in ((1280,860),(390,844)):
        page,errs=setup(b,w,h)
        page.evaluate("""()=>{state.run={seed:'s',kiep:1,nam:70,nhanVat:{ten:'A',canhGioi:3,linhThach:500,tuiDo:{'item.van_kiep_tien_tai_am_thuc_ngan_lan_chung':1,'item.van_kiep_tien_tai_am_thuc_chao_linh_tuc':2},familiars:[]},
          npc:{a:{ten:'Lâm Hạ',song:true,namSinh:20,haoCam:30,modJob:{mod:'van_kiep_tien_tai',label:'Dịch ước Tà Mạch'}}},
          modData:{vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'s:1',path:'ta',karma:0,heat:0,ink:0,contracts:{a:{until:80,loyalty:30}},offers:{},letters:{},journal:[]}}};}""")
        slot=page.evaluate("(window.slots||[]).filter(s=>s[0]==='npcCard').map(s=>s[1].id)")
        assert 'vkt_ta_mach_dich_uoc' in slot, slot
        page.evaluate("""()=>{const s=window.slots.find(x=>x[1].id==='vkt_ta_mach_dich_uoc')[1];const el=document.createElement('div');el.id='card';el.style.cssText='max-width:340px';document.body.append(el);s.mount(el,tt,'a');}""")
        card=page.locator('#card')
        txt=card.inner_text()
        assert 'Trung thành 30/100' in txt and 'Tâm sự · Lâm Hạ' in txt, txt
        assert 'Ban linh thiện · Ngân Lân Ngư Chưng' in txt, txt   # chọn món phẩm cao nhất
        card.locator('button').nth(1).click(); page.wait_for_timeout(200)  # lựa chọn tâm sự đầu tiên
        acts=[c for c in page.evaluate('calls') if c[0]=='action']
        assert acts and acts[-1][2]=='vkt_ta_mach_tam_su' and acts[-1][3]['npcId']=='a' and acts[-1][3]['topic'], acts
        bb=card.bounding_box(); assert bb['x']+bb['width']<=w+1
        # sổ lỗi -> Tổng quan
        page.evaluate("window.vktNotice.error('action:thu',new TypeError('boom'),tt)")
        page.get_by_role('button', name='Mở Trung tâm Tiên Duyên', exact=True).click(); page.wait_for_timeout(250)
        body=page.locator('.embedded').inner_text() if page.locator('.embedded').count() else ''
        root=page.evaluate("document.getElementById('vkt-tien-duyen-hub-rc39').shadowRoot.textContent")
        assert 'ghi nhận 1 lỗi' in root, root[:400]
        page.evaluate("window.vktNotice.clearErrors()")
        page.screenshot(path=f'/tmp/claude-0/s/982209733680/scratchpad/shots48/rc56_card_{w}.png')
        assert not errs, errs
        page.close()
    b.close()
print('PASS RC56 UI (mock)')
