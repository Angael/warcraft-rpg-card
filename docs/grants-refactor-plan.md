# Grants Refactor Plan (Bullet-Proof Overlap + Automatic PU)

> Status (2026-02-22): Implemented in core flow. This document is kept as historical design context; some "Current State Audit" notes describe pre-refactor state.

## Goal

Make all grant application and rollback deterministic and overlap-safe across:

- race start grants
- origin start grants
- class start grants
- class path decisions
- class talent decisions

and make PU spending fully computed from state, including automatic refunds when a bought ability is later granted by source.

Breaking changes are preferred. Do not keep legacy/migration compatibility.

---

## Current State Audit

## 1) Multiple grant systems with incompatible shapes

Current code has separate models and engines:

- `src/lib/grants.ts` + `src/types/grants.ts` (used by character creation)
- `src/lib/classPathDecisions.ts` + `src/types/classProgression.ts`
- `src/lib/talentDecisions.ts` + `src/types/talentProgression.ts`

These duplicate logic for:

- stat bonus apply
- skill rank apply
- ability grant
- resources/points bonuses
- rollback bookkeeping

The same domain concept is represented differently in each path.

## 2) `grantedBy` supports only one source

`Ability.grantedBy` is a single object (`kind`, `id`) in `src/types/schemas/abilities.ts`.

This is insufficient for overlap:

- same ability granted by race + path + talent
- purchased ability later granted for free

Single-source ownership cannot represent stacked grant provenance.

## 3) Rollback is partially overlap-safe, partially unsafe

### Safe-ish examples

- school unlocks are guarded by checking other history entries before removal (`classPathDecisions.ts`, `talentDecisions.ts`).

### Unsafe examples

- Path rollback removes abilities by ID/name in `record.appliedEffects.grantedAbilities`, without source ownership guard (`src/lib/classPathDecisions.ts`, rollback filter).
- If an ability existed before path grant (race/manual), path rollback can remove it.

## 4) Skill/stat grants are stored as net deltas, not per-source ownership

Rollback works by subtracting remembered deltas. This is fragile when:

- grant sources overlap
- order of apply/rollback changes
- grant semantics evolve

No canonical ledger of "who granted what".

## 5) Talent/Path history stores denormalized labels

History records include labels/prompts/titles in addition to IDs:

- `className`, `pathName`, `prompt`, option titles, etc.

This is redundant and can drift from source data.

## 6) Legacy `character.talents` field is orphaned

Current talent flow uses `talentDecisionHistory` + `pendingTalentDecisions` (`src/components/TalentsTable.tsx`), while `character.talents` is still writable in store (`addTalent/updateTalent/removeTalent`) and can duplicate/stale.

## 7) PU tracking is manual-first

`experience.spentPU` and `spentBasicPU` are user-entered.
Computed PU was recently added, but still not canonical and not grant-ledger-driven.

---

## Problems to Solve

1. Overlap-safe grant ownership for every granted effect.
2. Deterministic rollback that only removes effects owned by rolled-back source.
3. One shared grant schema for all sources.
4. Automatic PU with free/refund semantics.
5. Removal of duplicated/legacy fields and engines.

---

## Proposed Architecture

## A) One canonical grant model

Use a single schema for all grant producers (race/origin/class/path/talent/future).

```ts
type GrantSourceKind =
  | "race"
  | "origin"
  | "class"
  | "path_decision"
  | "talent_decision";

interface GrantSourceRef {
  kind: GrantSourceKind;
  id: string; // stable ID, e.g. "race:ludzie", "path:wojownik_gladiator::7"
}

type GrantOp = "add" | "set_max"; // explicit intent

interface StatGrant {
  statId: Characteristic;
  op: GrantOp;
  value: number;
}

interface SkillRankGrant {
  skillKey: string;
  op: GrantOp; // add rank or set floor/rank
  value: number;
}

interface SkillChanceGrant {
  skillKey: string;
  op: "add";
  value: number;
}

interface ResourceMaxGrant {
  resource: "health" | "energy" | "stamina" | "preparationPoints" | "destinyPoints";
  op: GrantOp;
  value: number;
}

interface ArmorGrant {
  op: "add";
  value: number;
}

interface AbilityGrant {
  abilityId: string;
}

interface UnifiedGrantBundle {
  source: GrantSourceRef;
  stats?: StatGrant[];
  skillRanks?: SkillRankGrant[];
  skillChance?: SkillChanceGrant[];
  resourceMax?: ResourceMaxGrant[];
  armor?: ArmorGrant[];
  abilities?: AbilityGrant[];
}
```

Notes:

- Always ID-based references (no skill names in grants).
- `set_max`/`set` support is explicit for future cases.
- Same schema used by start grants, talents, paths.

## B) Ownership ledger per grantee

Represent overlap by keeping per-target grant ownership map.

```ts
interface OwnedValue {
  bySource: Record<string, number>; // sourceId -> contributed delta
}

interface AbilityOwnership {
  grantedBy: Record<string, true>; // sourceId set
}

interface GrantLedger {
  stats: Record<Characteristic, OwnedValue>;
  skillRanks: Record<string, OwnedValue>;
  skillChance: Record<string, OwnedValue>;
  resourceMax: Record<string, OwnedValue>;
  armor: OwnedValue;
  abilities: Record<string, AbilityOwnership>; // by abilityId
}
```

Core rule:

- Apply source: write only its own slice in ledger.
- Rollback source: remove only that source slice.
- Recompute effective character state from base + ledger every time.

This removes subtract-order bugs.

## C) Replace current "history with appliedEffects deltas"

Keep minimal decision history for UX and replay:

- decision ID
- selected option IDs
- selected parameters

Do not store duplicated labels/prompts in save.
Do not store applied delta snapshots in decision history.

## D) Standardize ability ownership + bought flag

Replace single `grantedBy` with source set + explicit bought flag:

```ts
interface AbilityState {
  abilityId: string;
  bought: boolean; // bought manually by player
  grantedBySourceIds: string[]; // any source currently granting this ability
}
```

Rollback behavior:

- remove rolled-back source ID from `grantedBySourceIds`
- if `grantedBySourceIds` becomes empty and `bought === false` -> remove ability
- if `bought === true` -> keep ability

---

## PU Model (Automatic)

## Canonical PU should be computed, not entered

Compute PU from:

- characteristic development costs
- skill rank costs by category
- ability costs resolved from catalog/custom

and apply ownership-aware rule:

- if ability has at least one grant source (`grantedBySourceIds.length > 0`) then its effective PU cost is `0`
- if ability is only bought (`bought === true`, no sources), PU cost is normal catalog/custom cost
- if bought ability later gets any grant source, computed PU drops automatically (refund effect)

Keep manual fields only as temporary compare/debug fields.

### Recommended formula implementation

1. Build effective state from base + ledger.
2. Compute PU spend from effective state and ability ownership (`bought` + `grantedBySourceIds`).
3. Optionally expose diff:
   - `manualSpentPU - computedSpentPU`
   - `manualSpentBasicPU - computedSpentBasicPU`

---

## Refactor Decisions

1. Remove `src/lib/grants.ts` and route creation through unified grant pipeline.
2. Remove duplicated grant structures in `classProgression`/`talentProgression`; reuse shared unified grants.
3. Replace skill grants by name with skill grants by key.
4. Remove legacy `character.talents`.
5. Remove denormalized labels from persisted decision history.
6. Persist one grant ledger + minimal decision selections.
7. Derive all computed fields at runtime from base + ledger:
   - max HP/energy/stamina
   - preparation/destiny values (and add explicit max if desired)
   - armor bonus from grants
   - skill chance bonuses
   - unlocked schools/circles
   - ability grant ownership state

---

## Data Model Changes (Breaking)

## Remove

- `character.talents`
- `pathDecisionHistory[].appliedEffects`
- `talentDecisionHistory[].appliedEffects`
- denormalized labels in decision history (`className`, `pathName`, `prompt`, titles)

## Add

- `character.grantLedger: GrantLedger`
- `character.decisionState` minimal records (IDs + selections only)
- optional `character.puManualOverrides` if keeping manual compare fields

---

## Implementation Plan

1. Create `src/types/grants/unified.ts` with canonical grant types.
2. Create `src/lib/grants/engine.ts`:
   - `applyGrantBundle`
   - `rollbackSource`
   - `recomputeFromBaseAndLedger`
3. Convert race/origin/class start data into unified bundles.
4. Convert path/talent option definitions to unified bundles.
5. Replace path/talent apply/rollback functions to use source IDs + engine only.
6. Replace ability source ownership to multi-source in ledger.
7. Replace PU calculator to use effective state + ability ownership rules.
8. Remove legacy fields and dead APIs (`addTalent/updateTalent/removeTalent`).
9. Update save/export schema accordingly (no migrations by requirement).
10. Add invariant tests.

---

## Required Tests (Must-Have)

1. Overlap stat grants:
   - race + path both grant STR
   - rollback path keeps race bonus.
2. Overlap ability grants:
   - race grants ability A
   - path also grants A
   - rollback path keeps A.
3. Purchased then free-granted ability:
   - ability costs PU initially
   - talent grants same ability free
   - computed PU decreases accordingly.
4. Skill chance overlap:
   - multiple sources add same skill bonus
   - rollback one source leaves others intact.
5. School unlock overlap and circle max merging.
6. Deterministic recomputation:
   - apply sources in different orders yields same final state.
7. Decision replace flow:
   - replace tier/path choice updates only owned grants.

---

## Additional Notes

- Current resources model has max fields only for HP/Energy/Stamina; preparation/destiny are scalar values. If you want "max change" semantics for those, add explicit `preparationPointsMax` and `destinyPointsMax` in schema.
- Keep source IDs stable and explicit (`kind:id`) to avoid accidental collisions.
- All grants should be pure data. UI labels should always be derived from IDs/catalogs at render time.
