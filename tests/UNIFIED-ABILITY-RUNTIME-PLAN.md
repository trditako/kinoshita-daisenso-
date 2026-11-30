# Unified Ability Runtime — all-character migration

## Required end state
All 130 roster IDs use one shared activation contract and common effect-dispatch interface. Character effects remain character-specific handlers where needed. No ability may be silently dropped or represented by a text-only placeholder.

## Shared activation contract
- Event key, stable ability key, target/actor trait filters, chance, cooldown, once-per-battle.
- Deterministic random callback for test/replay.
- Dead/sealed actors blocked.
- Invalid definitions reported by validator.
- Dispatcher reports handler exceptions and missing handlers explicitly.

## 130-character tracker
See `UNIFIED-CHARACTER-MIGRATION-CATALOG.json`. It is generated from the roster metadata and intentionally marks every character as `legacy-not-migrated` until its live ability definition is reviewed, wired, and parity-tested. The roster metadata alone is not evidence of behavior.

## Migration sequence (all characters)
1. Extract each character's live ability definition and runtime call sites; resolve ID/name alignment.
2. Map each ability to an explicit event and stable key. Mark passive, form-change, aura, formation, summon, boss and other special handlers.
3. Wire the common activation resolver; route successful activations through the effect dispatcher to the preserved handler.
4. Add parity tests: guaranteed/chance boundaries, trait matching, immunity, seal/death, cooldown, duration/expiry, one-time use, multi-hit, form transitions, and target edge cases.
5. Run all existing Node suites plus new migration tests. Browser smoke test entrypoint load, buttons, stages, formation, battle, refresh/persistence.
6. Mark a character migrated only when steps 1–5 pass. No bulk rewrite or merge before all roster rows are completed and integration is green.

## Current status
- Shared resolver, definition validator and effect dispatcher are additive to battle-core.
- Tests authored for trigger and dispatch contracts, but not executed in this environment.
- Catalog contains 130 roster rows; all are pending source-level review and live-runtime migration.
- No character has yet been marked migrated.
- No live battle code is wired to this new interface; no gameplay behavior has changed.
- Draft PR; do not merge yet.
