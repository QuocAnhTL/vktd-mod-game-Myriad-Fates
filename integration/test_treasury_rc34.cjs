'use strict';
const fs=require('node:fs'), vm=require('node:vm'), path=require('node:path'), assert=require('node:assert/strict');
const source=fs.readFileSync(path.join(__dirname,'khai_tong.js.part'),'utf8');
const from=source.indexOf('      const nativeTreasury ='), until=source.indexOf('      const nativeGateway =',from);
assert(from>=0 && until>from);
async function check(kind, scenario) {
 const input={}, transfers=[], notes=[];
 const run={seed:'a',kiep:7,nam:211,banDo:'m',viTri:'s'};
 const view={name:'Phủ',key:'f',role:'ancestor',treasury:{purse:40,net:-4,stones:20}};
 const fresh=structuredClone(view),now={...run};
 let click;
 const element=()=>({style:{},append(){},setAttribute(){}});
 const sandbox={document:{createElement:tag=>tag==='input'?Object.assign(input,element()):element()},format:String,
  tt:{state:()=>({run:now}),game:{adminDeposit:(n,clan)=>transfers.push([n,clan])},
   ui:{confirm:async()=>scenario!=='cancel',toast:m=>notes.push(m)}},
  actionButton:(_,fn)=>{click=fn},elText:element,flex:element,nativeView:()=>fresh};
 if(scenario==='away')view.treasury.depositBlock='Về phủ mới xử được';
 vm.runInNewContext(source.slice(from,until)+'\nglobalThis.render=nativeTreasury;',sandbox);
 sandbox.render(element(),kind,run,view);
 if(scenario==='away'){assert.equal(click,undefined);return;}
 input.valueAsNumber=scenario==='invalid'?2.5:10;
 if(scenario==='role')fresh.role='head';
 if(scenario==='save')now.seed='b';
 if(scenario==='funds')fresh.treasury.purse=5;
 if(scenario==='move')now.viTri='s2';
 if(scenario==='lock')fresh.treasury.depositBlock='Đang bận';
 if(scenario==='faction')fresh.key='g';
 await click();
 assert.deepEqual(transfers,scenario==='ok'?[[10,kind==='village']]:[]);
 if(!['cancel','ok'].includes(scenario))assert.equal(notes.length,1);
}
(async()=>{for(const kind of ['sect','village'])for(const scenario of ['ok','cancel','away','invalid','role','save','funds','move','lock','faction'])
 await check(kind,scenario);
 console.log('PASS 20 native treasury cases across sect/clan');
})().catch(e=>{console.error(e);process.exitCode=1;});
