"""Chạy Chromium ngoại tuyến với bộ giả lập UI của RC40 và bản dựng hiện tại."""
import os
from pathlib import Path
here=Path(__file__).resolve().parent
exec((here/'test_rc40_ui.py').read_text(encoding='utf-8').split('with sync_playwright() as p:')[0])
init=r"""
  const id='van_kiep_tien_tai', actions=new Map();
  const d={schema:'vkt-ta-mach/1',scope:'ui:1',path:'ta',ink:5,taO37:35,heat:15,
    huyetTeRc37:{used:{a:true,b:true,c:true,x:true}},doatXaRc37:{used:{a:true,x:true},count:1},
    maThanRc37:{contact:true,offers:5,offerYear:199}};
  const r={seed:'ui',kiep:1,nam:200.5,viTri:'p',banDo:'m',noiChon:{},npc:{},
    nhanVat:{tuoi:90,ten:'Minh',gioiTinh:'nam',canhGioi:3,tieuCanhGioi:1,tuVi:100,tuiDo:{},linhThach:5000,familiars:[]},
    modData:{[id]:{},vkt_ta_mach:d,van_kiep_khai_tong_lap_thanh:{sect:{}}}};
  window.state={run:r,meta:{}}; window.errors=[];window.rejectOnce=true;
  class LoiNguoiChoi extends Error{}
  Object.assign(tt.core,{'kernel/context':{LoiNguoiChoi,baoNguoiChoi(){}},
    index:{LoiNguoiChoi,giveItem(c,id,n){const b=c.run.nhanVat.tuiDo;b[id]=(b[id]||0)+n;}}});
  tt.content.items.set('item.dinh_than_dan',{id:'item.dinh_than_dan'});
  for(const [k,gia] of Object.entries({chu_sa:2,phoi_dao_moc:18,phoi_thanh_ngoc:60,phoi_linh_cot:250,kim_sang_duoc:8,hoi_xuan_dan:20,sinh_co_dan:120}))
    tt.content.items.set('item.'+k,{id:'item.'+k,gia});
  tt.gameVersion='0.3.6a';
  const ctx=()=>({run:state.run,content:tt.content,world:{info:()=>null},rngFor:()=>({next:()=>.99})});
  tt.game.readCtx=ctx;
  Object.assign(mod,{id,options:{ta_mach:true,am_thuc:false,khai_tong:true},on:tt.on,balance:{},
    addAction(k,fn){actions.set(k,fn)},addEffect(){},modify(){},addTickHook(){},patchContent(){},addCondition(){},setBalance(){}});
  const h={data:()=>state.run.modData[id],setData:v=>state.run.modData[id]=structuredClone(v),random:()=>.99};
  tt.game.modAction=(owner,name,args)=>{
    if(!['rc37_nhan_moc_te','rc37_nhan_an_ma_than','rc37_te_ma_than'].includes(name))return; // Bỏ qua đồng bộ nền của những phân hệ khác.
    if(rejectOnce){window.rejectOnce=false;return;}
    const prev=state;window.state=structuredClone(prev);
    try{
      if(owner!==id)throw Error(owner+'/'+name);
      if(actions.get(name)(ctx(),args,h)!=='khong_tick')throw Error('tick');
      for(const fn of [...listeners])fn(state,prev);
    }catch(err){window.errors.push(err.stack);window.state=prev;}
  };
  const api=new Proxy(mod,{get:(t,k)=>k in t?t[k]:()=>{}});
  tuTienMods[0].boot(tt,api);tuTienMods[0].ready(tt,api);
"""
fx=fixture.replace('tuTienMods[0].ready(tt,mod);',init)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    for width,height,lang,title,pill in [(1280,850,'vi','Tế Ma Thần','Định Thần Đan'),
        (390,844,'en','Demon God Offerings','Spirit Settling Pill'),(360,640,'zh','祭魔神','定神丹'),(320,568,'vi','Tế Ma Thần','Định Thần Đan')]:
        page=browser.new_page(viewport={'width':width,'height':height},has_touch=width<600,offline=True)
        page.set_default_timeout(4500)
        errs=[]
        page.on('pageerror',lambda e:errs.append(str(e)))
        page.set_content(f'<html lang="{lang}"><body style="margin:0"></body></html>')
        page.add_script_tag(content=src)
        page.evaluate(fx)
        before=page.evaluate('JSON.stringify(state.run)')
        page.evaluate("()=>{vktTienDuyenHub.open();vktTienDuyenHub.navigatePanel('ta_thuat_rc37','ritual')}")
        page.wait_for_timeout(280)
        cards=page.locator('[data-ritual]')
        demon=page.locator('[data-ritual=demon]')
        blood=page.locator('[data-ritual=blood]')
        assert cards.count()==2,(errs,page.evaluate('logs.slice(-5)'))
        def press(btn):
            btn.scroll_into_view_if_needed()
            box=btn.bounding_box()
            assert box and box['x']>=-1 and box['x']+box['width']<=width+1 and box['height']>=43,(width,box)
            btn.tap() if width<600 else btn.click()
            page.wait_for_timeout(90)
            assert not page.evaluate('errors'),page.evaluate('errors')
        assert blood.locator('[data-total="3"]').count()==1
        assert demon.locator('[data-total="5"]').count()==1
        press(demon.locator('summary'))
        assert title in demon.inner_text() and pill in demon.inner_text(),demon.inner_text()
        assert demon.locator('[data-at]').count()==9
        assert page.evaluate('JSON.stringify(state.run)')==before
        assert cards.evaluate_all('cs=>cs.every(c=>c.scrollWidth<=c.clientWidth+1)')
        assert page.locator('.content').evaluate('e=>e.scrollWidth-e.clientWidth')<=4
        assert page.locator('[data-favor=demon]').count()==1
        assert all(x not in demon.inner_text() for x in [' LT','±5%', '70–80%'])
        assert demon.locator('[data-mood="50"]').count()==1
        assert '54/100' in demon.inner_text() and '62/100' in demon.inner_text()
        for k in ('stone','xp','pill','material'):
            press(demon.locator(f'[data-focus={k}]'))
            assert demon.locator(f'[data-focus={k}]').get_attribute('aria-pressed')=='true'
            assert demon.locator(f'[data-preview={k}]').count()==3
            assert demon.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        assert page.evaluate('JSON.stringify(state.run)')==before
        assert demon.locator('[data-at="3"] button').count()==1
        choice=demon.locator('[data-focus=material]')
        choice.evaluate('b=>{window.keep=b;b.focus()}')
        page.evaluate("""()=>{const old=state;window.state=structuredClone(old);state.run.nhanVat.tuiDo.khac=10;
          for(const fn of listeners)fn(state,old)}""")
        assert choice.evaluate('b=>b===window.keep && b.getRootNode().activeElement===b')
        page.evaluate("""()=>{const old=state;window.state=structuredClone(old);state.run.nhanVat.tuVi+=1;
          for(const fn of listeners)fn(state,old)}""")
        assert choice.evaluate('b=>b!==window.keep && b.getRootNode().activeElement===b')
        before=page.evaluate('JSON.stringify(state.run)')
        one=demon.locator('[data-at="3"] button')
        press(one)
        assert page.evaluate('JSON.stringify(state.run)')==before
        press(one)
        assert page.evaluate("state.run.nhanVat.tuiDo['item.dinh_than_dan']")==1
        assert demon.locator('details[open]').count()==1 and one.count()==0
        paid='state.run.modData.vkt_ta_mach.maThanRc37.favorV1'
        assert page.evaluate(paid+'.entries[3].claimed')=='material'
        press(demon.locator('[data-focus=stone]'))
        press(demon.locator('[data-claim=all]'))
        assert all(page.evaluate(paid+'.entries['+str(k)+'].claimed')=='stone' for k in (1,5))
        assert not demon.locator('[data-claim]').count()
        press(blood.locator('[data-claim=all]'))
        assert page.evaluate('state.run.nhanVat.tuVi')==101+60+100+8+23+40
        assert page.evaluate('state.run.modData.vkt_ta_mach.ink')==7
        assert page.evaluate('state.run.nam')==200.5 and not errs,errs
        assert page.evaluate('state.run.modData.vkt_ta_mach.ritualRewardsV1.demon')==[1,3,5]
        print('PASS',lang,width,height,'· mốc gộp, từ chối, cấp đúng, giữ focus')
        page.close()
    browser.close()
