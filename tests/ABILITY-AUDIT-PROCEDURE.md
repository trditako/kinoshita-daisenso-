# Ability audit procedure

## Coverage status policy
- `未監査`: not yet examined.
- `定義確認`: ability configuration and intended behavior located.
- `実装追跡`: runtime path located; trigger/target/effect flow traced.
- `自動テスト済み`: automated test executes the relevant runtime path and asserts the resulting state.
- `実機確認済み`: battle/browser behavior observed in a reproducible scenario.
- `合格`: all required evidence for the ability type is present. Do not use this label based on a test filename or description alone.

## Per-ability checklist
For every character ability, record its exact ability key(s), description, and applicable checks:
1. Trigger: attack, hit received, death, timer, spawn, formation, stage condition, etc.
2. Preconditions: target in range, correct trait/attribute, character alive/active, required form/row.
3. Target selection: ally/enemy, single/area, valid targets, excludes removed units.
4. Chance: configured probability and deterministic test of success/failure boundary.
5. Effect: state/damage/heal/status/buff/spawn changes are asserted, not just source text.
6. Duration and expiration: time advance and cleanup.
7. Cooldown: initial state, activation, blocked repeat, reset/expiration.
8. Immunity and resistance: affected and immune targets.
9. Lifecycle: death, respawn, transformation, stage transition, removal cleanup.
10. Display consistency: UI description and actual configured values agree.

## Ability families to audit
- Direct damage / multi-hit / range / target selection
- Waves, surges, piercing, area, knockback and hitback
- Status effects: stop, slow, curse, attack down, seal, warp, freeze, poison and other runtime-supported statuses
- Attribute/trait restrictions and mixed attributes
- Damage reduction, shields, barriers, immunity, resistance and damage caps
- Healing, revival, HP growth and conditional survival
- Formation and aura buffs/debuffs
- Timed, periodic, on-hit, on-death and spawn effects
- Transformations, forms, summoned units and stage-specific logic
- Special event/boss mechanics

## Evidence rules
- Prefer tests against extracted real runtime functions or the battle runtime with controlled fixtures.
- A source regex assertion alone is not behavioral proof.
- Each test should include a success case and a negative case (wrong target/condition, immune target, cooldown, or chance miss) where applicable.
- Do not alter stats or ability tuning during this audit.
- Do not mark an ability verified until its evidence is linked to its character ID and exact ability key.
