#!/usr/bin/env node
'use strict';
// Tạo latest.json đã ký cho bản phát hành Tiên Duyên.
//   node integration/cap_nhat/ky_manifest.cjs --zip <tien_duyen_..._cai_dat.zip> --url <https://raw.githubusercontent.com/.../x.zip>
//        --khoa <khóa riêng> --out latest.json [--version X] [--released YYYY-MM-DD] [--min-game 0.3.1] [--page <url>]
//        [--changelog <tệp, mỗi dòng một ý>] [--truoc "<phiên bản>|<url>|<tệp zip>"]...
//   Chưa có khóa: thay --khoa bằng --khong-ky (manifest không chữ ký; chỉ dùng được khi update_config.json để publicKey = null).
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const canonical = v => Array.isArray(v) ? '[' + v.map(canonical).join(',') + ']'
  : (v && typeof v === 'object') ? '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canonical(v[k])).join(',') + '}'
  : JSON.stringify(v);
const sha256 = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
async function sign(body, privJwk) {
  const { subtle } = crypto.webcrypto;
  const key = await subtle.importKey('jwk', privJwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const sig = await subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(canonical(body)));
  return Buffer.from(sig).toString('base64');
}
async function verify(manifest, pubJwk) {
  const { subtle } = crypto.webcrypto; const { signature, ...body } = manifest;
  const key = await subtle.importKey('jwk', pubJwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
  return subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, Buffer.from(signature, 'base64'), new TextEncoder().encode(canonical(body)));
}
module.exports = { canonical, sign, verify, sha256 };
if (require.main === module) (async () => {
  const args = process.argv.slice(2), get = (n, all) => { const out = []; for (let i = 0; i < args.length; i++) if (args[i] === '--' + n) out.push(args[++i]); return all ? out : out[0]; };
  const zip = get('zip'), url = get('url'), keyFile = get('khoa'), out = get('out'), unsigned = args.includes('--khong-ky');
  if (!zip || !url || !out || (!keyFile && !unsigned)) { console.error('Thiếu --zip, --url, --out, và --khoa (hoặc --khong-ky).'); process.exit(2); }
  const modYaml = fs.readFileSync(path.resolve(__dirname, '..', '..', 'mod.yaml'), 'utf8');
  const version = get('version') || /^version:\s*(\S+)/m.exec(modYaml)[1];
  const changelog = get('changelog') ? fs.readFileSync(get('changelog'), 'utf8').split(/\r?\n/).map(s => s.trim()).filter(Boolean) : [];
  const previous = get('truoc', true).map(spec => { const [v, u, f] = spec.split('|'); return { version: v, url: u, size: fs.statSync(f).size, sha256: sha256(f) }; });
  const body = { schema: 1, id: 'van_kiep_tien_tai', version, released: get('released') || new Date().toISOString().slice(0, 10),
    min_game: get('min-game') || '', notes: get('notes') || '', changelog, page: get('page') || '',
    packages: { install: { url, size: fs.statSync(zip).size, sha256: sha256(zip) } }, previous };
  let manifest = body;
  if (!unsigned) {
    const priv = JSON.parse(fs.readFileSync(keyFile, 'utf8'));
    manifest = { ...body, signature: await sign(body, priv) };
    const { d, ...pub } = priv; pub.key_ops = ['verify'];
    if (!(await verify(manifest, pub))) { console.error('Tự kiểm chữ ký thất bại, không ghi tệp.'); process.exit(1); }
  } else console.warn('CẢNH BÁO: manifest KHÔNG chữ ký. Chỉ chống hỏng tệp (SHA-256), không chống kẻ chiếm tài khoản GitHub.');
  fs.writeFileSync(out, JSON.stringify(manifest, null, 2) + '\n');
  console.log('Đã ghi', out, '· phiên bản', version, '· SHA-256 gói', body.packages.install.sha256.slice(0, 16) + '…');
})();
