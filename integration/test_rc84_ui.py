"""RC84: trung tâm nhường chỗ cho hộp thoại của game (Chromium + game giả lập, KHÔNG phải game thật).
Cấu trúc #hud đo ở game thật 0.3.5: #hud{position:fixed} > .hud-man > [role=dialog]; danh sách kit.select là body > .ui-popup, z-index 200.
"""
from pathlib import Path
exec((Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0])
HUD="""()=>{const h=document.createElement('div');h.id='hud';h.style.cssText='position:fixed;inset:0;pointer-events:none';document.body.append(h);
 window.openDialog=t=>{const m=document.createElement('div');m.className='hud-man';m.style.cssText='position:absolute;inset:0;pointer-events:auto';const d=document.createElement('div');d.setAttribute('role','dialog');d.textContent=t;d.style.cssText='width:200px;height:90px;background:#fff';m.append(d);h.append(m);return m;};}"""
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in ((1280,860),(390,844)):
        page=browser.new_page(viewport={'width':w,'height':h});page.set_default_timeout(4000);errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
        page.set_content('<html><head><meta charset="utf-8"></head><body style="background:#e3ddcb"></body></html>')
        page.evaluate(HUD);page.add_script_tag(content=src);page.evaluate(fixture)
        page.evaluate("()=>{state.run={seed:9,kiep:1,nam:80,nhanVat:{ten:'A',tuoi:60,canhGioi:3,tieuCanhGioi:1,linhThach:900,tuVi:5,tuiDo:{},familiars:[]},npc:{},modData:{vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'9:1',path:'ta'}}}}")
        page.evaluate('vktTienDuyenHub.open()');win=page.locator('.window');assert win.is_visible()
        # hộp thoại của game mở: trung tâm lùi ra; đóng: hiện lại đúng trang đang xem
        nav(page,'Tà Mạch');page.evaluate("()=>{window.d1=openDialog('Kết quả')}");page.wait_for_timeout(80);assert not win.is_visible(),'trung tâm che hộp thoại của game'
        page.keyboard.press('Alt+Shift+T');assert not win.is_visible()
        page.evaluate('d1.remove()');page.wait_for_timeout(80);assert win.is_visible();assert page.get_by_role('heading',name='Tà Mạch').first.is_visible()
        # hộp có sẵn từ trước khi mở trung tâm (người chơi mở từ bảng của game) thì không tính
        page.evaluate("()=>{vktTienDuyenHub.close();window.d2=openDialog('Nhân mạch');vktTienDuyenHub.open();}");page.wait_for_timeout(80);assert win.is_visible()
        page.evaluate("()=>{window.d3=openDialog('Từ chối')}");page.wait_for_timeout(80);assert not win.is_visible()
        page.evaluate("()=>{d3.remove()}");page.wait_for_timeout(80);assert win.is_visible();page.evaluate('d2.remove()')
        # danh sách chọn của game (z-index 200) phải nằm trên trung tâm
        z=page.evaluate("()=>{const s=document.createElement('div');s.className='ui-popup';s.style.cssText='position:fixed;left:40%;top:40%;width:60px;height:60px;z-index:200;background:red';document.body.append(s);const r=s.getBoundingClientRect(),hit=document.elementFromPoint(r.x+20,r.y+20)===s;s.remove();return hit;}")
        assert z,'danh sách chọn bị trung tâm che'
        # danh sách chọn còn mở khi đổi trang / bấm Esc / đóng trung tâm: phải khép theo (game khép khi có mousedown bên ngoài)
        page.evaluate("()=>{window.openList=()=>{const s=document.createElement('div');s.className='ui-popup';s.textContent='danh sách';document.body.append(s);const off=e=>{if(!s.contains(e.target)){s.remove();document.removeEventListener('mousedown',off);}};document.addEventListener('mousedown',off);};}")
        lists=lambda:page.evaluate("document.querySelectorAll('body > .ui-popup').length")
        page.evaluate('openList()');nav(page,'Bệnh Kiều');assert lists()==0,'đổi trang còn sót danh sách'
        page.evaluate('openList()');page.locator('.nav-btn').first.focus();page.keyboard.press('Escape');assert lists()==0 and win.is_visible(),'Esc phải khép danh sách trước'
        page.evaluate('openList();vktTienDuyenHub.close()');assert lists()==0,'đóng trung tâm còn sót danh sách';page.evaluate('vktTienDuyenHub.open()')
        # một thanh cuộn duy nhất trên trang Tà Mạch
        nav(page,'Tà Mạch');assert page.locator('.embedded').evaluate("e=>getComputedStyle(e).overflowY==='visible'&&getComputedStyle(e).maxHeight==='none'")
        # Khai Tông: vẽ lại không được làm nhảy thanh cuộn (nút của game vẽ trễ), nhãn không dính số, số việc chờ nằm trong nút của đúng thẻ
        page.evaluate("""()=>{state.run={...state.run,nhanVat:{...state.run.nhanVat,tuiDo:{}},banDo:{},viTri:'p',modData:{...state.run.modData,van_kiep_khai_tong_lap_thanh:{sect:{name:'Thanh Tông',place:'p',level:2,founded:70,treasury:900,materials:200,aura:90,people:40,defense:30,reputation:20,food:50,morale:60,buildings:{},policy:'recruit',disciples:[],migration:{household:{name:'Lý gia',size:3}}}}}};listeners.forEach(f=>f());}""")
        nav(page,'Khai Tông · Lãnh địa');page.locator('[data-vkt-kt-tab="kien_thiet"] button').click();page.wait_for_timeout(260)
        row=page.locator('.embedded .mod-kit-row').first;assert row.evaluate("e=>{const a=e.children[0].getBoundingClientRect(),b=e.children[1].getBoundingClientRect();return getComputedStyle(e).display==='flex'&&b.left-a.right>=8}"),'nhãn dính liền số: '+row.inner_text()
        tab=page.locator('[data-vkt-kt-tab="nhan_su"]');assert tab.locator('button').inner_text().endswith('●1') and tab.inner_text().strip()==tab.locator('button').inner_text().strip(),tab.inner_text()
        jump=page.evaluate("""async()=>{const r=document.getElementById('vkt-tien-duyen-hub-rc39').shadowRoot,c=r.querySelector('.content');const w=ms=>new Promise(f=>setTimeout(f,ms));c.scrollTop=1e6;await w(40);const a=c.scrollTop,tall=c.scrollHeight;let dip=0;state.run={...state.run};listeners.forEach(f=>f());requestAnimationFrame(()=>{dip=c.scrollHeight-tall;});await w(40);const mid=c.scrollTop;await w(320);return [a,mid,c.scrollTop,!!r.querySelector('.embedded [style*="min-height"]'),r.querySelector('.embedded').style.minHeight,dip]}""")
        assert jump[0]>20 and abs(jump[0]-jump[1])<2 and abs(jump[0]-jump[2])<2,'thanh cuộn nhảy: '+str(jump)
        assert abs(jump[5])<3,'trang co lại lúc nút của game chưa vẽ xong (thanh cuộn sẽ nhảy): '+str(jump)
        assert not jump[4],'còn giữ chiều cao tạm: '+str(jump)
        # mở lại đúng trang cũ ở cuối danh mục: mục đang mở phải nằm trong tầm nhìn; con trỏ nằm ở khung
        nav(page,'Cập nhật mod');page.evaluate('vktTienDuyenHub.close();vktTienDuyenHub.open()');page.wait_for_timeout(60)
        seen=page.evaluate("()=>{const r=document.getElementById('vkt-tien-duyen-hub-rc39').shadowRoot,n=r.querySelector('.nav').getBoundingClientRect(),b=r.querySelector('.nav-btn[aria-current=page]').getBoundingClientRect();return [b.top>=n.top-1&&b.bottom<=n.bottom+1&&b.left>=n.left-1&&b.right<=n.right+1,r.activeElement&&r.activeElement.tagName]}")
        assert seen==[True,'SECTION'],seen
        # RC101: mở ra không đặt sẵn vào ô tìm nữa (viền đỏ trông như báo lỗi); gõ chữ thì tự nhảy vào ô tìm và không lọt phím ra game
        page.evaluate("()=>{window.lot=[];document.addEventListener('keydown',e=>lot.push(e.key))}");page.keyboard.type('ta m')
        box=page.evaluate("()=>{const r=document.getElementById('vkt-tien-duyen-hub-rc39').shadowRoot;return [r.activeElement.tagName,r.activeElement.value,lot.includes('t')]}");assert box==['INPUT','ta m',False],box
        page.evaluate("()=>{const x=document.getElementById('vkt-tien-duyen-hub-rc39').shadowRoot.querySelector('.search');x.value='';x.dispatchEvent(new Event('input'))}")
        # hộp thoại của game đóng lại: con trỏ về nút vừa bấm, không nhảy lên ô tìm
        page.locator('.nav-btn[aria-current=page]').focus();page.evaluate("()=>{window.d5=openDialog('x');d5.tabIndex=-1;d5.focus()}");page.wait_for_timeout(80);page.evaluate('d5.remove()');page.wait_for_timeout(80)
        assert page.evaluate("document.getElementById('vkt-tien-duyen-hub-rc39').shadowRoot.activeElement?.className").startswith('nav-btn')
        # game mở sự kiện / trận đánh: trung tâm đóng hẳn
        page.evaluate("()=>{state.run={...state.run,active:{id:'ev.x'}};window.d4=openDialog('Sự kiện')}");page.wait_for_timeout(80);assert not win.is_visible();assert not page.evaluate('vktTienDuyenHub.active()')
        page.evaluate('d4.remove()');page.wait_for_timeout(80);assert not win.is_visible()
        assert not errs,errs;page.close()
    # điện thoại: mở trung tâm không được đặt con trỏ vào ô tìm (bật bàn phím che nửa màn hình)
    ctx=browser.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);page=ctx.new_page();page.set_content('<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body></body></html>')
    page.evaluate(HUD);page.add_script_tag(content=src);page.evaluate(fixture);page.evaluate('vktTienDuyenHub.open()');page.wait_for_timeout(60)
    assert page.evaluate("matchMedia('(pointer:coarse)').matches"),'chưa giả lập được màn hình cảm ứng'
    assert page.evaluate("document.getElementById('vkt-tien-duyen-hub-rc39').shadowRoot.activeElement?.tagName")=='SECTION'
    ctx.close()
    browser.close()
print('PASS RC84 giao diện: trung tâm nhường hộp thoại của game')
