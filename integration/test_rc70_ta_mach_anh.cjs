// RC70/RC71: quy tắc chọn tranh Tà Mạch (thuần dữ liệu, không cần game).
const fs=require('fs');const s=fs.readFileSync(__dirname+'/base.js.part','utf8');
const a=s.indexOf('  const VKT_TA_MACH_STATE_KINDS');const b=s.indexOf('  function vktTaMachSceneUrl');
const ART=new Set([...s.slice(s.indexOf('CLOUDINARY_ART'),s.indexOf('});',s.indexOf('CLOUDINARY_ART'))).matchAll(/'([a-z0-9_]+\.webp)':'(https:[^']+)'/g)].map(m=>m[1]));
const {pick,SC,EV,BG}=new Function(s.slice(a,b)+';return {pick:vktTaMachScene,SC:VKT_TA_MACH_SCENES,EV:VKT_TA_MACH_EVENTS,BG:VKT_TA_MACH_BACKGROUNDS};')();
const eq=(x,y,m)=>{if(JSON.stringify(x)!==JSON.stringify(y)){console.error('FAIL',m,x,y);process.exit(1);}};
// mọi tên file trong bảng phải có URL Cloudinary
const all=[...Object.values(SC),...Object.values(EV)].flatMap(f=>Object.values(f).flatMap(g=>Object.values(g))).concat(Object.values(BG));
eq(all.length,64,'đủ 64 tranh');eq(all.filter(f=>!ART.has(f)),[],'tranh thiếu URL');
const versioned=[...s.matchAll(/'(ta_mach_[a-z_]+\.webp)':'https:\/\/res\.cloudinary\.com\/y9t6jwmc\/image\/upload\/v\d+\/\1'/g)].length;eq(versioned,64,'64 URL có phiên bản');
const base={faction:'chanh',gender:'nu',highAt:70,lowAt:30};
const f=x=>pick(x).file;
eq(f({...base,scene:'ap_giai'}),'ta_mach_than_mat_thap_chanh_dao_nu.webp','áp giải → thân mật thấp');
eq(f({...base,scene:'tra_khao'}),'ta_mach_bat_coc_chanh_dao_nu.webp','tra khảo → bat_coc');
eq(f({...base,scene:'moi_bat',closenessToCaptor:90,closenessToCaptive:90}),'ta_mach_bat_coc_chanh_dao_nu.webp','sự kiện giam ưu tiên hơn thân mật');
eq(f({...base,closenessToCaptor:80,closenessToCaptive:75}),'ta_mach_than_mat_cao_chanh_dao_nu.webp','cả hai cao');
eq(f({...base,closenessToCaptor:50,closenessToCaptive:40}),'ta_mach_than_mat_trung_binh_chanh_dao_nu.webp','cả hai trung bình');
eq(f({...base,closenessToCaptor:10,closenessToCaptive:20}),'ta_mach_than_mat_thap_chanh_dao_nu.webp','cả hai thấp');
eq(f({...base,closenessToCaptor:95,closenessToCaptive:40}),null,'một cao một trung bình → giữ chân dung thường');
eq(f({...base,closenessToCaptor:95,closenessToCaptive:5}),null,'lệch hẳn (không lấy trung bình)');
eq(pick({...base,closenessToCaptor:95}).reason,'chỉ có một chiều thân mật','thiếu một chiều');
eq(pick({faction:'ta',gender:'nam',closenessToCaptor:90,closenessToCaptive:90}).reason,'chưa có ngưỡng thân mật','không tự đặt ngưỡng');
eq(f({...base,hatred:99,hatredExtremeAt:90,closenessToCaptor:80,closenessToCaptive:80}),'ta_mach_thu_han_cuc_cao_chanh_dao_nu.webp','thù hận cực cao');
eq(f({...base,hatred:99,closenessToCaptor:80,closenessToCaptive:80}),'ta_mach_than_mat_cao_chanh_dao_nu.webp','thiếu ngưỡng thù hận → bỏ qua thù hận');
eq(f({...base,scene:'tra_khao',hatred:99,hatredExtremeAt:90}),'ta_mach_bat_coc_chanh_dao_nu.webp','tra khảo ưu tiên hơn thù hận');
// sự kiện
eq(pick({...base,event:'chua_thuong'}),{kind:'chua_thuong',file:'ta_mach_chua_thuong_chanh_dao_nu.webp',aspect:'16:9',reason:'sự kiện chữa thương'},'chữa thương');
eq(f({...base,event:'om'}),null,'ôm khi chưa tự nguyện');
eq(f({...base,event:'om',willing:false}),null,'ôm khi không tự nguyện');
eq(f({...base,event:'om',willing:true}),'ta_mach_om_chanh_dao_nu.webp','ôm tự nguyện');
eq(f({...base,event:'goi_dui',willing:'yes'}),null,'tự nguyện phải là true');
eq(f({...base,event:'tra_tu_do',released:true}),'ta_mach_tra_tu_do_chanh_dao_nu.webp','ảnh kết quả trả tự do');
eq(f({...base,event:'dao_thoat',escaped:true}),'ta_mach_dao_thoat_chanh_dao_nu.webp','ảnh kết quả đào thoát');
eq(f({...base,event:'dut_an',released:true}),null,'đã thả thì không hiện cảnh trong giam');
eq(f({...base,event:'bay_bien'}),null,'sự kiện lạ');
eq(f({...base,scene:'ap_giai',escaped:true}),null,'đã thoát');
eq(f({...base,scene:'tra_khao',released:true}),null,'được thả');
for(const [fa,g] of [['chanh','nam'],['ta','nu'],['ta','nam']]){
  eq(f({faction:fa,gender:g,highAt:70,lowAt:30,closenessToCaptor:50,closenessToCaptive:50}),`ta_mach_than_mat_trung_binh_${fa}_dao_${g}.webp`,'mapping '+fa+g);
  eq(f({faction:fa,gender:g,event:'tu_nguyen_o_lai'}),`ta_mach_tu_nguyen_o_lai_${fa}_dao_${g}.webp`,'ở lại '+fa+g);
}
eq(f({...base,faction:'ma',scene:'ap_giai'}),null,'phe lạ');eq(f({gender:'nu',scene:'ap_giai'}),null,'thiếu phe');eq(f(null),null,'null');
console.log('PASS RC71 chọn tranh Tà Mạch (64 tranh, 33 ca)');
