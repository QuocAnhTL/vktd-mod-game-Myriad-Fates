"""RC47: bố cục Trung tâm Tiên Duyên trên điện thoại bằng Chrome thật: mục Ủng hộ không được đè lên menu / nội dung.
Chạy:  VKT_CHROME=/usr/bin/google-chrome python3 -I integration/test_rc47_layout.py [thư mục ảnh chụp]
Bỏ qua nếu không có Chrome. Dùng mock của test_rc40_ui (không phải game thật)."""
import os, sys
from pathlib import Path
chrome = os.environ.get('VKT_CHROME') or next((c for c in ('/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser') if Path(c).exists()), None)
if not chrome:
    print('BỎ QUA RC47 layout: không có Chrome/Chromium (đặt VKT_CHROME).'); sys.exit(0)
here = Path(__file__).resolve().parent
exec((here/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0])
shots = Path(sys.argv[1]) if len(sys.argv) > 1 else None
if shots: shots.mkdir(parents=True, exist_ok=True)

def rects(page):
    return page.evaluate('''()=>{const r=document.querySelector('#vkt-tien-duyen-hub-rc39').shadowRoot;
      const b=s=>{const e=r.querySelector(s);if(!e)return null;const q=e.getBoundingClientRect();return {x:q.x,y:q.y,w:q.width,h:q.height,b:q.bottom,r:q.right,vis:q.width>0&&q.height>0}};
      return {side:b('.sidebar'),nav:b('.nav'),donate:b('.donate'),donateBody:b('.donate-body'),content:b('.content'),win:b('.window'),
        donateParent:r.querySelector('.donate')?.parentElement?.className, qr:b('.donate-qr')}}''')

def overlap(a, b):
    return a and b and a['vis'] and b['vis'] and a['x'] < b['r']-1 and b['x'] < a['r']-1 and a['y'] < b['b']-1 and b['y'] < a['b']-1

problems = []
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=chrome, args=['--no-sandbox'])
    for (w, h, label) in [(390, 844, 'dien_thoai'), (360, 640, 'dien_thoai_nho'), (844, 390, 'dien_thoai_ngang'), (1280, 860, 'may_tinh')]:
        page, errs = setup(browser, w, h)
        page.locator('.launcher').click()
        page.wait_for_selector('.window')
        before = rects(page)
        page.locator('.donate-summary').first.evaluate('(e)=>e.click()')
        page.wait_for_timeout(250)
        page.evaluate("()=>document.querySelector('#vkt-tien-duyen-hub-rc39').shadowRoot.querySelector('.donate-summary').scrollIntoView({block:'start'})")
        page.wait_for_timeout(150)
        after = rects(page)
        if shots: page.screenshot(path=str(shots/f'{label}_donate_mo.png'))
        # 1) Ủng hộ không được đè lên thanh menu (nav) của thanh bên
        if overlap(after['donate'], after['nav']): problems.append((label, 'donate đè lên nav', after['donate'], after['nav']))
        # 2) Menu vẫn dùng được: nav phải còn chiều cao đủ bấm
        if after['nav'] and after['nav']['vis'] and after['nav']['h'] < 34: problems.append((label, 'nav bị ép quá nhỏ', after['nav']['h']))
        # 3) Khi cuộn tới, Ủng hộ phải nằm trong khung nội dung (không đè sang thanh bên / ra ngoài cửa sổ)
        d, c = after['donate'], after['content']
        # chiều dọc do cuộn quyết định (Ủng hộ có thể cao hơn khung nhìn) nên chỉ kiểm tra chiều ngang
        if d and d['vis'] and (d['x'] < c['x']-1 or d['r'] > c['r']+1): problems.append((label, 'donate không nằm trong khung nội dung', d, c))
        if after['donateParent'] != 'content': problems.append((label, 'donate không nằm trong content', after['donateParent']))
        # 5) Thanh bên không được cao hơn khung cho phép khi mở Ủng hộ (điện thoại)
        if w <= 700 and after['side']['h'] > 0.5*after['win']['h']: problems.append((label, 'thanh bên chiếm quá nửa cửa sổ', after['side']['h'], after['win']['h']))
        # 6) Mở Ủng hộ xong vẫn bấm được mục menu đầu tiên
        page.locator('.nav-btn').first.click(timeout=2500)
        if errs: problems.append((label, 'lỗi trang', errs))
        print(f"{label:16s} donate trong: {after['donateParent']:8s} nav.h={after['nav']['h']:.0f} side.h={after['side']['h']:.0f} donate.y={after['donate']['y']:.0f}..{after['donate']['b']:.0f} win.b={after['win']['b']:.0f}")
        page.close()
    browser.close()
if problems:
    for pr in problems: print('LỖI:', pr)
    sys.exit(1)
print('PASS RC47 layout: mục Ủng hộ không đè menu/nội dung ở 4 cỡ màn hình, menu vẫn bấm được')
