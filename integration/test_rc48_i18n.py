"""RC48: kiểm thử lớp dịch EN/ZH bằng Chromium thật + mock game (không phải game thật).
Chạy: python3 -I integration/test_rc48_i18n.py [thư mục ảnh chụp]"""
import json, re, sys
from pathlib import Path
here = Path(__file__).resolve().parent
exec((here/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0])
shots = Path(sys.argv[1]) if len(sys.argv) > 1 else None
if shots: shots.mkdir(parents=True, exist_ok=True)
VI = re.compile(r'[À-ɏḀ-ỿ]')

def setup_lang(browser, width, height, lang, store=None):
    page = browser.new_page(viewport={'width': width, 'height': height}, device_scale_factor=1)
    page.set_default_timeout(5000); errs = []; page.on('pageerror', lambda e: errs.append(str(e)))
    page.set_content('<html><head><meta charset="utf-8"></head><body style="background:#e3ddcb"><button id="outside">Game</button></body></html>')
    page.evaluate(f"document.documentElement.lang='{lang}'")
    page.add_script_tag(content=src)
    fx = fixture
    if store is not None:
        fx = fixture.replace("window.logs=[];", "window.logs=[];window.__seed=" + json.dumps(store) + ";", 1).replace("const storage=new Map();", "const storage=new Map(Object.entries(window.__seed||{}));", 1)
    page.evaluate(fx)
    return page, errs

def leftovers(page):
    return page.evaluate('''()=>{const root=document.querySelector('#vkt-tien-duyen-hub-rc39').shadowRoot;const out=[];
      const tw=document.createTreeWalker(root,4);let n;while(n=tw.nextNode()){const p=n.parentElement;if(p&&p.closest('style,script,[data-vkt-skip],textarea'))continue;const t=n.nodeValue.trim();if(t&&/[\\u00C0-\\u024F\\u1E00-\\u1EFF]/.test(t))out.push(t.slice(0,90));}
      root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(e=>{for(const a of ['placeholder','title','aria-label']){const v=e.getAttribute(a);if(v&&/[\\u00C0-\\u024F\\u1E00-\\u1EFF]/.test(v))out.push(a+': '+v.slice(0,90));}});
      return out;}''')

problems = []
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    # 1) Tiếng Việt: không đổi gì
    page, errs = setup_lang(browser, 1280, 860, 'vi')
    page.get_by_role('button', name='Mở Trung tâm Tiên Duyên', exact=True).click()
    vi_txt = page.locator('.window').inner_text()
    assert 'Tổng quan' in vi_txt and 'Bản dịch · Translation' in vi_txt, vi_txt[:300]
    assert page.evaluate('window.vktI18n.active()') is False
    if errs: problems.append(('vi', errs))
    page.close()
    # 2) English / 中文: hub + từng mục
    for lang in ('en', 'zh'):
        page, errs = setup_lang(browser, 1280, 860, lang)
        assert page.evaluate('window.vktI18n.active()') is True
        # RC61: câu mới (Dịch Ước, Bảo khố, Bếp Linh, Đồng hành) đã có bản dịch, kể cả câu ghép và mẫu có biến.
        got = page.evaluate('''()=>["Tụ hội Dịch Ước","Đã đủ số người đồng hành (tối đa 2). Hãy cho một người rời đi trước.",
          "Lâm A dùng Cháo Linh Túc, hảo cảm 40 → 47 (năm nay 7/15).","Tín Nhiệm Tâm Giao 12/100","Cần đạt Kết Đan để đổi cuốn này.","Trang 2/5","Độ khó bếp","Khuôn linh thú đã đổi; hãy chọn lại."].map(s=>window.vktI18n.tx(s))''')
        print('rc61', lang, got)
        for g in got:
            assert not any(c in g for c in 'ụồảướđ'), (lang, got)
        # nút Tiên Tài trong dock/launcher cũng phải được dịch (ngoài shadow DOM)
        page.locator('.launcher').click(); page.wait_for_selector('.window')
        names = page.locator('.nav-btn').all_inner_texts()
        print(lang, 'menu:', [n.replace('\n', ' ') for n in names][:8])
        if shots: page.screenshot(path=str(shots/f'hub_{lang}.png'))
        total_left = {}
        for i in range(page.locator('.nav-btn').count()):
            page.locator('.nav-btn').nth(i).click(); page.wait_for_timeout(120)
            left = leftovers(page)
            label = page.locator('.nav-btn').nth(i).inner_text().replace('\n', ' ')
            total_left[label] = left
            if shots and i in (0, 5, 12): page.screenshot(path=str(shots/f'hub_{lang}_{i}.png'))
        bad = {k: v for k, v in total_left.items() if v}
        print(lang, 'mục còn chữ Việt:', sum(len(v) for v in bad.values()), '/', len(total_left), 'mục')
        for k, v in bad.items(): print('   ', k, '→', v[:6])
        if errs: problems.append((lang, errs))
        page.close()
    # 3) Bảng Bản dịch: chỉnh, lưu, áp dụng lại
    page, errs = setup_lang(browser, 1280, 860, 'en')
    page.locator('.launcher').click(); page.wait_for_selector('.window')
    page.locator('.nav-btn').filter(has_text='Translations').first.click()
    page.get_by_placeholder('Search Vietnamese or translated text').fill('Điện Nghị Sự')
    page.wait_for_timeout(400)
    cards = page.locator('.vkt-i18n .box textarea')
    print('kết quả tìm:', page.locator('.vkt-i18n .src').all_inner_texts()[:4])
    first_src = page.locator('.vkt-i18n .src').first.inner_text()
    assert 'Điện Nghị Sự' in first_src, first_src   # cột gốc không bị dịch lại
    idx = [s.strip() for s in page.locator('.vkt-i18n .src').all_inner_texts()].index('Điện Nghị Sự')
    card = page.locator('.vkt-i18n .src').nth(idx).locator('xpath=..')
    card.locator('textarea').fill('Council Hall XYZ'); card.get_by_role('button', name='Save', exact=True).click()
    stored = page.evaluate("JSON.parse(localStorage.getItem('vkt-tien-duyen:i18n-override:v1'))")
    print('override:', stored['en'])
    assert any('Council Hall XYZ' == v for v in stored['en'].values())
    # biến phải giữ nguyên
    page.get_by_placeholder('Search Vietnamese or translated text').fill('Xem thử tranh')
    page.wait_for_timeout(400)
    ta = page.locator('.vkt-i18n .box textarea').first; ta.fill('Preview art'); page.get_by_role('button', name='Save', exact=True).first.click()
    status = page.locator('.vkt-i18n .status').inner_text(); print('status thiếu biến:', status)
    assert 'variables' in status.lower() or '{name}' in status
    # xuất / nhập
    page.get_by_role('button', name='Export my edits').click(); page.wait_for_timeout(200)
    exported = page.locator('.vkt-i18n textarea').last.input_value(); assert 'Council Hall XYZ' in exported
    if shots: page.screenshot(path=str(shots/'panel_ban_dich_en.png'))
    seed = page.evaluate("Object.fromEntries([['vkt-tien-duyen:i18n-override:v1',localStorage.getItem('vkt-tien-duyen:i18n-override:v1')]])")
    if errs: problems.append(('panel', errs))
    page.close()
    page, errs = setup_lang(browser, 1280, 860, 'en', store=seed)
    page.locator('.launcher').click(); page.wait_for_selector('.window')
    nav_txt = page.locator('.sidebar').inner_text()
    print('có bản chỉnh:', 'Council Hall XYZ' in nav_txt)
    assert 'Council Hall XYZ' in nav_txt, nav_txt[:400]
    if errs: problems.append(('override', errs))
    page.close()
    # 4) registerBoot gọi đúng API chính thức (mock)
    page, errs = setup_lang(browser, 800, 600, 'en')
    res = page.evaluate('''()=>{const calls=[];const m={log(){},addUiStrings:(l,o)=>calls.push(['ui',l,Object.keys(o).length]),addTranslation:(l,o)=>{const f=Object.keys(o);let n=0;for(const k of f)for(const id in o[k])n+=Object.keys(o[k][id]).length;calls.push(['tr',l,f.length,n,f[0]]);}};
      window.vktI18n.registerBoot(m);return calls;}''')
    print('registerBoot:', res)
    assert [c[0] for c in res] == ['ui', 'tr', 'ui', 'tr'] and res[1][3] == res[3][3] == 462, res
    # 5) hàm tx: mẫu có biến, mảnh, tên người
    out = page.evaluate('''()=>["Xem thử tranh · Tần Hàn · Ôm","Đạo Lữ","  Đạo Lữ  ","Một câu tuyệt đối không có trong từ điển ăn nhập","Tần Hàn"].map(s=>window.vktI18n.tx(s))''')
    print('tx:', out)
    assert out[1] == 'Dao Companion' and out[2] == '  Dao Companion  ' and out[4] == 'Tần Hàn', out
    page.close()
    # 6) điện thoại + zh dài
    for w, h in ((390, 844), (360, 640)):
        page, errs = setup_lang(browser, w, h, 'zh')
        page.locator('.launcher').click(); page.wait_for_selector('.window')
        check_bounds(page)
        if shots: page.screenshot(path=str(shots/f'hub_zh_{w}.png'))
        if errs: problems.append(('mobile', errs))
        page.close()
    browser.close()
if problems:
    for pr in problems: print('LỖI:', pr)
    sys.exit(1)
print('PASS RC48 i18n (mock)')
