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
assert.deepEqual(result.activations.map(x=>x.key),['red-only']);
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


// Regression fixtures for the existing shared on-hit status resolver; no legacy character wiring is changed.
assert.equal(typeof core.resolveOnHitEffects,'function');
const statusAbility={slowChance:1,slowDuration:3,slowFactor:.4,stopChance:1,stopDuration:2,curseChance:1,curseDuration:4,sealChance:1,sealDuration:5,attackDownChance:1,attackDownDuration:6,attackDownFactor:.25,knockbackChance:1,guaranteeKnockback:true};
const statusTarget={hp:100,trait:'赤'};
const status=core.resolveOnHitEffects({attacker:{hp:100,trait:'白'},target:statusTarget,ability:statusAbility,time:10,random:()=>0,knockbackDistance:20,guaranteedKnockbackDistance:30});
assert.deepEqual(status.effects,['鈍足','停止','呪い','能力封印','攻撃力低下','ふっとばし','確定ふっとばし']);
assert.equal(status.slowUntil,13);assert.equal(status.slowFactor,.4);assert.equal(status.stopUntil,12);assert.equal(status.cursedUntil,15);assert.equal(status.attackDownUntil,16);assert.equal(status.attackDownFactor,.25);assert.equal(status.knockback,50);
const immuneStatus=core.resolveOnHitEffects({attacker:{hp:100},target:{hp:100,slowImmune:true,stopImmune:true,curseImmune:true,sealImmune:true,attackDownImmune:true,knockbackImmune:true},ability:statusAbility,time:10,random:()=>0});
assert.deepEqual(immuneStatus.effects,[],'immunity flags block their respective statuses');
const deadTargetStatus=core.resolveOnHitEffects({attacker:{hp:100},target:{hp:0},ability:{knockbackChance:1,guaranteeKnockback:true},time:10,random:()=>0});
assert.equal(deadTargetStatus.knockback,0,'dead targets are not knocked back');
const sealedStatus=core.resolveOnHitEffects({attacker:{hp:100,cursedUntil:11},target:{hp:100},ability:statusAbility,time:10,random:()=>0});
assert.deepEqual(sealedStatus.effects,[],'sealed attacker cannot apply statuses');
console.log('Shared on-hit status resolver regression tests passed');


const liveHtml=require('node:fs').readFileSync('index.html','utf8');
const applyStart=liveHtml.indexOf('function applyAbility(');
const applyEnd=liveHtml.indexOf('\nfunction ',applyStart+1);
assert.ok(applyStart>=0&&applyEnd>applyStart,'live applyAbility function is present');
const liveApply=liveHtml.slice(applyStart,applyEnd);
assert.match(liveApply,/KinoshitaBattleCore\.dispatchOnHitStatus\(/,'live battle routes generic on-hit effects through the shared activation/dispatch contract');
assert.doesNotMatch(liveApply,/KinoshitaBattleCore\.resolveOnHitEffects\(/,'live battle no longer bypasses the shared dispatcher for generic on-hit statuses');
console.log('Live applyAbility adapter wiring test passed');

assert.equal(typeof core.dispatchOnHitStatus,'function');
const onHitResult=core.dispatchOnHitStatus({
 actor:{hp:100},target:{hp:100,trait:'赤'},
 ability:{slowChance:1,slowDuration:3,slowFactor:.4,stopChance:1,stopDuration:2,curseChance:0,sealChance:1,sealDuration:5,attackDownChance:1,attackDownDuration:6,attackDownFactor:.25,knockbackChance:1,guaranteeKnockback:true},
 event:'onHit',time:10,random:()=>0,knockbackDistance:20,guaranteedKnockbackDistance:30
});
assert.equal(onHitResult.usedFallback,false,'normal on-hit status processing uses the registered dispatcher');
assert.deepEqual(onHitResult.status.effects,['鈍足','停止','能力封印','攻撃力低下','ふっとばし','確定ふっとばし']);
assert.equal(onHitResult.status.slowUntil,13);
assert.equal(onHitResult.status.stopUntil,12);
assert.equal(onHitResult.status.attackDownUntil,16);
assert.equal(onHitResult.status.knockback,50);
const sealedOnHit=core.dispatchOnHitStatus({
 actor:{hp:100,cursedUntil:11},target:{hp:100},ability:{slowChance:1,stopChance:1},
 event:'onHit',time:10,random:()=>0
});
assert.equal(sealedOnHit.usedFallback,true,'sealed actors do not activate the common handler');
assert.deepEqual(sealedOnHit.status.effects,[],'sealed actor fallback preserves the no-effect result');
console.log('Live on-hit status dispatcher parity tests passed');
