"""Playwright ngoại tuyến. Dùng khung RC40, không mở hoặc sửa save của người chơi."""
import os
from pathlib import Path
here=Path(__file__).resolve().parent
exec((here/'test_rc40_ui.py').read_text(encoding='utf-8').split('with sync_playwright() as p:')[0])
seed=r"""()=>{
 const items=tt.content.items;
 const add=(id,ten,he=['thuy'],canh_gioi=2,loai='cong_phap')=>items.set(id,{id,ten,loai,he,canh_gioi,hinh:['X']});
 add('a','Thủy Nguyệt',['thuy','moc']);add('b','Đã đặt');add('c','Sai hệ',['hoa']);
 add('d','Quá cao',['thuy'],3);add('e','Vô Sắc',['vo_sac']);add('f','Đan',['thuy'],1,'dan_duoc');
 add('g','Băng Quyết',['bang']);add('h','<em>Thử</em>');add('j','Nghịch Lưu');
 for(let i=0;i<11;i++)add('x'+i,'Mưa '+i);
 items.get('a').hinh=['AB'];items.get('j').goi_y='Trong bí cảnh';
 window.state.run={nam:200.5,kiep:1,seed:'test',modData:{},nhanVat:{canhGioi:2,ten:'An',tuoi:50,linhCan:{he:['thuy','bang']},
    kinhMach:{mau:['thuy','moc','hoa','thuy'],trangThai:['thong','thong','an','thong'],manh:[{item:'b~l',x:3,y:0,xoay:0}]},
    tuiDo:{'a~top':1,'item.do_gia~of_j':1},tuVi:50,linhThach:15}};
 window.before=JSON.stringify(state.run);window.attempts=0;window.reads=0;
 tt.game.modAction=()=>{window.attempts++};
 tt.game.readCtx=()=>({run:state.run,content:tt.content});
 tt.core['world/lookup']={generalSources:(ctx,id)=>id==='a'?['Hồ Nguyệt']:[]};
 tt.core['character/kinh_mach']={khuonCua:()=>({}),
   oCuaManh:(k,p,it)=>it.id==='a'?[0,1]:[p.x],heTungO:(it,rot)=>rot===2?['thuy','moc']:['moc','thuy'],
   validPlacements:(nv,content,id,turns)=>{
      window.reads++;
      if(id==='j')return [];
      if(id==='h')throw Error('không rõ');
      return turns.map(xoay=>({x:0,y:0,xoay,item:id}));
   }};
 vktTienDuyenHub.open();vktTienDuyenHub.navigatePanel('goi_y_cong_phap','techniques');
}"""
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    for w,h,lang,title,fit,unknown,blocked in [
        (1180,780,'vi','Gợi ý công pháp','Có chỗ đặt','Chưa xác minh vị trí','Chưa có chỗ đặt'),
        (390,844,'en','Technique guide','Fits','Position unverified','No valid position'),
        (320,568,'zh','功法推荐','可放入','位置未确认','暂无合适位置')]:
        page=browser.new_page(viewport={'width':w,'height':h},offline=True)
        errors=[]
        page.set_default_timeout(3500)
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(f'<html lang="{lang}"><body style="margin:0"></body></html>')
        page.add_script_tag(content=src)
        page.evaluate(fixture)
        page.evaluate(seed)
        box=page.locator('[data-guide=techniques]')
        box.wait_for()
        page.wait_for_timeout(180)
        assert title in page.locator('.window').inner_text()
        assert page.evaluate('reads')==16
        assert '2' in box.locator('strong').first.inner_text()
        cards=box.locator('article')
        def ids():
            return cards.evaluate_all('(els)=>els.map(e=>e.dataset.technique)')
        assert len(ids())==8 and ids()[0]=='a',ids()
        line=cards.first.inner_text()
        assert '2/2' in line and fit in line and 'Hồ Nguyệt' in line,line
        buttons=box.locator('button')
        first=ids()
        buttons.last.click()
        assert set(first+ids())==set(['a','e','g','h','j']+['x'+str(i) for i in range(11)])
        assert unknown in box.locator('[data-technique=h]').inner_text() and not box.locator('article em').count()
        assert blocked in box.locator('[data-technique=j]').inner_text()
        buttons.first.click()
        assert ids()==['a']
        buttons.first.click()
        box.locator('input').fill('thuy nguyet')
        assert ids()==['a'] and page.evaluate('reads')==16
        check_bounds(page)
        assert page.evaluate('JSON.stringify(state.run)===before && !attempts')
        page.evaluate("delete tt.core['character/kinh_mach']")
        buttons.nth(1).click()
        assert unknown in cards.first.inner_text()
        page.evaluate('state.run=null')
        buttons.nth(1).click()
        assert not cards.count() and not errors and not page.evaluate('attempts'),errors
        print('PASS',lang,w,'· lọc, xếp ô, túi, tìm kiếm, thiếu API, không ghi save')
        page.close()
    browser.close()
