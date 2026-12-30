'use strict';
// RC102: bỏ bốn truyện cũ, quà truyền thừa đổi sang điều kiện Tín Nhiệm. Khung GIẢ LẬP, không phải game thật.
const assert=require('assert/strict'),fs=require('fs'),path=require('path');
const {make,saves,ROOT}=require('./khung_gia_lap.cjs');process.on('unhandledRejection',()=>{});
const why=async p=>{try{await p;return '';}catch(e){return String(e?.message||e);}};
const ACT='van_linh_nhan_truyen_thua_2021';
const LINES=[
  ['hoa_lan','enemy.hoa_lan_thu','item.lan_hoa_phan','hoaLanStoryV1'],
  ['huyen_quy','enemy.huyen_quy','item.van_kiep_tien_tai_dp_huyen_vu_ho_menh_giap','huyenQuyStoryV1'],
  ['hoa_loan','enemy.hoa_loan','item.van_kiep_tien_tai_dp_loan_vu_niet_hoa_phien','hoaLoanStoryV1'],
  ['thanh_loan','enemy.thanh_loan_au_so','item.phoi_thanh_ngoc','thanhLoanStoryV1']];
(async()=>{
  const setup=(template,data,nam=200.52)=>{
    const run=saves.day();run.nam=nam;run.nhanVat.familiars=[{id:'P1',kind:'thu',template,name:'',realm:4,stage:1,bond:90}];
    run.modData[ROOT]={...run.modData[ROOT],...data(run.seed+'|'+run.kiep)};
    const e=make(run),items=e.ctx().content.items; // game thật nạp sẵn các món này; khung giả lập phải tự thêm
    for(const l of LINES)if(!items.has(l[2]))items.set(l[2],{id:l[2],ten:l[2]});
    const args=(code,extra)=>({kind:code,petId:'P1',expectedTemplate:template,confirmed:true,expectedSeed:e.state.run.seed,expectedKiep:e.state.run.kiep,expectedYear:e.state.run.nam,...extra});
    return {e,args,bag:id=>Number(e.state.run.nhanVat.tuiDo[id])||0,store:()=>e.state.run.modData[ROOT]};
  };
  const story=(scope,n)=>({scope,lastYear:190,completed:Object.fromEntries(Array.from({length:n},(_,i)=>['c'+i,{choice:'a',year:187+i,template:'x'}]))});
  for(const [code,template,item,old] of LINES){
    { // chưa đủ Tín Nhiệm: từ chối, nói rõ còn thiếu bao nhiêu, không mất hay thêm gì
      const t=setup(template,s=>({beastCompanionRc36:{P1:{scope:s,month:1,trust:59,history:[]}}})),n=t.bag(item);
      assert.match(await why(t.e.act(ACT,t.args(code))),/Tín Nhiệm 60, đang 59/,code);assert.equal(t.bag(item),n);assert(!t.store().vanLinhLegacyRewardV1);
    }
    { // đủ 60: nhận đúng một món, một lần
      const t=setup(template,s=>({beastCompanionRc36:{P1:{scope:s,month:1,trust:60,history:[]}}})),n=t.bag(item);
      assert.equal(await why(t.e.act(ACT,t.args(code))),'',code);assert.equal(t.bag(item),n+1);
      assert.equal(t.store().vanLinhLegacyRewardV1.claims[code].petId,'P1');
      assert.notEqual(await why(t.e.act(ACT,t.args(code))),'',code+' nhận lần hai');assert.equal(t.bag(item),n+1);
      assert.equal(t.e.bad.length,0,JSON.stringify(t.e.bad[0]));
    }
    { // save cũ đã kể đủ bốn chương vẫn nhận được, và dữ liệu truyện không bị đụng tới
      const t=setup(template,s=>({[old]:{P1:story(s,4)}})),before=JSON.stringify(t.store()[old]);
      assert.equal(await why(t.e.act(ACT,t.args(code))),'',code+' save cũ');assert.equal(JSON.stringify(t.store()[old]),before);
    }
    for(const [n,scope,note] of [[3,null,'mới ba chương'],[4,'khac|1','truyện của kiếp khác']]){
      const t=setup(template,s=>({[old]:{P1:story(scope||s,n)}}));assert.match(await why(t.e.act(ACT,t.args(code))),/Tín Nhiệm 60, đang 0/,code+' '+note);
    }
    { // Tín Nhiệm của kiếp trước không tính; sai loài thì không nhận được
      let t=setup(template,()=>({beastCompanionRc36:{P1:{scope:'khac|1',month:1,trust:100,history:[]}}}));assert.match(await why(t.e.act(ACT,t.args(code))),/đang 0/,code);
      t=setup('enemy.bach_ho',s=>({beastCompanionRc36:{P1:{scope:s,month:1,trust:100,history:[]}}}));assert.match(await why(t.e.act(ACT,t.args(code))),/Chưa có .+ trong Ngự Linh Đại/,code);
    }
  }
  { // Ly Long giữ luật cũ: Tín Nhiệm cao không thay được chuyện Long Đàm
    const t=setup('enemy.ly_long',s=>({beastCompanionRc36:{P1:{scope:s,month:1,trust:100,history:[]}}}));
    assert.match(await why(t.e.act(ACT,t.args('ly_long'))),/Long Đàm/);
  }
  { // bốn lệnh cũ không còn, và không chỗ nào trong mã còn gọi chúng
    const e=make(saves.day()),main=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
    for(const a of ['hoa_lan_truyen_thua_2017','huyen_quy_truyen_thua_2018','hoa_loan_truyen_thua_2019','thanh_loan_truyen_thua_2020']){assert(!e.actions.has(a),a);assert(!main.includes(a),'còn gọi '+a);}
  }
  console.log('PASS RC102: quà truyền thừa theo Tín Nhiệm (giả lập)');
})().catch(e=>{console.error(e);process.exit(1);});
