/* Shared deterministic primitives for the browser battle engine and Supabase replay worker.
 * Keep this file dependency-free so it can run as a classic browser script and as a Deno side-effect import.
 */
(function(root){
  'use strict';
  function createRng(seedText){
    const text=String(seedText??'');
    let seed=2166136261;
    for(let i=0;i<text.length;i++)seed=Math.imul(seed^text.charCodeAt(i),16777619);
    let state=seed>>>0;
    return function random(){
      state+=0x6D2B79F5;
      let t=state;
      t=Math.imul(t^(t>>>15),t|1);
      t^=t+Math.imul(t^(t>>>7),t|61);
      return ((t^(t>>>14))>>>0)/4294967296;
    };
  }
  function createClock(initial=0){
    let current=Number.isFinite(Number(initial))?Number(initial):0;
    return Object.freeze({
      now:()=>current,
      set(value){const next=Number(value);if(!Number.isFinite(next)||next<current)throw new RangeError('Battle clock must be finite and monotonic');current=next;return current;},
      advance(delta){const step=Number(delta);if(!Number.isFinite(step)||step<0)throw new RangeError('Battle clock delta must be finite and non-negative');current+=step;return current;}
    });
  }
  function advancePosition(options){
    const o=options||{},x=Number(o.x)||0,speed=Math.max(0,Number(o.speed)||0),dt=Math.max(0,Number(o.dt)||0);
    if(o.stopped)return x;
    const direction=Number(o.direction)<0?-1:1;
    const factors=['slowFactor','curseFactor','voidFactor','weatherFactor'].reduce((value,key)=>{
      const factor=Number(o[key]??1);return value*(Number.isFinite(factor)?factor:1);
    },1);
    let next=x+direction*speed*60*dt*factors;
    if(Number.isFinite(Number(o.minX)))next=Math.max(Number(o.minX),next);
    if(Number.isFinite(Number(o.maxX)))next=Math.min(Number(o.maxX),next);
    return next;
  }
  function scaleLevelStat(base,level,growth=1.04){const b=Number(base),lv=Math.max(1,Number(level)||1),g=Number(growth);return b*Math.pow(Number.isFinite(g)&&g>0?g:1,lv-1);}
  function traits(value){return String(value||'無').split(/[・,]/).map(x=>x.trim()).filter(Boolean);}
  function hasTrait(entity,trait){if(!entity||!trait)return false;return traits(entity.trait).includes(String(trait));}
  function matchesTrait(entity,rules){return (Array.isArray(rules)?rules:[rules]).some(trait=>String(trait)==='*'||hasTrait(entity,trait));}
  function tableMatches(table,entity){return !!table&&traits(entity?.trait||'無').some(trait=>Object.prototype.hasOwnProperty.call(table,trait));}
  function traitMultiplier(table,entity,mode='max'){
    if(!table||!entity)return 1;
    const values=traits(entity.trait).map(trait=>Number(table[trait])).filter(value=>Number.isFinite(value)&&value>0);
    if(values.length)return mode==='min'?Math.min(...values):Math.max(...values);
    return Number(table['*'])>0?Number(table['*']):1;
  }
  function selectTarget(candidates,currentTarget,options={}) {
    const list=Array.isArray(candidates)?candidates:[];
    const x=Number(options.x)||0;
    const range=Math.max(0,Number(options.range)||0);
    const canTarget=typeof options.canTarget==='function'?options.canTarget:()=>true;
    const inRange=typeof options.inRange==='function'
      ? options.inRange
      : candidate=>Math.abs(Number(candidate?.x||0)-x)<range;
    const valid=candidate=>!!candidate&&list.includes(candidate)&&Number(candidate.hp)>0&&!candidate.muscleGrabbedBy&&canTarget(candidate)&&inRange(candidate);
    if(valid(currentTarget))return currentTarget;
    let best=null,bestDistance=Infinity;
    for(const candidate of list){
      if(!valid(candidate))continue;
      const distance=Math.abs(Number(candidate.x||0)-x);
      if(distance<bestDistance){best=candidate;bestDistance=distance;}
    }
    return best;
  }
  function calculateAttackDamage(options){
    const o=options||{},attacker=o.attacker||{},target=o.target||{},ability=o.ability||{};
    const now=Number(o.time)||0,random=typeof o.random==='function'?o.random:Math.random;
    const multiplier=typeof o.traitMultiplier==='function'?o.traitMultiplier:traitMultiplier;
    const baseAttack=Math.max(1,Number(o.baseAttack??attacker.atk??1)||1);
    let effectiveAttack=baseAttack;
    if(attacker.festivalVoidUntil&&now<Number(attacker.festivalVoidUntil))effectiveAttack*=Number(attacker.festivalVoidAttackFactor||.55);
    if(attacker.attackDownUntil&&now<Number(attacker.attackDownUntil))effectiveAttack*=Number(attacker.attackDownFactor||.01);
    if(attacker.cursedUntil&&now<Number(attacker.cursedUntil)&&attacker.cursedAttackFactor)effectiveAttack*=Number(attacker.cursedAttackFactor)||1;
    let critical=false;
    if(target.metal){
      if(ability.criticalChance&&random()<Number(ability.criticalChance)){
        critical=true;
        let metalDamage=effectiveAttack*Number(ability.criticalMultiplier||2);
        if(ability.hpBelowThresholdMultiplier&&attacker.hp<attacker.maxhp*Number(ability.hpBelowThreshold||.5))metalDamage*=Number(ability.hpBelowThresholdMultiplier)||1;
        return {damage:Math.max(1,Math.round(metalDamage)),rawDamage:metalDamage,critical,effectiveAttack};
      }
      return {damage:1,rawDamage:1,critical:false,effectiveAttack};
    }
    let mult=1;
    if(attacker.mythDomainUntil&&now<Number(attacker.mythDomainUntil))mult*=Number(attacker.mythDomainAtk||.72);
    if(ability.killAttackStack)mult*=1+Math.min(Number(ability.killAttackStack.maxBonus||0),Number(attacker.killAttackStacks||0)*Number(ability.killAttackStack.perKill||.05));
    if(ability.hpThresholdAttackBonus&&attacker.hp>=attacker.maxhp*Number(ability.hpThresholdAttackBonus.threshold||.5))mult*=Number(ability.hpThresholdAttackBonus.multiplier||1);
    if(attacker.phoenixLowHpMultiplier&&attacker.hp<attacker.maxhp*.5)mult*=Number(attacker.phoenixLowHpMultiplier)||1;
    if(ability.criticalChance&&random()<Number(ability.criticalChance)){critical=true;mult*=Number(ability.criticalMultiplier||2);}
    if(ability.hpBelowThresholdMultiplier&&attacker.hp<attacker.maxhp*Number(ability.hpBelowThreshold||.5))mult*=Number(ability.hpBelowThresholdMultiplier)||1;
    if(ability.wyvernStrongTraits&&traits(target.trait).some(trait=>ability.wyvernStrongTraits.includes(trait)))mult*=Number(ability.wyvernStrongMultiplier||4);
    if(ability.iceWyvern&&matchesTrait(target,'神話'))mult*=Number(ability.iceWyvern.mythDamageDealt||1);
    if(ability.iceWyvern&&Number(target.powerShieldMax??target.power_shield??target.powerShield??0)>0)mult*=Number(ability.iceWyvern.shieldMultiplier||1);
    else mult*=multiplier(ability.strong,target,'max');
    const adaptedStates=attacker.adaptationState&&typeof attacker.adaptationState==='object'?attacker.adaptationState:{};
    for(const trait of traits(target.trait)){
      const adapted=adaptedStates[trait];
      if(adapted&&Number(adapted.until)>now){mult*=Math.max(.05,Math.min(1,Number(adapted.outgoingFactor??1)));break;}
    }
    if(ability.ancientHunter&&hasTrait(target,'古代'))mult*=Number(ability.ancientHunter)||1;
    if(ability.attributeOverload&&!hasTrait(target,'古代')&&attacker.series!=='機械防衛隊！木下s')mult*=Number(ability.attributeOverload.outgoing)||1;
    if(target.cursedUntil&&now<Number(target.cursedUntil)&&ability.cursedAttackMultiplier)mult*=Number(ability.cursedAttackMultiplier)||1;
    const rawDamage=effectiveAttack*mult;
    return {damage:Math.max(1,Math.round(rawDamage)),rawDamage,critical,effectiveAttack};
  }
  function calculateDamageTaken(options){
    const o=options||{},target=o.target||{},attacker=o.attacker||{},ability=o.ability||target.ability||{};
    const random=typeof o.random==='function'?o.random:Math.random;
    const multiplier=typeof o.traitMultiplier==='function'?o.traitMultiplier:traitMultiplier;
    const time=Number(o.time)||0, incoming=Math.max(0,Number(o.damage)||0);
    let factor=multiplier(ability.resist,attacker,'min');
    let adaptationTriggered=false,adaptedTrait=null,adaptationUntil=0;
    const adaptation=ability.adaptation||target.adaptation;
    if(incoming>0&&adaptation){
      const chance=Math.max(0,Math.min(1,Number(adaptation.chance??0)));
      const duration=Math.max(0,Number(adaptation.duration)||0);
      const cooldown=Math.max(0,Number(adaptation.cooldown)||0);
      const incomingFactor=Math.max(.05,Math.min(1,Number(adaptation.incomingFactor??.65)));
      if(!target.adaptationState||typeof target.adaptationState!=='object')target.adaptationState={};
      if(!target.adaptationCooldowns||typeof target.adaptationCooldowns!=='object')target.adaptationCooldowns={};
      for(const trait of traits(attacker.trait)){
        const active=target.adaptationState[trait];
        if(active&&Number(active.until)>time){
          factor*=Math.max(.05,Math.min(1,Number(active.incomingFactor??incomingFactor)));
          adaptedTrait=trait;adaptationUntil=Number(active.until);break;
        }
        const readyAt=Number(target.adaptationCooldowns[trait]||0);
        if(time>=readyAt&&duration>0&&chance>0&&random()<chance){
          adaptationUntil=time+duration;
          target.adaptationState[trait]={until:adaptationUntil,incomingFactor,outgoingFactor:Math.max(.05,Math.min(1,Number(adaptation.outgoingFactor??.7)))};
          target.adaptationCooldowns[trait]=time+cooldown;
          factor*=incomingFactor;adaptationTriggered=true;adaptedTrait=trait;break;
        }
      }
    }
    const reduction=ability.damageReduce;
    if(reduction&&random()<Number(reduction.chance??.5))factor*=Number(reduction.factor??reduction)||1;
    if(Number(target.cursedUntil)>time)factor*=Number(o.curseFactor??ability.cursedAttackMultiplier??.7);
    let damage=incoming>0?Math.max(1,Math.round(incoming*factor)):0;
    const cap=o.applyCap?Number(ability.damageCapRatio||ability.iceWyvern?.damageCap||0):0;
    if(cap>0)damage=Math.min(damage,Math.max(1,Math.round(Number(target.maxhp??target.max_hp??1)*cap)));
    return {damage,factor,capped:cap>0&&damage>=Math.round(Number(target.maxhp??target.max_hp??1)*cap),adaptationTriggered,adaptedTrait,adaptationUntil};
  }
  function resolveDamage(options){
    const o=options||{},target=o.target||{};
    const mitigation=calculateDamageTaken(o);
    let remaining=mitigation.damage;
    const barrier=Math.max(0,Number(target.barrier)||0);
    const powerShield=Math.max(0,Number(target.powerShield??target.power_shield)||0);
    let absorbedBarrier=0,absorbedPowerShield=0;
    if(o.shieldOrder==='power-first'){
      absorbedPowerShield=Math.min(powerShield,remaining);remaining-=absorbedPowerShield;
      absorbedBarrier=Math.min(barrier,remaining);remaining-=absorbedBarrier;
    }else{
      absorbedBarrier=Math.min(barrier,remaining);remaining-=absorbedBarrier;
      absorbedPowerShield=Math.min(powerShield,remaining);remaining-=absorbedPowerShield;
    }
    const hpBefore=Math.max(0,Number(target.hp)||0);
    const hpDamage=Math.min(hpBefore,remaining);
    return { ...mitigation, damage:hpDamage, mitigatedDamage:mitigation.damage,
      absorbedBarrier, absorbedPowerShield, hp:Math.max(0,hpBefore-hpDamage),
      barrier:barrier-absorbedBarrier, powerShield:powerShield-absorbedPowerShield };
  }
  function isAbilitySealed(entity,time){
    const e=entity||{},now=Number(time)||0;
    return !!(e.muscleGrabbedBy||e.muscle_grabbed_by||e.abilitySealed||e.ability_sealed||
      (Number(e.abilitySealedUntil??e.ability_sealed_until)>now)||
      (Number(e.cursedUntil??e.cursed_until)>now));
  }
  function resolveIceWyvernAfterHit(options){
    const o=options||{},target=o.target||{},attacker=o.attacker||{},ice=target.ability?.iceWyvern;
    const actualDamage=Math.max(0,Number(o.actualDamage)||0);
    if(!ice||actualDamage<=0)return {applied:false};
    const currentMax=Math.max(1,Number(target.maxhp??target.max_hp??1));
    let hp=Math.max(0,Number(target.hp)||0);
    const mythologyAttacker=matchesTrait(attacker,'神話');
    const healed=mythologyAttacker?Math.round(actualDamage*Number(ice.mythHeal||0)):0;
    hp=Math.min(currentMax,hp+healed);
    const perHit=Math.max(.0001,Number(ice.damageGrowthPerHit||.01));
    const maxGrowth=Math.max(0,Number(ice.damageGrowthMax||0));
    const maxStacks=Math.round(maxGrowth/perHit);
    const stacks=Math.min(maxStacks,Math.max(0,Number(target.iceDamageStacks)||0)+1);
    const growth=1+stacks*perHit;
    const base=target.iceWyvernBaseStats||{
      maxhp:currentMax,atk:Number(target.atk)||1,spd:Number(target.spd)||0,
      range:Number(target.range)||0,interval:Number(target.interval)||1
    };
    const previousGrowth=Math.max(.0001,Number(target.iceWyvernAppliedGrowth)||1);
    const ratio=growth/previousGrowth;
    const maxHp=Math.max(1,Math.round(Number(base.maxhp||currentMax)*growth));
    return {applied:true,hp:Math.min(maxHp,Math.round(hp*ratio)),maxHp,
      atk:Math.round(Number(base.atk||1)*growth),spd:Number(base.spd||0)*growth,
      range:Number(base.range||0)*growth,interval:Number(base.interval||1)*growth,
      iceDamageStacks:stacks,iceWyvernBaseStats:base,iceWyvernAppliedGrowth:growth,healed,growth};
  }
  function resolveMiraiKIncomingDamage(options){
    const o=options||{},target=o.target||{},attacker=o.attacker||{},time=Number(o.time)||0;
    let damage=Math.max(0,Number(o.damage)||0);
    if(target.name!=='MiraiK'||!attacker||damage<=0)return {damage,capped:false};
    if(!o.multipliersApplied){
      if(Math.abs(Number(target.x||0)-Number(attacker.x||0))>=150)damage*=.15;
      if((attacker.attackType??attacker.attack_type)==='single')damage*=.75;
    }
    const cap=Math.max(1,Math.round(Number(target.maxhp??target.max_hp??1)*.25));
    const capped=damage>cap;
    return {damage:Math.min(damage,cap),capped,attackDownUntil:capped?time+7:0,
      attackDownFactor:capped?.1:1,cursedUntil:capped?time+2:0,cursedAttackFactor:capped?.5:1};
  }
  function resolveIceWyvernIncomingDamage(options){
    const o=options||{},attacker=o.attacker||{},target=o.target||{},ice=target.ability?.iceWyvern;
    let damage=Math.max(0,Number(o.damage)||0);
    const mythologyAttacker=!!ice&&matchesTrait(attacker,'神話');
    if(!ice)return {damage,mythologyAttacker:false,capped:false};
    if(mythologyAttacker)damage*=Number(ice.mythDamageTaken??.05);
    const capRatio=Math.max(0,Number(ice.damageCap||.15));
    const cap=capRatio>0?Math.max(1,Number(target.maxhp??target.max_hp??1)*capRatio):Infinity;
    const adjusted=Math.min(damage,cap);
    return {damage:adjusted,mythologyAttacker,capped:adjusted<damage};
  }
  function resolveOnHitEffects(options){
    const o=options||{},attacker=o.attacker||{},target=o.target||{},ability=o.ability||attacker.ability||{};
    const random=typeof o.random==='function'?o.random:Math.random;
    const time=Number(o.time)||0;
    const state={slowUntil:Number(target.slowUntil??target.slow_until)||0,slowFactor:Number(target.slowFactor??target.slow_factor)||1,
      stopUntil:Number(target.stopUntil??target.stop_until)||0,cursedUntil:Number(target.cursedUntil??target.cursed_until)||0,
      attackDownUntil:Number(target.attackDownUntil??target.attack_down_until)||0,
      attackDownFactor:Number(target.attackDownFactor??target.attack_down_factor)||1,
      knockback:0,effects:[]};
    if(isAbilitySealed(attacker,time)||matchesTrait(attacker,'神話')&&target.ability?.iceWyvern)return state;
    const immune=(...keys)=>keys.some(key=>typeof o.hasAbilityFlag==='function'?o.hasAbilityFlag(target,key):!!(target[key]||target.ability?.[key]));
    const eligible=(rule)=>!rule||matchesTrait(target,rule);
    if(ability.slow&&!ability.slow.all&&!immune('slowImmune','slowImmunity')&&eligible(ability.slow.trait||'*')&&random()<Number(ability.slow.chance||0)){
      state.slowUntil=time+Number(ability.slow.duration||2);state.slowFactor=Math.max(.05,Math.min(1,Number(ability.slow.factor||.6)));state.effects.push('鈍足');
    }
    if(ability.slowChance&&!immune('slowImmune','slowImmunity')&&random()<Number(ability.slowChance)){
      state.slowUntil=time+Number(ability.slowDuration||2);state.slowFactor=Math.max(.05,Math.min(1,Number(ability.slowFactor||.6)));state.effects.push('鈍足');
    }
    if(ability.stopChance&&!immune('stopImmune','stopImmunity')&&random()<Number(ability.stopChance)){
      state.stopUntil=time+Number(ability.stopDuration||1);state.effects.push('停止');
    }
    if(ability.curseChance&&!immune('curseImmune','curseImmunity')&&random()<Number(ability.curseChance)){
      state.cursedUntil=time+Number(ability.curseDuration||2);state.effects.push('呪い');
    }
    if(ability.sealChance&&!immune('sealImmune','sealImmunity','curseImmune')&&random()<Number(ability.sealChance)){
      state.cursedUntil=time+Number(ability.sealDuration||3);state.effects.push('能力封印');
    }
    if(ability.attackDownChance&&!immune('attackDownImmune')&&random()<Number(ability.attackDownChance)){
      state.attackDownUntil=time+Number(ability.attackDownDuration||4);state.attackDownFactor=Math.max(.01,Math.min(1,Number(ability.attackDownFactor||.5)));state.effects.push('攻撃力低下');
    }
    if(Number(target.hp??1)>0&&ability.knockbackChance&&!immune('knockbackImmune')&&random()<Number(ability.knockbackChance)){
      state.knockback+=Number(o.knockbackDistance||45);state.effects.push('ふっとばし');
    }
    if(Number(target.hp??1)>0&&ability.guaranteeKnockback&&!immune('knockbackImmune')){state.knockback+=Number(o.guaranteedKnockbackDistance||48);state.effects.push('確定ふっとばし');}
    return state;
  }
  function validateAbilityTriggerDefinitions(abilities){
    const list=Array.isArray(abilities)?abilities:[],issues=[],seen=new Set();
    for(let i=0;i<list.length;i++){
      const a=list[i];
      if(!a||typeof a!=='object'){issues.push({index:i,code:'invalid-definition'});continue;}
      const key=String(a.id??a.key??a.name??i);
      if(seen.has(key))issues.push({index:i,key,code:'duplicate-key'});else seen.add(key);
      const events=Array.isArray(a.triggers)?a.triggers:[a.trigger??a.event];
      if(!events.length||events.some(e=>typeof e!=='string'||!e.trim()))issues.push({index:i,key,code:'missing-event'});
      if(a.chance!==undefined&&(!Number.isFinite(Number(a.chance))||Number(a.chance)<0||Number(a.chance)>1))issues.push({index:i,key,code:'chance-out-of-range'});
      if(a.cooldown!==undefined&&(!Number.isFinite(Number(a.cooldown))||Number(a.cooldown)<0))issues.push({index:i,key,code:'invalid-cooldown'});
      if(a.oncePerBattle!==undefined&&typeof a.oncePerBattle!=='boolean')issues.push({index:i,key,code:'invalid-once-flag'});
      for(const field of ['targetTrait','actorTrait'])if(a[field]!==undefined&&typeof a[field]!=='string'&&!(Array.isArray(a[field])&&a[field].every(x=>typeof x==='string')))issues.push({index:i,key,code:'invalid-trait-filter',field});
    }
    return {valid:issues.length===0,count:list.length,issues};
  }
  function resolveAbilityTriggers(options){
    const o=options||{},actor=o.actor||{},target=o.target||{},event=String(o.event||''),time=Number(o.time)||0;
    const random=typeof o.random==='function'?o.random:Math.random;
    const abilities=Array.isArray(o.abilities)?o.abilities:[];
    const cooldowns=Object.assign(Object.create(null),o.cooldowns||{}),once=new Set(Array.isArray(o.once)?o.once:[]);
    const activations=[];
    if(!event||Number(actor.hp??1)<=0||isAbilitySealed(actor,time))return {activations,cooldowns,once:[...once]};
    for(let i=0;i<abilities.length;i++){
      const ability=abilities[i];if(!ability||typeof ability!=='object')continue;
      const key=String(ability.id??ability.key??ability.name??i);
      const events=Array.isArray(ability.triggers)?ability.triggers:[ability.trigger??ability.event];
      if(!events.includes(event))continue;
      if(ability.oncePerBattle&&once.has(key))continue;
      const readyAt=Number(cooldowns[key]||0);
      if(time<readyAt)continue;
      if(ability.targetTrait&&!matchesTrait(target,ability.targetTrait))continue;
      if(ability.actorTrait&&!matchesTrait(actor,ability.actorTrait))continue;
      const rawChance=Number(ability.chance??1),rawCooldown=Number(ability.cooldown??0);
      if(!Number.isFinite(rawChance)||rawChance<0||rawChance>1||rawChance===0)continue;
      if(!Number.isFinite(rawCooldown)||rawCooldown<0)continue;
      if(rawChance<1&&random()>=rawChance)continue;
      activations.push({key,ability,event,target});
      if(rawCooldown>0)cooldowns[key]=time+rawCooldown;
      if(ability.oncePerBattle)once.add(key);
    }
    return {activations,cooldowns,once:[...once]};
  }
  function dispatchAbilityEffects(activationResult,handlers,context){
    const activations=Array.isArray(activationResult?.activations)?activationResult.activations:[],registry=handlers&&typeof handlers==='object'?handlers:{};
    const results=[],errors=[],missing=[];
    for(const activation of activations){
      const key=activation.key,effectId=activation.ability?.effectId;
      const handler=(Object.prototype.hasOwnProperty.call(registry,key)&&registry[key])||
        (effectId!==undefined&&Object.prototype.hasOwnProperty.call(registry,effectId)&&registry[effectId]);
      if(typeof handler!=='function'){missing.push(activation.key);continue;}
      try{results.push({key:activation.key,value:handler({...context,activation,ability:activation.ability,event:activation.event,target:activation.target})});}
      catch(error){errors.push({key:activation.key,error:String(error?.message||error)});}
    }
    return {results,errors,missing};
  }
  function dispatchOnHitStatus(options){
    const o=options||{},actor=o.attacker||o.actor||{},target=o.target||{},characterAbility=o.ability||{};
    const time=Number(o.time)||0,event=String(o.event||'onHit'),random=typeof o.random==='function'?o.random:Math.random;
    const activation=resolveAbilityTriggers({actor,target,event,time,random,abilities:[{id:'core:on-hit-status',trigger:event}]});
    const context={actor,target,characterAbility,time,random,hasAbilityFlag:o.hasAbilityFlag,knockbackDistance:o.knockbackDistance,guaranteedKnockbackDistance:o.guaranteedKnockbackDistance};
    const dispatched=dispatchAbilityEffects(activation,{
      'core:on-hit-status':ctx=>resolveOnHitEffects({
        attacker:ctx.actor,target:ctx.target,ability:ctx.characterAbility,time:ctx.time,random:ctx.random,
        hasAbilityFlag:ctx.hasAbilityFlag,knockbackDistance:ctx.knockbackDistance,
        guaranteedKnockbackDistance:ctx.guaranteedKnockbackDistance
      })
    },context);
    const result=dispatched.results.find(x=>x.key==='core:on-hit-status');
    if(result)return {status:result.value,usedFallback:false,dispatch:dispatched};
    return {status:resolveOnHitEffects({
      attacker:actor,target,ability:characterAbility,time,random,hasAbilityFlag:o.hasAbilityFlag,
      knockbackDistance:o.knockbackDistance,guaranteedKnockbackDistance:o.guaranteedKnockbackDistance
    }),usedFallback:true,dispatch:dispatched};
  }
  let activeRuntime=null;
  function createRuntime(seed,initialTime=0){
    const clock=createClock(initialTime);
    return Object.freeze({seed:String(seed??''),random:createRng(seed),clock,now:()=>clock.now(),setNow:value=>clock.set(value),advance:delta=>clock.advance(delta)});
  }
  function setActiveRuntime(runtime){activeRuntime=runtime&&typeof runtime.random==='function'&&runtime.clock?runtime:null;return !!activeRuntime;}
  function clearActiveRuntime(){activeRuntime=null;}
  function random(){return activeRuntime?activeRuntime.random():Math.random();}
  function now(){return activeRuntime?activeRuntime.now():(root.performance?.now?.()??Date.now());}
  function setFrameTime(value){if(activeRuntime)activeRuntime.setNow(value);}
  root.KinoshitaBattleCore=Object.freeze({
    version:'1.1.0',
    createRng,
    scaleLevelStat,
    advancePosition,
    traits,
    hasTrait,
    matchesTrait,
    tableMatches,
    traitMultiplier,
    calculateAttackDamage,
    calculateDamageTaken,
    resolveDamage,
    resolveOnHitEffects,
    resolveAbilityTriggers,
    validateAbilityTriggerDefinitions,
    dispatchAbilityEffects,
    dispatchOnHitStatus,
    resolveMiraiKIncomingDamage,
    resolveIceWyvernIncomingDamage,
    resolveIceWyvernAfterHit,
    isAbilitySealed,
    selectTarget,
    createClock,
    createRuntime,
    setActiveRuntime,
    clearActiveRuntime,
    random,
    now,
    setFrameTime
  });
})(globalThis);
