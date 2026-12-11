"""RC54: tin Thế giới sống được lọc + gom: 300 event NPC chỉ tạo tối đa 1 giao dịch (trước: 300).
Chromium + mock game, KHÔNG phải game thật."""
from pathlib import Path
import re
exec((Path(__file__).resolve().parent/'test_rc40_ui.py').read_text().split('def setup')[0])
fx=fixture.replace("window.tt={on(){return()=>{}},","window.handlers={};window.tt={on(n,f){(handlers[n]=handlers[n]||[]).push(f);return()=>{}},")
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=b.new_page();errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
    page.set_content('<html><body><button id="outside">Game</button></body></html>')
    page.evaluate("()=>{window.state={run:{seed:'s',kiep:1,nam:500,contentEra:3,nhanVat:{ten:'A',familiars:[]},modData:{},npc:{}}};}")
    page.add_script_tag(content=src)
    page.evaluate(fx.replace("window.state={run:null};",""))
    r=page.evaluate("""()=>{
      const run=state.run;
      for(let i=0;i<300;i++)run.npc['n'+i]={ten:'Người '+i,song:true,danhPhan:i<5?'bang_huu':'quen_biet',haoCam:i<5?60:10};
      const before=calls.filter(c=>c[0]==='action').length;
      const t0=performance.now();
      for(let i=0;i<300;i++)for(const f of handlers.npcRealmUp||[])f({npc:'n'+i,realm:3});
      for(let i=0;i<300;i++)for(const f of handlers.npcBond||[])f({a:'n'+i,b:'n'+((i+1)%300),kind:'friend'});
      const ms=performance.now()-t0;
      const sync=calls.filter(c=>c[0]==='action').length-before;
      return {sync,ms,handlers:Object.keys(handlers)};
    }""")
    page.wait_for_timeout(500)
    acts=[c for c in page.evaluate('calls') if c[0]=='action' and c[2].startswith('duyen_can')]
    print(r, 'sau 500ms:', [(a[2],len(a[3].get('events',[]))) for a in acts])
    assert r['sync']==0, r
    assert len(acts)==1 and acts[0][2]=='duyen_can_the_gioi_lo_rc54', acts
    assert 5 <= len(acts[0][3]['events']) <= 60, len(acts[0][3]['events'])
    assert not errs, errs
    b.close()
print('PASS RC54 perf (mock)')
