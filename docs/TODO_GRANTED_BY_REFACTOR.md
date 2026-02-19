# Replace `granted` + `source` with `grantedBy`

## Problem

Currently abilities have two separate fields for grant tracking:
- `granted: boolean` — marks ability as free (puCost resolved to 0)
- `source: string` — display label like `"Truciciel"`, `"race"`, `"origin"`, `"class"`

Issues:
1. `source` conflicts with `deriveAbilitySource()` which already derives grouping from the ability ID. Stored `source` was overriding derived labels, causing bugs (e.g. school abilities grouped under "Truciciel" instead of "Prawa Mikstur").
2. `source` strings are inconsistent — path decisions write `"Truciciel"`, wizard writes `"race"`, `"origin"`, `"class"`.
3. Two fields solve one problem (knowing where an ability came from) and one flag (`granted`) is redundant if we know who gave it.

## Proposed change

Replace both fields with:

```ts
grantedBy?: {
  kind: "race" | "origin" | "class" | "pathDecision";
  id: string;
}
```

- `grantedBy !== undefined` → ability is free (puCost = 0)
- `grantedBy.kind` + `grantedBy.id` → who gave it (for rollback, filtering, debugging)
- Grouping always from `deriveAbilitySource(abilityId)` — never from grant metadata

## Files to change

### 1. Schema: `src/types/schemas/abilities.ts`

```ts
// Remove:
source: "string?",
granted: "boolean?",

// Add:
grantedBy: type({
  kind: "'race' | 'origin' | 'class' | 'pathDecision'",
  id: "string",
}).optional(),
```

### 2. Catalog: `src/lib/abilityCatalog.ts`

In `resolveAbility()`:

```ts
// Before:
puCost: ability.granted === true ? 0 : normalizeNonNegative(ability.puCost ?? catalogEntry?.puCost ?? 0),
source: derived?.label ?? "",

// After:
puCost: ability.grantedBy !== undefined ? 0 : normalizeNonNegative(ability.puCost ?? catalogEntry?.puCost ?? 0),
source: derived?.label ?? "",
```

No change to `source` resolution — already fixed to use `derived?.label`.

### 3. Path decisions: `src/lib/classPathDecisions.ts`

Lines 204-213 — replace `granted: true` + `source: pathName`:

```ts
// Before:
abilities.push({
  abilityId: resolvedAbility.abilityId,
  granted: true,
  source: pathName,
});

// After:
abilities.push({
  abilityId: resolvedAbility.abilityId,
  grantedBy: { kind: "pathDecision", id: `${classId}_${pathId}_${decision.level}` },
});
```

Same for line 206 (existing ability update):

```ts
// Before:
source: existing.source || pathName,

// After (no-op if already granted):
grantedBy: existing.grantedBy ?? { kind: "pathDecision", id: `${classId}_${pathId}_${decision.level}` },
```

Lines 518-519, 541-542 — rollback matching keys. Replace `source` in key generation:

```ts
// Before:
`id:${entry.abilityId}::${normalize(entry.source)}`
`name:${normalize(entry.name)}::${normalize(entry.source)}`

// After:
`id:${entry.abilityId}`
`name:${normalize(entry.name)}`
```

Since abilities with `abilityId` should be unique by ID alone.

### 4. Grants: `src/lib/grants.ts`

Line 73 — replace `granted: true` + `source: undefined`:

```ts
// Before:
granted: true,
source: undefined,

// After:
grantedBy: { kind: grantKind, id: grantId },
```

`applyGrants()` needs `grantKind` and `grantId` parameters:

```ts
// Before:
export const applyGrants = (char: Character, manifest: GrantManifest): Character

// After:
export const applyGrants = (
  char: Character,
  manifest: GrantManifest,
  grantSource: { kind: "race" | "origin" | "class"; id: string },
): Character
```

### 5. Wizard: `src/components/CharacterCreationWizard.tsx`

Lines 479, 501, 554 — replace `source: "race"` etc:

```ts
// Before:
source: "race",

// After:
grantedBy: { kind: "race", id: raceId },

// Before:
source: "origin",

// After:
grantedBy: { kind: "origin", id: originId },

// Before:
source: "class",

// After:
grantedBy: { kind: "class", id: classId },
```

### 6. Store migration: `src/store/characterStore.ts`

In `normalizeAbilityEntry()` (line 212):

```ts
// Before:
source: normalizeOptionalString(ability.source ?? (ability as { pathBadge?: unknown }).pathBadge),

// After:
grantedBy: ability.grantedBy ?? (
  ability.granted === true
    ? { kind: "class" as const, id: "migrated" }
    : undefined
),
```

In `pathDecisionHistory` migration (line 145):

```ts
// Before:
source: entry.source ?? (entry as { pathBadge?: string }).pathBadge ?? "",

// After:
// Drop source entirely from appliedEffects.grantedAbilities — only abilityId + name needed for rollback matching
```

### 7. AbilitiesTable: `src/components/AbilitiesTable.tsx`

- Remove all references to `ability.source` for stored abilities.
- Source filter dropdown should use `resolvedAbility.source` (from `deriveAbilitySource`), which is already the case after the bug fix.
- Remove `sourceLabel` from `AbilityBookCandidate` — derive from catalog instead.
- Lines 606, 617, 667: remove `source: ""` from draft abilities.

### 8. ResolvedAbility type

Keep `source: string` and `sourceCategory: SourceCategory` on `ResolvedAbility` — these are derived display-only fields from `deriveAbilitySource()`, not persisted.

## Migration strategy

- Old `granted: true` → convert to `grantedBy: { kind: "class", id: "migrated" }` (safe default — still marks as free).
- Old `source: "race"` + `granted: true` → `grantedBy: { kind: "race", id: "migrated" }`.
- Old abilities without `granted` → `grantedBy: undefined` (no change in behavior).
- The `"migrated"` id is imprecise but harmless — only affects debugging, not display or rollback.

## Verification

1. `pnpm lint:fix` — no type/lint errors
2. `pnpm test` — all tests pass
3. Abilities tab: school abilities from path decisions group under school name, not path name
4. Abilities tab: race/origin abilities still group correctly
5. Path decision delete: abilities with matching `grantedBy` are removed
6. Export/import: `grantedBy` survives round-trip
