"""RC101: thẻ Ngự Trù gắn vào cửa sổ Luyện chế. Cửa sổ giả dựng bằng React 18 theo đúng khuôn lớp đo trên game 0.3.6f, chạy trong Chromium.
Cần React bản UMD: đặt VKT_REACT_DIR tới thư mục node_modules có react và react-dom (npm i react@18 react-dom@18). Thiếu thì bỏ qua."""
import os,sys,json
from pathlib import Path
exec((Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0])
nm=Path(os.getenv('VKT_REACT_DIR','/home/claude/work_tmp/lint/node_modules'))
umd=[nm/'react/umd/react.production.min.js',nm/'react-dom/umd/react-dom.production.min.js']
if not all(x.exists() for x in umd):print('SKIP: thiếu React UMD');sys.exit(0)
SHOT=os.getenv('VKT_SHOT')
CSS='''.luyen-che{position:fixed;left:50%;top:4vh;transform:translateX(-50%);width:min(770px,calc(100vw - 12px));max-height:92vh;display:flex;flex-direction:column;background:#efe8d6;border:2px solid #7a1f1a;padding:14px;font:13px/1.5 "Noto Serif",serif;color:#2b2b2b;box-sizing:border-box}
.hud-popup-than{overflow:auto;min-height:0}.lc-dau{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;border-bottom:1px solid #2b2b2b40}.lc-dau h1{font-size:15px;margin:0;color:#7a1f1a}.hud-phu{color:#6b6558;font-size:12px}
.lc-tab{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}.lc-tab>button{font:inherit;padding:3px 9px;border:1px solid #2b2b2b80;background:none}.lc-tab>button.dang-mo{border-color:#7a1f1a;color:#7a1f1a;box-shadow:inset 2px 0 0 #7a1f1a}.lc-tab-end{margin-left:auto}
.lc-than{display:grid;grid-template-columns:184px 1fr;gap:12px}@media(max-width:640px){.lc-than{grid-template-columns:1fr}}.lc-ds{list-style:none;margin:0;padding:0;display:grid;gap:4px;align-content:start}
.lc-ds button{width:100%;text-align:left;font:inherit;padding:5px 7px;border:1px solid #2b2b2b60;background:#f4eedf}.lc-ds button.dang-mo{border-color:#7a1f1a;box-shadow:inset 3px 0 0 #7a1f1a}.lc-ds .lc-thieu{opacity:.6}.lc-ds-phu{display:block;font-size:11px;color:#6b6558}
.lc-lieu{display:grid;grid-template-columns:auto 1fr;gap:5px 10px;margin:0}.lc-lieu dt{font-weight:700}.lc-lieu dd{margin:0}.lc-gap h2{font-size:12px;color:#7a1f1a;border-bottom:1px solid #7a1f1a;margin:0}.lc-nguon{width:100%;border-collapse:collapse}.lc-nguon td{border-bottom:1px dotted #2b2b2b60}.lc-nguon td:last-child{text-align:right}
.lc-phan-bo{display:grid;grid-template-columns:repeat(5,1fr);gap:3px}.lc-o{border:1px solid #2b2b2b60;text-align:center}.lc-o span,.lc-o b{display:block}
.lc-hanh-dong{display:flex;flex-wrap:wrap;gap:8px;align-items:center;border-top:1px dotted #2b2b2b60;padding-top:10px;margin-top:8px}.lc-so-me{margin-right:auto;display:inline-flex;gap:6px;align-items:center}.bo-dem{display:inline-flex;gap:3px;align-items:center}
.nut-nho{font:inherit;border:1px solid #2b2b2b80;background:none;min-height:24px}.btn-act{font:inherit;min-width:96px;min-height:32px;border:2px double #2b2b2b;background:#f4eedf}.nut-chinh{background:#7a1f1a;color:#fbf3e4}.btn-act:disabled,.nut-nho:disabled{opacity:.4}
.chu-do{color:#7a1f1a}:root{--muc:#2b2b2b;--muc-nhat:#6b6558;--chu-do:#7a1f1a;--ngoc-luc:#2f7a5c;--vien-hud:rgba(43,43,43,.25);--pham-1:#6b6558;--pham-2:#4f8a3c;--pham-3:#4a68a6;--pham-4:#7d4aa6;--pham-5:#c9772c;--pham-6:#b8402f}'''
# Cửa sổ giả: đổi thẻ, vẽ lại theo store và đóng mở đều do React làm.
APP='''()=>{const h=React.createElement,T=['Luyện đan','Chế phù','Luyện bảo','Trận pháp'];const css=document.createElement('style');css.textContent=__CSS__;document.head.append(css);
 const hud=document.createElement('div');hud.id='hud';document.body.append(hud);
 function Win(){const [tab,setTab]=React.useState(0),[tick,setTick]=React.useState(0),[up,setUp]=React.useState(false);window.tickReact=()=>setTick(x=>x+1);window.setUp=setUp;
  return h('div',{className:'hud-khung hud-popup luyen-che'+(tick%2?' has-upgrade':'')},h('div',{className:'man-tranh'}),
   h('div',{className:'hud-popup-than'},h('div',{className:'lc-dau'},h('h1',null,'Luyện chế'),h('span',{className:'hud-phu',id:'goc-kn'},'Khí đồ · kinh nghiệm '+tick)),
    h('div',{className:'lc-tab'},T.map((t,i)=>h('button',{key:t,type:'button',className:i===tab?'dang-mo':'',onClick:()=>setTab(i)},t)),h('div',{className:'lc-tab-end'},h('button',{type:'button'},'Luyện mới'))),
    up?h('section',{id:'nang-cap'},'Nâng cấp '+tick):h('div',{className:'lc-than',id:'goc-than'},h('ul',{className:'lc-ds'},Array.from({length:2+tick%3},(_,i)=>h('li',{key:i},h('button',{type:'button'},T[tab]+' '+i)))),h('div',{className:'lc-chon'},T[tab]))),
   h('div',{className:'lc-hanh-dong',id:'goc-chan'},h('button',{type:'button',className:'btn-act nut-chinh'},'Đốt lò'),h('button',{type:'button',className:'btn-act btn-phu',onClick:()=>window.openWin(false)},'Thôi')));}
 function App(){const [on,setOn]=React.useState(false);window.openWin=setOn;return on?h('div',{className:'hud-man'},h(Win)):null;}
 ReactDOM.createRoot(hud).render(h(App));}'''.replace('__CSS__',json.dumps(CSS))
RUN='''()=>{const P='item.van_kiep_tien_tai_am_thuc_';window.P=P;const bag={};for(const [k,v] of Object.entries({linh_tuc_me:10,linh_tuyen_thuy:4,thanh_tam_thai:1,chao_linh_tuc:2}))bag[P+k]=v;
 state.run={seed:'s',kiep:1,nam:70,nhanVat:{ten:'A',canhGioi:1,linhThach:100,tuiDo:bag,familiars:[]},npc:{},active:{id:'ev.luyen_che',waiting:{kind:'luyen_che'}},modData:{vkt_am_thuc:{xp:14,cookCount:2,activityYear:70}}};
 // Trao lệnh như game: đổi trạng thái rồi báo mọi nơi nghe.
 tt.game.modAction=(o,a,x)=>{calls.push(['action',a,x]);if(a==='cook'){const r=structuredClone(state.run);r.nhanVat.tuiDo[P+'linh_tuc_me']-=2*x.count;r.nhanVat.tuiDo[P+'linh_tuyen_thuy']-=x.count;r.modData.vkt_am_thuc.cookCount+=x.count;state={run:r};}
  if(a==='buy'){const r=structuredClone(state.run);r.nhanVat.tuiDo[P+x.ingredient]=(r.nhanVat.tuiDo[P+x.ingredient]||0)+x.count;state={run:r};}
  for(const f of [...listeners])f();tickReact?.();return undefined;};}'''
def setup_lang(browser,w,h,lang):
    page=browser.new_page(viewport={'width':w,'height':h});page.set_default_timeout(4000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(f'<html lang="{lang}"><head><meta charset="utf-8"></head><body style="background:#e3ddcb"></body></html>')
    page.add_script_tag(content=src);page.evaluate(fixture);return page,errors
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    for w,h,lang in [(1280,860,'vi'),(390,844,'vi'),(1280,860,'en'),(360,700,'zh')]:
        page,errs=setup_lang(b,w,h,{'zh':'zh-CN'}.get(lang,lang))
        for x in umd:page.add_script_tag(content=x.read_text())
        page.evaluate(APP);page.evaluate(RUN);page.wait_for_timeout(60)
        name={'vi':'Ngự Trù','en':'Spirit Kitchen','zh':'御厨'}[lang]
        page.evaluate('openWin(true)');tab=page.locator('.lc-tab > button[data-vkt-lc=tab]');tab.wait_for(state='visible')
        assert tab.inner_text()==name,tab.inner_text()
        order=page.evaluate("[...document.querySelectorAll('.lc-tab > *')].map(x=>x.dataset.vktLc||x.className||'-')");assert order==['dang-mo','-','-','-','tab','lc-tab-end'],order
        assert page.locator('#goc-than').is_visible() and page.locator('.lc-hanh-dong').count()==1
        tab.click();page.wait_for_timeout(60)
        assert not page.locator('#goc-than').is_visible() and not page.locator('#goc-chan').is_visible() and not page.locator('#goc-kn').is_visible()
        assert page.locator('.lc-tab > button.dang-mo').all_inner_texts()==[name]
        if SHOT:page.screenshot(path=f'{SHOT}/lc_{w}_{lang}.png')
        assert page.locator('.luyen-che').evaluate('e=>e.scrollWidth<=e.clientWidth+1'),(w,lang)
        assert page.evaluate("[...document.querySelectorAll('.luyen-che [data-vkt-lc] button')].every(x=>{const r=x.getBoundingClientRect(),o=document.querySelector('.luyen-che').getBoundingClientRect();return !r.width||(r.left>=o.left-1&&r.right<=o.right+1)})"),(w,lang)
        if lang=='vi':
            # nấu được đứng trước, thiếu liệu, rồi khóa
            rows=page.locator('[data-recipe]').evaluate_all('e=>e.map(x=>x.dataset.recipe)');assert rows[0]=='chao_linh_tuc' and len(rows)==12,rows
            page.locator('[data-recipe=chao_linh_tuc]').click()
            page.get_by_role('button',name='Tối đa').click();cook=page.locator('[data-cook] button');assert cook.inner_text()=='Nấu 4 mẻ',cook.inner_text()
            cook.click();page.wait_for_timeout(60)
            assert page.evaluate("calls.filter(c=>c[0]==='action')")==[['action','cook',{'recipe':'chao_linh_tuc','count':4}]]
            assert page.locator('[data-cook] button').is_disabled() and 'Thiếu nguyên liệu' in page.locator('[data-nt-why]').inner_text()
            assert page.locator('.lc-tab > button.dang-mo').all_inner_texts()==[name],'React vẽ lại thì vẫn ở Ngự Trù'
            # mua thẳng phần thiếu
            page.get_by_role('button',name='Mua 1 · 7 linh thạch').click();page.wait_for_timeout(60)
            assert page.evaluate("calls.at(-1)")==['action','buy',{'ingredient':'linh_tuyen_thuy','count':1}]
            assert '×1' in page.locator('.nt-lieu').nth(1).inner_text() and not page.locator('[data-cook] button').is_disabled()
            assert page.locator('[data-nt-view]').evaluate_all('e=>e.map(x=>x.dataset.ntView)')==['nau','lieu','so']
            page.evaluate("state={run:{...state.run,active:{id:'ev.khac'}}};for(const f of [...listeners])f()");assert page.locator('[data-cook] button').is_disabled() and 'Đang bận' in page.locator('[data-nt-why]').inner_text()
            page.evaluate("state={run:{...state.run,active:{id:'ev.luyen_che',waiting:{kind:'luyen_che'}}}};for(const f of [...listeners])f()");assert not page.locator('[data-cook] button').is_disabled()
            q=page.locator('[data-nt-o=tim]');q.fill('nam');page.keyboard.type(' n');assert page.locator('[data-recipe]').count()==1,page.locator('[data-recipe]').all_inner_texts()
            page.evaluate('tt.game.modAction("x","noop",{});state={run:structuredClone(state.run)};for(const f of [...listeners])f()');assert page.evaluate("document.activeElement.dataset.ntO")=='tim','đang gõ mà game vẽ lại thì không mất con trỏ'
            q.fill('')
            for v,text in [('lieu','Thu hái · còn'),('so','Món đã nấu thành công'),('nau','Tỉ lệ cháy')]:
                page.locator(f'[data-nt-view={v}]').click();assert text in page.locator('.luyen-che').inner_text(),v
                if SHOT:page.screenshot(path=f'{SHOT}/lc_{w}_{v}.png')
                assert page.locator('.nt-hang > :nth-child(2)').evaluate_all('e=>e.every(x=>x.getBoundingClientRect().width>90)'),(w,v,'cột tên bị bóp')
        else:
            t=page.locator('.luyen-che').inner_text();import re
            left=[x for x in re.findall(r'[^\n]*[ạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹđĐ][^\n]*',t) if x.strip() not in ('Luyện đan','Chế phù','Luyện bảo','Trận pháp','Luyện chế')]
            assert not left,(lang,left[:8])
        n=page.evaluate('listeners.size-baseListeners');assert n==1,n
        # đổi sang thẻ khác, rồi đúng thẻ đang mở trước đó
        tab_=lambda s:page.locator('.lc-tab > button',has_text=s)
        tab_('Chế phù' if lang=='vi' else re.compile('.')).nth(0 if lang=='vi' else 1).click();page.wait_for_timeout(40)
        assert page.locator('#goc-than').is_visible() and page.locator('#goc-chan').is_visible() and page.locator('.luyen-che [data-vkt-lc]').count()==2
        assert page.locator('.lc-tab > button.dang-mo').count()==1 and page.evaluate("document.querySelectorAll('.lc-tab > button')[1].className")=='dang-mo'
        tab.click();page.locator('.lc-tab > button').nth(1).click();page.wait_for_timeout(40)
        assert page.evaluate("[...document.querySelectorAll('.lc-tab > button')].map(x=>x.className)")==['','dang-mo','','',''],'bấm lại đúng thẻ cũ'
        assert page.evaluate('listeners.size-baseListeners')==0,'đã gỡ nghe'
        # Nâng cấp dùng khung khác .lc-than cũng phải ẩn
        page.evaluate('setUp(true)');tab.click();page.wait_for_timeout(40);assert not page.locator('#nang-cap').is_visible();page.evaluate('setUp(false);tickReact()');page.wait_for_timeout(40)
        assert not page.locator('#goc-than').is_visible()
        # Thôi đóng bằng nút của game, mở lại thì về thẻ gốc
        page.locator('.lc-hanh-dong[data-vkt-lc] .btn-phu').click();page.wait_for_timeout(60);assert page.locator('.luyen-che').count()==0
        page.evaluate('openWin(true)');tab.wait_for(state='visible');assert page.locator('#goc-than').is_visible() and page.evaluate('listeners.size-baseListeners')==0
        page.evaluate("document.querySelector('.lc-tab').className='khuon-moi'");page.evaluate('tickReact()');page.wait_for_timeout(40)  # game đổi khuôn: không gắn, không lỗi
        assert not errs,errs;assert not [x for x in page.evaluate('logs') if 'Ngự Trù' in x],page.evaluate('logs')
        page.close()
    b.close()
print('PASS thẻ Ngự Trù trong Luyện chế: React vẽ lại, đổi thẻ, đóng mở, nấu, mua phần thiếu, vi/en/zh, điện thoại')
