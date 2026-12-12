#!/usr/bin/env node
'use strict';
// Tạo cặp khóa ký ECDSA P-256 cho gói cập nhật Tiên Duyên.
//   node integration/cap_nhat/tao_khoa.cjs <đường dẫn lưu KHÓA RIÊNG, nằm NGOÀI thư mục dự án>
// Khóa riêng chỉ chủ mod giữ (không đưa vào ZIP/GitHub). Khóa công khai in ra để dán vào integration/update_config.json ("publicKey").
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..', '..');
const out = process.argv[2];
if (!out) { console.error('Cách dùng: node tao_khoa.cjs <tệp khóa riêng, ngoài thư mục dự án>'); process.exit(2); }
const target = path.resolve(out);
if (target === root || target.startsWith(root + path.sep)) { console.error('Từ chối: khóa riêng không được nằm trong thư mục dự án (sẽ lộ khi đóng gói).'); process.exit(2); }
if (fs.existsSync(target)) { console.error('Từ chối: tệp đã tồn tại, không ghi đè khóa cũ.'); process.exit(2); }
(async () => {
  const { subtle } = require('crypto').webcrypto;
  const pair = await subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const priv = await subtle.exportKey('jwk', pair.privateKey), pub = await subtle.exportKey('jwk', pair.publicKey);
  fs.writeFileSync(target, JSON.stringify(priv), { mode: 0o600 });
  console.log('Đã lưu khóa riêng tại:', target, '(sao lưu ở nơi an toàn; mất khóa là không ký được bản mới).');
  console.log('Khóa công khai, dán vào "publicKey" trong integration/update_config.json:\n' + JSON.stringify({ kty: pub.kty, crv: pub.crv, x: pub.x, y: pub.y, ext: true, key_ops: ['verify'] }));
})();
