# Live Ability Runtime Source Audit (main)

Audited source: `index.html` on main at commit `0f103e7b304facffb3aa41f896413ac14a5673aa` (retrieved through GitHub Contents API).

## Findings
- Main entrypoint contains 599 function declarations; 40 function names match ability/skill/trait/status/buff and special-character ability families.
- `applyAbility(u,target,damage)` is the central on-hit ability function (5,719 characters at audit time).
- It is invoked from the damage pipeline in two source call branches (abilitySource and source fallback), with the function declaration as the third match.
- The central function includes generic status handling via `KinoshitaBattleCore.resolveOnHitEffects`, but also explicit character-specific branches and direct state mutations.
- Specialized handlers outside the central on-hit path include formation effects, angel-god damage reflection, Ice Wyvern effects, Chokinoshita Festival effects, Genesis pulse, Phoenix attack, KBR skill helpers, clone effects and other bespoke logic.
- `battle-core.js` is loaded as a classic script before the main gameplay script; `genesis.js`, `hitman.js`, `zeus.js`, `equipment.js`, and `mythology-chapter2-data.js` are separately loaded modules/scripts. The roster exporter/spectator mirror is not the live runtime authority.

## Safe migration decision
Do **not** mechanically wrap all character-specific branches in the new trigger resolver. Current abilities include passive/formation, per-hit, periodic/tick, form transition, damage reflection, multi-hit, summons, boss effects and external modules. Their trigger semantics differ.

## Next migration slice
1. Add adapter only around the shared on-hit path after preserving the existing effect ordering.
2. Convert a small group of generic status abilities to explicit trigger definitions and route them through the shared resolver.
3. Add before/after parity fixtures for the same actors/targets and deterministic random sequence.
4. Expand by handler family; never count a character as migrated while any effect remains on legacy path without an explicit reviewed exception.
5. Browser smoke-test entrypoint and stage/buttons before merging.

## Status
This is a source audit only. No live gameplay code has been changed by this audit; migration coverage remains 0/130 until actual runtime wiring and parity checks are completed.

## Expanded module inventory (main source scan)
The separate runtime modules also have their own effect code, so migration cannot be limited to `applyAbility`:

| Module | Source size (characters) | Detected relevant functions / responsibilities |
|---|---:|---|
| `genesis.js` | 37,038 | `genesisInFormation`, formation buffs, attack-down, on-attack |
| `hitman.js` | 28,232 | skills, attack damage, multi-attack sync, unit tick, kill stacks, counter, tracking |
| `zeus.js` | 33,886 | trait helper; event logic is mostly inline |
| `equipment.js` | 13,640 | equipment hooks; relevant logic mostly inline |
| `mythology-chapter2-data.js` | 105,688 | chapter data and inline enemy ability definitions |
| `prism.js` | 8,723 | PRISM adaptation and inline ability logic |
| `psychokinesis.js` | 8,988 | Psychokinesis effects and inline handlers |
| `hastur.js` | 32,111 | formation synergies, attack proc |
| `evil-kinoshita.js` | 32,641 | servants and effect ticking |
| `wamuu.js` | 23,680 | damage, wind/sandstorm effects, tick handlers |
| `kwl.js` | 84,637 | tournament/spectator runtime; not the player battle authority |

## Migration boundary
The first candidate group is **generic on-hit status resolution** (slow, stop, curse/ability-seal, attack-down and knockback) because it already passes through `resolveOnHitEffects`. This is only a candidate: special immunity checks, direct status mutations and ordering inside `applyAbility` must be parity-tested before moving any branch. The next groups must be handled separately: formation/passive, periodic/tick, multi-hit, transformation, summon, reflection, boss/chapter-2, and external modules.

This expanded inventory is an audit deliverable, not a claim that those modules were migrated.

## Generic on-hit parity checkpoints
The shared resolver currently covers these generic fields: `slow`, `slowChance`, `stopChance`, `curseChance`, `sealChance`, `attackDownChance`, `knockbackChance`, and `guaranteeKnockback`, with target-immunity and target-trait checks.

The live `applyAbility` adapter deliberately sends `curseChance: 0` to this resolver because curse status is applied earlier by `applyCurseStatus`. A migration must preserve that ordering and must not double-apply curse or random rolls. The adapter also copies the resolved state back onto the target and performs status-mark rendering and knockback movement/animation. These side effects are outside the core resolver and must remain coordinated.

Parity acceptance for this slice:
- fixed seeded/random sequence produces the same state changes and activation outcomes before and after;
- each chance is rolled exactly once;
- status durations/factors and immunity checks match;
- knockback distance, movement bounds, hitback animation, cooldown and UI marks match;
- damage and target death behavior are unchanged;
- source remains syntactically valid and the existing regression suite passes.

**No live adapter migration has been made yet** because these checkpoints have not been run against the game source.

## Recheck against current main snapshot
Rechecked `index.html` at blob `b58de02e2814f4c3491dfeb39de3aadb0b02e947` (1,067,087 decoded characters) and `battle-core.js` on main.

- `applyAbility` has one declaration and two live call branches inside the damage pipeline: `abilitySource` and source fallback.
- The common status resolver consumes 15 ability fields: slow / slowChance / slowDuration / slowFactor / stopChance / stopDuration / curseChance / curseDuration / sealChance / sealDuration / attackDownChance / attackDownDuration / attackDownFactor / knockbackChance / guaranteeKnockback.
- The adapter sends `curseChance: 0` intentionally; earlier `applyCurseStatus` remains the source of that curse path.
- Status application is already centralized at this generic status boundary, but its triggering is still per-hit legacy logic and the character-specific branches in `applyAbility` remain outside the unified contract.

This confirms a narrow finding: **generic status-effect execution has a shared resolver today; full activation/cooldown contract migration is still 0/130**. No live source changes were made in this pass.


## Attack/tick/death call-site audit (additional recheck)
- Live `hit(target,damage,source,abilitySource)` remains the damage authority. The call-site after damage resolution invokes `applyAbility` through one of two branches: `abilitySource` (except angel-god reflection) or fallback `source` when it has an ability. Do not merge these branches without preserving source/abilitySource distinction.
- The battle loop `loop(t)` has a central per-frame section that calls `tickChokinoshitaVoidField`, `tickChokinoshitaGenesisPulse`, `tickIceWyvern`, `mythologyV2Tick`, `kbrTickUnit`, and `tickHaifuUnits`. It then proceeds to spawn scheduling and entity simulation. This is a concrete shared tick boundary, but several module-specific ticks remain separate.
- Death handling is centralized at `removeEnemy(e,noReward)`, but still has inline bespoke effects before removal/reward: grabbed-unit cleanup, Mythology V2 death handler, Ivy soul gain, death explosion, split, Phoenix revival, and related handling. These cannot be moved as a generic on-death event without ordering parity.
- Follow-up/multi-hit uses `resolveFollowupAttack`, with attack effects, damage calculation, `hit`, stop chance, PvP messaging, and death handling. It is a distinct sequence from the ordinary hit path.
- Character special effects still occur both before and after the central on-hit resolver: e.g. Festival effects, MiraiK trait reversal, Angel God stack/reward, and other functions. Migration inventory must include effect location and order, not only character IDs.
- This audit update was documentation-only; no battle code or game state was changed and no tests were executed.


## CI contract test result
- The first CI run exposed an incorrect test expectation for a 0.5 chance ability when the injected random value was 0.9. Runtime correctly did not activate it; the expected activation list was fixed.
- Re-run on commit `0427c13b42b2bf02d317709db1cb562f0456ae0f`: **Unified Ability Contract Tests passed**.
- The repository's separate `Validate game JavaScript` workflow also ran and failed at existing `tests/kwl-rehearsal.test.js:8` with assertion `game version updated`. Inline JavaScript syntax and the earlier Genesis tests passed before that failure. This is not evidence of a unified-ability failure, but it is a repository CI failure that must be investigated before merging.
- No live battle ability integration has been changed or validated in a browser yet.


## Live-source integration guards added
- A Node test now reads `index.html` and checks that `applyAbility` still invokes `KinoshitaBattleCore.resolveOnHitEffects`, preserves the pre-resolver curse path and zeroes shared curseChance to avoid double application, copies status fields back, retains status marks, and retains the Socrates/MiraiK/splash special branches.
- This is a static integration guard, not a browser battle simulation; it can catch accidental removal/ordering changes in the current source but cannot prove visual timing or runtime behavior.
- The KWL rehearsal test's stale expected game version/cache was updated to match current main (v1.9.94 / v139), addressing the previously observed version assertion failure. Awaiting CI rerun for confirmation.

## Superseding live integration status — first migration slice

The earlier source-audit notes above describe the pre-integration baseline. The generic on-hit status segment has since been connected to the shared trigger contract:

- Browser applyAbility() calls KinoshitaBattleCore.dispatchOnHitStatus(...).
- KWL spectator server hit(...) calls BattleCore.dispatchOnHitStatus(...).
- dispatchOnHitStatus uses resolveAbilityTriggers and dispatchAbilityEffects, then invokes the existing pure resolveOnHitEffects handler.
- Browser and KWL spectator battle-core.js are byte-for-byte identical at this integration point.
- applyCurseStatus remains before the shared status segment; the adapter passes curseChance: 0 to preserve the single existing curse roll.
- Status-field copy-back, status-mark rendering, knockback movement/animation and character-specific branches remain in their existing order.

This migrates only the generic on-hit status handler family. It does not mark all 130 characters migrated: per-character passives, ticks, form changes, multi-hit, summons, reflection, boss mechanics and external-module handlers still require individual audit and parity coverage.