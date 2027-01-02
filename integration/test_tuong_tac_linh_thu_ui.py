"""Chromium ngoại tuyến. Dùng bản dựng thật và game giả lập, không nạp save của người chơi."""
import json
import os
from pathlib import Path

here = Path(__file__).resolve().parent
exec((here / 'test_rc40_ui.py').read_text(encoding='utf-8').split('with sync_playwright() as p:')[0])
book = json.loads((here/'loi_ke_tuong_tac_moi.json').read_text(encoding='utf-8'))
# Dùng lại kit giả của RC40. Chạy cả boot lẫn ready, gắn giao dịch đồng bộ trả undefined.
boot = r"""
 const id='van_kiep_tien_tai', actions=new Map();
 window.errors=[];window.touch=0;
 const f={id:'F1',name:'Lin',kind:'linh_thu',template:'enemy.bach_linh_ho',realm:4,bond:65,transformed:true};
 const r={seed:'UI',kiep:1,nam:200.5,viTri:'p',banDo:'m',noiChon:{},
   nhanVat:{ten:'Minh',tuoi:35,gioiTinh:'nam',canhGioi:4,tieuCanhGioi:1,tuVi:0,tuiDo:{},familiars:[f],linhThach:900},
   npc:{n:{ten:'Lin',song:true,namSinh:100,gioiTinh:'nu',danhPhan:'dao_lu',haoCam:70}},
   modData:{[id]:{familiarNpcLinks:{F1:'n'},familiarGenders:{F1:'nu'}}}};
 window.state={run:r,meta:{}};
 tt.gameVersion='0.3.6a';tt.content.enemies.set(f.template,{id:f.template,ten:'Bạch Linh Hồ'});
 class LoiNguoiChoi extends Error{}
 const api={currentMonth:y=>Math.floor(12*y),isTransformed:f=>!!f.transformed,
   interactPet(c,f){f.lastPetAt=api.currentMonth(c.run.nam);f.bond+=3;window.touch++;return {bond:3};}};
 Object.assign(tt.core,{'kernel/context':{LoiNguoiChoi,baoNguoiChoi(){}},index:{LoiNguoiChoi},
   'familiar/pet':api,'character/npc_place':{npcLocation:c=>c.run.viTri}});
 const ctx=()=>({run:state.run,content:tt.content,world:{info:()=>null},rngFor:()=>({next:()=>.99})});
 tt.game.readCtx=ctx;
 Object.assign(mod,{id,options:{kin_dao:true,ta_mach:false,am_thuc:false,khai_tong:false},
   addAction(k,fn){actions.set(k,fn)},addCondition(){},addEffect(){},modify(){},patchContent(){},
   addTickHook(){},addContent(){},setBalance(){},on:tt.on,balance:{}});
 const h={data:()=>state.run.modData[id],setData:v=>state.run.modData[id]=structuredClone(v),random:()=>.99};
 tt.game.modAction=(owner,name,args)=>{
   if(owner!==id || name!=='linh_thu_cham_soc_tri_giac')return;
   const prev=state;window.state=structuredClone(prev);
   try{
     const res=actions.get(name)(ctx(),args,h);
     if(res!=='khong_tick')throw Error('Thiếu khong_tick');
     for(const fn of [...listeners])fn(state,prev);
   }catch(err){window.errors.push(err.stack);window.state=prev;}
 };
 // Khung hộp thoại chỉ thay phần game cung cấp. Thân thẻ do mod dựng.
 kit.modal=o=>{
   const box=el('div');box.className='result';box.setAttribute('role','dialog');
   box.style.cssText='position:fixed;z-index:2147483647;inset:6vh 4vw auto;background:#f9f4e4;padding:10px;max-height:84vh;overflow:auto';
   const host=el('div'),close=el('button',o.buttons[0].text);
   close.onclick=()=>box.remove();box.append(el('strong',o.title),host,close);document.body.append(box);
   o.mount(host);return {close:close.onclick};
 };
 const registered=new Proxy(mod,{get:(t,k)=>k in t?t[k]:()=>{}});
 tuTienMods[0].boot(tt,registered);
 tuTienMods[0].ready(tt,registered);
"""
fx=fixture.replace('tuTienMods[0].ready(tt,mod);',boot)
native="""()=>{const root=document.createElement('div');root.className='ui-familiar';
 root.style.cssText='position:fixed;inset:8px;background:#f9f4e4';
 root.innerHTML='<div class="fam-lay"><div class="fam-work"><div class="fam-tabs" role="tablist">'+
 ['A','B','C','D<i class="fam-pip"></i>','E'].map(t=>'<button role="tab">'+t+'</button>').join('')+
 '</div></div></div>';document.body.append(root);}"""
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    for w,h,lang,idx in [(1280,860,'vi',0),(390,844,'en',1),(360,640,'zh',2),(320,568,'vi',0)]:
        page=browser.new_page(viewport={'width':w,'height':h},has_touch=w<600,offline=True)
        page.set_default_timeout(4000)
        errs=[]
        page.on('pageerror',lambda err:errs.append(str(err)))
        page.set_content(f'<html lang="{lang}"><body style="margin:0"></body></html>')
        page.add_script_tag(content=src)
        page.evaluate(fx)
        page.evaluate("()=>{vktTienDuyenHub.open();vktTienDuyenHub.navigatePanel('bang_tien_tai','familiar')}")
        page.wait_for_timeout(360)
        def click_story(root,kind,extra):
            btn=page.locator(root+' [data-vkt-care="'+kind+'"]')
            btn.scroll_into_view_if_needed()
            rect=btn.bounding_box()
            assert rect and rect['x']>=-1 and rect['x']+rect['width']<=w+1 and rect['height']>=43,(lang,kind,rect)
            assert btn.inner_text().strip()==book[kind]['label'][idx]
            before=page.evaluate("JSON.stringify(state)")
            btn.tap() if w<600 else btn.click()
            page.wait_for_timeout(80)
            assert not page.evaluate('errors'),page.evaluate('errors')
            result=page.locator('.result')
            assert result.count()==1,(w,kind,page.evaluate('logs.slice(-3)'))
            assert result.locator('img,image,svg,.vkt-fox-image').count()==0
            assert result.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
            text=result.locator('.vkt-fox-story').first.inner_text()
            assert any(text.startswith(x[idx].replace('{ten}','Lin')) for x in book[kind]['ho_nguoi'].values()),text
            assert ('∞' in result.locator('.vkt-muted').inner_text())==extra
            if extra: assert page.evaluate('JSON.stringify(state)')==before
            result.locator('button').click()
        box='#vkt-care-slot'
        assert page.locator(box+' [data-vkt-care]').count()==5
        click_story(box,'cheek',False)
        click_story(box,'chin',False)
        click_story(box,'belly',True)
        click_story(box,'tease',True)
        click_story(box,'teach',True)
        page.evaluate('vktTienDuyenHub.close()')
        page.evaluate(native)
        portal='#vkt-native-familiar-bridge'
        page.locator(portal+' > button').first.click()
        page.locator(portal+' select').first.select_option('F1')
        click_story(portal,'belly',True)
        assert page.evaluate('touch')==2
        assert page.evaluate('state.run.nhanVat.familiars[0].bond')==71
        assert not errs,errs
        print('PASS',w,h,lang,'hub + Ngự Linh')
        page.close()
    browser.close()
