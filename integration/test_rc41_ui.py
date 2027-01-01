"""Regression: original tiger, game notice foreground, scoped wheel and draggable launcher."""
# Reuse exact mock and full packaged ready() from the RC40 browser test.
from pathlib import Path
exec((Path(__file__).with_name('test_rc40_ui.py')).read_text().split('with sync_playwright() as p:')[0])
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page,errs=setup(browser,1280,860)
    page.evaluate('''()=>{
        // Native game captures wheel at document before it can reach the old panel.
        window.gameWheel=0;document.addEventListener('wheel',e=>{gameWheel++;e.preventDefault();e.stopPropagation();},{capture:true,passive:false});
        tt.content.enemies.set('enemy.bach_van_manh_ho',{ten:'Bạch Văn Mãnh Hổ'});
        tt.content.enemies.set('enemy.cuu_vi_thien_ho',{ten:'Cửu Vĩ Thiên Hồ'});
        state.run={seed:99,kiep:36,nam:1451,nhanVat:{ten:'Tần Hàn',canhGioi:5,tieuCanhGioi:2,tuoi:463,gioiTinh:'nam',linhThach:24298,tuVi:5348,tuiDo:{},familiars:[
            {id:'tiger',kind:'linh_thu',name:'enemy.bach_van_manh_ho',template:'enemy.bach_van_manh_ho',realm:3,bond:6},
            {id:'fox',kind:'linh_thu',name:'enemy.cuu_vi_thien_ho',template:'enemy.cuu_vi_thien_ho',realm:5,bond:100,hoaHinh:true},
            {id:'hung',kind:'linh_thu',name:'Cùng Kỳ',template:'enemy.tu_hung_ngu_thu_cung_ky',realm:3,bond:20}]},npc:{},modData:{van_kiep_tien_tai:{familiarGenders:{fox:'nu'}}}};
        tt.game.modAction=(owner,name,args)=>{calls.push(['action',owner,name,args]);if(name==='linh_thu_song_tu'){window.hiddenAtDispatch=!vktTienDuyenHub.active();const popup=document.createElement('div');popup.id='native-notice';popup.style.cssText='position:fixed;z-index:1000;left:30%;top:40%;background:white;padding:30px;';popup.textContent='Kết quả Song Tu';document.body.append(popup);}return {ok:true};};
    }''')
    page.locator('.launcher').click();nav(page,'Ngự Thú & Họa Quyển')
    pets=page.locator('#vkt-pet-results')
    assert 'Bạch Văn Mãnh Hổ · 3 giai · Chưa Hóa Hình' in pets.inner_text(),pets.inner_text()
    assert 'Cùng Kỳ · 3 giai · Chờ mod Tứ Hung nhận diện' in pets.inner_text(),pets.inner_text()
    assert 'Cửu Vĩ Thiên Hồ · 5 giai · Nữ' in pets.inner_text(),pets.inner_text()
    # Actual mouse wheel over mounted child, with native document wheel trap.
    body=page.locator('.content');body.evaluate('(e)=>e.scrollTop=0');box=body.bounding_box()
    page.mouse.move(box['x']+box['width']*.7,box['y']+box['height']*.45);page.mouse.wheel(0,620)
    page.wait_for_function("document.querySelector('#vkt-tien-duyen-hub-rc39').shadowRoot.querySelector('.content').scrollTop > 10")
    assert page.evaluate('gameWheel')==0
    page.mouse.wheel(0,-2000);page.wait_for_function("document.querySelector('#vkt-tien-duyen-hub-rc39').shadowRoot.querySelector('.content').scrollTop < 2")
    # Nested scroll list transfers surplus to outer content once it reaches an edge.
    page.evaluate('''()=>{const r=document.querySelector('#vkt-tien-duyen-hub-rc39').shadowRoot;const e=document.createElement('div');e.id='nested-scroll-test';e.style.cssText='height:60px;overflow:auto';const child=document.createElement('div');child.style.height='140px';child.textContent='nested';e.append(child);r.querySelector('.content').prepend(e);}''')
    nest=page.locator('#nested-scroll-test');nb=nest.bounding_box();page.mouse.move(nb['x']+15,nb['y']+15);page.mouse.wheel(0,180)
    page.wait_for_function("document.querySelector('#vkt-tien-duyen-hub-rc39').shadowRoot.querySelector('.content').scrollTop > 0")
    assert nest.evaluate('(e)=>e.scrollTop')==80
    pets.get_by_text('Cửu Vĩ Thiên Hồ',exact=False).click();page.locator('[data-pet-action=dual]').filter(visible=True).first.click()
    assert page.evaluate('hiddenAtDispatch') is True
    assert page.locator('#native-notice').is_visible() and not page.locator('.window').is_visible()
    assert page.evaluate('calls.filter(c=>c[0]==="action"&&c[2]==="linh_thu_song_tu").length')==1
    page.locator('#native-notice').evaluate('(e)=>e.remove()')
    # Other game wheel input remains untouched after close.
    page.mouse.move(200,200);page.mouse.wheel(0,90);page.wait_for_function('gameWheel>0')
    launcher=page.locator('.launcher');b=launcher.bounding_box();x,y=b['x']+22,b['y']+22
    page.mouse.move(x,y);page.mouse.down();page.mouse.move(300,250,steps=10);page.mouse.up()
    assert not page.locator('.window').is_visible(), 'drag must not open the mod'
    moved=launcher.bounding_box();assert abs(moved['x']-278)<3 and abs(moved['y']-228)<3,moved
    saved=page.evaluate("JSON.parse(localStorage.getItem('vkt-tien-duyen:hub-ui:v1')).fabPos");assert 0<saved['x']<1 and 0<saved['y']<1
    page.add_script_tag(content='const vkt99Text=(s)=>s;'+(r/'polls.js.part').read_text()+'\n'+(r/'tu_lam_mod.js.part').read_text()+'\n'+(r/'rc39_hub.js.part').read_text()+'\ninstallVkt39Hub(tt,mod,panels);');after=launcher.bounding_box();assert abs(after['x']-moved['x'])<2 and abs(after['y']-moved['y'])<2,(after,moved)
    page.set_viewport_size({'width':390,'height':844});b=launcher.bounding_box();assert 0<=b['x'] and b['x']+b['width']<=391 and 0<=b['y'] and b['y']+b['height']<=845,b
    launcher.click();assert page.locator('.window').is_visible()
    page.get_by_role('button',name='Chủ đề và cỡ giao diện').click();page.get_by_role('button',name='Đặt lại giao diện').click();page.keyboard.press('Escape');page.keyboard.press('Escape');assert launcher.evaluate('(e)=>e.style.right')=='16px';assert page.evaluate("JSON.parse(localStorage.getItem('vkt-tien-duyen:hub-ui:v1')).fabPos") is None
    assert not errs,errs
    browser.close()
print('PASS RC41: real mouse wheel with document capture trap, nested scroll, original tiger/true Tu Hung labels, direct action click exposes native notice once, drag no click, persistent position, viewport clamp and reset.')
