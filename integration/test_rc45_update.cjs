'use strict';
// RC45: lõi cập nhật (giai đoạn A): so phiên bản, kiểm manifest, chữ ký ECDSA, tải + kiểm SHA-256, đường chống tải bậy.
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto'), assert = require('assert/strict');
const sandbox = { window: {}, console, Map, Set, Date, crypto: crypto.webcrypto, TextEncoder, TextDecoder, atob, btoa, URL, Blob, AbortController, setTimeout, clearTimeout, Promise };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../main.js'), 'utf8'), sandbox);
const U = sandbox.window.vktUpdateCore; assert(U, 'thiếu window.vktUpdateCore');
const tool = require('./cap_nhat/ky_manifest.cjs');
const VER = /version:\s*(\S+)/.exec(fs.readFileSync(path.join(__dirname, '../mod.yaml'), 'utf8'))[1];

(async () => {
  // 1) So phiên bản
  const cmp = (a, b) => U.compareVersions(a, b);
  assert.equal(cmp('2.0.0-beta.2-rc.45', '2.0.0-beta.2-rc.44'), 1);
  assert.equal(cmp('2.0.0-beta.2-rc.9', '2.0.0-beta.2-rc.10'), -1, 'so số, không so chuỗi');
  assert.equal(cmp('2.0.0-beta.2-rc.44', '2.0.0-beta.2-rc.44'), 0);
  assert.equal(cmp('2.0.0', '2.0.0-beta.2-rc.999'), 1, 'bản chính thức mới hơn bản thử');
  assert.equal(cmp('2.0.0-beta.2-rc.100', '2.0.0-beta.2-rc.99'), 1, 'rc.100 mới hơn rc.99, không so theo chữ');
  assert.equal(cmp('2.1.0-beta.1', '2.0.9'), 1);
  assert.equal(cmp('2.0.0-alpha.3', '2.0.0-beta.1'), -1);
  assert(Number.isNaN(cmp('abc', '2.0.0')) && Number.isNaN(cmp('2.0', '2.0.0')));

  // 2) Gói + manifest giả, ký thật bằng khóa mới
  const zip = crypto.randomBytes(5000), zipHash = crypto.createHash('sha256').update(zip).digest('hex');
  const { subtle } = crypto.webcrypto;
  const pair = await subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const priv = await subtle.exportKey('jwk', pair.privateKey), pubFull = await subtle.exportKey('jwk', pair.publicKey);
  const pub = { kty: pubFull.kty, crv: pubFull.crv, x: pubFull.x, y: pubFull.y, ext: true, key_ops: ['verify'] };
  const URLZ = 'https://raw.githubusercontent.com/chu-mod/tien-duyen/main/tien_duyen_cai_dat.zip';
  const body = { schema: 1, id: 'van_kiep_tien_tai', version: '2.0.0-beta.2-rc.46', released: '2026-12-20', min_game: '0.3.1', notes: '', page: 'https://github.com/chu-mod/tien-duyen/releases',
    changelog: ['Thêm A', 'Sửa B'], packages: { install: { url: URLZ, size: zip.length, sha256: zipHash } },
    previous: [{ version: '2.0.0-beta.2-rc.44', url: URLZ + '?v=44', size: zip.length, sha256: zipHash }] };
  const signed = { ...body, signature: await tool.sign(body, priv) };
  const cfg = { manifestUrl: 'https://raw.githubusercontent.com/chu-mod/tien-duyen/main/latest.json', publicKey: pub, allowedHosts: [] };
  const resp = (data, o = {}) => ({ ok: o.ok !== false, status: o.status || 200, headers: { get: k => (o.headers || {})[k.toLowerCase()] ?? null },
    text: async () => typeof data === 'string' ? data : JSON.stringify(data), arrayBuffer: async () => data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
    body: o.stream === false ? null : { getReader() { let sent = false; return { read: async () => sent ? { done: true } : (sent = true, { done: false, value: new Uint8Array(data) }), cancel: async () => {} }; } } });
  const fetchOf = map => async (url) => { if (!(url in map)) throw new Error('mạng lỗi'); return map[url]; };

  // 3) Có bản mới, chữ ký hợp lệ
  let r = await U.checkForUpdate({ fetchFn: fetchOf({ [cfg.manifestUrl]: resp(signed) }), cfg, current: '2.0.0-beta.2-rc.45' });
  assert.equal(r.status, 'available'); assert.equal(r.signed, true); assert.equal(r.manifest.version, '2.0.0-beta.2-rc.46');
  assert.equal(JSON.stringify(r.manifest.changelog), JSON.stringify(['Thêm A', 'Sửa B'])); assert.equal(r.manifest.previous.length, 1);
  // 4) Cùng bản / bản cũ hơn: không báo cập nhật (không tự hạ cấp)
  for (const cur of ['2.0.0-beta.2-rc.46', '2.0.0-beta.2-rc.50'])
    assert.equal((await U.checkForUpdate({ fetchFn: fetchOf({ [cfg.manifestUrl]: resp(signed) }), cfg, current: cur })).status, 'uptodate');
  // 5) Giả mạo / lỗi bị từ chối
  const bad = async (m, cfg2 = cfg) => (await U.checkForUpdate({ fetchFn: fetchOf({ [cfg.manifestUrl]: resp(m) }), cfg: cfg2, current: '2.0.0-beta.2-rc.45' }));
  assert.equal((await bad({ ...signed, version: '2.0.0-beta.2-rc.999' })).status, 'error', 'sửa nội dung → chữ ký sai');
  assert.equal((await bad({ ...signed, packages: { install: { ...signed.packages.install, sha256: '0'.repeat(64) } } })).status, 'error');
  const { signature, ...unsigned } = signed; assert.equal((await bad(unsigned)).status, 'error', 'có khóa công khai thì bắt buộc chữ ký');
  const evil = { ...body, packages: { install: { ...body.packages.install, url: 'https://evil.example/x.zip' } } };
  assert.equal((await bad({ ...evil, signature: await tool.sign(evil, priv) })).status, 'error', 'host ngoài danh sách bị chặn dù ký đúng');
  const http = { ...body, packages: { install: { ...body.packages.install, url: URLZ.replace('https', 'http') } } };
  assert.equal((await bad({ ...http, signature: await tool.sign(http, priv) })).status, 'error', 'chặn http');
  const other = { ...body, id: 'mod_khac' }; assert.equal((await bad({ ...other, signature: await tool.sign(other, priv) })).status, 'error');
  assert.equal((await U.checkForUpdate({ fetchFn: fetchOf({}), cfg, current: VER })).status, 'error', 'lỗi mạng');
  assert.equal((await U.checkForUpdate({ fetchFn: async () => resp('x', { ok: false, status: 404 }), cfg, current: VER })).status, 'error');
  assert.equal((await U.checkForUpdate({ fetchFn: fetchOf({}), cfg: { ...cfg, manifestUrl: '' }, current: VER })).status, 'unconfigured');
  assert.equal((await U.checkForUpdate({ fetchFn: fetchOf({}), cfg: { ...cfg, manifestUrl: 'https://evil.example/latest.json' }, current: VER })).status, 'error');
  // 6) Không có khóa công khai: vẫn dùng được nhưng đánh dấu chưa xác minh chữ ký
  r = await U.checkForUpdate({ fetchFn: fetchOf({ [cfg.manifestUrl]: resp(unsigned) }), cfg: { ...cfg, publicKey: null }, current: '2.0.0-beta.2-rc.45' });
  assert.equal(r.status, 'available'); assert.equal(r.signed, false);
  // 7) Tải gói: khớp thì trả Blob; sai thì hủy
  const pkg = signed.packages.install;
  let out = await U.downloadPackage({ fetchFn: fetchOf({ [URLZ]: resp(zip, { headers: { 'content-length': String(zip.length) } }) }), pkg, cfg });
  assert.equal(out.sha256, zipHash); assert.equal(out.blob.size, zip.length);
  const tampered = Buffer.from(zip); tampered[10] ^= 1;
  await assert.rejects(U.downloadPackage({ fetchFn: fetchOf({ [URLZ]: resp(tampered) }), pkg, cfg }), /SHA-256/);
  await assert.rejects(U.downloadPackage({ fetchFn: fetchOf({ [URLZ]: resp(zip.subarray(0, 100)) }), pkg, cfg }), /thiếu dữ liệu/);
  await assert.rejects(U.downloadPackage({ fetchFn: fetchOf({ [URLZ]: resp(Buffer.concat([zip, Buffer.alloc(10)])) }), pkg, cfg }), /lớn hơn/);
  await assert.rejects(U.downloadPackage({ fetchFn: fetchOf({ [URLZ]: resp(zip, { headers: { 'content-length': '99999' } }) }), pkg, cfg }), /Kích thước/);
  await assert.rejects(U.downloadPackage({ fetchFn: fetchOf({}), pkg: { ...pkg, url: 'https://evil.example/x.zip' }, cfg }), /danh sách cho phép/);
  out = await U.downloadPackage({ fetchFn: fetchOf({ [URLZ]: resp(zip, { stream: false }) }), pkg, cfg });
  assert.equal(out.sha256, zipHash, 'đường arrayBuffer khi không có stream');
  let progress = 0; await U.downloadPackage({ fetchFn: fetchOf({ [URLZ]: resp(zip) }), pkg, cfg, onProgress: (a, b) => { progress = a / b; } }); assert.equal(progress, 1);
  // 8) Công cụ ký (Node) và lõi trong game dùng cùng chuẩn hóa JSON
  assert.equal(U.canonical({ b: [2, { z: 1, a: 2 }], a: 'x' }), tool.canonical({ b: [2, { z: 1, a: 2 }], a: 'x' }));
  assert(await tool.verify(signed, pub));
  // 9) Công cụ tạo khóa từ chối ghi vào thư mục dự án
  const { spawnSync } = require('child_process');
  const bad2 = spawnSync(process.execPath, [path.join(__dirname, 'cap_nhat/tao_khoa.cjs'), path.join(__dirname, 'khoa_rieng.json')], { encoding: 'utf8' });
  assert.equal(bad2.status, 2); assert(!fs.existsSync(path.join(__dirname, 'khoa_rieng.json')));
  // 10) Cấu hình thật trỏ đúng kho GitHub của chủ mod; 404 có thông báo dễ hiểu; trang phát hành dự phòng từ cấu hình
  const real = JSON.parse(fs.readFileSync(path.join(__dirname, 'update_config.json'), 'utf8'));
  assert.equal(real.manifestUrl, 'https://raw.githubusercontent.com/QuocAnhTL/vktd-mod-game-Myriad-Fates/main/dist/latest.json');
  assert(fs.readFileSync(path.join(__dirname, '../main.js'), 'utf8').includes(real.manifestUrl), 'main.js phải chứa cấu hình đã khai');
  const nf = await U.checkForUpdate({ fetchFn: async () => resp('', { ok: false, status: 404 }), cfg: real, current: VER });
  assert.equal(nf.status, 'error'); assert(nf.error.includes('chưa có bản nào'));
  const noPage = { ...body, page: '' };
  const withCfgPage = await U.checkForUpdate({ fetchFn: fetchOf({ [real.manifestUrl]: resp(noPage) }), cfg: real, current: '2.0.0-beta.2-rc.45' });
  assert.equal(withCfgPage.manifest.page, real.pageUrl);
  // 11) Manifest không ký do công cụ tạo: dùng được khi chưa có khóa công khai, bị từ chối khi đã có
  const os = require('os');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vkt-')); const zp = path.join(tmp, 'g.zip'); fs.writeFileSync(zp, zip);
  const outp = path.join(tmp, 'latest.json');
  const run = spawnSync(process.execPath, [path.join(__dirname, 'cap_nhat/ky_manifest.cjs'), '--zip', zp, '--url', URLZ, '--out', outp, '--khong-ky', '--version', '2.0.0-beta.2-rc.46'], { encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr); const made = JSON.parse(fs.readFileSync(outp, 'utf8'));
  assert(!('signature' in made) && made.packages.install.sha256 === zipHash && made.packages.install.size === zip.length);
  assert.equal((await U.checkForUpdate({ fetchFn: fetchOf({ [cfg.manifestUrl]: resp(made) }), cfg: { ...cfg, publicKey: null }, current: '2.0.0-beta.2-rc.45' })).status, 'available');
  assert.equal((await U.checkForUpdate({ fetchFn: fetchOf({ [cfg.manifestUrl]: resp(made) }), cfg, current: '2.0.0-beta.2-rc.45' })).status, 'error', 'đã có khóa công khai thì manifest không ký bị từ chối');
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('PASS RC45: so phiên bản; manifest ký/không ký; chặn host/http/id lạ; không hạ cấp; tải kiểm kích thước + SHA-256; công cụ ký khớp lõi; khóa riêng không ghi vào dự án');
})().catch(e => { console.error(e); process.exit(1); });
