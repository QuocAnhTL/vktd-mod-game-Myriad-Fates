// RC35 native portrait compatibility regression on RC36.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(__dirname,'base.js.part'),'utf8');
const built=fs.readFileSync(path.join(root,'main.js'),'utf8');
const yaml=fs.readFileSync(path.join(root,'mod.yaml'),'utf8');
assert.match(yaml,/version: 2\.0\.0-beta\.2-rc\.\d+/);
assert.match(yaml,/key: native_familiar_portrait[^\n]*default: false/);
assert.match(built,/const nativePortraitEnabled = mod\.options\?\.native_familiar_portrait === true/);
assert.match(built,/if \(!nativePortraitEnabled\) \{restorePatch\(\);return;\}/);
const start=source.indexOf('    const nativePortraitEnabled =');
const end=source.indexOf('    function refresh() {',start);
assert(start>0 && end>start);
const chunk=source.slice(start,end);
function checkOff(options){
  let restore=0, touched=0;
  const context={mod:{options},restorePatch(){restore++},getState(){touched++;throw Error('should not query game state');},
    petArtSpecies(){touched++;throw Error('should not resolve art');}};
  vm.runInNewContext(chunk+'\npatchNativePortrait({}, {id:"test"}, {});',context);
  assert.equal(restore,1);assert.equal(touched,0);
}
checkOff({});checkOff({native_familiar_portrait:false});
assert.match(chunk,/candidates\.find\(node => !Array\.from\(node\.attributes\)/);
console.log('PASS RC35: opt-in off by default, restores native portrait, never resolves/patches image when off');
