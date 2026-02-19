# Replace `granted` + `source` with `grantedBy`

**Status: DONE** (2026-02-20)

## Summary

Replaced `granted: boolean` + `source: string` on abilities with a single `grantedBy?: { kind, id }` field.

- `grantedBy !== undefined` → ability is free (puCost = 0)
- `grantedBy.kind` + `grantedBy.id` → who gave it (for rollback, filtering, debugging)
- Grouping always from `deriveAbilitySource(abilityId)` — never from grant metadata
- `ResolvedAbility.source` and `.sourceCategory` remain as derived display-only fields

## Changes made

| Step | File | Status |
|---|---|---|
| 1. Schema | `src/types/schemas/abilities.ts` | Done — added `grantedBySchema`, removed `granted` + `source` |
| 2. Catalog | `src/lib/abilityCatalog.ts` | Done — `grantedBy !== undefined` for free PU, `derived?.label` for source |
| 3. Path decisions | `src/lib/classPathDecisions.ts` | Done — `grantedBy: { kind: "pathDecision", id }`, simplified rollback keys |
| 4. Grants | `src/lib/grants.ts` | Done — accepts `grantSource?: GrantedBy` parameter |
| 5. Wizard | `src/components/CharacterCreationWizard.tsx` | Done — passes `{ kind, id }` per manifest |
| 6. Store migration | `src/store/characterStore.ts` | Done — `migrateGrantedBy()` handles old `granted`+`source` fields |
| 7. AbilitiesTable | `src/components/AbilitiesTable.tsx` | Done — removed `source` from draft/stored, preserved `grantedBy` on edit |
| 8. Types | `src/types/classProgression.ts` | Done — removed `source` from `grantedAbilities` in appliedEffects |
| 9. Tests | `src/lib/classPathDecisions.test.ts` | Done — updated assertion to use `grantedBy?.kind` |

## Verification

- `pnpm lint:fix` — clean
- `pnpm test` — 37/38 pass (1 pre-existing coverage gate failure for missing path definitions)
