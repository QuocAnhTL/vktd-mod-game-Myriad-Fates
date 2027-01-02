"""RC77: Mộng Ảnh 6 loài trong hộp Ngự thú + bảng Lễ hội · Đại hôn · Tiền kiếp. Chromium + mock game, KHÔNG phải game thật."""
from pathlib import Path
import re, io
from PIL import Image as _I
exec((Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0])
src50=(Path(__file__).resolve().parent/'test_rc50_ui.py').read_text()
FAM=re.search(r"FAM = r'''(.*?)'''",src50,re.S).group(1)
def png(w,h):
    b=io.BytesIO();_I.new('RGB',(w,h),(190,180,160)).save(b,'PNG');return b.getvalue()
P34,P169=png(543,724),png(1280,720)
seen=[]
def cloud(route):
    url=route.request.url;seen.append(url.rsplit('/',1)[-1])
    assert '/tien_duyen_mo_rong_112/' in url or '/v1/' in url or '/upload/' in url, url
    route.fulfill(status=200,body=P34 if '_hoa_hinh_n' in url and url.endswith(('_nam.webp','_nu.webp')) else P169,headers={'content-type':'image/png'})
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for w, h in ((1280, 860), (390, 844)):
        page, errs = setup(browser, w, h)
        page.route('https://res.cloudinary.com/**',cloud)
        page.evaluate("""()=>{const b=document.createElement('base');b.href='https://test.invalid/';document.head.append(b)}""")
        page.route('https://test.invalid/mods/van_kiep_tien_tai/ui/**',
                   lambda route:route.fulfill(path=str(Path(__file__).resolve().parents[1]/'ui'/route.request.url.split('/')[-1]),content_type='image/webp'))
        page.evaluate("""()=>{tt.core['familiar/pet']={currentMonth:y=>Math.floor(y*12)};
          state.run={seed:'s',kiep:1,nam:70+6/12,nhanVat:{ten:'Tần Hàn',canhGioi:2,tuoi:60,linhThach:10,tuiDo:{},familiars:[
            {id:'L1',kind:'thu',template:'enemy.ly_long',name:'Ly Long'},{id:'U1',kind:'thu',template:'enemy.liet_khong_ung',name:'Ưng'},{id:'Q1',kind:'thu',template:'enemy.huyen_quy',name:'Quy'}]},
          npc:{d:{ten:'Lâm Uyển',song:true,gioiTinh:'nu',danhPhan:'dao_lu',namSinh:40},f:{ten:'Bạn',song:true,gioiTinh:'nam',danhPhan:'tri_ky',namSinh:40}},
          modData:{van_kiep_tien_tai:{beastTrustV1:{L1:{scope:'s|1',template:'enemy.ly_long',trust:55}},beastCompanionRc36:{U1:{scope:'s|1',month:-1,trust:35,history:[]}},familiarGenders:{Q1:'nam'},
            tienDuyenLeHoiV1:{scope:'s|1',fest:{},wed:{},past:{year:69,seen:{loi_hua_luan_hoi:{year:69,gender:'nam',link:'d'}}},log:[{y:69,t:'Mộng Ảnh tiền kiếp · Lời hứa luân hồi'}]}}}};}""")
        page.evaluate(FAM); page.evaluate("document.getElementById('outside').click()"); page.wait_for_timeout(250)
        page.locator('#vkt-native-familiar-bridge button').nth(1).click(); page.wait_for_timeout(200)
        box = page.locator('#vkt36-beast-compact'); assert box.is_visible()
        ma = page.locator('#vkt77-mong-anh')
        # Ly Long: Tri giác cũ (nữ) + Mộng Ảnh v2 nữ mặc định
        assert ma.is_visible() and 'Mộng Ảnh · Ly Long · nữ' in ma.inner_text(), ma.inner_text()
        assert ma.get_by_role('button',name='Trà đạo').is_enabled() and ma.get_by_role('button',name='Thủy liên').is_enabled()
        assert ma.get_by_role('button',name='Nam').count()==1, 'Ly Long được chọn Mộng Ảnh nam'
        assert page.locator('#vkt51-ly-long-tri-giac').get_by_role('button',name='Ôm',exact=True).is_visible()
        # Ưng: chưa có giới tính → phải chọn
        box.locator('select').first.select_option('U1'); page.wait_for_timeout(150)
        assert not page.locator('#vkt51-ly-long-tri-giac').is_visible()
        t=ma.inner_text();assert 'Liệt Không Ưng' in t and 'Chọn Mộng Ảnh (một lần)' in t, t
        assert ma.locator('button[data-vkt77-kind]').count()==0
        ma.get_by_role('button',name='Nữ').click();page.wait_for_timeout(200)
        acts=[c for c in page.evaluate('calls') if c[0]=='action'];assert acts[-1][2]=='mong_anh_gioi_tinh_rc77' and acts[-1][3]['gender']=='nu', acts[-1]
        page.evaluate("()=>{state.run.modData.van_kiep_tien_tai.mongAnhGenderV1={U1:{scope:'s|1',gender:'nu'}};state.run={...state.run};}")
        box.locator('select').first.select_option('Q1'); page.wait_for_timeout(100); box.locator('select').first.select_option('U1'); page.wait_for_timeout(200)
        assert ma.get_by_role('button',name='Xoa đầu').is_enabled() and ma.get_by_role('button',name='Vuốt cánh').is_enabled()
        # Chỉ ghi lời gọi, chưa đổi save. Dù mock cũ trả {ok:true} cũng không được kể thành công.
        ma.get_by_role('button',name='Vuốt cánh').click();page.wait_for_timeout(100)
        assert ['modal','Ưng · Vuốt cánh'] not in page.evaluate('calls')
        # Mô phỏng biên nhận thật trong save và giá trị trả về undefined.
        page.evaluate("""()=>{const record=tt.game.modAction;
          tt.game.modAction=(owner,key,args)=>{
            record(owner,key,args);
            if(key==='mong_anh_tri_giac_rc77'){
              const run=state.run, d=run.modData[owner];
              d.mongAnhRc77={[args.id]:{scope:run.seed+'|'+run.kiep,month:Math.floor(run.nam*12),kind:args.kind,gender:'nu',year:Math.floor(run.nam)}};
              d.beastCompanionRc36[args.id].trust++;
              tt.game.modAction=record;
            }
          };
        }""")
        ma.get_by_role('button',name='Vuốt cánh').click();page.wait_for_timeout(250)
        calls=page.evaluate('calls');acts=[c for c in calls if c[0]=='action']
        assert acts[-1][2]=='mong_anh_tri_giac_rc77' and acts[-1][3]['kind']=='so_canh', acts[-1]
        assert ['modal','Ưng · Vuốt cánh'] in calls, [c for c in calls if c[0]=='modal']
        # Huyền Quy: khóa theo giới tính cá thể (nam)
        box.locator('select').first.select_option('Q1'); page.wait_for_timeout(150)
        t=ma.inner_text();assert 'Huyền Quy · nam' in t and 'Theo giới tính của cá thể' in t and 'Luận đạo · cần 20' in t, t
        page.screenshot(path=f'/home/claude/work_tmp/rc77_mong_anh_{w}.png')
        # Bảng Lễ hội
        page.evaluate("()=>document.querySelectorAll('.ui-familiar').forEach(x=>x.style.display='none')")
        page.evaluate("()=>{const el=document.createElement('div');el.id='lh';document.body.append(el);panels.get('le_hoi_rc77').mount(el);}")
        lh=page.locator('#lh');fest=lh.locator('[data-vkt-le-hoi="fest"]')
        assert 'Đang mùa Thất Tịch' in fest.inner_text() and 'Lâm Uyển' in fest.inner_text() and 'Bạn' not in fest.inner_text().replace('Bạn chưa',''), fest.inner_text()
        fest.get_by_role('button',name='Cùng dự lễ').click();page.wait_for_timeout(200)
        acts=[c for c in page.evaluate('calls') if c[0]=='action' and c[2]!='sao_luu_tai_san_rc76'];assert acts[-1][2]=='le_hoi_rc77' and acts[-1][3]=={'fest':'that_tich','npcId':'d','choice':'nhan'}, acts[-1]
        wed=lh.locator('[data-vkt-le-hoi="wed"]');wed.get_by_role('button',name='Cử hành Đại hôn').click()
        wed.locator('select').select_option('ma_mon');wed.get_by_role('button',name='Xác nhận cử hành').click();page.wait_for_timeout(200)
        acts=[c for c in page.evaluate('calls') if c[0]=='action' and c[2]=='dai_hon_rc77'];assert acts and acts[-1][3]=={'npcId':'d','style':'ma_mon','confirmed':True}, acts
        past=lh.locator('[data-vkt-le-hoi="past"]');t=past.inner_text()
        assert 'Linh thú đợi chủ' in t and 'cần Huyền Quy' not in t and 'giống Lâm Uyển' in t and 'không có gì chứng minh' in t, t
        page.wait_for_timeout(500)
        imgs=page.evaluate("[...document.querySelectorAll('#lh img')].map(i=>[i.dataset.vktLeHoiArt,i.naturalWidth])")
        assert ['tien_kiep_loi_hua_luan_hoi_nam.webp',1280] in imgs, imgs
        # đã dự lễ + đã cưới: trạng thái mới hiện tranh
        page.evaluate("()=>{const d=state.run.modData.van_kiep_tien_tai.tienDuyenLeHoiV1;d.fest={'70|that_tich':{npc:'d',choice:'nhan'}};d.wed={d:{year:70,style:'ma_mon'}};state.run={...state.run};panels.get('le_hoi_rc77').mount(document.getElementById('lh'));}")
        page.wait_for_timeout(500)
        imgs=[i[0] for i in page.evaluate("[...document.querySelectorAll('#lh img')].map(i=>[i.dataset.vktLeHoiArt,i.naturalWidth])")]
        assert 'le_hoi_that_tich_nu.webp' in imgs and 'dai_hon_ma_mon_nu.webp' in imgs, imgs
        page.screenshot(path=f'/home/claude/work_tmp/rc77_le_hoi_{w}.png',full_page=True)
        # Ảnh riêng: mục xem trước 96 ảnh
        page.evaluate("()=>{const el=document.createElement('div');el.id='art';document.body.append(el);panels.get('anh_rieng_rc36').mount(el);}")
        mo=page.locator('#art [data-vkt-mo-rong]');assert '(96 ảnh, chỉ xem)' in mo.inner_text(), mo.inner_text()
        assert page.locator('#art [data-vkt-mo-rong-preview]').count()==96
        assert page.locator('#art [data-vkt-ta-mach-preview]').count()==40, 'chỉ còn Bệnh Kiều và Động Phủ'
        mo.locator('summary').click();page.wait_for_timeout(300)
        for i in range(96): page.locator('#art [data-vkt-mo-rong-preview]').nth(i).scroll_into_view_if_needed()
        page.wait_for_timeout(500)
        bad=page.evaluate("[...document.querySelectorAll('#art [data-vkt-mo-rong-preview] img')].filter(i=>!i.naturalWidth).map(i=>i.alt)")
        assert not bad, bad
        assert not errs, errs
        page.close()
    browser.close()
assert all(n.endswith('.webp') for n in seen)
print('PASS RC77 UI (mock): Mộng Ảnh Ngự thú, Lễ hội, Đại hôn, Tiền kiếp, xem trước 96 ảnh')
