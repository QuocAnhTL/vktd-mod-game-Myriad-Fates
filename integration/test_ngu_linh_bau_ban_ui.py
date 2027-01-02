"""Bản dựng thật trên Chromium ngoại tuyến, dùng game giả lập trả undefined cả khi từ chối."""
from pathlib import Path
here=Path(__file__).resolve().parent
exec((here/'test_tuong_tac_linh_thu_ui.py').read_text(encoding='utf-8').split('with sync_playwright() as pw:')[0])
book=json.loads((here/'loi_ke_ngu_linh.json').read_text(encoding='utf-8'))
fx=fx.replace("name!=='linh_thu_cham_soc_tri_giac'", "window.deny||!['ngu_thu_tuong_tac_rc36','ngu_linh_bau_ban','mong_anh_tri_giac_rc77'].includes(name)")
fx=fx.replace('window.state={run:r,meta:{}};',"""
 const books=r.modData[id],row=trust=>({scope:'UI|1',month:-1,trust,history:[]});
 books.beastCompanionRc36={thu:row(78),bird:row(29)};
 books.nguLinhBanV1={hon:row(28),thi:row(38),khoi_loi:row(58),trung:row(98),hon2:row(28)};
 books.familiarGenders.bird='nu';
 for(const k of ['trung','hon','thu','thi','khoi_loi','hon2','bird']){
   r.nhanVat.familiars.push({kind:k==='hon2'?'hon':k==='bird'?'thu':k,id:k,template:k==='bird'?'enemy.liet_khong_ung':'enemy.ly_long',name:'Lin'});
 }
 for(let i=0;i<102;i++)r.nhanVat.familiars.push({kind:'trung',id:'test'+i,template:'enemy.abc',name:'A'+i});
 window.state={run:r,meta:{}};
 tt.core['kernel/effects']={addStones:(c,n)=>c.run.nhanVat.linhThach+=n};
""")
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    for w,h,lang,i in [(1280,860,'vi',0),(390,844,'en',1),(360,640,'zh',2),(320,568,'vi',0),(800,351,'vi',0)]:
        page=browser.new_page(viewport={'width':w,'height':h},has_touch=w<600,offline=True)
        page.set_default_timeout(4500)
        errs=[]
        page.on('pageerror',lambda err:errs.append(str(err)))
        page.set_content(f'<html lang="{lang}"><body style="margin:0"></body></html>')
        page.add_script_tag(content=src)
        page.evaluate(fx)
        page.wait_for_timeout(350)
        page.evaluate(native)
        page.evaluate("document.body.click()")
        page.wait_for_timeout(280)
        page.locator('#vkt-beast-20-entry').click()
        box=page.locator('#vkt36-beast-compact')
        select=box.locator('select')
        story=box.locator('#vkt-ban-story')
        if h<400:
            # RC108: điện thoại nằm ngang, khung phải cao gần hết màn, không tràn và không che nút mở
            page.wait_for_timeout(900)
            rect,nut=box.bounding_box(),page.locator('#vkt-beast-20-entry').bounding_box()
            assert rect['height']>=230 and rect['y']>=0 and rect['y']+rect['height']<=h,(rect,nut)
            assert rect['x']>=0 and rect['x']+rect['width']<=nut['x']+1,(rect,nut)
        assert box.is_visible() and select.locator('option').count()==109
        assert select.locator('optgroup').evaluate_all("es=>es.map(e=>e.label)")==[obj['label'][i] for obj in book.values()]
        for key,tier,moment,pay in [('thu',4,0,0),('hon',0,30,1000),('hon2',0,30,0),('thi',2,0,0),('khoi_loi',2,60,2000),('trung',4,100,4000)]:
            k='hon' if key=='hon2' else key
            select.select_option(key)
            assert story.is_hidden()
            for section in ['#vkt51-ly-long-tri-giac','#vkt77-mong-anh']:
                assert box.locator(section).is_visible()==(k=='thu'),(k,section)
            # RC106: Ly Long phải có đường mở màn Long Duyên (từng mất nút từ RC36)
            assert box.locator('#vkt-ban-long-duyen').is_visible()==(k=='thu'),k
            buttons=box.locator('[data-vkt36-beast]')
            actions=list(book[k]['acts'].values())
            assert buttons.all_text_contents()==[a['label'][i] for a in actions],(lang,k,buttons.all_text_contents())
            before=page.evaluate('state.run.nhanVat.linhThach')
            if key=='hon':
                prev=page.evaluate('JSON.stringify(state)')
                page.evaluate('window.deny=true')
                buttons.first.click()
                assert buttons.first.is_enabled() and page.evaluate('JSON.stringify(state)')==prev
                assert 'Lin' not in story.inner_text() and '+' not in story.inner_text()
                page.evaluate('window.deny=false')
            buttons.first.click()
            assert not page.evaluate('errors'),page.evaluate('errors')
            assert buttons.first.is_disabled() and story.is_visible(),(key,box.inner_text())
            result=story.inner_text()
            assert any(result.startswith(line[i].replace('{ten}','Lin')) for line in actions[0]['lines'][tier:tier+2]),(key,result)
            if moment:assert book[k]['moments'][str(moment)][i].replace('{ten}','Lin') in result,result
            assert ('+' in result)==bool(pay) and page.evaluate('state.run.nhanVat.linhThach')-before==pay
            assert not page.locator('.result').count()
            rect=box.bounding_box()
            assert rect['x']>=-1 and rect['x']+rect['width']<=w+1,(w,k,rect)
            assert box.evaluate('el=>el.scrollWidth<=el.clientWidth+1')
        select.select_option('bird')
        box.locator('[data-vkt77-kind="xoa_dau"]').click()
        page.wait_for_timeout(90)
        assert book['thu']['moments']['30'][i].replace('{ten}','Lin') in story.text_content(),(story.text_content(),page.evaluate('errors'))
        assert box.locator('#vkt-ban-long-duyen').is_hidden()
        select.select_option('thu')
        box.locator('#vkt-ban-long-duyen').click()
        page.wait_for_timeout(120)
        assert page.evaluate("document.querySelector('#beast20-list')?.value")=='thu',page.evaluate('errors')
        assert page.evaluate("document.querySelector('#beast20-continue-story')?.disabled")==False
        assert not errs,errs
        print('PASS',w,h,lang,'Bầu bạn, nhóm, từ chối, mốc và Mộng Ảnh')
        page.close()
    browser.close()
