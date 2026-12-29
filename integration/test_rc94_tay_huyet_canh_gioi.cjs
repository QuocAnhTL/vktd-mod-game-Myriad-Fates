'use strict';
// RC94: mod không còn khai cảnh giới; nút Tẩy Huyết không bị tùy chọn cũ khóa.
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const R=path.join(__dirname,'..'),main=fs.readFileSync(path.join(R,'main.js'),'utf8'),yaml=fs.readFileSync(path.join(R,'mod.yaml'),'utf8');
assert(!/addRealm\s*\(/.test(main),'còn addRealm');assert(!/^realms:/m.test(yaml),'còn khối realms');
for(const id of ['luyen_hu','hop_the','dai_thua'])assert(!new RegExp(`id:\\s*'${id}'`).test(main),id);
assert.match(yaml,/key: legacy_tay_huyet[^\n]*default: true/);
const act=main.slice(main.indexOf("mod.addAction('tien_duyen_tay_huyet_2021'"));
assert(!act.slice(0,act.indexOf("mod.addAction('linh_thu_song_tu'")).includes('legacy_tay_huyet'),'hành động còn bị tùy chọn chặn');
assert(!main.includes("translateX(-165px)"));
console.log('PASS RC94 cảnh giới và Tẩy Huyết');
