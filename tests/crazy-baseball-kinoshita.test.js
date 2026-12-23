const fs=require('node:fs');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const evil=fs.readFileSync('evil-kinoshita.js','utf8');
const hastur=fs.readFileSync('hastur.js','utf8');
const exporter=fs.readFileSync('scripts/export-character-roster.mjs','utf8');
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
assert.ok(evil.includes("name:'狂乱の木下(野球)',cost:1900,hp:85000,atk:16600,range:130,spd:1.1,interval:.9")&&evil.includes('criticalChance:.5'),'ally reward character is registered with its requested stats and critical chance after all existing characters');
assert.ok(evil.includes('const baseballCard={...CRAZY_BASEBALL_KINOSHITA_CARD,id:cards.length};')&&evil.includes('cards.push(baseballCard)'),'baseball reward is appended using the current final roster length');
assert.ok(!html.includes('CRAZY_BASEBALL_KINOSHITA_CARD'),'baseball reward does not occupy an early ID in index.html');
assert.ok(exporter.indexOf('psychokinesis.js')<exporter.indexOf('evil-kinoshita.js'),'exporter follows production late-module order');
for(const helper of ['baseballKinoshitaAttackStart','baseballKinoshitaDamageFactor','baseballKinoshitaCap','baseballKinoshitaOnHit','baseballKinoshitaSurge']){
 assert.match(html,new RegExp('function '+helper+'\\('),'runtime combat helper '+helper+' exists');
}
assert.match(html,/effectiveAtk\*=Number\(baseballAttack\.damageDealtMultiplier\|\|1\)/,'baseball damage multiplier is applied in combat calculations');
assert.match(html,/baseballKinoshitaDamageFactor\(target\)/,'incoming damage reduction is applied in the direct-hit path');
assert.match(html,/baseballKinoshitaDamageFactor\(t\)/,'incoming damage reduction is applied in the enemy-attack path');
assert.match(html,/baseballKinoshitaSurge\(u,target\)/,'ally attacks trigger baseball surges');
const enemyAttackHandler=html.slice(html.indexOf('function enemyAttackTarget('),html.indexOf('\nfunction ',html.indexOf('function enemyAttackTarget(')+10));
assert.equal([...enemyAttackHandler.matchAll(/baseballKinoshitaSurge\(e,t\)/g)].length,1,'enemy normal attack triggers exactly one dedicated baseball surge');
assert.equal([...enemyAttackHandler.matchAll(/baseballKinoshitaOnHit\(e,t,actualHealthDamage,false\)/g)].length,1,'enemy normal attack applies baseball on-hit effects exactly once');
assert.match(html,/function applyAbility\(u,target,damage\)\{if\(u\?\.baseballSurge\)return;/,'baseball surge hits cannot re-enter on-hit ability processing');
assert.match(html,/if\(!source\|\|isAbilitySealed\(source\)\|\|baseballKinoshitaData\(source\)\)return;/,'baseball characters do not also enter the generic Phoenix surge runtime');
const baseballEnemyStart=html.indexOf("enemyTypes['狂乱の木下(野球)']");
const baseballEnemyEnd=html.indexOf(";",baseballEnemyStart);
const baseballEnemy=html.slice(baseballEnemyStart,baseballEnemyEnd);
assert.doesNotMatch(baseballEnemy,/phoenixSurgeLevel|phoenixSurgeChance/,'baseball boss does not retain generic Phoenix surge settings');
assert.doesNotMatch(baseballEnemy,/enemyDamageCapBonus/,'baseball boss does not raise enemy per-hit damage caps');
assert.match(html,/const hitTargetsThisPulse=new Set\(\)/,'overlapping baseball surge lanes share a per-pulse hit set');
assert.match(html,/!hitTargetsThisPulse\.has\(t\)/,'a target can only be hit once by the three overlapping baseball lanes per pulse');
assert.match(html,/!baseballKinoshitaData\(e\)&&!t\.baseballYabayabaDone/,'enemy generic Yabayaba handler skips the baseball-specific clone');
assert.match(html,/!baseballKinoshitaData\(u\)&&!t\.baseballYabayabaDone/,'ally generic Yabayaba handler skips the baseball-specific clone');
assert.match(html,/!baseballKinoshitaData\(source\)&&!target\.baseballYabayabaDone/,'multi-hit follow-up handler skips a duplicate baseball Yabayaba clone');
assert.match(hastur,/'天使神:木下':\{hp:80000,atk:8000,ability:\{damageCapRatio:\.15/,'Angel God runtime override matches the documented 15% per-hit cap');
assert.match(html,/money:30000,waveReflect:true,ability:\{name:'狂乱の豪速球/,'boss reflects incoming ally waves');
assert.ok(evil.includes("rarity:'伝説レア'")&&evil.includes('waveReflect:true'),'ally form reflects incoming enemy waves');
assert.match(html,/if\(!baseballAttack&&ua\.wyvernResistTraits/,'baseball attacks bypass trait damage reduction');
assert.match(html,/if\(!baseballAttack&&u\.name==='MiraiK'\)/,'baseball attacks bypass the special incoming damage reduction');
assert.match(html,/if\(!baseballAttack&&attacker\.isEnemy&&!u\.isEnemy\)/,'baseball attacks bypass Haifu formation damage reduction');
assert.match(html,/if\(angelGodTarget&&source\?\.isEnemy&&!baseballKinoshitaData\(source\)\)/,'baseball attacks bypass Angel God damage reduction');
assert.match(html,/if\(t\.name==='ノヴァ木下'&&!baseballKinoshitaData\(e\)\)/,'baseball attacks bypass Nova hardcoded damage cap before raising it');
assert.match(html,/if\(source&&Number\(targetBaseball\.reflectDamageRatio\|\|0\)>0&&!abilitySource\?\.baseballReflect\)/,'baseball reflection handles both ally and enemy hit sources');
assert.match(html,/function mythologyV2PreHit\(target,damage,source,ignoreReduction=false\)/,'mythology damage resolver supports reduction bypass');
assert.match(html,/mythologyV2PreHit\(target,dealt,source,!!baseballKinoshitaData\(source\)\)/,'baseball attacks request mythology reduction bypass');
assert.match(html,/if\(!ignoreReduction&&source&&mythologyV2Has\(target,'distanceArmor'\)/,'baseball attacks bypass mythology distance armor');
assert.match(html,/if\(!ignoreReduction&&mythologyV2Has\(target,'absorb'\)/,'baseball attacks bypass mythology damage absorption');

const helperStart=html.indexOf('function baseballKinoshitaData(');
const helperEnd=html.indexOf('\nfunction damageTakenBy(',helperStart);
assert.ok(helperStart>=0&&helperEnd>helperStart,'baseball combat helpers are extractable for runtime regression checks');
const clones=[],surgeEffects=[],surgeHits=[];
const context={
 units:[],enemies:[],clones,surgeEffects,surgeHits,
 isAbilitySealed(entity){return !!entity?.abilitySealed;},
 setStatusMark(entity,icon,label){entity.lastStatus={icon,label};},
 hasAbilityFlag(entity,flag){return !!(entity?.[flag]||entity?.ability?.[flag]);},
 KinoshitaBattleCore:{now:()=>1000,random:()=>.99,calculateAttackDamage(options){const attack=Number(options.baseAttack??options.attacker.atk??1);if(options.target?.metal)return {damage:1,rawDamage:1,effectiveAttack:attack,critical:false};return {damage:attack,rawDamage:attack,effectiveAttack:attack,critical:false};}},
 traitMultiplier(){return 1;},
 spawnYabayabaClone(target,level,asAlly){clones.push({target,level,asAlly});},
 damageAgainst(attacker,target){return Number(attacker.atk||1);},
 hit(target,damage,attacker,source){surgeHits.push({target,damage,attacker,source});},
 removeEnemy(target){target.removed=true;},
 removeUnit(target){target.removed=true;},
 document:{createElement(){return {style:{setProperty(){}},className:'',};}},
 effects:{appendChild(effect){surgeEffects.push(effect);}},
 setInterval(){return 1;},clearInterval(){},setTimeout(){}
};
vm.runInNewContext(html.slice(helperStart,helperEnd),context);
const damageStart=html.indexOf('function damageAgainst(');
const damageEnd=html.indexOf('\nfunction baseballKinoshitaData(',damageStart);
assert.ok(damageStart>=0&&damageEnd>damageStart,'damage calculation entry point is available for runtime tests');
vm.runInNewContext(html.slice(damageStart,damageEnd),context);

const bossAbility={version:1,damageCap:.06,damageTakenFactor:.3,damageDealtMultiplier:8,attackGrowthPerHit:.05,attackGrowthMax:5,defenseGrowthPerHit:.02,defenseGrowthMax:.9,healDamageRatio:.5,reflectDamageRatio:.5,previousDamageBonus:true,ignoreDamageReduction:true,surgeCount:3,surgeLevel:3,surgeChance:1,stopChance:.5,stopDuration:3,killYabayaba:5,criticalChance:.75};
const boss={name:'狂乱の木下(野球)',hp:23000000,maxhp:23000000,atk:36600,ability:{baseballKinoshita:bossAbility}};
assert.equal(context.baseballKinoshitaData({...boss,abilitySealed:true}),null,'ability seal suppresses baseball passive effects');
assert.equal(context.baseballKinoshitaDamageFactor(boss),.3,'boss receives 30% damage before defensive growth');
context.baseballKinoshitaAttackStart(boss);
assert.equal(boss.atk,38430,'boss gains 5% attack after its first attack');
assert.equal(context.baseballKinoshitaDamageFactor(boss),.294,'boss gains 2% defense after its first attack');
boss.baseballDefenseStacks=45;
assert.ok(Math.abs(context.baseballKinoshitaDamageFactor(boss)-.03)<1e-9,'boss defense growth caps at 90%');
assert.equal(context.baseballKinoshitaCap(boss,{}),.06,'boss caps each hit at 6% max HP');
const allyAbility={...bossAbility,damageCap:.15,damageTakenFactor:.7,damageDealtMultiplier:3,attackGrowthPerHit:.05,attackGrowthMax:.5,defenseGrowthPerHit:.02,defenseGrowthMax:.2,healDamageRatio:.25,reflectDamageRatio:.1,surgeLevel:1,surgeChance:.5,killYabayaba:2};
const ally={name:'狂乱の木下(野球)',hp:85000,maxhp:85000,atk:16600,ability:{baseballKinoshita:allyAbility}};
assert.equal(context.damageAgainst(ally,{hp:100000}),49800,'ally baseball attack multiplier is applied to normal attacks');
assert.equal(context.damageAgainst(boss,{hp:100000}),307440,'enemy baseball attack multiplier includes its first attack-growth stack');
ally.baseballPreviousDamageBonus=100;
assert.equal(context.damageAgainst(ally,{hp:100000}),50100,'the preceding damage instance is added before the ally attack multiplier');
assert.equal(ally.baseballPreviousDamageBonus,0,'preceding damage bonus is consumed by the next attack');
assert.equal(context.damageAgainst(ally,{hp:100000,metal:true}),49800,'baseball damage bypasses metal one-damage reduction');

assert.equal(context.baseballKinoshitaDamageFactor(ally),.7,'ally receives 70% damage before defensive growth');
assert.equal(context.baseballKinoshitaCap(ally,{}),.15,'ally caps each hit at 15% max HP');
assert.equal(context.baseballKinoshitaCap({name:'サイコキネシス木下'},ally),.1,'baseball attack respects Psychokinesis 10% damage cap');
assert.equal(context.baseballKinoshitaCap({name:'MiraiK'},ally),.25,'baseball attack respects MiraiK 25% damage cap');
assert.equal(context.baseballKinoshitaCap({name:'ノヴァ木下'},ally),.25,'baseball attack respects Nova 25% damage cap');
assert.equal(context.baseballKinoshitaCap({name:'天使神:木下'},ally),.15,'baseball attack respects Angel God 15% damage cap');
assert.equal(context.baseballKinoshitaCap({name:'uncapped target'},ally),0,'baseball attacks do not impose a new damage cap on targets without one');
assert.equal(context.baseballKinoshitaCap({name:'アイスワイバーン',ability:{iceWyvern:{damageCap:.15}}},ally),.15,'baseball attack respects an existing Ice Wyvern damage cap');
context.KinoshitaBattleCore.random=()=>0;
const killed={hp:0,maxhp:100,name:'test victim'};
context.baseballKinoshitaOnHit(boss,killed,100);
assert.equal(clones.length,1,'boss kill creates a Yabayaba clone');
assert.match(html,/role:"clone",ivyYabayaba:true,yabayabaImmune:true/,'generated Yabayaba clones are marked as already cloned and immune to recursive cloning');
assert.match(html,/deadUnit\.role==='clone'\|\|deadUnit\.key==='ヤバヤバ複製'/,'clone factory rejects clone-on-clone generation');
assert.equal(clones[0].level,5);
assert.equal(clones[0].asAlly,false);
assert.ok(Number(killed.stopUntil)>0,'baseball attack applies the configured stop effect');
context.units.push(ally);
const allyKilled={hp:0,maxhp:100,name:'test enemy'};
context.baseballKinoshitaOnHit(ally,allyKilled,100);
assert.equal(clones[1].level,2,'ally kill creates a Yabayaba Lv2 clone');
assert.equal(clones[1].asAlly,true,'ally kill converts the defeated enemy into an ally clone');
const angelGodClone={name:'天使神:木下（ヤバヤバ複製）',hp:0,maxhp:100,role:'clone',ivyYabayaba:true,yabayabaImmune:true};
context.baseballKinoshitaOnHit(boss,angelGodClone,100);
assert.equal(clones.length,2,'a defeated Angel God Yabayaba clone cannot create another copy or start a recursive spawn chain');
const surgeVictims=[{hp:1000,maxhp:1000,x:442},{hp:1000,maxhp:1000,x:500},{hp:1000,maxhp:1000,x:558}];
context.units.push(...surgeVictims);
context.units.length=0;context.enemies.length=0;context.surgeHits.length=0;context.surgeEffects.length=0;
const overlapVictim={hp:1000,maxhp:1000,x:500};context.units.push(ally,overlapVictim);
context.baseballKinoshitaSurge(boss,{x:500,hp:1000});
assert.equal(surgeHits.filter(hit=>hit.target===overlapVictim).length,1,'overlapping surge lanes hit the same target only once per pulse');
assert.equal(surgeEffects.length,3,'each baseball surge creates three separate visual locations');
assert.equal(surgeHits.length,1,'the three visual lanes apply only one hit to a target in their overlapping area');
context.enemies.push({hp:1000,maxhp:1000,x:442},{hp:1000,maxhp:1000,x:500},{hp:1000,maxhp:1000,x:558});
context.baseballKinoshitaSurge(ally,{x:500,hp:1000});
assert.equal(surgeEffects.length,6,'both forms create three separate surge locations');

console.log('Crazy Baseball Kinoshita stage and combat regression checks passed');
