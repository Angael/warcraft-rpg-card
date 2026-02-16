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
- 2026-02-16: Implemented first runtime slice with structured path decisions and resolution flow; current structured data coverage is intentionally limited to `Wojownik -> Gladiator` until parser batch is delivered.
- 2026-02-16: Added strict unit test gate ensuring every class path from `WOW_SPECIALIZATIONS_BY_CLASS` has a definition in `CLASS_PATH_DEFINITIONS`; current red test state is expected until full dataset is added.
- 2026-02-16: Resource UX aligned with product direction: manual energy-name editing removed; max bonus modifiers for Health/Energy/Stamina are now editable from resource cards and visible in-place.

## Active risks
- R3: XP adds can produce multiple level-ups in one operation; unresolved choices may deadlock UX if queueing is weak.
- R4: Existing saves have no path decision history, requiring migration and fallback policies.
- R5: Naming divergence (`Łotr`/`Łotrzyk`, duplicate path names across classes) can break lookup keys if not normalized.
- R6: Structured path data is currently partial (seed coverage), so most paths still rely on future parser/data expansion.

## Accepted / downgraded risks
- R1 (accepted with manual QA fallback): source extraction may reorder lines in some sections; will be verified manually specialization-by-specialization after extraction.
- R2 (downgraded): unsupported mechanics remain, but permanent max-resource boosts are considered in-scope planned functionality and not a blocker by themselves.

## Compatibility gaps to track
- Missing explicit support for multi-pool resources and pool conversions.
- Missing explicit support for conditional, temporary, and combat-state-dependent modifiers.
- Missing explicit support for alternative PU pools scoped to specific books/paths.
- Missing explicit support for scripted cooldown/trigger effects and action-economy mutations.

## Manual-tracking suitability review (2026-02-16)
- Active risks fully manageable by "add ability + user tracks it": 0 of 4.
- Active risks partially manageable by "add ability + user tracks it": 0 of 4.
- Active risks not manageable by that fallback: 4 of 4 (`R3`, `R4`, `R5`, `R6`).
- Constraint applied: permanent/non-temporary max health or fixed health amount changes should not rely only on manual ability notes, because UI bars would be inconsistent.

## Verification checklist template (fill per implemented batch)
- Change batch: 2026-02-16 / Batch A / Runtime scaffolding
- Files touched: `src/types/character.ts`, `src/types/classProgression.ts`, `src/types/schemas/resources.ts`, `src/types/schemas/abilities.ts`, `src/store/characterStore.ts`, `src/lib/classPathDecisions.ts`, `src/data/paths/classPathData.ts`, `src/components/CharacterCreationWizard.tsx`, `src/components/ExperiencePanel.tsx`, `src/components/tabs/ClassTab.tsx`, `src/components/tabs/SkillsTab.tsx`, `src/App.tsx`, `src/components/AbilitiesTable.tsx`, `src/lib/grants.ts`
- Parser/data impact: Added structured path data model and initial seed dataset for Gladiator (manual seed, not parser-generated yet).
- Migration impact: Backward compatibility normalization added for missing progression fields and missing `ability.pathBadge`; explicit save-version migration still pending.
- UI impact: Added `Klasa` tab, moved Talenty there, added level-up decision modal, expanded wizard path step with level 1 choices where data exists, and added path badge rendering in abilities.
- Unresolved issues: Full path dataset extraction, save-version bump/migration, naming normalization mapping, targeted tests.
- Next actions: Implement parser pipeline and expand structured path definitions for all classes/paths.
- Test note for LLM workflows: always run `pnpm test` after editing `src/data/paths/classPathData.ts` or `src/lib/wowReferenceData.ts`.
