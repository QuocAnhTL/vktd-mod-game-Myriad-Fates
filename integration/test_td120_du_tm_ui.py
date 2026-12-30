"""TD120: giao diện hồ sơ Dịch Ước (DU) và hậu truyện Tà Mạch (TM) trong bảng Tà Mạch. Chromium + mock, KHÔNG phải game thật."""
from pathlib import Path
code=(Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0]
exec(code)
def serve(route):
    return route.fulfill(status=200,body='<html><head><meta charset="utf-8"></head><body style="background:#e3ddcb"></body></html>',headers={'content-type':'text/html'})
RUN='''()=>{state.run={banDo:'map',viTri:'home',noiChon:{home:{dongPhu:{}}},seed:'s',kiep:1,nam:90,nhanVat:{tuoi:40,ten:'A',canhGioi:3,linhThach:900,tuiDo:{},familiars:[]},
  npc:{xa:{ten:'Liễu Thanh',song:true,gioiTinh:'nu',namSinh:20,danhPhan:'quen_biet'},
       tu:{ten:'Mặc Ảnh',song:true,gioiTinh:'nam',namSinh:20,danhPhan:'quen_biet',theLuc:'slot.m'},
       mat:{ten:'Đã Mất',song:false,gioiTinh:'nam',namSinh:20,danhPhan:'quen_biet'}},
  modData:{vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'s:1',path:'ta',heat:6,karma:4,ink:0,offers:{},contracts:{},journal:[],
    duProfiles:{xa:{name:'Liễu Thanh',gender:'nu',outcome:'man_han',end:89,loyalty:85,promises:{ve_que:true,tra_quan:true},events:{},contact:'',touched:89},
                mat:{name:'Đã Mất',gender:'nam',outcome:'man_han',end:88,loyalty:90,promises:{ve_que:true},events:{},touched:88}},
    captiveHistory:{tu:{site:{map:'map',slot:'home'},name:'Mặc Ảnh',faction:'ta',gender:'nam',times:1,firstYear:80,lastYear:84,outcome:'phan_kich',outcomeYear:84,toCaptor:30,toCaptive:20,hatred:72,reunions:0,lastReunion:-999}}}}};}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in ((1280,860),(390,844)):
        page=b.new_page(viewport={'width':w,'height':h});errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
        page.route('http://game.test/**',serve);page.goto('http://game.test/')
        page.add_script_tag(content=src);page.evaluate(fixture);page.evaluate(RUN)
        page.evaluate("()=>{const el=document.createElement('div');el.id='tm';document.body.append(el);window.off1=panels.get('ta_mach').mount(el);}")
        tm=page.locator('#tm')
        t=tm.inner_text();assert 'Hồ sơ Dịch Ước cũ' in t and 'Liễu Thanh · Mãn ước năm 89' in t and 'hứa cho về quê, khích lệ mở trà quán' in t, t
        assert 'Đã Mất · Mãn ước năm 88' in t and 'đã qua đời' in t
        keys=page.evaluate("[...document.querySelectorAll('#tm [data-vkt-du]')].map(x=>x.dataset.vktDu)")
        assert keys==['ve_que','tra_quan','khach_khanh'], keys
        kk=tm.locator('[data-vkt-du="khach_khanh"]');assert kk.get_by_role('button',name='Nhận làm khách khanh · 60 LT').count()==0,'không cơ nghiệp: ẩn nút'
        assert 'Chưa có cơ nghiệp' in kk.inner_text()
        tm.locator('[data-vkt-du="ve_que"]').get_by_role('button',name='Tặng lộ phí · 60 LT').click();page.wait_for_timeout(250)
        calls=[c for c in page.evaluate('calls') if c[0]=='action' and c[2]=='vkt_ta_mach_du']
        assert calls and calls[-1][3]['npcId']=='xa' and calls[-1][3]['event']=='ve_que' and calls[-1][3]['choice']=='lo_phi', page.evaluate('calls')[-3:]
        tmb=page.evaluate("[...document.querySelectorAll('#tm [data-vkt-tm]')].map(x=>x.dataset.vktTm)")
        assert tmb==['van_toi','bao_oan'], tmb
        bo=tm.locator('[data-vkt-tm="bao_oan"]');assert 'rừng phong' in bo.inner_text(), bo.inner_text()
        vt=tm.locator('[data-vkt-tm="van_toi"]');assert vt.get_by_role('button',name='Bồi thường · 50 LT').count()==1, vt.inner_text()
        bo.get_by_role('button',name='Nhận lời thách đấu').click();page.wait_for_timeout(250)
        calls=[c for c in page.evaluate('calls') if c[0]=='action' and c[2]=='vkt_ta_mach_tm']
        assert calls and calls[-1][3]['branch']=='bao_oan' and calls[-1][3]['cost']==0, calls
        page.screenshot(path=f'/home/claude/work_tmp/td120_du_tm_{w}.png',full_page=True)
        assert not errs, errs
        page.close()
    b.close()
print('PASS TD120 DU/TM UI (mock)')
