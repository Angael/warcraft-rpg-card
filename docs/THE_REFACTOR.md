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

- `src/store/characterStore.ts` 868 LOC
  - still mixes domain ops, save-status UI, Firestore sync, and some quest/grant logic
  - better than before, but still the biggest mutation hub
- `src/components/CharacterCreationWizard.tsx` 342 LOC
  - now mostly wizard state + derived data + submit flow
  - step UI moved to `src/components/creation/WizardStepContent.tsx`
  - import/cloud flow moved to `src/components/creation/WizardImportPanel.tsx`
- `src/components/creation/WizardStepContent.tsx` 630 LOC
  - still the main wizard UI hotspot
  - summary and step header are now split out
- `src/components/AbilitiesTable.tsx` 162 LOC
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
- `data/classPaths.ts` and `data/paths/classPathData.ts` still split one concept across two discovery points
- `src/domain/character/mutations.ts` is useful but needs discipline so it does not become the next mega-file
- `CharacterCreationWizard.tsx` is now the biggest UI navigation cost

## Tailwind residue status

- Tailwind runtime/config is gone
- stale residue was still present in docs/config and was cleaned further:
  - removed `components.json`
  - updated `CLAUDE.md`
  - removed stale `TODO_CLASS_STARTING_DATA.md` references from `docs/MVP.md`
- remaining style system is Mantine + CSS Modules

## Data directory

- still mostly data-shaped
- helper/index logic exists, but the directory is mostly catalogs rather than runtime behavior
- starting race/class grants are now `skillKey`-based, not display-name-based

## Refactor stages completed

- character load/save/import/export compatibility moved behind `src/domain/character/persistence.ts`
- repeated pure character writes moved into `src/domain/character/mutations.ts`
- ability editor transforms moved into `src/domain/abilities/editor.ts`
- wizard creation helpers and creation assembly moved into `src/domain/character/creation.ts`
- dead files and stale Tailwind/PostCSS residue removed
- small flat Zustand stores reverted from Immer back to plain Zustand
- main `characterStore.ts` standardized on Zustand `persist`
- `AbilitiesTable.tsx` book browser split into `src/components/abilities/AbilityBookBrowser.tsx`
- `AbilitiesTable.tsx` cut down further by moving modal/form/empty-state UI into focused ability components
- `toggleAlchemyQuestCompletion` rewritten with Immer for clearer nested state changes
- wizard import/cloud header, cloud list, and import confirmation flow moved to `src/components/creation/WizardImportPanel.tsx`
- wizard step UI, previews, and step navigation moved to `src/components/creation/WizardStepContent.tsx`
- wizard summary step moved to `src/components/creation/WizardSummaryStep.tsx`
- wizard step header/dots moved to `src/components/creation/WizardStepHeader.tsx`

## Recommended next focus

- keep shrinking `CharacterCreationWizard.tsx`
  - best targets: cloud/import block and step rendering blocks
- keep `characterStore.ts` from re-accumulating one-off orchestration logic
- avoid adding more generic abstraction layers unless they remove a real duplicated invariant
