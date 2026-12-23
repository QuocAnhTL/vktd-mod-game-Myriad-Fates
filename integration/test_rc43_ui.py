"""Mount the packaged Tà Mạch panel at phone width and exercise both paths."""
from pathlib import Path
exec(Path(__file__).with_name('test_rc40_ui.py').read_text().split('with sync_playwright() as p:')[0])
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page, errors = setup(b, 390, 844)
    page.evaluate("""() => {
      const host = document.createElement('main');host.id='ta-test';document.body.append(host);
      const data={schema:'vkt-ta-mach/1',scope:'test:1',path:'chinh',contracts:{}};
      const run={seed:'test',kiep:1,nam:60,npc:{},nhanVat:{},modData:{vkt_ta_mach:data},factionSeats:{}};
      const views = {};
      for(const [key,tier] of [['sect','tong_mon'],['clan','gia_toc'],['lost','dai_tong_mon']]){
        const rows=[], seats={};views[key]={name:key,rows,prosperity:{tier},destroyed:key==='lost'};
        run.factionSeats[key]=seats;
        for(let i=0;i<9;i++){
          const id=key+i,seat='core_disciple.'+i;
          run.npc[id]={ten:id,gioiTinh:'nam',theLuc:key,seat,factionRank:'core_disciple',song:true,namSinh:20,canhGioi:2};
          seats[seat]=id;
          rows.push({title:'Chân truyền',seat,rank:'core_disciple',meetId:id,npcId:id,realmName:'Trúc Cơ'});
        }
      }
      run.npc.sect0.modJob={mod:'other'};run.npc.sect1.namSinh=null;
      run.npc.sect2.chuaGap=true;const far=views.sect.rows[2];delete far.meetId;delete far.npcId;far.name='sect2';run.npc.sect3.song=false;views.sect.rows[4].meetSeat=true;
      // An extra valid sect with distinct native title to test the filter and pagination.
      run.factionSeats.evil={'core_disciple.1':'extra'};
      run.npc.extra={...run.npc.sect5,ten:'Sở Vân',theLuc:'evil',seat:'core_disciple.1'};
      views.evil={name:'Huyền Tông',prosperity:{tier:'mon_phai'},rows:[{rank:'core_disciple',title:'Ma tử',seat:'core_disciple.1',npcId:'extra',meetId:'extra'}]};
      state.run=run;window.sectReads=0;tt.assets={npcFace:()=> 'data:image/png;base64,AA=='};
      tt.game.staffView=k=>{sectReads++;return views[k]};
      tt.game.personCard=loc=>({person:{npcId:loc.id},debate:{},bondCommand:{kind:'befriend'}});tt.game.talkTo=loc=>{calls.push(['talk',loc.id]);return {ok:true,lines:['Đã gặp.']}};
      tt.game.debateWith=loc=>{calls.push(['debate',loc.id]);return {ok:true,lines:[]}};
      const before = new Set(listeners);
      panels.get('ta_mach').mount(host);
      window.refresh=[...listeners].find(f=>!before.has(f));
      tt.game.startBond=(loc,kind)=>{calls.push(['bond',loc.id,kind]);return {ok:true}};
      tt.game.giftChoices=()=>({options:[{itemId:'item.le',count:2,gain:3}]});
      tt.game.giftTo=(loc,item,qty)=>{calls.push(['gift',loc.id,item,qty]);return {ok:true}};
    }""")
    assert page.evaluate('sectReads')==0
    host=page.locator('#ta-test')
    host.get_by_role('button',name='Tông Môn Kiêu Tử').click()
    assert host.get_by_text('Trang 1/2').is_visible()
    host.get_by_role('button',name='Sau →').click()
    assert host.get_by_text('Trang 2/2').is_visible()
    host.get_by_role('combobox',name='Tông môn').select_option('evil')
    assert host.get_by_text('Sở Vân · Ma tử').is_visible()
    page.wait_for_function("!document.querySelector('main img')")
    assert host.evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
    before=page.evaluate("JSON.stringify(state.run)")
    host.get_by_role('button',name='Trò chuyện').click()
    host.get_by_role('button',name='Luận đạo').click()
    assert page.evaluate("calls.filter(c=>c[0]==='talk'||c[0]==='debate')")==[['talk','extra'],['debate','extra']]
    host.get_by_role('button',name='Kết giao').click()
    host.get_by_text('Tặng lễ',exact=True).click()
    host.get_by_role('button',name='Tặng 1 món').click()
    assert page.evaluate("calls.filter(c=>c[0]==='bond'||c[0]==='gift')")==[['bond','extra','befriend'],['gift','extra','item.le',1]]
    page.evaluate("tt.game.giftChoices=()=>({options:[]})")
    host.get_by_role('button',name='Tặng 1 món').click()
    assert page.evaluate("calls.filter(c=>c[0]==='gift').length")==1
    assert page.evaluate("JSON.stringify(state.run)")==before
    assert host.get_by_role('button',name='Dịch ước',exact=True).count()==0
    page.evaluate("state.run=structuredClone(state.run);state.run.modData.vkt_ta_mach.path='ta';refresh()")
    assert host.get_by_role('button',name='Trò chuyện').count()==0
    host.get_by_role('button',name='Dịch ước',exact=True).click()
    assert page.evaluate("calls.filter(c=>c[0]==='action').at(-1)[3].npcId")=='extra'
    host.get_by_role('combobox',name='Tông môn').select_option('sect')
    host.get_by_role('combobox',name='Quan hệ').select_option('Chưa gặp')
    assert host.get_by_text('sect2 · Chân truyền').is_visible()
    assert host.get_by_role('button',name='Dịch ước',exact=True).count()==0
    host.get_by_role('combobox',name='Quan hệ').select_option('')
    assert host.get_by_text('NPC đang có việc.').is_visible()
    assert host.get_by_text('Chỉ áp dụng cho NPC trưởng thành đã xác thực tuổi.').is_visible()
    assert host.get_by_text('sect3 · Chân truyền').count()==0
    assert host.get_by_text('sect4 · Chân truyền').count()==0
    assert host.locator('option[value=lost],option[value=clan]').count()==0
    page.evaluate("state.run=structuredClone(state.run);state.run.factionSeats={};refresh()")
    assert host.get_by_text('Chưa tìm thấy NPC thật',exact=False).is_visible()
    page.evaluate("state.run=structuredClone(state.run);state.run.kiep=2;refresh()")
    assert host.get_by_role('button',name='Tông Môn Kiêu Tử').is_visible()
    assert not errors,errors
    b.close()
print('PASS RC43 UI: phân trang, lọc, đúng NPC, 2 đạo lộ, giữ save, loại ghế ảo, tông đã diệt, gia tộc, tuổi thiếu, NPC có việc và đổi kiếp')
