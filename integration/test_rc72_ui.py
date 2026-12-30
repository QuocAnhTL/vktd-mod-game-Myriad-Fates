"""RC72: giao diện Giam Giữ (Tà Mạch) và Khôi phục dữ liệu linh thú. Chromium + mock, KHÔNG phải game thật."""
from pathlib import Path
import io
from PIL import Image as _I
code=(Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0]
exec(code)
def png(w,h):
    b=io.BytesIO();_I.new('RGB',(w,h),(190,180,160)).save(b,'PNG');return b.getvalue()
P34,P169=png(576,768),png(1280,720)
seen=[]
def serve(route):
    url=route.request.url
    if url.startswith('https://res.cloudinary.com/'):
        seen.append(url.rsplit('/',1)[-1])
        name=url.rsplit('/',1)[-1]
        wide=any(k in name for k in ('_om_','_chua_thuong_','_dut_an_','_xoa_dau_','_goi_dui_','_dao_thoat_','_phan_kich_','_tra_tu_do_','_tu_nguyen_o_lai_','_nen_'))
        return route.fulfill(status=200,body=P169 if wide else P34,headers={'content-type':'image/png'})
    return route.fulfill(status=200,body='<html><head><meta charset="utf-8"></head><body style="background:#e3ddcb"></body></html>',headers={'content-type':'text/html'})
RUN='''()=>{state.run={seed:'s',kiep:1,nam:72,banDo:'m',viTri:'p',noiChon:{p:{dongPhu:{}}},nhanVat:{tuoi:40,ten:'A',canhGioi:3,linhThach:900,tuiDo:{},
  familiars:[{id:'new1',template:'enemy.van_kiep_tien_tai_ly_long',name:'Ly Long Ấu Tử'}]},
  npc:{foe:{ten:'Bạch Tuyết Y',song:true,gioiTinh:'nu',namSinh:20,danhPhan:'ke_thu',modJob:{mod:'van_kiep_tien_tai',label:'Giam giữ Tà Mạch',until:73}},
       bs:{ten:'Bành Sương',song:true,gioiTinh:'nu',namSinh:20,danhPhan:'hiem_khich',modJob:{mod:'van_kiep_tien_tai',label:'Giam giữ Tà Mạch',until:73}},
       x:{ten:'Lạ Khách',song:true,gioiTinh:'nam',namSinh:20,danhPhan:'quen_biet'}},
  modData:{van_kiep_tien_tai:{beastTrustV1:{old1:{scope:'s|1',template:'enemy.van_kiep_tien_tai_ly_long',trust:45}}},
    vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'s:1',path:'ta',heat:6,karma:4,ink:0,offers:{},contracts:{},journal:[],
      captureChances:{x:72},
      captives:{bs:{site:{map:'m',slot:'p'},since:72,stage:'ap_giai',stageYear:72,place:'phong_giam_cao_cap',toCaptor:10,toCaptive:10,hatred:60,faction:null,core:false,gender:'nu',careYear:-999,careCount:0,lastTraKhao:-999,lastMove:-999,lastEvent:null},foe:{site:{map:'m',slot:'p'},since:70,stage:'giam',stageYear:72,place:'dia_lao',toCaptor:75,toCaptive:72,hatred:10,faction:'chanh',core:true,gender:'nu',careYear:72,careCount:1,lastTraKhao:-999,lastMove:-999,lastEvent:{kind:'chua_thuong',year:72}}},
      captiveEvents:[{npcId:'z',name:'Mặc Ảnh',kind:'dao_thoat',year:71,faction:'ta',gender:'nam'}]}}};}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in ((1280,860),(390,844)):
        page=b.new_page(viewport={'width':w,'height':h});errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
        page.route('http://game.test/**',serve);page.route('https://res.cloudinary.com/**',serve);page.goto('http://game.test/')
        page.add_script_tag(content=src);page.evaluate(fixture);page.evaluate(RUN)
        page.evaluate("()=>{const el=document.createElement('div');el.id='tm';document.body.append(el);window.off1=panels.get('ta_mach').mount(el);}")
        card=page.locator('#tm [data-vkt-captive="foe"]');assert card.count()==1
        txt=card.inner_text();assert 'Đang giam' in txt and 'Người ấy với bạn 75/100' in txt and 'Thù hận 10/100' in txt, txt
        for t_ in ('Tra khảo','Chữa thương · 60 LT','Đút ăn · 30 LT','Xoa đầu','Trả tự do'): assert card.get_by_role('button',name=t_,exact=True).count()==1,t_
        for t_ in ('Ôm','Gối đùi'): assert card.get_by_role('button',name=t_,exact=True).count()==0,t_ # RC89: còn là tù nhân thì không có
        assert card.get_by_role('button',name='Gối đùi',exact=True).count()==0,'gối đùi cần thân mật 80'
        page.wait_for_timeout(700)
        srcs=page.evaluate("[...document.querySelectorAll('#tm img')].map(i=>i.src.split('/').pop())")
        assert 'ta_mach_chua_thuong_chanh_dao_nu.webp' in srcs and 'ta_mach_than_mat_cao_chanh_dao_nu.webp' in srcs and 'ta_mach_dao_thoat_ta_dao_nam.webp' not in srcs, srcs
        assert page.locator('#tm').get_by_text('Lạ Khách · bị bạn đánh bại năm 72').count()==1
        bs=page.locator('#tm [data-vkt-captive="bs"]');assert 'Kiểu tranh' in bs.inner_text()
        bsrc=page.evaluate("[...document.querySelectorAll('#tm [data-vkt-captive=\"bs\"] img')].map(i=>i.src.split('/').pop())")
        assert 'ta_mach_than_mat_thap_chanh_dao_nu.webp' not in bsrc and 'ta_mach_nen_phong_giam_cao_cap.webp' in bsrc, bsrc
        assert page.locator('#tm').get_by_role('button',name='Bắt giữ',exact=True).count()==0
        assert page.locator('#tm').get_by_text('tối đa 2 người',exact=False).count()>=1
        card.get_by_role('button',name='Xoa đầu',exact=True).click();page.wait_for_timeout(200)
        acts=[c for c in page.evaluate('calls') if c[0]=='action'];assert acts[-1][3]['act']=='xoa_dau',acts[-1]
        bb=page.locator('#tm').bounding_box();assert bb['x']+bb['width']<=w+1
        page.screenshot(path=f'/home/claude/work_tmp/rc72_tm_{w}.png',full_page=True)
        page.evaluate('window.off1&&window.off1()')
        # Khôi phục dữ liệu linh thú
        page.evaluate("()=>{const el=document.createElement('div');el.id='kp';document.body.append(el);window.off2=panels.get('khoi_phuc_rc72').mount(el);}")
        row=page.locator('#kp [data-vkt-restore="old1"]');assert row.count()==1
        assert 'Tín Nhiệm 45/100' in row.inner_text()
        btn=row.get_by_role('button');btn.click();assert 'xác nhận' in btn.inner_text()
        btn.click();page.wait_for_timeout(200)
        acts=[c for c in page.evaluate('calls') if c[0]=='action']
        assert acts[-1][1]=='van_kiep_tien_tai' and acts[-1][2]=='khoi_phuc_linh_thu_rc72' and acts[-1][3]=={'from':'old1','to':'new1','confirmed':True},acts[-1]
        page.screenshot(path=f'/home/claude/work_tmp/rc72_kp_{w}.png',full_page=True)
        assert not errs, errs
        page.close()
    b.close()
print('PASS RC72 giao diện Giam Giữ + Khôi phục (mock)')
