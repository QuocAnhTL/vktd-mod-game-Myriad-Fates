'use strict';
// RC38 regression: content identifiers, API wiring, old-save compatibility.
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const dir=path.join(root,'content','items');
const yaml=fs.readFileSync(path.join(root,'mod.yaml'),'utf8');
const build=fs.readFileSync(path.join(root,'main.js'),'utf8');
const launcher={};vm.runInNewContext(build,{window:launcher,console,Map,Set,Date});
assert.equal(launcher.tuTienMods.length,1);
assert.equal(launcher.tuTienMods[0].id,'van_kiep_tien_tai');
assert.match(yaml,/version:\s*2\.0\.0-beta\.2-rc\.\d+/);
assert(!/conflicts:.*vkt_am_thuc/.test(yaml),'legacy compatibility must not be declared conflicting');
const files=fs.readdirSync(dir).filter(x=>x.endsWith('.yaml'));
const idMatches=[];
for(const file of files){
 const src=fs.readFileSync(path.join(dir,file),'utf8');
 for(const [,id] of src.matchAll(/(?:^|\n)\s*-\s*id:\s*(item\.[a-z0-9_-]+)/gi)) idMatches.push(id);
}
assert.equal(idMatches.length,66,`expected 66 YAML items; found ${idMatches.length}`);
assert.equal(new Set(idMatches).size,66,'no duplicate item IDs');
assert(idMatches.every(id=>id.startsWith('item.van_kiep_tien_tai_')),'all item IDs must match main mod namespace');
const foodIds=idMatches.filter(id=>id.startsWith('item.van_kiep_tien_tai_am_thuc_'));
assert.equal(foodIds.length,23);
for(const id of foodIds){
 assert(fs.existsSync(path.join(root,'img','vat',id.slice(5)+'.webp')),`missing icon ${id}`);
}
assert.match(build,/const vkt38FoodItems = \[/,'food content checked in diagnosis');
assert.match(build,/vkt22DeclaredItemIds=\[\.\.\.new Set\(\[\.\.\.vkt22DeclaredItemIds,\.\.\.vkt38FoodItems\]\)\]/,'registry 43+23');
assert.match(build,/mod\.addAction\('them_vat_pham',/,'inventory action exists');
assert.match(build,/vktRegisteredItemHas\(catalog,id\)/,'cannot give absent IDs');
assert.match(build,/core\.giveItem\(ctx, id, count\)/,'uses native inventory transaction');
for(const api of ['diplomacyView','declarePreview','adminDeclareWar','adminWarSpoils','adminOpenBranch']){
 assert(build.includes('tt.game.'+api),`missing native war integration ${api}`);
}
// Only UI in RC38 uses native game state. It must not directly modify the actual faction tables.
const js=fs.readFileSync(path.join(__dirname,'khai_tong.js.part'),'utf8');
const i=js.indexOf('const showCampaignNative = (panel) => {');
const j=js.indexOf("mod.ui.addPanel({",i);
assert(i>0&&j>i);
const ui=js.slice(i,j);
assert(!/\.faction(?:Live|Seats)\s*(?:=|\[)/.test(ui));
assert(ui.includes('adminDeclareWar(enemy.key,scope)'));
assert(ui.includes('showCampaignNative'));
// Gói compat là ZIP riêng. Giải nén cạnh gói chính thành ../compat_am_thuc, hoặc đặt biến môi trường VKT_COMPAT_DIR.
const compat=[process.env.VKT_COMPAT_DIR,path.resolve(root,'..','compat_am_thuc'),path.resolve(root,'..','compat')]
  .filter(Boolean).find(d=>fs.existsSync(path.join(d,'mod.yaml')));
if(!compat){
  console.log('PASS RC38 (một phần): 66 ID đúng namespace, 23 icon, cấp vật phẩm gốc, API chiến tranh. BỎ QUA kiểm gói compat vì chưa giải nén; đặt VKT_COMPAT_DIR=<thư mục>.');
  process.exit(0);
}
assert.match(fs.readFileSync(path.join(compat,'mod.yaml'),'utf8'),/^id:\s*vkt_am_thuc/m);
let oldCount=0;
for(const file of fs.readdirSync(path.join(compat,'content','items'))){
 const src=fs.readFileSync(path.join(compat,'content','items',file),'utf8');
 oldCount += [...src.matchAll(/(?:^|\n)\s*-\s*id:\s*item\.vkt_am_thuc_/g)].length;
}
assert.equal(oldCount,23,'legacy compatibility restores all old food IDs');
console.log('PASS RC38: 66 unique namespace-correct items; 23 food icons; native item grant; war integration; 23 legacy IDs preserved');
