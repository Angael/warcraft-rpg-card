# Class Paths — Remaining Work

Last updated: 2026-02-20

## Data coverage

- 3 of 86 paths have full decision definitions: Gladiator, Truciciel, Druid Kła.
- 83 paths still need decisions extracted from `public/warcraft-rpg-9.2.0.txt`.
- See `docs/TODO_PATH_DECISIONS.md` for audit of the 3 implemented paths.

### Pending data tasks

- [ ] Expand `CLASS_PATH_DEFINITIONS` to all classes and paths (source: `ŚCIEŻKI KLASOWE` section).
- [ ] Resolve naming normalization (`Łotr`/`Łotrzyk`, duplicate names).
- [ ] Keep `pnpm test` green after each added path batch.

## Decision model — open items

- [ ] Support mixed effects in one option: `Zdolność` + stat bonus, `Zdolność` + resource max changes.
- [ ] Full replay/recompute model for deterministic rollback (currently mutation-based).
- [ ] Save migration/version bump for decision payload shape changes.
- [ ] Verify import/export compatibility for ability badge + decision payloads.

## Active risks

- R1: Path dataset coverage is still partial; strict coverage test is red until all paths are defined.
- R2: Editable/deletable decisions can desync in edge migrations; current rollback is mutation-based (not full replay).
- R3: Level decrease rollback depends on correctly populated `appliedEffects` payload.
- R5: Naming divergence (`Łotr` vs `Łotrzyk`) can break path lookup and test parity.

## Architecture notes

- Source of truth: `public/warcraft-rpg-9.2.0.txt` (`ŚCIEŻKI KLASOWE` section).
- Path definitions: `src/data/paths/classPathData.ts`.
- Decision types: `src/types/classProgression.ts`.
- Apply/replace/rollback engine: `src/lib/classPathDecisions.ts`.
- Path abilities: `src/data/abilities/paths/<class>/<path>.ts`.
- Tests: `src/lib/classPathDecisions.test.ts`.


## Monsters and follower cards
There is this section: 'ISTOTY PRZYWOŁANE' in the pdf.
Some abilities reference some monster card. Example is ability "Sadzonki" which summons 3 "SADZONKA".
This Sadzonka has complete stats card in the pdf, but not in this app.
There are many more such cards, awaiting implementation. This is not a blocker for path decisions, but it is a missing piece of data that would be nice to have for completeness.