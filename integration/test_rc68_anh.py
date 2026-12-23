"""RC68: 7 cảnh Ôm/Gối đùi mới + thư viện 12 chân dung mẫu (Thánh tử/Thánh nữ, Bệnh Kiều). Chromium + mock, KHÔNG phải game thật."""
from pathlib import Path
code=(Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0]
exec(code)
UI=Path(__file__).resolve().parent.parent/'ui'
CLOUD=Path(__file__).resolve().parent.parent/'docs'/'anh_goc_cloud'
import io
from PIL import Image as _I
_b=io.BytesIO();_I.new('RGB',(576,768),(200,190,170)).save(_b,'PNG');PLACE=_b.getvalue()
_b=io.BytesIO();_I.new('RGB',(1280,720),(190,180,160)).save(_b,'PNG');WIDE=_b.getvalue()
PORTRAIT_KINDS=('than_mat_','bat_coc','thu_han_cuc_cao')
def serve(route):
    url=route.request.url
    if url.startswith('https://res.cloudinary.com/y9t6jwmc/image/upload/'):
        f=CLOUD/url.rsplit('/',1)[-1].split('?')[0]
        if f.exists(): return route.fulfill(status=200,body=f.read_bytes(),headers={'content-type':'image/webp'})
        if f.name.startswith('ta_mach_'):  # ảnh thật chỉ có trên cloud: mock đúng khổ (chân dung 576×768, sự kiện/nền 1280×720)
            return route.fulfill(status=200,body=PLACE if any(k in f.name for k in PORTRAIT_KINDS) else WIDE,headers={'content-type':'image/png'})
        return route.fulfill(status=404,body='')
    if '/mods/van_kiep_tien_tai/ui/' in url:
        f=UI/url.split('/ui/')[-1].split('?')[0]
        if f.exists(): return route.fulfill(status=200,body=f.read_bytes(),headers={'content-type':'image/webp'})
        return route.fulfill(status=404,body='')
    return route.fulfill(status=200,body='<html><head><meta charset="utf-8"></head><body style="background:#e3ddcb"></body></html>',headers={'content-type':'text/html'})
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in ((1280,860),(390,844)):
        page=b.new_page(viewport={'width':w,'height':h});errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
        page.route('http://game.test/**',serve);page.route('https://res.cloudinary.com/**',serve);page.goto('http://game.test/')
        page.add_script_tag(content=src);page.evaluate(fixture)
        page.evaluate("""()=>{state.run={seed:'s',kiep:1,nam:70,nhanVat:{ten:'A',canhGioi:3,tuiDo:{},familiars:[]},npc:{n1:{ten:'Lâm Thanh',song:true}},modData:{}};
          const el=document.createElement('div');el.id='art';document.body.append(el);window.artOff=panels.get('anh_rieng_rc36').mount(el);}""")
        page.locator('#art summary',has_text='Chân dung mẫu').click()
        btns=page.locator('#art [data-vkt-shared]')
        assert btns.count()==32, btns.count()
        for i in range(32): btns.nth(i).scroll_into_view_if_needed()
        page.wait_for_timeout(600)
        sizes=page.evaluate("[...document.querySelectorAll('#art [data-vkt-shared] img')].map(i=>[i.alt,i.naturalWidth,i.naturalHeight])")
        assert all(s[1]==576 and s[2]==768 for s in sizes), sizes
        labels=[s[0] for s in sizes]
        assert 'Tà Mạch · Thánh nữ chính đạo · thân mật cao' in labels and 'Tà Mạch · Thánh tử tà đạo · áp giải / thân mật thấp' in labels and 'Tà Mạch · Thánh nữ tà đạo · thù hận cực cao' in labels and 'Tà Mạch · Thánh tử chính đạo · mới bắt về / tra khảo' in labels and 'Thánh nữ · Chính đạo' in labels and 'Thánh tử · Tà đạo' in labels and 'Bệnh Kiều · Điên Cuồng · nam' in labels, labels
        # RC71: tranh sự kiện/nền chỉ xem, chỉ tải khi mở
        figs=page.locator('#art [data-vkt-ta-mach-preview]'); assert figs.count()==100, figs.count()  # RC76: +56
        assert page.evaluate("[...document.querySelectorAll('#art [data-vkt-ta-mach-preview] img')].every(i=>!i.getAttribute('src'))")
        page.locator('#art summary',has_text='Tranh sự kiện').click(); page.wait_for_timeout(300)
        for i in range(100): page.locator('#art [data-vkt-ta-mach-preview]').nth(i).scroll_into_view_if_needed()
        page.wait_for_timeout(900)
        ev=page.evaluate("[...document.querySelectorAll('#art [data-vkt-ta-mach-preview] img')].map(i=>[i.alt,i.naturalWidth,i.naturalHeight])")
        assert all(e[1]==1280 and e[2]==720 for e in ev), [e for e in ev if e[1]!=1280][:3]
        assert 'Thánh nữ chính đạo · chữa thương' in [e[0] for e in ev] and 'Nền · Địa lao' in [e[0] for e in ev]
        api2=page.evaluate("[vktTienDuyenPortraits.taMach.url({faction:'ta',gender:'nu',scene:'tra_khao'}),vktTienDuyenPortraits.taMach.background('on_tuyen').aspect]")
        assert api2[0].startswith('https://res.cloudinary.com/y9t6jwmc/image/upload/v') and api2[0].endswith('/ta_mach_bat_coc_ta_dao_nu.webp') and api2[1]=='16:9', api2
        # lookup API
        api=page.evaluate("[window.vktTienDuyenPortraits.file('thanh','ta','nu'),window.vktTienDuyenPortraits.file('benh_kieu','si_tinh','nam'),window.vktTienDuyenPortraits.file('thanh','x','nu')]")
        assert api==['ta_dao_nu.webp','benh_kieu_si_tinh_nam.webp',None], api
        # gán cho NPC đang chọn
        page.select_option('#art select','npc:n1')
        btns.filter(has_text='Thánh nữ · Chính đạo').click(); page.wait_for_timeout(900)
        toasts=[c[1] for c in page.evaluate('calls') if c[0]=='toast']
        assert any('Đã dùng' in t and 'Lâm Thanh' in t for t in toasts), toasts
        bb=page.locator('#art').bounding_box(); assert bb['x']+bb['width']<=w+1
        page.screenshot(path=f'/home/claude/work_tmp/rc68_art_{w}.png',full_page=True)
        assert not errs, errs
        page.evaluate('window.artOff&&window.artOff()'); page.close()
    b.close()
print('PASS RC68 thư viện chân dung (mock)')
