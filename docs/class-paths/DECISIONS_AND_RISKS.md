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

## Active risks
- R1: Path dataset coverage is still partial; strict coverage test is red until all paths are defined.
- R2: Editable/deletable decisions can desync state unless rollback is replay-based (recompute model).
- R3: Level decrease rollback can miss linked effects (abilities/resources/stats) if not centralized in one applier.
- R4: Selector-based effects (`wybrana Cecha`) can be incorrectly persisted if payload schema is underspecified.
- R5: Naming divergence (`Łotr` vs `Łotrzyk`, duplicate names) can break path lookup and test parity.
- R6: Migration risk for existing saves after decision payload shape changes (selected parameters, mixed effects).

## Accepted / downgraded risks
- A1: Source text ordering issues are accepted with manual specialization-by-specialization QA after extraction.
- A2: Manual-only path effects are acceptable when no reliable auto-model exists, but must be explicitly labeled.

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
