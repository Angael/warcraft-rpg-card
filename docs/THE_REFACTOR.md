# THE_REFACTOR

Scope: repo review for LLM navigability, not product correctness.

## Questions to ask before touching code

1. Where are the entrypoints and invariants that must not break?
2. Which files are source-of-truth data vs runtime logic?
3. Which conventions are dominant, and which are legacy residue?
4. Which files are dead, duplicated, or half-migrated?

## Current shape

- top-level structure is good: `src/components`, `src/data`, `src/lib`, `src/store`, `src/types`
- app gate invariant remains simple: `character.isCreated === false` shows wizard, `true` shows normal tabs
- strongest navigation problem is still a few large mixed-responsibility files

## Current hotspots

- `src/store/characterStore.ts` 635 LOC
  - improved: cloud/local persistence orchestration moved out to `src/store/persistence/characterSync.ts`
  - improved: actions grouped by concern instead of one flat method wall
  - still the main mutation hub, but no longer owns storage transport details directly
- `src/components/CharacterCreationWizard.tsx` 342 LOC
  - now mostly wizard state + derived data + submit flow
  - step UI moved to `src/components/creation/WizardStepContent.tsx`
  - import/cloud flow moved to `src/components/creation/WizardImportPanel.tsx`
- `src/components/creation/WizardStepContent.tsx` 629 LOC
  - still the main wizard UI hotspot
  - summary and step header are now split out
- `src/components/AbilitiesTable.tsx` 160 LOC
  - main list/search shell only
  - modal/book flow moved out to:
    - `src/components/abilities/AbilityEditorModal.tsx`
    - `src/components/abilities/AbilityBookBrowser.tsx`
    - `src/components/abilities/AbilitiesToolbar.tsx`
    - `src/components/abilities/EmptyAbilitiesState.tsx`
- large data files are mostly acceptable if they stay data-shaped

## Dominant style

- React function components + TypeScript + Mantine
- Zustand for app state
- CSS Modules + Mantine props for styling
- explicit types, named constants, top-file helpers
- ID-first modeling is now the dominant direction

## Current deviations / risks

- `components/` is still partly feature-foldered and partly flat
- path metadata now lives in `src/data/paths/classPathCatalog.ts`
- character mutations are now split by concern under `src/domain/character/mutations/`
- `WizardStepContent.tsx` is now the biggest UI navigation cost

## Tailwind residue status

- Tailwind runtime/config is gone
- stale residue was still present in docs/config and was cleaned further:
  - removed `components.json`
  - removed `CLAUDE.md`
  - removed stale `TODO_CLASS_STARTING_DATA.md` references from `docs/MVP.md`
- remaining style system is Mantine + CSS Modules

## Data directory

- still mostly data-shaped
- runtime lookup/build helpers for class abilities, race abilities, class talents, class paths, and class starting data were moved to `src/lib/*`
- `src/data/*` now leans harder toward source catalogs, typed indexes, and light ID/index derivation only
- starting race/class grants are now `skillKey`-based, not display-name-based

## Refactor stages completed

- character load/save/import/export compatibility moved behind `src/domain/character/persistence.ts`
- repeated pure character writes now live under:
  - `src/domain/character/mutations/resources.ts`
  - `src/domain/character/mutations/equipment.ts`
  - `src/domain/character/mutations/alchemy.ts`
  - `src/domain/character/mutations/abilities.ts`
  - `src/domain/character/mutations.ts` is now only a barrel
- ability editor transforms moved into `src/domain/abilities/editor.ts`
- wizard creation helpers and creation assembly moved into `src/domain/character/creation.ts`
- dead files and stale Tailwind/PostCSS residue removed
- small flat Zustand stores reverted from Immer back to plain Zustand
- main `characterStore.ts` standardized on Zustand `persist`
- `AbilitiesTable.tsx` book browser split into `src/components/abilities/AbilityBookBrowser.tsx`
- `AbilitiesTable.tsx` cut down further by moving modal/form/empty-state UI into focused ability components
- `toggleAlchemyQuestCompletion` rewritten with Immer for clearer nested state changes
- `rollbackCharacterGrantSource` rewritten with Immer for clearer ledger rollback
- wizard import/cloud header, cloud list, and import confirmation flow moved to `src/components/creation/WizardImportPanel.tsx`
- wizard step UI, previews, and step navigation moved to `src/components/creation/WizardStepContent.tsx`
- wizard summary step moved to `src/components/creation/WizardSummaryStep.tsx`
- wizard step header/dots moved to `src/components/creation/WizardStepHeader.tsx`
- character save/load orchestration now lives in `src/store/persistence/characterSync.ts`
- `characterStore.ts` now groups actions by concern instead of one flat wall of methods
- dense store-only grant/alchemy helpers live in `src/store/characterStore.helpers.ts`
- old `src/data/classPaths.ts` compatibility file removed; canonical metadata path is now `src/data/paths/classPathCatalog.ts`
- runtime helper logic was moved out of `src/data/` into:
  - `src/lib/classAbilityBook.ts`
  - `src/lib/raceAbilityBook.ts`
  - `src/lib/classPathCatalog.ts`
  - `src/lib/classPathData.ts`
  - `src/lib/classTalentData.ts`
  - `src/lib/classStartingData.ts`

## Recommended next focus

- keep `characterStore.ts` from re-accumulating one-off orchestration logic
- keep `WizardStepContent.tsx` moving toward smaller step-group components if wizard work resumes
- avoid adding more generic abstraction layers unless they remove a real duplicated invariant
