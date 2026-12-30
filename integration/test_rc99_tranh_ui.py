"""Chromium, nguồn RC99 và API giả. Ghi IndexedDB thật tại origin cục bộ giả lập."""
import os, json
from pathlib import Path
here = Path(__file__).resolve().parent
exec((here/'test_tuong_tac_linh_thu_ui.py').read_text().split('with sync_playwright() as pw:')[0])
# RC100: hỏi lại bằng hộp của game (ui.confirm), không dùng confirm() của trình duyệt vì bản app có thể chặn.
fx=fx.replace(' kit.modal=o=>{',' const hoi=o=>{(window.asked??=[]).push(o.text);return Promise.resolve(true)};(tt.ui??={}).confirm=hoi;if(mod.ui)mod.ui.confirm=hoi;\n kit.modal=o=>{')
assert 'window.asked' in fx
fx=fx.replace('kin_dao:true','kin_dao:false').replace('am_thuc:false','am_thuc:true').replace('addSlot(){}','addSlot(k,d){window.testSlots??={};testSlots[d.id]=d}')
fx=fx.replace('window.state={run:r,meta:{}};',"""
 r.nhanVat.tuiDo['item.van_kiep_tien_tai_am_duong_tao_hoa_dan']=1;
 window.state={run:r,meta:{}};""")
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    for w,h,lang,word in [(1152,800,'vi','Tùy Chỉnh Tranh'),(390,844,'en','Customize art'),(320,640,'zh','自定义插画')]:
        page=b.new_page(viewport={'width':w,'height':h},accept_downloads=True)
        page.set_default_timeout(5500)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:(errors.append('confirm trình duyệt'),d.accept()))
        page.route('**/*',lambda r:r.fulfill(content_type='text/html',body=f'<html lang="{lang}"><body style="margin:0"></body></html>') if r.request.url=='http://game.test/' else r.abort())
        page.goto('http://game.test/')
        page.add_script_tag(content=src)
        page.evaluate(fx)
        page.evaluate("""()=>{const el=document.body.appendChild(document.createElement('div'));el.id='kitchen';
          testSlots.am_thuc.mount(el);const elem=document.body.appendChild(document.createElement('div'));elem.id='character';testSlots.tien_duyen_trung_tam.mount(elem);}""")
        page.wait_for_timeout(250)
        assert page.locator('#kitchen [data-recipe]').count()>0
        assert page.locator('#kitchen').evaluate('el=>el.scrollWidth<=el.clientWidth+2'),(w,lang,'bếp')
        assert page.locator('#character [data-vkt-pill]').count()==1,(page.evaluate("state.run.nhanVat.tuiDo"),page.evaluate("document.body.innerText.slice(-320)"),errors)
        page.evaluate("()=>{vktTienDuyenHub.open();vktTienDuyenHub.navigatePanel('bang_tien_tai','familiar')}")
        page.wait_for_timeout(450)
        def art(k):return page.locator(('#vkt-care-slot ' if k=='open' else '')+'[data-art="'+k+'"]').first
        assert art('open').inner_text()==word,(lang,art('open').inner_text())
        art('open').click()
        assert page.locator('.result').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        if lang!='vi':
            assert not errors,errors
            page.close()
            continue
        kind=next(iter(book))
        art('kind').select_option(kind)
        assert 'dual' in art('kind').locator('option').evaluate_all('es=>es.map(e=>e.value)')
        def put(scope,mime):
            art('scope').select_option(scope)
            with page.expect_file_chooser(): art('choose').click()
            page.evaluate("""async mime=>{
              const canvas=document.createElement('canvas');canvas.width=24;canvas.height=32;
              const blob=await new Promise(ok=>canvas.toBlob(ok,mime));
              const data=new DataTransfer();data.items.add(new File([blob],'sample',{type:mime}));
              const f=document.querySelector('input[data-art=image]');f.files=data.files;f.dispatchEvent(new Event('change'));
            }""",mime)
            page.wait_for_selector('.result img[data-vkt-art='+scope+']')
        before=page.evaluate('JSON.stringify(state.run.nhanVat.tuiDo)')
        put('species','image/jpeg')
        put('pet','image/png')
        with page.expect_download() as d:
            art('export').click()
        pack=json.loads(d.value.path().read_text())
        assert list(pack['images'])==[kind] and 'F1' not in json.dumps(pack['form'])
        def close():page.locator('.result > button').last.click()
        def interact(scope):
            close()
            page.locator('#vkt-care-slot [data-vkt-care='+kind+']').first.click()
            page.wait_for_selector('.vkt-fox-card img[data-vkt-art='+scope+']')
            assert not page.evaluate("JSON.stringify(state).includes('data:image')")
            close()
            art('open').click();art('kind').select_option(kind)
        assert page.evaluate('JSON.stringify(state.run.nhanVat.tuiDo)')==before
        interact('pet')
        art('delete').click()
        page.wait_for_function("()=>!document.querySelector('[data-art=delete]').disabled")
        interact('species')
        with page.expect_file_chooser(): art('import').click()
        art('pack').set_input_files(d.value.path())
        page.wait_for_selector('.result img[data-vkt-art=pet]')
        art('restore').click()
        page.wait_for_function("()=>!document.querySelector('[data-art=restore]').disabled")
        with page.expect_file_chooser(): art('choose').click()
        art('image').set_input_files({'name':'bad.png','mimeType':'image/png','buffer':b'<svg onload=alert(1)>'})
        page.wait_for_function("()=>document.querySelector('.result').textContent.includes('Không đọc')")
        assert page.evaluate("""()=>new Promise(ok=>{const db=indexedDB.open('vkt-pet-art-v1');db.onsuccess=()=>{let q=db.result.transaction('blobs').objectStore('blobs').count();q.onsuccess=()=>ok(q.result)}})""")==0
        assert page.evaluate('asked.length')==2,page.evaluate('asked')
        assert not errors and not page.evaluate('errors'),(errors,page.evaluate('errors'))
        page.close()
    b.close()
print('PASS desktop, mobile, vi/en/zh, IndexedDB, ưu tiên ảnh, xuất nhập, khôi phục và ảnh hỏng')
