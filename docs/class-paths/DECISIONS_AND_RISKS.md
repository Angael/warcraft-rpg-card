# Class Paths Decisions and Risks Log

Last updated: 2026-02-16

## Decisions
- 2026-02-16: Planning starts with docs-first process. Implementation is deferred until plan approval.
- 2026-02-16: Parsing source of truth is `public/warcraft-rpg-9.2.0.txt` section `ŚCIEŻKI KLASOWE`; PDF is reference-only for disputes.
- 2026-02-16: Parser working range is from `ŚCIEŻKI KLASOWE` to the next `UMIEJĘTNOŚCI PODSTAWOWE` heading.
- 2026-02-16: Path decision records must be immutable history entries (audit-friendly), not editable form state.
- 2026-02-16: Choice IDs should include class and path context to prevent collisions between same-named paths/effects.
- 2026-02-16: Manual tracking via added ability is acceptable as fallback for unsupported effects, except non-temporary effects that change health amount/max health in a way not represented by the health bar.
- 2026-02-16: `R1` mitigation accepted by product owner: parser output will be reviewed manually across all specializations later; implementation priority is readable and easily modifiable extraction/mapping code.
- 2026-02-16: `R2` narrowed by product decision: permanent max-resource boosts are already requested product functionality, so they are not treated as a blocker risk category.

## Active risks
- R3: XP adds can produce multiple level-ups in one operation; unresolved choices may deadlock UX if queueing is weak.
- R4: Existing saves have no path decision history, requiring migration and fallback policies.
- R5: Naming divergence (`Łotr`/`Łotrzyk`, duplicate path names across classes) can break lookup keys if not normalized.

## Accepted / downgraded risks
- R1 (accepted with manual QA fallback): source extraction may reorder lines in some sections; will be verified manually specialization-by-specialization after extraction.
- R2 (downgraded): unsupported mechanics remain, but permanent max-resource boosts are considered in-scope planned functionality and not a blocker by themselves.

## Compatibility gaps to track
- Missing explicit support for multi-pool resources and pool conversions.
- Missing explicit support for conditional, temporary, and combat-state-dependent modifiers.
- Missing explicit support for alternative PU pools scoped to specific books/paths.
- Missing explicit support for scripted cooldown/trigger effects and action-economy mutations.

## Manual-tracking suitability review (2026-02-16)
- Active risks fully manageable by "add ability + user tracks it": 0 of 3.
- Active risks partially manageable by "add ability + user tracks it": 0 of 3.
- Active risks not manageable by that fallback: 3 of 3 (`R3`, `R4`, `R5`).
- Constraint applied: permanent/non-temporary max health or fixed health amount changes should not rely only on manual ability notes, because UI bars would be inconsistent.

## Verification checklist template (fill per implemented batch)
- Change batch:
- Files touched:
- Parser/data impact:
- Migration impact:
- UI impact:
- Unresolved issues:
- Next actions:
