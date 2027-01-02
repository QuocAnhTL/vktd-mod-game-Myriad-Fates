// Sổ Tay Linh Thú: mod con mẫu của Vạn Kiếp · Tiên Duyên.
// Gồm đủ bốn việc mà phần lớn mod con cần: đọc dữ liệu Tiên Duyên, thêm trang vào Trung tâm, thêm nút, lưu dữ liệu riêng vào save.
const ID = 'so_tay_linh_thu'; // phải giống id trong mod.yaml
const GIOI_HAN = 120;
const khung = () => window.vktTienTaiFramework; // do Tiên Duyên tạo ra

(window.tuTienMods ??= []).push({
  id: ID,

  // boot: đăng ký những thứ đổi save. Mỗi lệnh là một giao dịch, ném lỗi thì game trả lại như cũ.
  boot(tt, mod) {
    const tuChoi = (loi) => { throw new tt.core['kernel/context'].LoiNguoiChoi(loi); }; // "chưa làm được", không tính là mod hỏng
    mod.addAction('ghi_chu', (ctx, args, h) => {
      const id = String(args?.id ?? ''), chu = String(args?.chu ?? '').trim().slice(0, GIOI_HAN);
      if (!khung().pets(ctx.run).some((p) => p.id === id)) tuChoi('Linh thú này không còn bên bạn.');
      const cu = h.data() ?? {}, ghi = { ...cu.ghi }; // h.data() chỉ là dữ liệu của mod này, không đụng mod khác
      if (chu) ghi[id] = chu; else delete ghi[id];
      h.setData({ ...cu, ghi });
      return 'khong_tick'; // không tốn thời gian trong game
    });
    mod.addAction('mo_so', () => { setTimeout(() => khung().openPage(ID, 'so_tay'), 0); return 'khong_tick'; });
  },

  // ready: giao diện. Lúc này Tiên Duyên đã chạy xong vì mod.yaml có requires.
  ready(tt, mod) {
    if (!khung()?.registerMod) { tt.ui.toast('Sổ Tay Linh Thú cần Tiên Duyên bản RC103 trở lên.'); return; }
    const kq = khung().registerMod({
      modId: ID, name: 'Sổ Tay Linh Thú', version: '1.0.0', description: 'Xem độ thân và ghi chú từng linh thú.',
      pages: [{ id: 'so_tay', name: 'Sổ Tay Linh Thú', icon: '✎', desc: 'Độ thân và ghi chú riêng của từng con', mount: (el) => dungTrang(el, tt) }],
      menu: [{ id: 'mo', title: 'Mở Sổ Tay', description: 'Mở trang Sổ Tay Linh Thú.', action: 'mo_so' }],
    });
    if (!kq.ok) mod.log('Đăng ký chưa đủ:', kq.errors.join(' | ')); // câu lỗi nói rõ phần nào sai
  },
});

// Trang nằm trong shadow DOM của Trung tâm: CSS của trang để ngay trong el, dùng biến màu có sẵn để hợp cả ba giao diện sáng, xanh, tối.
function dungTrang(el, tt) {
  const the = (loai, thuoc = {}, ...con) => { const n = Object.assign(document.createElement(loai), thuoc); n.append(...con); return n; };
  const danhSach = the('div');
  el.append(the('style', { textContent: `
    .so-tay{border:1px solid var(--td-line);border-radius:9px;background:var(--td-card);padding:12px;margin:0 0 10px}
    .so-tay b{display:block;margin-bottom:3px}.so-tay small{color:var(--td-muted)}
    .so-tay form{display:flex;gap:8px;margin:9px 0 0}.so-tay input{flex:1;min-width:0;padding:8px;border:1px solid var(--td-line);border-radius:7px;background:var(--td-bg);color:var(--td-ink)}
    .so-tay button{padding:8px 12px;border:1px solid var(--td-accent);border-radius:7px;background:var(--td-accent);color:#fff}` }), danhSach);

  let truoc;
  const ve = () => {
    const run = tt.state().run, dau = JSON.stringify([khung().pets(run), run?.modData?.[ID]]);
    if (dau === truoc) return; // không đổi gì thì không vẽ lại, chữ đang gõ không mất
    truoc = dau;
    const con = khung().pets(run), ghi = run?.modData?.[ID]?.ghi ?? {};
    danhSach.replaceChildren(...(con.length ? con.map((p) => {
      const o = the('input', { value: ghi[p.id] ?? '', maxLength: GIOI_HAN, placeholder: 'Ghi chú…' });
      o.setAttribute('aria-label', 'Ghi chú cho ' + p.name);
      const mau = the('form', { onsubmit: (e) => {
        e.preventDefault();
        tt.game.modAction(ID, 'ghi_chu', { id: p.id, chu: o.value });
        if ((tt.state().run.modData?.[ID]?.ghi?.[p.id] ?? '') === o.value.trim()) tt.ui.toast('Đã lưu ghi chú.'); // modAction không trả kết quả: xem save đã đổi chưa
      } }, o, the('button', { textContent: 'Lưu' }));
      return the('div', { className: 'so-tay' }, the('b', { textContent: p.name }),
        the('small', { textContent: `${p.kind === 'linh_thu' ? 'Thân thiết ' + p.bond : 'Tín Nhiệm ' + p.trust}/100${p.human ? ' · đã hóa hình' : ''}${p.young ? ' · ấu thú' : ''}` }), mau);
    }) : [the('p', { textContent: 'Chưa có linh thú nào bên bạn.' })]));
  };
  ve();
  return tt.subscribe(ve); // trả về hàm dọn: Trung tâm gọi khi rời trang
}
