"""RC76: giao diện Bệnh Kiều, khôi phục tài sản mod, thương lượng/tái ngộ Tà Mạch. Chromium + mock, KHÔNG phải game thật."""
from pathlib import Path
import io
from PIL import Image as _I
code=(Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0]
exec(code)
CLOUD=Path(__file__).resolve().parent.parent/'docs'/'anh_goc_cloud'
def png(w,h):
    b=io.BytesIO();_I.new('RGB',(w,h),(190,180,160)).save(b,'PNG');return b.getvalue()
P34,P169=png(576,768),png(1280,720)
def serve(route):
    url=route.request.url
    if url.startswith('https://res.cloudinary.com/'):
        f=CLOUD/url.rsplit('/',1)[-1]
        if f.exists(): return route.fulfill(status=200,body=f.read_bytes(),headers={'content-type':'image/webp'})
        return route.fulfill(status=200,body=P34 if any(k in f.name for k in ('than_mat_','bat_coc','thu_han')) else P169,headers={'content-type':'image/png'})
    return route.fulfill(status=200,body='<html><head><meta charset="utf-8"></head><body style="background:#e3ddcb"></body></html>',headers={'content-type':'text/html'})
RUN='''()=>{state.run={seed:'s',kiep:1,nam:80,banDo:'m',viTri:'p',noiChon:{p:{dongPhu:{}}},nhanVat:{ten:'A',tuoi:60,canhGioi:3,linhThach:900,tuiDo:{},kinhMach:{manh:[],mastery:{}},familiars:[]},
  npc:{bk:{ten:'Tô Ôn',song:true,gioiTinh:'nu',namSinh:20,danhPhan:'bang_huu'},
       cap:{ten:'Lục Chân',song:true,gioiTinh:'nu',namSinh:20,danhPhan:'ke_thu',canhGioi:4,factionRank:'core_disciple',theLuc:'slot.x',modJob:{mod:'van_kiep_tien_tai',label:'Giam giữ Tà Mạch',until:81}},
       old:{ten:'Mặc Ảnh',song:true,gioiTinh:'nam',namSinh:20,danhPhan:'quen_biet'}},
  modData:{van_kiep_tien_tai:{
    benhKieuV1:{scope:'s|1',seen:{bk:'ban'},npcs:{bk:{variant:'si_tinh',since:79,source:'ban',fromTaMach:true,trust:55,obsession:40,careYear:80,careCount:1,lastScene:{n:2,year:80,act:'o_ben'},maxYears:0,ended:''}}},
    modAssetsLostV1:{scope:'s|1',year:80,items:{'item.van_kiep_tien_tai_am_duong_bo_nguyen_quyet':1},mastery:{'item.van_kiep_tien_tai_am_duong_bo_nguyen_quyet':0.5},pets:[{id:'p1',template:'enemy.van_kiep_tien_tai_ly_long',name:'Ly Long Ấu Tử'}]}},
   vkt_ta_mach:{schema:'vkt-ta-mach/1',scope:'s:1',path:'ta',heat:6,karma:4,ink:0,offers:{},contracts:{},journal:[],
     captives:{cap:{site:{map:'m',slot:'p'},since:79,stage:'giam',stageYear:80,place:'dia_lao',toCaptor:40,toCaptive:40,hatred:30,faction:'chanh',core:true,gender:'nu',careYear:-999,careCount:0,lastTraKhao:-999,lastMove:-999,lastEvent:null}},
     captiveHistory:{old:{site:{map:'m',slot:'p'},name:'Mặc Ảnh',faction:'ta',gender:'nam',core:true,times:1,firstYear:70,lastYear:75,outcome:'chuoc',outcomeYear:75,toCaptor:80,toCaptive:75,hatred:10,peakCaptor:80,peakHatred:40,ending:'luu_luyen',ransom:300,reunions:1,lastReunion:76,bond:'tai_ngo'}},
     reunionEvents:[{npcId:'old',name:'Mặc Ảnh',scene:'tai_ngo',year:76,faction:'ta',gender:'nam'}]}}};}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in ((1280,860),(390,844)):
        page=b.new_page(viewport={'width':w,'height':h});errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
        page.route('http://game.test/**',serve);page.route('https://res.cloudinary.com/**',serve);page.goto('http://game.test/')
        page.add_script_tag(content=src);page.evaluate(fixture);page.evaluate(RUN)
        acts=lambda:[c for c in page.evaluate('calls') if c[0]=='action']
        # Bệnh Kiều
        page.evaluate("()=>{const el=document.createElement('div');el.id='bk';document.body.append(el);panels.get('benh_kieu_rc76').mount(el);}")
        card=page.locator('#bk [data-vkt-benh-kieu="bk"]');assert card.count()==1
        t=card.inner_text();assert 'Ôn Nhu' in t and 'từng bị bạn giam giữ' in t and 'Tin cậy 55/100' in t, t
        page.wait_for_timeout(600)
        srcs=page.evaluate("[...document.querySelectorAll('#bk img')].map(i=>[i.src.split('/').pop(),i.naturalWidth,i.naturalHeight])")
        assert ['benh_kieu_on_nhu_nu_02.webp',1280,720] in srcs, srcs
        assert any(s[0]=='benh_kieu_si_tinh_nu.webp' for s in srcs), srcs
        card.get_by_role('button',name='Xoa dịu').click();page.wait_for_timeout(200)
        assert acts()[-1][2]=='benh_kieu_tuong_tac_rc76' and acts()[-1][3]=={'npcId':'bk','act':'xoa_diu'}, acts()[-1]
        page.screenshot(path=f'/home/claude/work_tmp/rc76_bk_{w}.png',full_page=True)
        # Khôi phục tài sản
        page.evaluate("()=>{const el=document.createElement('div');el.id='kp';document.body.append(el);panels.get('khoi_phuc_rc72').mount(el);}")
        box=page.locator('#kp [data-vkt-lost-assets]');assert box.count()==1
        assert 'Ly Long Ấu Tử' in box.inner_text()
        go=box.get_by_role('button',name='Khôi phục vào túi');go.click()
        box.get_by_role('button',name='Bấm lần nữa để xác nhận').click();page.wait_for_timeout(200)
        assert acts()[-1][2]=='khoi_phuc_tai_san_rc76' and acts()[-1][3]=={'confirmed':True}, acts()[-1]
        # Tà Mạch: thương lượng + tái ngộ
        page.evaluate("()=>{const el=document.createElement('div');el.id='tm';document.body.append(el);panels.get('ta_mach').mount(el);}")
        cap=page.locator('#tm [data-vkt-captive="cap"]');t=cap.inner_text()
        assert 'Tông môn đề nghị chuộc 6000 LT' in t, t
        for n in ('Nhận tiền chuộc','Thả không lấy tiền'): assert cap.get_by_role('button',name=n).count()==1
        tm=page.locator('#tm');assert 'Được chuộc (Lưu luyến)' in tm.inner_text() and 'đã tái ngộ' in tm.inner_text()
        tm.get_by_role('button',name='Tái ngộ').click();page.wait_for_timeout(200)
        assert acts()[-1][2]=='vkt_ta_mach_tai_ngo' and acts()[-1][3]['npcId']=='old', acts()[-1]
        page.wait_for_timeout(500)
        rs=page.evaluate("[...document.querySelectorAll('#tm img')].map(i=>i.src.split('/').pop())")
        assert 'thanh_tu_ma_mon_hau_truyen_tai_ngo.webp' in rs, rs
        assert not errs, errs
        page.close()
    b.close()
print('PASS RC76 giao diện Bệnh Kiều, khôi phục tài sản, thương lượng/tái ngộ (mock)')
