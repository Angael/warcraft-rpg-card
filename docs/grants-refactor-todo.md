# Grants Refactor Action TODO

Source plan: `docs/grants-refactor-plan.md`

Use this as the execution checklist during implementation.

## Phase 0: Safety Net

- [ ] Add snapshot fixture(s) for representative characters (race/origin/class/path/talent overlaps).
- [ ] Add a temporary debug helper to compare old vs new effective stats during migration branch work.
- [ ] Add baseline tests for current known behavior (before heavy rewrites).

## Phase 1: Shared Types

- [x] Create `src/types/grants/unified.ts`.
- [x] Define `GrantSourceKind` and `GrantSourceRef`.
- [ ] Define unified grant entries:
  - [x] `StatGrant` (as `statBonuses`)
  - [x] `SkillRankGrant`
  - [x] `SkillChanceGrant`
  - [x] `ResourceMaxGrant`
  - [x] `ArmorGrant`
  - [x] `AbilityGrant`
- [x] Define `UnifiedGrantBundle`.
- [x] Define `GrantLedger` types (`OwnedValue`, `AbilityOwnership`, full ledger shape).

## Phase 2: Engine

- [x] Create `src/lib/grants/engine.ts`.
- [x] Implement `applyGrantBundle(ledger, bundle)`.
- [x] Implement `rollbackSource(ledger, sourceId)`.
- [x] Implement `recomputeFromBaseAndLedger(baseCharacter, ledger)`.
- [x] Ensure deterministic results independent of apply order.
- [x] Add unit tests for engine primitives.

## Phase 3: Character Model Changes (Breaking)

- [x] Add `grantLedger` to `Character`.
- [x] Add minimal decision state model (IDs + selected option IDs/params only).
- [x] Remove `character.talents` from model and store APIs.
- [x] Remove denormalized history labels from persisted model.
- [x] Remove `appliedEffects` snapshots from persisted decision history.

## Phase 4: Data Source Conversion

- [x] Convert race start grants to `UnifiedGrantBundle`.
- [x] Convert origin start grants to `UnifiedGrantBundle`.
- [x] Convert class start grants to `UnifiedGrantBundle`.
- [x] Convert class path option grants to `UnifiedGrantBundle`.
- [x] Convert class talent option grants to `UnifiedGrantBundle`.
- [x] Replace name-based skill grants with key-based skill grants.

## Phase 5: Flow Integration

- [x] Character creation uses unified grant engine only.
- [x] Path decision apply/replace/rollback uses source IDs + ledger only.
- [x] Talent decision apply/replace/rollback uses source IDs + ledger only.
- [x] Remove old grant engines:
  - [x] `src/lib/grants.ts`
  - [x] duplicated logic in `classPathDecisions.ts`
  - [x] duplicated logic in `talentDecisions.ts`

## Phase 6: Abilities Ownership

- [x] Replace single-source `grantedBy` behavior with multi-source ownership (via source arrays).
- [x] Ensure overlapping grants for same ability are preserved on rollback.
- [x] Add `bought: boolean` to ability state and enforce rollback rule:
  - [x] remove ability only when no `grantedBySourceIds` remain and `bought === false`
  - [x] keep ability when `bought === true`, even if all grants are rolled back

## Phase 7: PU Canonical Computation

- [x] Make computed PU the canonical value.
- [x] Keep manual PU as temporary comparison input/display. *(Dropped intentionally: replaced by computed-only PU per latest requirement.)*
- [x] Compute PU from:
  - [x] characteristic development
  - [x] battle/basic/advanced skill ranks
  - [x] ability costs (catalog/custom)
  - [x] ability ownership rule (`grantedBySourceIds.length > 0` => effective ability cost `0`)
- [x] Add PU mismatch indicator in UI (manual vs computed). *(Not applicable after removing manual spent-PU input.)*
- [x] Add tests for purchased-then-free-granted ability refund.

## Phase 8: Persistence Cleanup

- [x] Update export/save to write only canonical fields.
- [x] Remove label duplication in decision records (`className`, `pathName`, `prompt`, option titles).
- [x] Remove legacy/unused talent arrays and dead fields.
- [x] Ensure load path assumes new schema only (no migration path, per requirement).

## Phase 9: UI + Derived Data

- [x] Update UI rendering to derive labels from IDs/catalogs at runtime.
- [x] Update path/talent resolved cards to use derived labels.
- [x] Ensure no UI depends on removed denormalized persisted labels.

## Phase 10: Invariant Tests (Must Pass)

- [x] Overlapping stat grants survive single-source rollback.
- [x] Overlapping ability grants survive single-source rollback.
- [x] Skill chance overlaps subtract correctly on rollback.
- [x] School unlock + circle overlaps keep max/union correctly.
- [x] Apply order does not affect final effective state.
- [x] Replace decision recalculates only impacted source ownership.
- [x] PU computation reflects free/refund semantics.

## Phase 11: Final Cleanup

- [x] Remove dead store actions and unused types.
- [x] Remove now-obsolete tests tied to old grant model.
- [x] Run `pnpm lint:fix`.
- [ ] Run `pnpm test`. *(Blocked by known pre-existing class path coverage failure in `src/data/paths/classPathData.test.ts`.)*
- [x] Final manual verification on at least 2 complex characters.

## Manual Verification Notes

- [x] Character A (Wojownik/Gladiator): verified path decision apply -> replace -> rollback with overlapping stat/skill/ability grants and ledger ownership updates.
- [x] Character B (Łotr talents): verified talent decision apply -> replace -> rollback for skill chance overlaps, school unlock circles, PU-related bonuses and refund behavior.
