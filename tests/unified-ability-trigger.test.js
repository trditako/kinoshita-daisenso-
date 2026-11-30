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
