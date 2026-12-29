'use strict';
// RC45: giao diện bảng "Cập nhật Tiên Duyên" bằng jsdom (không cần Chromium), gồm các tình huống điện thoại.
// Bỏ qua nếu thiếu jsdom:  VKT_JSDOM_DIR=<thư mục>/node_modules/jsdom node integration/test_rc45_ui_jsdom.cjs
const fs = require('fs'), path = require('path'), crypto = require('crypto'), assert = require('assert/strict');
let JSDOM; try { ({ JSDOM } = require(process.env.VKT_JSDOM_DIR || 'jsdom')); } catch { console.log('BỎ QUA RC45 UI: chưa cài jsdom (đặt VKT_JSDOM_DIR).'); process.exit(0); }
const tool = require('./cap_nhat/ky_manifest.cjs');
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const zip = crypto.randomBytes(3000), hash = crypto.createHash('sha256').update(zip).digest('hex');
  const { subtle } = crypto.webcrypto;
  const pair = await subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const priv = await subtle.exportKey('jwk', pair.privateKey), pf = await subtle.exportKey('jwk', pair.publicKey);
  const pub = { kty: pf.kty, crv: pf.crv, x: pf.x, y: pf.y, ext: true, key_ops: ['verify'] };
  const ZIPURL = 'https://raw.githubusercontent.com/QuocAnhTL/vktd-mod-game-Myriad-Fates/main/dist/ci.zip', MURL = 'https://raw.githubusercontent.com/QuocAnhTL/vktd-mod-game-Myriad-Fates/main/dist/latest.json';
  const body = { schema: 1, id: 'van_kiep_tien_tai', version: '2.0.0-beta.2-rc.999', released: '2027-01-01', min_game: '0.3.1', notes: 'Bản thử.', page: 'https://github.com/QuocAnhTL/vktd-mod-game-Myriad-Fates',
    changelog: ['Thêm cập nhật', 'Sửa lỗi nhỏ'], packages: { install: { url: ZIPURL, size: zip.length, sha256: hash } },
    previous: [{ version: '2.0.0-beta.2-rc.44', url: ZIPURL, size: zip.length, sha256: hash }] };
  const manifest = { ...body, signature: await tool.sign(body, priv) };
  let source = fs.readFileSync(path.join(__dirname, '../main.js'), 'utf8');
  const cfg = JSON.stringify({ manifestUrl: MURL, pageUrl: 'https://github.com/QuocAnhTL/vktd-mod-game-Myriad-Fates', publicKey: pub, allowedHosts: [] });
  assert(/const VKT_UPDATE_CONFIG = \{[^\n]*\};/.test(source)); source = source.replace(/const VKT_UPDATE_CONFIG = \{[^\n]*\};/, 'const VKT_UPDATE_CONFIG = ' + cfg + ';');
  assert(source.includes('@media (max-width:560px){.vkt-upd'), 'thiếu CSS cho màn hình nhỏ');

  // opts: mobile, share: 'ok'|'abort'|'blocked'|'none', cellular, saveData
  const run = async (mode, opts = {}) => {
    const dom = new JSDOM('<!doctype html><body><div id="m"></div></body>', { url: 'https://example.test/', runScripts: 'outside-only', pretendToBeVisual: true });
    const w = dom.window; const saved = [], urls = [], shared = [], copied = [], timers = []; let fetches = 0;
    Object.defineProperty(w, 'crypto', { value: crypto.webcrypto, configurable: true });
    if (opts.mobile) Object.defineProperty(w.navigator, 'userAgent', { value: 'Mozilla/5.0 (Linux; Android 14; Pixel) AppleWebKit/537.36 Mobile Safari/537.36', configurable: true });
    if (opts.cellular || opts.saveData) Object.defineProperty(w.navigator, 'connection', { value: { type: opts.cellular ? 'cellular' : 'wifi', saveData: !!opts.saveData }, configurable: true });
    if (opts.share && opts.share !== 'none') {
      w.navigator.canShare = () => true;
      w.navigator.share = async data => {
        if (opts.share === 'abort') { const e = new Error('cancel'); e.name = 'AbortError'; throw e; }
        if (opts.share === 'blocked') { const e = new Error('no gesture'); e.name = 'NotAllowedError'; throw e; }
        shared.push(data);
      };
    }
    Object.defineProperty(w.navigator, 'clipboard', { value: { writeText: async t => { copied.push(t); } }, configurable: true });
    w.fetch = async (url) => {
      fetches++;
      const mk = (data, o = {}) => ({ ok: true, status: 200, headers: { get: () => null }, text: async () => JSON.stringify(data), body: { getReader() { let s = false; return { read: async () => s ? { done: true } : (s = true, { done: false, value: new Uint8Array(o.bytes) }), cancel: async () => {} }; } } });
      if (mode === 'offline') throw new Error('offline');
      if (url === MURL) return mk(manifest);
      if (url === ZIPURL) { const b = Buffer.from(zip); if (mode === 'tamper') b[5] ^= 1; return mk(null, { bytes: b }); }
      throw new Error('url lạ ' + url);
    };
    w.URL.createObjectURL = blob => { urls.push(blob); return 'blob:x/' + urls.length; }; w.URL.revokeObjectURL = () => {};
    w.HTMLAnchorElement.prototype.click = function () { saved.push({ href: this.href, download: this.download }); };
    if (opts.captureTimers) w.setTimeout = f => { timers.push(f); return 0; };
    w.eval(source);
    const toasts = []; const tt = { core: {}, game: { exportSave: () => 'NOI_DUNG_SAVE', readCtx: () => ({ run: {} }) } };
    const mod = { options: {}, ui: { toast: t => toasts.push(t) }, log() {} };
    const el = w.document.getElementById('m');
    const dispose = opts.autoOnly ? null : w.vktUpdateUi.mount(el, tt, mod);
    await wait(80);
    return { w, el, tt, mod, saved, urls, shared, copied, toasts, timers, dispose, fetchCount: () => fetches };
  };
  const btn = (c, label) => [...c.el.querySelectorAll('button')].find(x => x.textContent.includes(label));
  const clickText = (c, label) => { const b = btn(c, label); assert(b, 'không thấy nút: ' + label + '\n' + c.el.textContent.slice(0, 600)); b.click(); return b; };
  const bytesOf = async blob => Buffer.from(await blob.arrayBuffer());

  // A) Máy tính: bản mới + chữ ký; sao lưu; tải 2 bước + bước "Lưu tệp"
  let c = await run('ok');
  assert(c.el.textContent.includes('Có bản mới: 2.0.0-beta.2-rc.999'), c.el.textContent.slice(0, 300));
  assert(c.el.textContent.includes('Chữ ký hợp lệ') && c.el.textContent.includes('Thêm cập nhật') && c.el.textContent.includes('Sửa lỗi nhỏ'));
  assert(c.w.vktUpdateCore.hasUpdate(), 'hub phải thấy có bản mới');
  clickText(c, 'Lưu tệp sao lưu save'); await wait(20);
  assert.equal(c.saved.length, 1); assert(/^tien-duyen-sao-luu-save-\d+\.txt$/.test(c.saved[0].download));
  assert.equal((await bytesOf(c.urls[0])).toString(), 'NOI_DUNG_SAVE');
  assert(!btn(c, 'Sao chép save vào bộ nhớ tạm'), 'nút dự phòng sao chép save chỉ hiện trên điện thoại');
  clickText(c, 'Tải gói 2.0.0-beta.2-rc.999'); await wait(10); assert.equal(c.saved.length, 1, 'chưa tải khi chưa xác nhận lần hai');
  assert(c.el.textContent.includes('Bấm lần nữa để xác nhận'));
  clickText(c, 'Bấm lần nữa'); await wait(150);
  assert(c.el.textContent.includes('Đã tải và kiểm tra xong'));
  assert.equal(c.saved.length, 1, 'tải xong vẫn chưa lưu tệp: phải chờ một lần chạm mới');
  clickText(c, 'Lưu tệp van_kiep_tien_duyen_2.0.0-beta.2-rc.999_cai_dat.zip'); await wait(20);
  assert.equal(c.saved.length, 2); assert(c.saved[1].download.endsWith('_cai_dat.zip'));
  assert.equal((await bytesOf(c.urls[1])).compare(zip), 0);
  assert(c.el.textContent.includes('Quay lại bản cũ') && c.el.textContent.includes('Tải bản 2.0.0-beta.2-rc.44'));
  assert(c.el.textContent.includes('SHA-256 ' + hash), 'phải hiện SHA-256 để tự đối chiếu');
  // liên kết trực tiếp + sao chép liên kết (dự phòng)
  const direct = [...c.el.querySelectorAll('a')].find(a => a.textContent.includes('liên kết tải trực tiếp')); assert(direct && direct.href === ZIPURL && direct.target === '_blank' && direct.rel.includes('noopener'));
  clickText(c, 'Sao chép liên kết'); await wait(10); assert.deepEqual(c.copied, [ZIPURL]); assert(c.el.textContent.includes('Đã sao chép'));
  clickText(c, 'Nhắc tôi sau'); assert.equal(JSON.parse(c.w.localStorage.getItem('vkt-tien-duyen:update:v1')).dismissed, '2.0.0-beta.2-rc.999');
  assert(c.el.textContent.includes('Mở màn quản lý Mods') && !c.el.textContent.includes('Trên điện thoại:'));
  c.dispose();

  // B) Gói bị sửa: hủy, không đưa nút lưu
  c = await run('tamper'); clickText(c, 'Tải gói'); clickText(c, 'Bấm lần nữa'); await wait(150);
  assert.equal(c.saved.length, 0); assert(c.el.textContent.includes('SHA-256 không khớp')); assert(!btn(c, 'Lưu tệp van_kiep'), 'gói hỏng không được có nút Lưu tệp');
  // C) Mất mạng: báo lỗi + lối sang trang phát hành, không có nút tải
  c = await run('offline'); assert(c.el.textContent.includes('Không kết nối được'), c.el.textContent.slice(0, 200));
  assert(![...c.el.querySelectorAll('button')].some(b => b.textContent.includes('Tải gói')));
  assert([...c.el.querySelectorAll('a')].some(a => a.href.startsWith('https://github.com/QuocAnhTL/')), 'lỗi mạng vẫn có liên kết trang phát hành');
  // D) Cảnh báo bận (không chặn)
  const busy = await run('ok'); busy.tt.game.readCtx = () => ({ run: { bienCo: { x: 1 } } }); busy.dispose();
  assert.equal(busy.w.vktUpdateCore.busyReason(busy.tt), 'đang có biến cố hoặc sự kiện chưa xong');

  // E) ĐIỆN THOẠI + hộp chia sẻ: sao lưu và gói đi qua navigator.share, không dùng liên kết tải
  c = await run('ok', { mobile: true, share: 'ok' });
  assert(c.el.textContent.includes('Trên điện thoại: mở màn quản lý Mods'), 'hướng dẫn riêng cho điện thoại');
  clickText(c, 'Lưu tệp sao lưu save'); await wait(30);
  assert.equal(c.shared.length, 1); assert.equal(c.saved.length, 0);
  assert(/^tien-duyen-sao-luu-save-\d+\.txt$/.test(c.shared[0].files[0].name)); assert(c.el.textContent.includes('hộp chia sẻ'));
  clickText(c, 'Tải gói'); clickText(c, 'Bấm lần nữa'); await wait(150);
  clickText(c, 'Lưu tệp van_kiep_tien_duyen'); await wait(30);
  assert.equal(c.shared.length, 2); assert.equal(c.shared[1].files[0].size, zip.length); assert(c.shared[1].files[0].name.endsWith('_cai_dat.zip'));
  assert.equal(c.saved.length, 0, 'qua share thì không tải bằng liên kết');
  c.dispose();
  // F) Điện thoại, người dùng hủy hộp chia sẻ: không lỗi, không tải thêm, cho thử lại
  c = await run('ok', { mobile: true, share: 'abort' });
  clickText(c, 'Lưu tệp sao lưu save'); await wait(30); assert(c.el.textContent.includes('Bạn đã hủy lưu tệp sao lưu')); assert.equal(c.saved.length, 0);
  // G) Điện thoại, WebView chặn share: rơi về tải bằng liên kết + nút sao chép save
  c = await run('ok', { mobile: true, share: 'blocked' });
  clickText(c, 'Lưu tệp sao lưu save'); await wait(30); assert.equal(c.saved.length, 1, 'chặn share → tải bằng liên kết');
  clickText(c, 'Sao chép save vào bộ nhớ tạm'); await wait(10); assert.deepEqual(c.copied, ['NOI_DUNG_SAVE']);
  // H) Điện thoại không có Web Share: tải bằng liên kết như thường
  c = await run('ok', { mobile: true, share: 'none' }); clickText(c, 'Lưu tệp sao lưu save'); await wait(20); assert.equal(c.saved.length, 1);
  // I) Dữ liệu di động: cảnh báo dung lượng; Wi-Fi: không cảnh báo
  c = await run('ok', { mobile: true, cellular: true }); assert(c.el.textContent.includes('dữ liệu di động'));
  c = await run('ok', { mobile: true }); assert(!c.el.textContent.includes('dữ liệu di động'));
  // J) Tiết kiệm dữ liệu: không tự kiểm tra; bình thường thì lên lịch kiểm tra
  c = await run('ok', { saveData: true, captureTimers: true, autoOnly: true }); c.w.vktUpdateUi.autoCheck(c.tt, c.mod);
  assert.equal(c.timers.length, 0, 'bật tiết kiệm dữ liệu thì không lên lịch tự kiểm tra'); assert.equal(c.fetchCount(), 0);
  c = await run('ok', { captureTimers: true, autoOnly: true }); c.w.vktUpdateUi.autoCheck(c.tt, c.mod);
  assert.equal(c.timers.length, 1, 'bình thường thì lên lịch kiểm tra'); await c.timers[0](); await wait(30);
  assert(c.toasts.some(t => t.includes('bản mới 2.0.0-beta.2-rc.999')), 'có thông báo ngắn khi có bản mới');
  console.log('PASS RC45 UI (jsdom): máy tính + điện thoại (hộp chia sẻ, hủy, bị chặn, không có share), lưu tệp bằng lần chạm mới, kiểm SHA-256, gói sửa bị hủy, mất mạng, dữ liệu di động, tiết kiệm dữ liệu, liên kết dự phòng');
})().catch(e => { console.error(e); process.exit(1); });
