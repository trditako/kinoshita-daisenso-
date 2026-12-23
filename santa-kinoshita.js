(() => {
'use strict';
if (window.__SANTA_KINOSHITA_V1__) return;
window.__SANTA_KINOSHITA_V1__ = true;
if (typeof cards === 'undefined' || !Array.isArray(cards)) return;

const NAME = 'サンタ木下';
const SNOWMAN = '雪だるま';
const now = () => (window.KinoshitaBattleCore?.now?.() ?? performance.now()) / 1000;
const alive = u => !!u && Number(u.hp) > 0;
const santaCard = {
  name: NAME, cost: 1999, hp: 95888, atk: 9500, range: 220, spd: 1.3,
  interval: 0.8, recharge: 60, icon: '🎅', motion: 'super',
  attackType: 'area', kb: 3, trait: '赤・氷', rarity: 'LR',
  series: '特別真髄', specialReward: true,
  abilityName: '聖夜の贈り物',
  abilityDesc: '1回の被ダメージは最大HPの10%まで。全属性からの被ダメージ50%軽減、全属性へ5倍ダメージ。シールド所持者へ7倍ダメージ。天使・神話・氷属性から受けたHPダメージの75%を回復し、50%を反射。呪い・波動無効。編成中UR1体につきUR以外の味方全ステータス+10%（最大+50%）。編成中は味方全員が波動・呪い・烈波無効。上段出撃中に木下マネー2,000でプレゼントを使用（CT10秒、同じプレゼントは連続しない）。',
  ability: { santaKinoshita: true, damageCap: 0.10, resist: {'*':0.5}, strong: {'*':5}, curseImmune:true, waveImmune:true, surgeImmune:true },
  skills: [
    {id:'santa_sword',name:'二刀流',description:'おもちゃの剣。7秒間、攻撃対象に通常ダメージと同量の追加ダメージ。',trigger:'プレゼント'},
    {id:'santa_tree',name:'クリスマスツリー',description:'現在位置にHPが自身の最大HPの3倍の障害物を設置。敵は破壊するまで通過できず、ツリーを攻撃対象にする。',trigger:'プレゼント'},
    {id:'santa_gingerbread',name:'ジンジャーブレッド',description:'味方全員をそれぞれの最大HPの15%回復。',trigger:'プレゼント'},
    {id:'santa_snowman',name:'雪だるま',description:'雪だるまを召喚。',trigger:'プレゼント'}
  ]
};
if (!cards.some(c => c?.name === NAME)) {
  const id = cards.length;
  cards.push({...santaCard, id});
  for (const [array, fill] of [[charLevel,1],[charMaxLevel,20],[charForm,1],[normalEvolved,false],[ownedFlags,false],[rechargeLeft,0]]) {
    if (Array.isArray(array)) while (array.length < cards.length) array.push(fill);
  }
}
const santaId = cards.findIndex(c => c?.name === NAME);
if (santaId !== 131) console.error('[Santa Kinoshita] Expected stable new ID 131, got', santaId);
if (typeof CURRENT_CHARACTER_COUNT !== 'undefined') CURRENT_CHARACTER_COUNT = cards.length;

function hasSantaInFormation() {
  return Array.isArray(formation) && formation.some(i => cards[i]?.name === NAME);
}
function santaUnits() {
  return (Array.isArray(units) ? units : []).filter(u => alive(u) && !u.isEnemy && u.name === NAME);
}
function setMark(unit, icon, label, duration, type) {
  if (typeof setStatusMark === 'function') setStatusMark(unit, icon, label, duration, type);
}
function refreshHp(unit) {
  if (unit?.hpFillEl && unit.maxhp > 0) unit.hpFillEl.style.width = Math.max(0, unit.hp / unit.maxhp * 100) + '%';
}
function traitMatch(unit, traits) {
  return traits.some(trait => typeof entityHasTrait === 'function' ? entityHasTrait(unit, trait) : String(unit?.trait||'').split(/[・,、]/).includes(trait));
}
function applyTeamImmunities() {
  if (!hasSantaInFormation()) return;
  for (const ally of units) {
    if (!ally || ally.isEnemy || !alive(ally)) continue;
    ally.ability = ally.ability || {};
    ally.ability.waveImmune = true;
    ally.ability.curseImmune = true;
    ally.ability.surgeImmune = true;
  }
}
function applyFormationBuff() {
  const urCount = formation.filter(i => cards[i]?.rarity === 'UR').length;
  const factor = 1 + Math.min(5, urCount) * 0.10;
  for (const ally of units) {
    if (!ally || ally.isEnemy || !alive(ally) || ally.name === NAME) continue;
    const card = cards[Number(ally.cardIndex)];
    if (!card || card.rarity === 'UR') continue;
    if (!ally.santaBaseStats) ally.santaBaseStats = {
      hp: Number(ally.maxhp||1), atk:Number(ally.atk||1), range:Number(ally.range||1),
      spd:Number(ally.spd||0), interval:Number(ally.interval||1)
    };
    const base = ally.santaBaseStats;
    const oldFactor = Number(ally.santaFormationFactor || 1);
    const ratio = factor / oldFactor;
    ally.maxhp = Math.max(1, Math.round(base.hp * factor));
    ally.hp = Math.min(ally.maxhp, Math.max(1, Math.round(ally.hp * ratio)));
    ally.atk = Math.max(1, Math.round(base.atk * factor));
    ally.range = base.range * factor;
    ally.spd = base.spd * factor;
    ally.interval = Math.max(0.05, base.interval / factor);
    ally.santaFormationFactor = factor;
    refreshHp(ally);
  }
}
function updateTeamEffects() {
  applyTeamImmunities();
  applyFormationBuff();
}

const originalDeploy = window.deploy;
if (typeof originalDeploy === 'function') {
  window.deploy = function(index) {
    const result = originalDeploy.apply(this, arguments);
    updateTeamEffects();
    return result;
  };
}
const originalDamageAgainst = window.damageAgainst;
if (typeof originalDamageAgainst === 'function') {
  window.damageAgainst = function(source, target, baseAttack) {
    let damage = originalDamageAgainst.apply(this, arguments);
    if (source?.name === NAME && alive(source)) {
      damage *= 5;
      if (Number(target?.barrier||0) > 0 || Number(target?.powerShield||0) > 0 || Number(target?.mythBarrier||0) > 0) damage *= 7;
      if (Number(source.santaSwordUntil||0) > now()) damage *= 2;
    }
    return Math.max(0, Math.round(damage));
  };
}
function capAndResolveSantaHit(target, beforeHp, source) {
  if (!target || target.name !== NAME || !source?.isEnemy) return;
  const raw = Math.max(0, beforeHp - Number(target.hp||0));
  const cap = Math.max(1, Number(target.maxhp||1) * 0.10);
  const dealt = Math.min(raw, cap);
  target.hp = Math.max(0, beforeHp - dealt);
  if (dealt > 0 && traitMatch(source, ['天使','神話','氷'])) {
    target.hp = Math.min(target.maxhp, target.hp + Math.round(dealt * 0.75));
    if (typeof hit === 'function' && alive(source)) hit(source, Math.max(1, Math.round(dealt * 0.5)), target, {santaReflection:true});
  }
  refreshHp(target);
}
const originalHit = window.hit;
if (typeof originalHit === 'function') {
  window.hit = function(target, damage, source, abilitySource) {
    if (target?.name === NAME && source?.isEnemy) damage = Math.max(0, Number(damage||0) * 0.5);
    const before = Number(target?.hp||0);
    const result = originalHit.call(this, target, damage, source, abilitySource);
    capAndResolveSantaHit(target, before, source);
    if (source?.name === SNOWMAN && target?.isEnemy && alive(target)) {
      const t = now();
      if (!target.curseImmune && !target.ability?.curseImmune) {
        target.cursedUntil = Math.max(Number(target.cursedUntil||0), t + 3);
        setMark(target, '🪬', '呪い', 3, 'santaSnowmanCurse');
      }
      target.x = Math.max(120, Number(target.x||0) - 48);
      target.cd = Math.max(Number(target.cd||0), 0.22);
      target.hitbackUntil = t + 0.22;
      target.el?.classList.add('hitback');
      setTimeout(() => target.el?.classList.remove('hitback'), 220);
    }
    if (target?.name === SNOWMAN && source?.isEnemy && alive(source) && Math.random() < 0.5) {
      source.attackDownUntil = Math.max(Number(source.attackDownUntil||0), now() + 3);
      source.attackDownFactor = 0.5;
      setMark(source, '⬇️', '攻撃力50%低下', 3, 'santaSnowmanAttackDown');
    }
    return result;
  };
}
const originalEnemyAttackTarget = window.enemyAttackTarget;
if (typeof originalEnemyAttackTarget === 'function') {
  window.enemyAttackTarget = function(enemy, target, enemyAbility, time, sealed) {
    const before = Number(target?.hp||0);
    const originalAtk = Number(enemy?.atk||0);
    if (target?.name === NAME && enemy) enemy.atk = originalAtk * 0.5;
    let result;
    try { result = originalEnemyAttackTarget.apply(this, arguments); }
    finally { if (enemy) enemy.atk = originalAtk; }
    capAndResolveSantaHit(target, before, enemy);
    if (target?.name === SNOWMAN && alive(enemy) && Math.random() < 0.5) {
      enemy.attackDownUntil = Math.max(Number(enemy.attackDownUntil||0), now() + 3);
      enemy.attackDownFactor = 0.5;
      setMark(enemy, '⬇️', '攻撃力50%低下', 3, 'santaSnowmanAttackDown');
    }
    return result;
  };
}
function addSummon(data) {
  if (!Array.isArray(units) || typeof renderUnitElement !== 'function') return;
  const unit = {
    ...data, id: Date.now() + Math.random(), x: data.x,
    cd: 0.1, state:'move', isEnemy:false, owner:'local', cardIndex:-1,
    hp:data.maxhp, ability:data.ability||{}, kbRemaining:data.kb, target:null
  };
  units.push(unit);
  renderUnitElement(unit);
  return unit;
}
function placeTree(santa) {
  const hp = Math.max(1, Number(santa.maxhp||1) * 3);
  return addSummon({
    name:'クリスマスツリー', icon:'🎄', cost:0, maxhp:hp, hp, atk:0, range:0,
    spd:0, interval:9999, recharge:9999, motion:'super', attackType:'single',
    kb:1, trait:'無', isSantaTree:true, santaTreeOwner:santa.id, x:Number(santa.x||0),
    ability:{curseImmune:true,stopImmune:true,slowImmune:true}
  });
}
function summonSnowman(santa) {
  return addSummon({
    name:SNOWMAN, icon:'⛄️', cost:0, maxhp:150000, hp:150000, atk:6500,
    range:450, spd:0.2, interval:0.2, recharge:9999, motion:'super',
    attackType:'single', kb:2, trait:'氷', x:Number(santa.x||0),
    ability:{santaSnowman:true, curseChance:1, curseDuration:3, knockbackChance:1}
  });
}
function grantGift(santa) {
  if (!santa || !alive(santa) || !hasSantaInFormation() || !Array.isArray(formation) || formation.indexOf(santa.cardIndex) < 0 || formation.indexOf(santa.cardIndex) >= 5) return;
  const t = now();
  if (t < Number(santa.santaGiftReadyAt||0) || Number(money||0) < 2000) return;
  money -= 2000;
  santa.santaGiftReadyAt = t + 10;
  const gifts = ['sword','tree','gingerbread','snowman'].filter(x => x !== santa.santaLastGift);
  const gift = gifts[Math.floor(Math.random() * gifts.length)];
  santa.santaLastGift = gift;
  if (gift === 'sword') {
    santa.santaSwordUntil = t + 7;
    santa.icon = '⚔️🎅⚔️';
    if (santa.el) santa.el.querySelector('.unitNameLabel')?.replaceChildren(document.createTextNode(NAME + ' ⚔️'));
    setTimeout(() => { if (alive(santa) && now() >= santa.santaSwordUntil) { santa.icon='🎅'; if(santa.el){const face=santa.el.children[2];if(face)face.textContent='🎅';} } }, 7100);
    setMark(santa,'⚔️','二刀流：追加ダメージ100%',7,'santaGift');
  } else if (gift === 'tree') {
    placeTree(santa);
    setMark(santa,'🎄','クリスマスツリー設置',0,'santaGift');
  } else if (gift === 'gingerbread') {
    for (const ally of units) if (ally && !ally.isEnemy && alive(ally)) {
      const heal = Math.round(Number(ally.maxhp||1) * 0.15);
      ally.hp = Math.min(ally.maxhp, ally.hp + heal);
      refreshHp(ally);
    }
    setMark(santa,'🍪','味方全員を15%回復',2,'santaGift');
  } else {
    summonSnowman(santa);
    setMark(santa,'⛄️','雪だるま召喚',2,'santaGift');
  }
  if (typeof popup === 'function') popup('🎁 プレゼント：' + ({sword:'二刀流',tree:'クリスマスツリー',gingerbread:'ジンジャーブレッド',snowman:'雪だるま'}[gift]), santa.x, 90, 'criticalPop');
  if (typeof update === 'function') update(true);
}
const originalRenderCards = window.renderCards;
if (typeof originalRenderCards === 'function') {
  window.renderCards = function() {
    const result = originalRenderCards.apply(this, arguments);
    const cardsEl = document.getElementById('cards');
    if (!cardsEl) return result;
    cardsEl.querySelectorAll('.card[data-i]').forEach(cardEl => {
      const i = Number(cardEl.dataset.i);
      if (cards[i]?.name !== NAME) return;
      const live = units.find(u => !u.isEnemy && u.cardIndex === i && alive(u));
      let button = cardEl.querySelector('[data-santa-gift]');
      if (!live || !isNovaUpperFormationRow(i)) { button?.remove(); return; }
      if (!button) {
        button = document.createElement('button');
        button.type = 'button'; button.className = 'growthButton'; button.dataset.santaGift = '1';
        button.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); });
        button.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); grantGift(live); window.renderCards?.(); });
        cardEl.appendChild(button);
      }
      const remaining = Math.max(0, Number(live.santaGiftReadyAt||0) - now());
      button.textContent = remaining > 0 ? '🎁 CT ' + remaining.toFixed(1) + '秒' : '🎁 プレゼント · 2,000円';
      button.disabled = !running || remaining > 0 || Number(money||0) < 2000;
    });
    return result;
  };
}
const originalAdvance = window.KinoshitaBattleCore?.advancePosition;
if (typeof originalAdvance === 'function') {
  window.KinoshitaBattleCore.advancePosition = function(args) {
    let result = originalAdvance.call(this, args);
    if (Number(args?.direction) > 0) {
      for (const tree of units.filter(u => u?.isSantaTree && alive(u))) {
        if (result >= Number(tree.x||0) - 42 && Number(args?.x||0) < Number(tree.x||0)) {
          result = Number(tree.x||0) - 42;
          break;
        }
      }
    }
    return result;
  };
}

const originalRenderSpecialShinju = window.renderSpecialShinju;
if (typeof originalRenderSpecialShinju === 'function') {
  window.renderSpecialShinju = function() {
    const result = originalRenderSpecialShinju.apply(this, arguments);
    const rates = document.querySelector('.specialShinjuRates');
    if (rates) rates.innerHTML = '<span>🎅 サンタ木下 <b>2%</b></span><span>👑 伝説レアの金 <b>1%</b></span><span>🌟 超激レアの金 <b>25%</b></span><span>🌈 パワー宝箱 <b>72%</b></span>';
    return result;
  };
}
const originalShowSpecialReveal = window.showSpecialShinjuReveal;
if (typeof originalShowSpecialReveal === 'function') {
  window.showSpecialShinjuReveal = function(rewards) {
    const result = originalShowSpecialReveal.apply(this, arguments);
    if (rewards?.some(reward => reward.tier === 'santa')) {
      setTimeout(() => {
        const overlay = document.getElementById('specialShinjuRevealOverlay');
        const title = overlay?.querySelector('h2');
        const orb = overlay?.querySelector('.specialRevealOrb');
        const text = overlay?.querySelector('#specialShinjuRevealText');
        if (title) title.textContent = '🎅 サンタ木下 降臨！';
        if (orb) orb.textContent = '🎅';
        if (text) text.textContent = '特別真髄から新キャラクター「サンタ木下」が登場！';
      }, 0);
    }
    return result;
  };
}
const originalDrawSpecialShinju = window.drawSpecialShinju;
if (typeof originalDrawSpecialShinju === 'function') {
  window.drawSpecialShinju = function(count) {
    const cost = count === 11 ? 120000 : 12000;
    if (gachaCoins < cost) return;
    gachaCoins -= cost;
    const results = [];
    for (let n = 0; n < count; n++) {
      const roll = Math.random();
      if (roll < 0.02) {
        if (santaId >= 0 && !ownedFlags[santaId]) {
          ownedFlags[santaId] = true;
          results.push({label:'🎅 サンタ木下（伝説レア）',tier:'santa'});
        } else {
          addRarityGold('伝説レア', 1);
          results.push({label:'🎅 サンタ木下（所持済み）→ 伝説レアの金×1',tier:'legendary'});
        }
      } else if (roll < 0.03) {
        addRarityGold('伝説レア', 1);
        results.push({label:'👑 伝説レアの金×1',tier:'legendary'});
      } else if (roll < 0.28) {
        addRarityGold('超激レア', 1);
        results.push({label:'🌟 超激レアの金×1',tier:'super'});
      } else {
        inventoryAddItem('power_chest', 1);
        results.push({label:'🌈 パワー宝箱×1',tier:'power'});
      }
    }
    syncOwnedCount(); normalizeFormation(); save();
    renderGacha(); renderOwnedStart(); renderFormation(); renderCards(); renderInventory();
    const out = document.getElementById('specialShinjuResults');
    if (out) out.innerHTML = '<div class="gachaResult"><b>抽選結果（'+count+'回）</b><ul style="text-align:left;margin:8px 0;padding-left:22px">'+results.map(x=>'<li>'+x.label+'</li>').join('')+'</ul></div>';
    showSpecialShinjuReveal(results);
  };
}

if (typeof window.KINOSHITA_REFRESH_CHARACTER_ROSTER_AUDIT === 'function') window.KINOSHITA_REFRESH_CHARACTER_ROSTER_AUDIT();
if (typeof window.renderCards === 'function') window.renderCards();
if (typeof window.renderOwnedStart === 'function') window.renderOwnedStart();
if (typeof window.renderFormation === 'function') window.renderFormation();
})();