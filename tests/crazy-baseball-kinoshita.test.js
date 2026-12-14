const fs=require('node:fs');
const assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const stageStart=html.indexOf("eventStages.push({name:'狂乱の木下(野球)降臨'");
assert.notEqual(stageStart,-1,'the fourth Crazy-series stage is registered');
const stageEnd=html.indexOf('});',stageStart)+3;
const stage=html.slice(stageStart,stageEnd);
assert.match(stage, /\{t:0,enemy:'狂乱の木下\(野球\)',mult:1,fixedMultiplier:true,role:'boss'\}/,'boss appears at 0 seconds at 100%');
const multipliers=[...stage.matchAll(/mult:(\d+(?:\.\d+)?)/g)].map(m=>Number(m[1]));
assert.ok(multipliers.length>=20,'fixed and repeat enemy schedules are present');
assert.ok(multipliers.every(value=>value<=10),'all enemy multipliers are at or below 1000%');
assert.ok(stage.includes("enemy:'神話・連鎖爆獣'"),'Mythology Chapter 2 enemies are included');
assert.match(html,/name:'狂乱の木下\(野球\)',icon:'⚾',trait:'古代',hp:23000000,atk:36600,range:160,spd:1\.3,interval:\.75,attackType:'single',kb:2/,'boss base stats match the requested values');
assert.match(html,/const CRAZY_BASEBALL_KINOSHITA_CARD=\{name:'狂乱の木下\(野球\)',cost:1900,hp:85000,atk:16600,range:130,spd:1\.1,interval:\.9,.*?criticalChance:\.5/s,'ally reward character is registered with its requested stats and critical chance');
for(const helper of ['baseballKinoshitaAttackStart','baseballKinoshitaDamageFactor','baseballKinoshitaCap','baseballKinoshitaOnHit','baseballKinoshitaSurge']){
 assert.match(html,new RegExp('function '+helper+'\\('),'runtime combat helper '+helper+' exists');
}
assert.match(html,/effectiveAtk\*=Number\(baseballAttack\.damageDealtMultiplier\|\|1\)/,'baseball damage multiplier is applied in combat calculations');
assert.match(html,/baseballKinoshitaDamageFactor\(target\)/,'incoming damage reduction is applied in the direct-hit path');
assert.match(html,/baseballKinoshitaDamageFactor\(t\)/,'incoming damage reduction is applied in the enemy-attack path');
assert.match(html,/baseballKinoshitaSurge\(u,target\)/,'ally attacks trigger baseball surges');
assert.match(html,/baseballKinoshitaSurge\(e,t\)/,'boss attacks trigger baseball surges');
assert.match(html,/money:30000,waveReflect:true,ability:\\{name:'狂乱の豪速球/,'boss reflects incoming ally waves');
assert.match(html,/rarity:'伝説レア',waveReflect:true,ability:\\{name:'狂乱の豪速球/,'ally form reflects incoming enemy waves');
assert.match(html,/if\\(!baseballAttack&&ua\\.wyvernResistTraits/,'baseball attacks bypass trait damage reduction');
assert.match(html,/if\\(!baseballAttack&&u\\.name==='MiraiK'\\)/,'baseball attacks bypass the special incoming damage reduction');
console.log('Crazy Baseball Kinoshita stage and combat regression checks passed');
