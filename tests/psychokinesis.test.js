const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const cards=Array.from({length:129},(_,id)=>({id,name:'dummy-'+id,rarity:'R'}));
const units=[],enemies=[{name:'counter-target',hp:1000000,maxhp:1000000,x:600,cd:0,isEnemy:true,kb:4,el:{classList:{add(){},remove(){}}}}];
const formation=[0,1,2,3,4],ownedFlags=Array(129).fill(false),charLevel=Array(129).fill(1),charMaxLevel=Array(129).fill(20),charForm=Array(129).fill(1),normalEvolved=Array(129).fill(false),rechargeLeft=Array(129).fill(0);
let speedApplied=0, waveCount=0, statusCount=0;
const context={cards,units,enemies,formation,ownedFlags,charLevel,charMaxLevel,charForm,normalEvolved,rechargeLeft,setTimeout,clearTimeout,
 ownedCharacterNamesAtBoot:[],formationStableNamesAtBoot:[],formationCharacterNamesAtBoot:[],CURRENT_CHARACTER_COUNT:129,
 window:null, KinoshitaBattleCore:{now:()=>1000,random:()=>.1},
 syncOwnedCount(){},normalizeFormation(){},saveFormationStableNames(){},save(){},renderCards(){},renderFormation(){},renderGacha(){},
 hasCharacter(){return true;},activeCard(i){return cards[i];},setStatusMark(){statusCount++;},popup(){},attackEffect(){},
 allyWaveAttack(){waveCount++;},removeEnemy(){},removeUnit(u){u.removed=true;},hasAbilityFlag(){return false;},isAbilitySealed(u){return !!u?.abilitySealed;},
 deploy(index){const u={...cards[index],cardIndex:index,hp:cards[index].hp,maxhp:cards[index].hp,isEnemy:false};units.push(u);return u;},
 triggerKnockback(target){target.cd=.22;return true;},damageAgainst(s,t,b){return b;},hit(t,d,s){t.hp=Math.max(0,t.hp-d);return d;},
 applyHaifuFormationEffects(u){if(u.noFormationSpeedBuff)return;u.haifuFormationBuffApplied=true;u.haifuFormationAllyFactor=2;u.spd*=2;u.cardSpeed=u.spd;speedApplied++;}
};
context.window=context;vm.runInNewContext(fs.readFileSync('psychokinesis.js','utf8'),context);
const c=cards[129];assert.equal(c.id,129,'Psychokinesis must be the newest registered character');assert.equal(c.name,'サイコキネシス木下');assert.equal(c.rarity,'UR');assert.equal(c.hp,110000);assert.equal(c.atk,119900);assert.equal(c.kb,20);assert.equal(c.interval,7);
const spawned=context.deploy(129);assert.equal(spawned.psychicShieldCharges,1,'deployment initializes the shield');assert.ok(statusCount>0,'deployment displays shield status');assert.equal(c.ability.resist['神話'],.4,'60% resistance means taking 40% damage');const guardTarget={name:'サイコキネシス木下',isEnemy:false,hp:110000,maxhp:110000,psychicShieldCharges:1,x:100};assert.equal(context.KINOSHITA_PSYCHOKINESIS_BLOCK_INCOMING(guardTarget,enemies[0]),true,'direct enemy attacks consume the one-hit shield');assert.equal(guardTarget.psychicShieldCharges,0);assert.equal(context.KINOSHITA_PSYCHOKINESIS_BLOCK_INCOMING(guardTarget,enemies[0]),false,'shield does not block twice');assert.equal(context.KINOSHITA_PSYCHOKINESIS_CAP_DAMAGE(guardTarget,enemies[0],50000),11000,'direct enemy attack damage is capped at 10% max HP');assert.equal(context.KINOSHITA_PSYCHOKINESIS_CAP_DAMAGE({name:'other',isEnemy:false,maxhp:1000},enemies[0],500),500,'cap does not affect other allies');assert.equal(context.isAbilitySealed({...spawned,abilitySealed:true}),false,'power seal is ignored');const ordinary={name:'ordinary',abilitySealed:true};assert.equal(context.isAbilitySealed(ordinary),true,'seal still affects other characters');const u=spawned;u.x=450;u.spd=c.spd;u.cardSpeed=c.spd;u.psychicHitbacks=0;
const enemy=enemies[0];
context.hit(u,40000,enemy);assert.equal(u.hp,u.maxhp,'deployment shield negates first hit');assert.equal(u.psychicShieldCharges,0);
context.hit(u,20000,enemy);assert.equal(u.hp,u.maxhp-11000,'incoming damage is capped at 10% max HP');
u.cd=6;context.triggerKnockback(u,enemy,u.hp+10000);assert.equal(u.cd,0,'hitback immediately resets attack cooldown');assert.equal(u.psychicHitbacks,1);assert.equal(u.psychicShieldCharges,1,'hitback recharges shield');assert.equal(waveCount,1,'counter triggers a wave');assert.ok(enemy.hp<1000000,'hitback counter must damage its attacker even outside normal range');
assert.equal(context.damageAgainst(u,enemy,100),150,'five non-UR formation allies provide +50% attack');
u.psychicHitbacks=5;assert.equal(context.damageAgainst(u,enemy,100),200,'five hitbacks add another +50% attack');
const beforeHeal=u.hp;const ally={isEnemy:false,hp:0};context.removeUnit(ally);assert.equal(u.hp,beforeHeal+5500,'ally death heals 5% max HP');
enemy.hp=1;context.hit(enemy,5,u);assert.equal(u.spd,6,'kill proc applies +2 speed');
const speedBeforeHaifu=u.spd;context.applyHaifuFormationEffects(u);assert.equal(u.spd,speedBeforeHaifu,'Haifu speed buff is excluded');
assert.ok(statusCount>0);
console.log('Psychokinesis counter-unit regression checks passed');
