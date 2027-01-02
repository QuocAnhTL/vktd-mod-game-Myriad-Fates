// Quà Linh Thú: chỉ khai món đồ và điều kiện, Tiên Duyên lo trang nhận quà và ghi biên nhận.
(window.tuTienMods ??= []).push({
  id: 'qua_linh_thu',
  ready(tt, mod) {
    const khung = window.vktTienTaiFramework;
    if (!khung?.capabilities.includes('pet-gifts')) { tt.ui.toast('Quà Linh Thú cần Tiên Duyên bản RC104 trở lên.'); return; }
    const kq = khung.registerMod({
      modId: 'qua_linh_thu', name: 'Quà Linh Thú', version: '1.0.0',
      gifts: [
        // bond: thân thiết của linh thú. Ngự thú và các ngự linh khác thì dùng trust (Tín Nhiệm). Thêm from: ['enemy.cuu_vi_thien_ho'] nếu chỉ một loài mới tặng.
        { item: 'item.qua_linh_thu_nguyet_nha_boi', bond: 60, note: 'Nhặt được bên bờ suối, nhất định không cho ai khác xem.' },
      ],
    });
    if (!kq.ok) mod.log(kq.errors.join(' | '));
  },
});
