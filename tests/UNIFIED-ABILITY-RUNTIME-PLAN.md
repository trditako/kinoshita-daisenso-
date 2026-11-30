# Unified Ability Runtime — staged refactor

## Safety rule
Do not replace or migrate character-specific combat effects in one bulk edit. Existing live runtime remains the source of behavior until each ability family has parity tests and browser verification.

## Stage 1: activation contract (additive)
- Every trigger uses a stable event key, ability ID, target/actor trait filters, chance, cooldown, and once-per-battle state.
- Activation decision is deterministic when a seeded/random callback is supplied.
- A dead or sealed actor cannot activate; cooldown and one-time state are returned, not mutated globally.
- The new resolver is an additive API and is **not yet wired into character combat**.

## Stage 2: catalog + validation
- Build a canonical catalog from the live character definitions (not the spectator mirror).
- Validate duplicate IDs, missing event keys, chance bounds, negative cooldowns/durations, malformed trait filters, and missing effect handlers.
- Keep custom/legacy abilities explicitly tagged and report them; never silently treat descriptions as executable effects.

## Stage 3: family migration
Migrate one family at a time (basic traits/statuses, multi-hit/range bands, formation buffs, custom boss/UR abilities). Each migration requires old/new parity tests, deterministic chance-boundary tests, immunity tests, expiry/cooldown tests, and negative-path tests. Character-specific mechanics can remain specialized handlers, but activation and state lifecycle must follow the common contract.

## Stage 4: integration guard
- Verify feature-module loading in the normal entrypoint and exporter.
- Run Node regression suites and browser smoke tests: load game, stage selection, buttons, deploy, attack, status, pause/resume, refresh/progress persistence.
- Merge only if all checks pass. If any check fails, revert the isolated migration rather than touching unrelated systems.

## Status
Stage 1 source addition only. Tests have been authored but not executed in this environment. No character behavior has been migrated or changed.
