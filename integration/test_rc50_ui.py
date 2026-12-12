"""RC50: nút nổi Ngự Linh trên điện thoại (thu gọn, tự ẩn khi hộp thoại game che) + Tàng Phương Các.
Chromium + mock game, KHÔNG phải game thật."""
from pathlib import Path
exec((Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0])
FAM = r'''()=>{
  const w=document.createElement('div');w.className='ui-familiar';w.style.cssText='position:fixed;left:10px;right:10px;top:60px;bottom:60px;background:#efe6d2;z-index:10';
  const h=document.createElement('h2');h.textContent='Ngự Linh';w.append(h);
  const lay=document.createElement('div');lay.className='fam-lay';
  const bar=document.createElement('div');bar.className='fam-tabs';bar.setAttribute('role','tablist');
  for(const [i,t] of ['Thông tin','Dưỡng','Tấn giai','Khiếu','Tri giác','Vật liệu'].entries()){const b=document.createElement('button');b.setAttribute('role','tab');b.textContent=t;if(i===4){const s=document.createElement('span');s.className='fam-pip';b.append(s);}bar.append(b);}
  const body=document.createElement('p');body.textContent='Nội dung Ngự Linh';body.style.height='400px';
  lay.append(bar,body);w.append(lay);document.body.append(w);
}'''
P='item.van_kiep_tien_tai_dp_'
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for w, h in ((1280, 860), (390, 844)):
        page, errs = setup(browser, w, h)
        page.evaluate("""(P)=>{state.run={seed:'s',kiep:1,nam:70,nhanVat:{ten:'Tần Hàn',canhGioi:2,tuoi:60,linhThach:5000,tuiDo:{},donPhuong:[],familiars:[{id:'f1',kind:'thu',template:'x',name:'Bạch Trạch'}]},npc:{},modData:{}};
          tt.content.items.set(P+'tam_giao_dan',{ten:'Tâm Giao Đan phương',loai:'don_phuong',pham_cap:3,canh_gioi:2,gia:2100,day:'dp.x'});
          tt.content.items.set(P+'hoa_hinh_dan',{ten:'Hóa Hình Đan phương',loai:'don_phuong',pham_cap:4,canh_gioi:3,gia:4200,day:'dp.y'});
          }""", P)
        page.evaluate(FAM)
        page.evaluate("document.getElementById('outside').click()")
        page.wait_for_timeout(250)
        portal = page.locator('#vkt-native-familiar-bridge')
        assert portal.evaluate('e=>e.style.display') == 'block', 'portal phải hiện khi Ngự Linh mở'
        launch = portal.locator('button').first
        txt = launch.inner_text().strip()
        box = launch.bounding_box()
        if w < 700:
            assert txt == '✧' and box['width'] <= 42, (txt, box)
            assert launch.get_attribute('aria-label') == '🐾 Tiên Tài'
        else:
            assert 'Tiên Tài' in txt, txt
        # Hộp thoại game (cố định) phủ lên Ngự Linh -> portal phải ẩn
        page.evaluate("""()=>{const m=document.createElement('div');m.id='game-modal';m.style.cssText='position:fixed;inset:40px 0 40px 0;background:#fff;z-index:50';m.textContent='Bạch Trạch Ấu Thú · Xoa đầu';document.body.append(m);}""")
        page.wait_for_timeout(250)
        assert portal.evaluate('e=>e.style.display') == 'none', 'portal phải ẩn khi bị hộp thoại che'
        page.evaluate("document.getElementById('game-modal').remove()")
        page.evaluate("document.getElementById('outside').click()"); page.wait_for_timeout(700)
        assert portal.evaluate('e=>e.style.display') == 'block', 'portal phải hiện lại khi đóng hộp thoại'
        # Mở popup Tiên Tài rồi bị che -> popup đóng
        launch.click(); page.wait_for_timeout(100)
        page.evaluate("""()=>{const m=document.createElement('div');m.id='game-modal';m.style.cssText='position:fixed;inset:0;background:#fff;z-index:50';document.body.append(m);}""")
        page.wait_for_timeout(250)
        assert launch.get_attribute('aria-expanded') == 'false'
        page.evaluate("document.getElementById('game-modal').remove();document.querySelector('.ui-familiar').remove()")
        # Tàng Phương Các
        page.get_by_role('button', name='Mở Trung tâm Tiên Duyên', exact=True).click()
        nav(page, 'Tàng Phương Các')
        body = page.locator('.embedded').inner_text()
        assert 'Tâm Giao Đan phương' in body and '4.200 linh thạch' in body, body[:600]
        assert 'Cần Kim Đan' in body, body[:600]
        assert 'Đánh bại tu sĩ' in page.locator('.embedded').inner_html()
        page.locator('.embedded').get_by_role('button', name='Đổi', exact=True).first.click()
        acts = [c for c in page.evaluate('calls') if c[0] == 'action']
        assert acts and acts[-1][1] == 'van_kiep_tien_tai' and acts[-1][2] == 'tang_phuong_doi_rc50' and acts[-1][3]['price'] == 4200, acts
        check_bounds(page)
        page.screenshot(path=f'/tmp/claude-0/s/982209733680/scratchpad/shots48/rc50_tang_phuong_{w}.png')
        assert not errs, errs
        page.close()
    browser.close()
print('PASS RC50 UI (mock)')
