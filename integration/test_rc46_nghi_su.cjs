'use strict';
// RC46: Điện Nghị Sự (chỉ đọc + nhắc) bằng jsdom. Bỏ qua nếu thiếu jsdom (đặt VKT_JSDOM_DIR).
const fs = require('fs'), path = require('path'), assert = require('assert/strict');
let JSDOM; try { ({ JSDOM } = require(process.env.VKT_JSDOM_DIR || 'jsdom')); } catch { console.log('BỎ QUA RC46: chưa cài jsdom (đặt VKT_JSDOM_DIR).'); process.exit(0); }
const source = fs.readFileSync(path.join(__dirname, '../main.js'), 'utf8');
const mkWin = () => { const dom = new JSDOM('<!doctype html><body><div id="m"></div></body>', { url: 'https://example.test/', runScripts: 'outside-only' }); dom.window.eval(source); return dom.window; };
const mkRun = (nam, next) => ({ nam, seed: 'S1', kiep: 1,
  admin: {
    slot1: { role: 'head', kind: 'sect', councilNext: next, council: { year: nam - 1, matters: [
      { id: 'nghi_su.de_tu_pham_quy', vars: {} }, { id: 'nghi_su.xu_xong', chosen: 1, auto: true, vars: {} },
      { id: 'nghi_su.chien_su', vars: {}, urgent: { kind: 'war_attack', deadline: nam + 2 } }] } },
    lao_to: { role: 'ancestor', kind: 'sect', councilNext: next, council: { year: nam - 1, matters: [{ id: 'x', vars: {} }] } } },
  npc: { n1: { ten: 'Khánh Ly', song: true }, n2: { ten: 'Lý Hàn', song: false } } });
const choice = (i, text, label, delta, against = 0) => ({ index: i, text, chips: [{ stat: 'power', label, delta }], votes: { for: [], against: [] }, affinityFor: 0, affinityAgainst: against, majorityAgainst: false, opensEvent: false, fixes: false, cost: { stones: 0, fromTreasury: 0 } });
const mkTt = (run, calls, opts = {}) => ({
  game: { readCtx() { calls.readCtx++; return { run: structuredClone(run), clone: true }; } },
  core: opts.noView ? {} : {
    'admin/view': {
      adminScreenView(ctx, which) {
        calls.view++; calls.ctxRuns.push(ctx.run); if (which !== 'sect' || opts.noAdmin) return undefined;
        return { key: 'slot1', kind: 'sect', role: 'head', name: 'Thanh Vân Tông', tierName: 'Trung tông', seat: 'Tông Chủ', alerts: [{ kind: 'crisis', stats: ['Tài nguyên'] }],
          council: { year: run.nam - 1, next: run.admin.slot1.councilNext, open: 2, matters: [
            { index: 0, id: 'nghi_su.de_tu_pham_quy', name: 'Đệ tử phạm quy', desc: 'Một đệ tử vi phạm môn quy.', choices: [choice(0, 'Phạt nhẹ', 'Thế lực', 1), choice(1, 'Trục xuất', 'Thế lực', -3, 2)], names: {} },
            { index: 1, id: 'nghi_su.xu_xong', name: 'Việc đã xử', desc: '', chosen: 1, auto: true, choices: [choice(0, 'A', 'Thế lực', 0), choice(1, 'Bỏ qua', 'Thế lực', 0)], names: {} },
            { index: 2, id: 'nghi_su.chien_su', name: 'Chiến sự', desc: 'Có kẻ đánh tới.', urgent: { kind: 'war_attack', deadline: run.nam + 2 }, choices: [], names: {} }] } };
      },
      inviteOffers(ctx, id) { calls.invite++; return id === 'n1' ? [{ clan: false, block: 'Cảnh giới của người này vượt mức tông cho phép.' }, { clan: true }] : []; } },
    'admin/council': { matterDef: (ctx, m) => ({ id: m.id }), autoChoice: () => 1 } } });
const deep = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : k === 'then' ? undefined : deep()), apply: () => deep() });
const toastMod = (log) => ({ options: {}, ui: { toast: t => log.push(t) }, log() {} });

(async () => {
  const w = mkWin(); const V = w.vktCouncil; assert(V, 'thiếu window.vktCouncil');
  // 1) Đếm việc chờ đọc thẳng từ run; Lão Tổ không tính
  assert.equal(V.openCount(mkRun(100, 101)), 2);
  assert.equal(V.openCount({ nam: 1 }), 0); assert.equal(V.openCount(null), 0); assert.equal(V.openCount({ admin: { a: null, b: { role: 'head' } } }), 0);

  // 2) Nhịp năm: nhắc đúng lúc, chỉ một lần mỗi kỳ/việc gấp, không gọi hàm lõi, không đổi run
  const toasts = []; V.setToast(t => toasts.push(t));
  let calls = { readCtx: 0, view: 0, invite: 0, ctxRuns: [] };
  const run = mkRun(100, 101); const snapshot = JSON.stringify(run);
  V.tick({ run });
  assert.equal(toasts.length, 1, 'kỳ đóng trong ≤1 năm → nhắc');
  assert(toasts[0].includes('Tông môn còn 2 việc nghị sự chưa xử, kỳ đóng năm 101') && toasts[0].includes('việc gấp, hạn năm 102'), toasts[0]);
  V.tick({ run }); assert.equal(toasts.length, 1, 'không nhắc lặp cùng kỳ');
  assert.equal(JSON.stringify(run), snapshot, 'nhịp năm không được đổi run');
  const far = mkRun(100, 104); far.admin.slot1.council.matters = far.admin.slot1.council.matters.slice(0, 1);
  V.tick({ run: far }); assert.equal(toasts.length, 1, 'còn xa hạn thì không nhắc');
  const next = mkRun(103, 104); next.admin.slot1.council.matters = [{ id: 'm', vars: {} }];
  V.tick({ run: next }); assert.equal(toasts.length, 2, 'kỳ mới → nhắc lại');
  const none = mkRun(103, 104); none.admin.slot1.council.matters = [{ id: 'm', chosen: 0, vars: {} }];
  const before = toasts.length; V.tick({ run: none }); V.tick({ run: { nam: 1 } }); V.tick(null); assert.equal(before, toasts.length);
  assert.equal(calls.view + calls.readCtx, 0);

  // 3) Bảng: dữ liệu từ bản sao readCtx, xem trước tự xử, việc gấp, cảnh báo, việc đã tự xử
  const w2 = mkWin(); const live = mkRun(100, 101); calls = { readCtx: 0, view: 0, invite: 0, ctxRuns: [] };
  const tt = mkTt(live, calls); const log = []; const el = w2.document.getElementById('m'); const liveSnap = JSON.stringify(live);
  w2.vktCouncil.setToast(() => {}); const hasMount = w2.eval('typeof vktCouncilMount'); // trong IIFE: kiểm bằng cách dựng qua hub/compose
  assert.equal(hasMount, 'undefined', 'hàm dựng không rò ra toàn cục (nằm trong IIFE)');
  // Dựng bảng qua đường đăng ký thật của mod: boot + ready
  const panels = new Map(); const ticks = [];
  const entry = w2.tuTienMods[0];
  const fakeMod = { options: {}, log() {}, ui: new Proxy({ toast: t => log.push(t), addPanel: d => panels.set(d.id, d), openPanel() {} }, { get: (t, k) => (k in t ? t[k] : deep()) }),
    addAction() {}, addTickHook: f => ticks.push(f), modify() {}, addEffect() {}, addRealm() {}, patchContent() {}, addCondition() {}, setBalance() {}, addItemGainHook() {}, addContent() {}, addFinishHook() {}, data: () => ({}), setData() {} };
  const ttFull = Object.assign(mkTt(live, calls), { content: { items: new Map(), enemies: new Map(), npc: new Map() }, state: () => ({ run: live }), subscribe: () => () => {}, mods: [], ui: deep() });
  ttFull.core = new Proxy(Object.assign({ index: {}, 'kernel/context': {}, 'kernel/realms': { CANH_GIOI: [] } }, ttFull.core), { get: (t, k) => (k in t ? t[k] : undefined) });
  const ttP = new Proxy(ttFull, { get: (t, k) => (k in t ? t[k] : deep()) });
  try { entry.boot(ttP, fakeMod); entry.ready(ttP, fakeMod); } catch (e) { console.error('LỖI BOOT/READY:', e.stack.split('\n').slice(0,4).join(' | ')); }
  assert(ticks.length > 0, 'phải đăng ký hook nhịp năm');
  const panel = panels.get('dien_nghi_su_rc46'); assert(panel, 'phải đăng ký panel dien_nghi_su_rc46');
  panel.mount(el);
  const text = el.textContent;
  for (const must of ['Tông Chủ · Thanh Vân Tông (Trung tông)', 'Kỳ nghị sự đóng vào năm 101 (còn 1 năm)', 'Đang chờ bạn xử (2)', 'Đệ tử phạm quy',
    'Nếu bỏ lỡ, trưởng lão sẽ chọn: «Trục xuất» · Thế lực -3 · Có người chống nên hảo cảm giảm.', 'Việc gấp · hạn năm 102', 'Quá hạn việc này sẽ tự xử',
    'Khủng hoảng: Tài nguyên', 'Đã xử trong kỳ (1)', 'trưởng lão đã tự xử'])
    assert(text.includes(must), 'thiếu: ' + must + '\n' + text);
  assert(!text.includes('Lão Tổ: chỉ xem'), 'chỉ hiện thế lực mà người chơi đứng đầu ở đây');
  assert(calls.ctxRuns.length > 0 && calls.ctxRuns.every(r => r !== live), 'phải chạy trên bản sao readCtx');
  assert.equal(JSON.stringify(live), liveSnap, 'bảng không được đổi kiếp thật');
  // 4) Tra lời mời: bỏ dấu, lý do do game báo, người đã mất
  const input = el.querySelector('input[type=search]'); input.value = 'khanh'; input.dispatchEvent(new w2.Event('input'));
  let t2 = el.textContent;
  assert(t2.includes('Khánh Ly') && t2.includes('Mời vào tông: chưa được · Cảnh giới của người này vượt mức tông cho phép.') && t2.includes('Mời vào gia tộc: mời được'), t2.slice(-400));
  input.value = 'ly han'; input.dispatchEvent(new w2.Event('input')); t2 = el.textContent;
  assert(t2.includes('Lý Hàn (đã mất)') && t2.includes('Game không có lời mời nào'));
  input.value = 'zzzz'; input.dispatchEvent(new w2.Event('input')); assert(el.textContent.includes('Không thấy người nào khớp.'));
  // 5) Không đứng đầu thế lực nào / thiếu API: báo rõ, không ném lỗi
  const el2 = w2.document.createElement('div'); const noAdmin = Object.assign({}, ttFull, { core: Object.assign({}, ttFull.core, { 'admin/view': Object.assign({}, ttFull.core['admin/view'], { adminScreenView: () => undefined }) }) });
  panel.mount(el2); // dùng tt đã đăng ký; kiểm bằng hàm build trực tiếp ở dưới
  assert.equal(w2.vktCouncil.build(noAdmin).sections.length, 0);
  assert(w2.vktCouncil.build({ game: {}, core: {} }).error.includes('chưa cho mod đọc'));
  console.log('PASS RC46: đếm việc chờ; nhắc đúng kỳ, không lặp, không gọi hàm lõi/không đổi run; bảng chạy trên bản sao; xem trước tự xử; việc gấp/cảnh báo; tra lý do mời; thiếu API không lỗi');
})().catch(e => { console.error(e); process.exit(1); });
