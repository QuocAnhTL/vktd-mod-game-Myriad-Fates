// RC90 · bộ dịch EN/ZH không được đụng vào chữ tiếng Việt của game (nhật ký cập nhật, ghi chú) và không để lại câu lai.
const {make,saves}=require('./khung_gia_lap.cjs'),assert=require('assert'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const GAME=['Bản đồ không còn báo lỗi khi mod làm thiếu danh sách đoàn hàng. Tab Thôn phệ không còn sập khi bản mệnh là vật của mod đã gỡ.',
  'Chấm đỏ ở tab Tri giác của linh thú chỉ hiện khi tháng này chưa gần gũi và thân thiết chưa đầy.','Tỉ thí nối không được thì chỉ báo ở màn Tỉ thí, không còn hiện hộp Game vừa gặp lỗi.',
  'Lỡ tâm đắc nghề thì màn luyện chế ghi rõ vẫn luyện được mọi phẩm, chỉ là món trên phẩm đó không ra được hạng Thượng.','Lựa chọn mời đạo lữ về động phủ gọi bằng tên, không còn gọi đạo lữ nam là "she". Bản tiếng Anh, tiếng Trung và ba bản dịch cộng đồng cũng được sửa.'];
(async()=>{
  for(const lang of ['en','zh']){
    const e=make(saves.song(),{truoc:w=>{w.document.documentElement.lang=lang;}}),I=e.w.vktI18n,d=e.w.document;I.start();
    for(const s of GAME)assert.equal(I.tx(s),s,lang+' không được dịch lai');
    const sec=d.createElement('section');sec.className='nhat-ky-muc';sec.innerHTML='<ul><li>Tửu Lâu</li><li>'+GAME[0]+'</li></ul>';const note=d.createElement('p');note.textContent=GAME[1];d.body.append(sec,note);await wait(60);
    assert.equal(sec.querySelector('li').textContent,'Tửu Lâu','nhật ký của game giữ nguyên');assert.equal(sec.querySelectorAll('li')[1].textContent,GAME[0]);assert.equal(note.textContent,GAME[1]);
    // câu của mod vẫn dịch, kể cả câu ghép có tên người
    assert(!/[ạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(I.tx('Chế độ kín đáo')));assert.notEqual(I.tx('Liễu Yên · Mãn ước năm 89 · trung thành lúc chia tay 85'),'Liễu Yên · Mãn ước năm 89 · trung thành lúc chia tay 85');
    assert.match(I.tx('Tửu Lâu · năm 199'),lang==='en'?/Tavern · year 199/:/酒楼/);
  }
  console.log('PASS RC90 bộ dịch không đụng nhật ký và ghi chú tiếng Việt của game');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
