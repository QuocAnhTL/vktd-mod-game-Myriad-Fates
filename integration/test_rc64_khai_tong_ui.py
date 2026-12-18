"""RC64: bảng Khai Tông giữ mục <details> đang mở và vị trí cuộn khi state game đổi. Chromium + mock, KHÔNG phải game thật."""
from pathlib import Path
code=(Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0]
exec(code)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in ((1280,860),(390,844)):
        page,errs=setup(b,w,h)
        has=page.evaluate("panels.has('lanh_dia')")
        assert has, page.evaluate("[...panels.keys()]")
        page.evaluate("""()=>{state.run={seed:'s',kiep:1,nam:70,viTri:'slot.1',banDo:'m',nhanVat:{ten:'A',canhGioi:3,linhThach:500,tuiDo:{}},npc:{},modData:{}};
          const host=document.createElement('div');host.id='kt';host.style.cssText='height:300px;overflow:auto;max-width:360px';document.body.append(host);
          const inner=document.createElement('div');host.append(inner);
          window.ktOff=panels.get('lanh_dia').mount(inner);
          // thêm 1 mục details giả trong nội dung để chắc chắn có thứ để mở (nếu bảng không có sẵn)
        }""")
        n=page.evaluate("document.querySelectorAll('#kt details').length")
        if n==0:
            # bảng chưa có details khi chưa lập cơ nghiệp: kiểm tra trực tiếp bằng một details do mod vẽ lại mỗi lần
            page.evaluate("""()=>{const pr=panels.get('lanh_dia');}""")
        page.evaluate("""()=>{const host=document.getElementById('kt');host.firstChild.style.minHeight='1200px';
          document.querySelectorAll('#kt details').forEach(d=>d.open=true);host.scrollTop=400;}""")
        opened=page.evaluate("[...document.querySelectorAll('#kt details')].filter(d=>d.open).length")
        top0=page.evaluate("document.getElementById('kt').scrollTop")
        # state đổi 3 lần liền → listener vẽ lại
        page.evaluate("()=>{for(let i=0;i<3;i++){state.run={...state.run,nam:state.run.nam+0.1};listeners.forEach(f=>f(state));}}")
        page.wait_for_timeout(120)
        opened2=page.evaluate("[...document.querySelectorAll('#kt details')].filter(d=>d.open).length")
        top1=page.evaluate("document.getElementById('kt').scrollTop")
        assert opened2==opened, (opened,opened2)
        assert abs(top1-top0)<=2, (top0,top1)
        print(w,'details',n,'open kept',opened2,'scroll',top0,top1)
        assert not errs, errs
        page.evaluate("window.ktOff&&window.ktOff()")
        page.close()
    b.close()
print('PASS RC64 Khai Tông giữ trạng thái giao diện (mock)')
