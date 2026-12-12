"""Chromium offline test of RC38's actual extracted war UI callback.
No real game backend; native calls mocked to verify delegation only.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
src=(Path(__file__).parent/'khai_tong.js.part').read_text()
start=src.index('const showCampaignNative = (panel) => {')
end=src.index('mod.ui.addPanel({',start)
war=src[start:end]
script=r'''
const tt={
  game:{
    diplomacyView(scope){window.calls.push(['view',scope]);return scope? window.clan:window.sect;},
    declarePreview(key,scope){window.calls.push(['preview',key,scope]);return {name:'Hắc Sơn',cost:100,upkeep:25,years:3,pretextName:'Xâm lấn',noPretext:false};},
    adminDeclareWar(key,scope){window.calls.push(['declare',key,scope]);},
    adminWarSpoils(choice){window.calls.push(['spoils',choice]);},
    adminOpenBranch(){window.calls.push(['branch']);}
  },
  ui:{
    toast(message){window.calls.push(['toast',String(message)]);},
    confirm(){return Promise.resolve(true);}
  }
};
const mod={log(...args){window.calls.push(['log',...args])}};
const elText=(type,text,style)=>{const e=document.createElement(type);e.textContent=text;if(style)e.style.cssText=style;return e;};
const flex=()=>{const e=document.createElement('div');e.style.display='flex';return e;};
const actionButton=(name,onClick,disabled)=>{const e=document.createElement('button');e.textContent=name;e.onclick=onClick;e.disabled=Boolean(disabled);return e;};
const openNative=scope=>window.calls.push(['open',scope]);
return (new Function('tt','mod','elText','flex','actionButton','openNative', window.warSource+'\nreturn showCampaignNative;'))(tt,mod,elText,flex,actionButton,openNative);
'''
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
    page=browser.new_page()
    page.set_content('<div id="panel"></div>')
    page.evaluate('source=>{window.warSource=source;window.calls=[];window.sect=null;window.clan=null;}',war)
    page.evaluate('src=>window.showWar=(new Function(src))()',script)
    page.evaluate('()=>window.showWar(document.getElementById("panel"))')
    assert 'Chưa làm Tông chủ/Gia chủ' in page.locator('#panel').text_content()
    assert page.locator('button').count()==0
    page.evaluate('''()=>{
      document.querySelector('#panel').replaceChildren(); window.calls=[];
      window.sect={key:'mine',nearby:[
        {key:'enemy',name:'Hắc Sơn',canDeclare:true,tierName:'Nhị phẩm',powerText:'Ngang'},
        {key:'bad',name:'Phàm thành',canDeclare:false,reason:'Chưa đủ lực'}
      ]};
      window.showWar(document.querySelector('#panel'));
    }''')
    page.locator('#panel details').evaluate('(e)=>e.open=true')
    go=page.get_by_role('button',name='Tuyên chiến')
    assert go.count()==2 and go.nth(1).is_disabled()
    go.nth(0).click()
    page.wait_for_function("window.calls.some(a=>a[0]==='declare')")
    assert ['declare','enemy',False] in page.evaluate('window.calls')
    page.evaluate('''()=>{
      document.querySelector('#panel').replaceChildren(); window.calls=[];
      window.sect=null;
      window.clan={key:'clan',war:{foe:'X',foeName:'X',score:3,yearsLeft:1,
        spoils:{options:[{id:'cede',text:'Cắt đất'}]}}};
      window.showWar(document.querySelector('#panel'));
    }''')
    page.locator('#panel details').evaluate('(e)=>e.open=true')
    page.get_by_role('button',name='Cắt đất').click()
    page.wait_for_function("window.calls.some(a=>a[0]==='spoils')")
    page.get_by_role('button',name='Mở chi nhánh tại thành đang đứng').click()
    page.wait_for_function("window.calls.some(a=>a[0]==='branch')")
    assert ['spoils','cede'] in page.evaluate('window.calls')
    assert ['branch'] in page.evaluate('window.calls')
    browser.close()
print('PASS RC38 Chromium offline: no role, preview+declare, disabled target, claim land, clan branch')
