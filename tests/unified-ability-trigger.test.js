'use strict';
const assert=require('node:assert/strict');
require('../battle-core.js');
const core=globalThis.KinoshitaBattleCore;
assert.equal(typeof core.resolveAbilityTriggers,'function');
const actor={hp:100,trait:'赤'};
const target={hp:100,trait:'赤・黒'};
const abilities=[
 {id:'guaranteed',trigger:'onHit',cooldown:3},
 {id:'chance',trigger:'onHit',chance:.5},
 {id:'red-only',trigger:'onHit',targetTrait:'赤'},
 {id:'sealed-only',trigger:'onHit',actorTrait:'天使'},
 {id:'once',trigger:'onHit',oncePerBattle:true}
];
let result=core.resolveAbilityTriggers({actor,target,abilities,event:'onHit',time:10,random:()=>.25});
assert.deepEqual(result.activations.map(x=>x.key),['guaranteed','chance','red-only','once']);
assert.equal(result.cooldowns.guaranteed,13);
assert.ok(result.once.includes('once'));
result=core.resolveAbilityTriggers({actor,target,abilities,event:'onHit',time:11,cooldowns:result.cooldowns,once:result.once,random:()=>.9});
assert.deepEqual(result.activations.map(x=>x.key),['chance','red-only']);
result=core.resolveAbilityTriggers({actor,target,abilities,event:'onHit',time:13,cooldowns:result.cooldowns,once:result.once,random:()=>.1});
assert.deepEqual(result.activations.map(x=>x.key),['guaranteed','chance','red-only']);
assert.ok(!result.activations.some(x=>x.key==='once'),'once-per-battle ability stays consumed');
assert.equal(core.resolveAbilityTriggers({actor:{hp:0},target,abilities,event:'onHit',time:20}).activations.length,0);
assert.equal(core.resolveAbilityTriggers({actor:{hp:100,cursedUntil:21},target,abilities,event:'onHit',time:20}).activations.length,0);
assert.equal(core.resolveAbilityTriggers({actor,target,abilities,event:'wrong',time:20}).activations.length,0);
assert.equal(core.resolveAbilityTriggers({actor,target,abilities,event:'onHit',time:20,random:()=>.99}).activations.some(x=>x.key==='chance'),false);
console.log('Unified ability trigger contract tests passed');

const validation=core.validateAbilityTriggerDefinitions([
 {id:'ok',trigger:'onHit',chance:0.4,cooldown:2,targetTrait:['赤','黒']},
 {id:'duplicate',trigger:'onHit'},
 {id:'duplicate',trigger:'onHit',chance:1.5,cooldown:-1},
 {id:'missing-event',chance:.2},
 null
]);
assert.equal(validation.valid,false);
assert.ok(validation.issues.some(x=>x.code==='duplicate-key'));
assert.ok(validation.issues.some(x=>x.code==='chance-out-of-range'));
assert.ok(validation.issues.some(x=>x.code==='invalid-cooldown'));
assert.ok(validation.issues.some(x=>x.code==='missing-event'));
assert.ok(validation.issues.some(x=>x.code==='invalid-definition'));
assert.equal(core.validateAbilityTriggerDefinitions([{id:'clean',trigger:'onHit',chance:1,cooldown:0}]).valid,true);
console.log('Ability catalog validation tests passed');

const dispatch=core.dispatchAbilityEffects({activations:[
 {key:'handlerA',ability:{effectId:'a'},event:'onHit',target},
 {key:'handlerB',ability:{},event:'onHit',target},
 {key:'handlerC',ability:{},event:'onHit',target}
]},{
 handlerA:ctx=>ctx.target.hp-5,
 handlerB:()=>{throw new Error('expected test exception');}
},{target});
assert.deepEqual(dispatch.results.map(x=>x.value),[95]);
assert.deepEqual(dispatch.missing,['handlerC']);
assert.ok(dispatch.errors.some(x=>x.key==='handlerB'&&x.error.includes('expected test exception')));
console.log('Ability effect dispatch tests passed');

const invalidRuntime=core.resolveAbilityTriggers({actor,target,event:'onHit',time:5,random:()=>0,abilities:[
 {id:'bad-chance',trigger:'onHit',chance:2},
 {id:'bad-cooldown',trigger:'onHit',cooldown:Infinity},
 {id:'zero-chance',trigger:'onHit',chance:0}
]});
assert.equal(invalidRuntime.activations.length,0,'invalid probability/cooldown definitions must not activate');
const protoDispatch=core.dispatchAbilityEffects({activations:[{key:'toString',ability:{},event:'onHit',target}]},{},{target});
assert.deepEqual(protoDispatch.missing,['toString'],'prototype properties are not treated as ability handlers');
console.log('Invalid runtime definitions and safe handler lookup tests passed');

const keySafety=core.resolveAbilityTriggers({actor,target,event:'onHit',time:5,abilities:[
 {id:'__proto__',trigger:'onHit',cooldown:2}
]});
assert.equal(keySafety.cooldowns['__proto__'],7,'special ability keys are stored safely');
assert.equal(Object.getPrototypeOf(keySafety.cooldowns),null,'cooldown map has no inherited keys');
console.log('Cooldown key safety test passed');
