# Class Paths Decisions and Risks Log

Last updated: 2026-02-16

## Decisions
- 2026-02-16: Source of truth remains `public/warcraft-rpg-9.2.0.txt` (`ŚCIEŻKI KLASOWE` section).
- 2026-02-16: Product direction changed:
- 2026-02-16: Level-up should only notify about unresolved path decisions (no forced modal).
- 2026-02-16: Decisions are made in `Klasa` tab (`Decyzje ścieżki`) via decision slots.
- 2026-02-16: Decisions must be editable and deletable.
- 2026-02-16: Level decrease must undo out-of-range decisions and auto-applied effects.
- 2026-02-16: Decision options must support combined effects (ability + stat + resource +/-).
- 2026-02-16: Selector-based effects (e.g. `+5 wybranej Cechy`) require explicit input controls.
- 2026-02-16: Ability-like effects from decisions should be visible in `Zdolności` with class-path badge and marked as `Zdolność` in decision UI.
- 2026-02-16: Permanent max HP/Energy/Kondycja changes must be reflected in actual resource maxima, not note-only.
- 2026-02-16: UI interlude accepted: class header in `Klasa` should display `${class} - ${path}`.
- 2026-02-16: XP panel flow now only notifies about unresolved decisions and links user to `Klasa`.
- 2026-02-16: `Klasa` tab is now decision workspace with create/edit/delete semantics.
- 2026-02-16: Character creation no longer locks level 1 path choice in wizard; decision is queued to `Klasa`.

## Active risks
- R1: Path dataset coverage is still partial; strict coverage test is red until all paths are defined.
- R2: Editable/deletable decisions can still desync in edge migrations; current rollback is mutation-based (not full replay from base snapshot).
- R3: Level decrease rollback depends on correctly populated `appliedEffects` payload for all options.
- R4: Selector-based effects (`wybrana Cecha`) can be incorrectly persisted if payload schema is underspecified.
- R5: Naming divergence (`Łotr` vs `Łotrzyk`, duplicate names) can break path lookup and test parity.
- R6: Migration risk for existing saves after decision payload shape changes (selected parameters, mixed effects).

## Accepted / downgraded risks
- A1: Source text ordering issues are accepted with manual specialization-by-specialization QA after extraction.
- A2: Manual-only path effects are acceptable when no reliable auto-model exists, but must be explicitly labeled.
- A3: Current rollback implementation is accepted short-term while full replay architecture remains in backlog (`M5`).

## Recent mitigation notes
- 2026-02-16: Mitigated previous forced-modal UX risk by moving all decisions to `Klasa`.
- 2026-02-16: Mitigated R3 partially by adding level-down pruning (`prunePathDecisionsAboveLevel`) in XP set flow.
- 2026-02-16: Mitigated R4 partially by adding explicit parameter selection UI in decision modal and storing selected parameter map.
- 2026-02-16: Added automated tests for apply/edit/delete/prune and selector payload handling (`src/lib/classPathDecisions.test.ts`).
- 2026-02-16: Mitigated rollback gap for skills by recording and reverting skill rank deltas per decision record.
- 2026-02-16: Mitigated specialization/manual mismatch by modeling `Specjalizacja:*` as ability grants with automatic add/remove.

## LLM test note
- Always run `pnpm test` after changing:
- `src/data/paths/classPathData.ts`
- `src/lib/wowReferenceData.ts`
- decision application/rollback logic (`src/lib/classPathDecisions.ts`)

## Verification checklist template (fill per batch)
- Change batch:
- Files touched:
- Parser/data impact:
- Migration impact:
- UI impact:
- Rollback impact:
- Unresolved issues:
- Next actions:
