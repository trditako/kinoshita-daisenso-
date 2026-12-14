#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const coreSource=fs.readFileSync(path.join(__dirname,'..','battle-core.js'),'utf8');
const coreSandbox={};coreSandbox.globalThis=coreSandbox;vm.runInNewContext(coreSource,coreSandbox);
const core=coreSandbox.KinoshitaBattleCore;
function extract(name){const start=html.indexOf('function '+name+'(');assert.notEqual(start,-1,'missing '+name);const end=html.indexOf('\nfunction ',start+10);return html.slice(start,end<0?html.length:end);}
const sandbox={KinoshitaBattleCore:{...core,now:()=>1000,random:()=>0},hasAbilityFlag:e=>!!(e&&(e.curseImmune||e.ability?.curseImmune)),entityHasTrait:(e,t)=>core.hasTrait(e,t),setStatusMark(){}};
vm.runInNewContext(extract('hasAbilityFlag')+'\n'+extract('isAbilitySealed')+'\n'+extract('applyCurseStatus')+'\n'+extract('applySimCurseStatus')+'\nthis.handlers={isAbilitySealed,applyCurseStatus,applySimCurseStatus};',sandbox);
const h=sandbox.handlers;
const ordinary={ability:{curseChance:1,curseDuration:4}},sealed={ability:{curseChance:1,curseDuration:4,curseSeal:true}};
const liveA={},liveB={abilitySealedUntil:2};
assert.equal(h.applyCurseStatus(ordinary,liveA),true);
assert.equal(h.isAbilitySealed(liveA),false,'ordinary curse must not seal');
assert.equal(h.applyCurseStatus(sealed,liveB),true);
assert.equal(liveB.abilitySealedUntil,5,'live curseSeal extends existing seal');
assert.equal(h.isAbilitySealed(liveB),true);
const simA={},simB={abilitySealedUntil:12};
assert.equal(h.applySimCurseStatus(ordinary,simA,10),true);
assert.equal(simA.abilitySealedUntil,undefined,'simulation ordinary curse must not seal');
assert.equal(h.applySimCurseStatus(sealed,simB,10),true);
assert.equal(simB.abilitySealedUntil,14,'simulation curseSeal extends existing seal');
console.log('Curse/ability-seal regression tests passed.');
