'use strict';
// RC60 (game 0.3.3): Hợp hoan ×2 của game và hệ số song tu Tiên Duyên không nhân chồng.
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'base.js.part'),'utf8');
const grab=name=>{const i=src.indexOf('  function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'&&--d===0)return src.slice(i,k+1);}};
const consts=src.match(/  const DUAL_REALM_TOTAL = [^\n]+\n/)[0]+(src.match(/  const DUAL_REALM_NAMES = [^\n]+\n/)||[''])[0];
let full=1000,hop=false;
const gameApi={dualGain:()=>full};
const f=new Function('gameApi',consts+grab('vktDualGainParts')+grab('dualRealmRate')+grab('dualRealmTotalGain')+';return {vktDualGainParts,dualRealmTotalGain};')(gameApi);
const core={'character/dualCultivation':{hasHopHoan:()=>hop}};
let p=f.vktDualGainParts({},core);assert.deepEqual([p.full,p.raw,p.hopBonus],[1000,1000,0]);
hop=true;full=2000;p=f.vktDualGainParts({},core);assert.deepEqual([p.full,p.raw,p.hopBonus,p.hopHoan],[2000,1000,1000,true]);
// Nhánh song tu gốc: game đã cộng full; mod chỉ thêm phần vượt quá full.
const run=r=>({nhanVat:{canhGioi:r}});
const addNative=(realm,tech)=>{const q=f.vktDualGainParts({},core);const total=f.dualRealmTotalGain(q.raw,run(realm),tech,0);return total>q.full?total-q.full:0;};
assert.equal(addNative(0,1),0,'Luyện Khí ×1 < Hợp hoan ×2 → không cộng thêm');
assert.equal(addNative(1,1),200,'×2.2 trên gốc 1000 = 2200, game đã cho 2000 → +200');
hop=false;full=1000;assert.equal(addNative(1,1),1200,'không Hợp hoan: như cũ');
// Không có API hasHopHoan → coi như không Hợp hoan.
p=f.vktDualGainParts({},{});assert.equal(p.raw,1000);
console.log('PASS RC60 song tu không nhân chồng Hợp hoan');
