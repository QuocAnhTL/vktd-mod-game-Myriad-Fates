"""Offline DOM smoke only; does not claim actual Vạn Kiếp game browser integration."""
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
custom=(base/'rc36_custom_art.js.part').read_text()
beast=(base/'rc36_beast_ui.js.part').read_text()
with sync_playwright() as p:
    b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=b.new_page(viewport={'width':860,'height':620})
    page.goto('about:blank')
    page.set_content('<div id="custom"></div><div id="portal"></div><button id="launch"></button>')
    page.add_script_tag(content='(function(){'+custom+'\nwindow.testMount=(el,tt,mod)=>vkt36MountArtPanel(el,tt,mod);})();')
    page.evaluate('''() => {
      window.__run={seed:1,kiep:1,nam:200,nhanVat:{familiars:[{id:'t1',kind:'thu',name:'Ly Long',template:'a'}]},npc:{n1:{ten:'Ngao Dao',song:true}}};
      window.__tt={state:()=>({run:window.__run}),subscribe:(f)=>()=>{},core:{'familiar/pet':{currentMonth:()=>2400}},game:{modAction:async()=>({ok:true})}};
      window.__mod={ui:{toast:(s)=>{window.__toast=s;}}};
      window.__unmount=window.testMount(document.querySelector('#custom'),window.__tt,window.__mod);
    }''')
    assert page.locator('#custom select option').count()==2
    assert page.locator('#custom button').count()==2
    assert 'Chưa có ảnh riêng' in page.locator('#custom [role=status]').inner_text()
    page.locator('#custom select').select_option('npc:n1')
    assert 'Ngao Dao' in page.locator('#custom [role=status]').inner_text()
    page.locator('#custom details summary').click()
    assert 'IndexedDB' in page.locator('#custom details').inner_text()
    # Native compact UI component under test, without the game's React tree.
    base=(base/'base.js.part').read_text()
    start=base.index("    beastLauncher.addEventListener('click',(event)=>{")
    stop=base.index("    });",start)+len("    });")
    native_launcher=base[start:stop]
    page.add_script_tag(content='''(function(){
      const portal=document.querySelector('#portal'),beastLauncher=document.querySelector('#launch');
      const tt=window.__tt,mod=window.__mod,getState=tt.state,MOD_ID='van_kiep_tien_tai';
      let isOpen=false,tayOpen=false;const menu=document.createElement('div'),tayBox=document.createElement('div'),tayButton=document.createElement('button'),launcher=document.createElement('button');
      const petCompanionScope=(r)=>r.seed+'|'+r.kiep;
      const petCompanionMonth=(c,r)=>c.currentMonth(r.nam);
      const vktActionAccepted=(v)=>v!==false&&v?.ok!==false;
      const beast20OpenFromFamiliar=()=>{throw Error('Old narrative route used');};
      const userError=(tt,msg)=>{throw Error(msg);};
    '''+beast+'\n'+native_launcher+'''
      window.__beastRefresh=vkt36BeastRefresh;
    })();''')
    page.locator('#launch').click()
    assert page.locator('#vkt36-beast-compact').is_visible()
    assert page.locator('#vkt36-beast-compact button').count()==4
    assert 'Ly Long' in page.locator('#vkt36-beast-compact').inner_text()
    page.locator('[data-vkt36-beast="vuot_ve"]').click()
    page.wait_for_timeout(50)
    assert 'Đã ghi' in page.evaluate('window.__toast')
    print('PASS RC36 DOM smoke: image selector, help, native compact controls and interaction routing (offline)')
    b.close()
