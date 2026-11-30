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
