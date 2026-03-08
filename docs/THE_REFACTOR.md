# THE_REFACTOR

Scope: repo review for LLM navigability, not product correctness.

## 4 extra questions to ask before start

1. Where are the real entrypoints and "do not break" invariants, so model does not refactor blind.
2. Which files are source-of-truth catalogs vs derived helpers vs runtime mutation centers.
3. Which conventions are dominant vs legacy residue, so edits follow majority style not minority artifact.
4. Which files are likely dead/duplicated/half-migrated, so model does not spend context budget on wrong thing.

## Live notes

- top shape good: `src/components`, `src/data`, `src/lib`, `src/store`, `src/types`
- main mutation center obvious: `src/store/characterStore.ts`
- app gate invariant visible from AGENTS + store/app split: create wizard vs normal tabs
- biggest risk for LLM nav = a few very large mixed-responsibility files

### File size / navigability

- `src/store/characterStore.ts` 1890 LOC. bad for nav. too many concerns: persistence, normalization, derived state, domain ops, notifications, debounce, firebase sync
- `src/components/CharacterCreationWizard.tsx` 1442 LOC. bad. mixes flow control, domain lookup, preview logic, import/export/cloud actions, UI
- `src/components/AbilitiesTable.tsx` 998 LOC. borderline bad. combines search, book sourcing, edit/create modal logic, persistence shaping
- many `data/abilities/classes/schools/*.ts` files are 180-500 LOC but mostly okay because shape repetitive/data-first

### Coding style dominant

- React function comps + TS + Mantine
- heavy hook style: `useState` 77, `useMemo` 67, `useCallback` 12, `useEffect` 11, `memo` 22
- preference for top-file helper funcs + local transforms before component body
- alias imports `@/...` used widely
- state management centered in Zustand store(s)
- codebase likes explicit types and named constants more than inline anonymous blobs

### Styling style dominant

- CSS Modules dominant. `module.css` imports: 27
- Mantine layout/spacing props everywhere (`Stack`, `Group`, `Grid`, `Text`, modal/forms)
- Tailwind only trace residue right now, not an active styling system
- a lot of inline `style={{...}}` and Mantine prop styling mixed with CSS modules
- minor residue: `src/index.css` still imports Tailwind, `src/lib/utils.ts` exposes `cn()`, deps include `clsx` + `tailwind-merge`, but almost no real use
- `@mantine/core/styles.css` imported twice (`src/index.css` and `src/App.tsx`)

### Early dead/legacy candidates

- `src/components/info/LoreInfoTile.tsx` looks superseded by `src/components/info/ProfileDetailsTile.tsx`
- `src/components/info/PhysicalInfoTile.tsx` same story, not referenced from current `InfoTab`
- `src/hooks/` exists but empty
- likely stale Tailwind helper/util residue exists; verify below

### File structure: good vs deviations

- good: top-level buckets readable, predictable
- good: `data/abilities/classes/schools/*`, `data/abilities/races/books/*`, `data/abilities/paths/*` are discoverable source catalogs
- good: `lib/grants/*` and `types/grants/*` form a clear subdomain
- deviation: `components/` partly feature-foldered (`alchemy/`, `ui/`, `tabs/`) but also many root-level legacy/generic components still sit flat
- deviation: `data/classPaths.ts` contains giant global name/id index for all paths, while `data/paths/classPathData.ts` contains only implemented runtime definitions. valid, but split costs context
- deviation: production data folders contain tests next to source catalogs. okay for correctness, noisier for navigation
- deviation: docs reference missing file `TODO_CLASS_STARTING_DATA.md`

### Data dir: how much is data vs logic

- `src/data` has 135 files total, 129 non-test
- only about 10 non-test files contain notable helper/index logic:
  - `abilities/classes/classAbilityBook.ts`
  - `abilities/races/raceAbilityBook.ts`
  - `alchemy/{ingredients,quests,recipes}.ts`
  - `classPaths.ts`
  - `paths/classPathData.ts`
  - `starting/{classStartingData,raceStartingData}.ts`
  - `talents/classTalentData.ts`
- so rough answer: ~92% of non-test `data/` files are effectively source catalogs, ~8% helper/index logic
- this is close to your desired shape, but helpers in `data/` should stay very thin
- biggest boundary smell in `data/`: runtime-ish ID generation in `raceAbilityBook.ts`, lookup helpers, and object indexing/transforms mixed with source import aggregation

### Data dir deviations from strict ID-first

- `starting/classStartingData.ts` and `starting/raceStartingData.ts` still model skill grants with display names, not stable `skillKey`
- codebase overall has moved toward key/id-based skill handling (`skillKey` in grants, `SkillsByKey`, `skillReferenceData`)
- this means starting-data area is a legacy island and extra mental load for LLM edits

### Tailwind: keep or delete?

- practical usage is near-zero
- evidence:
  - Tailwind imported in `src/index.css`
  - config exists (`tailwind.config.js`, `postcss.config.js`)
  - helper `cn()` exists in `src/lib/utils.ts`
  - only 1 `cn()` call found, effectively none
  - no `@apply`
  - styling is overwhelmingly CSS Modules + Mantine props
- yes, warrants removal if goal is lower cognitive load
- likely work for LLM: low to moderate, not large
- rough cleanup set:
  - remove Tailwind import from `src/index.css`
  - remove `tailwind.config.js`
  - simplify PostCSS config story
  - remove `src/lib/utils.ts` if unused
  - remove `clsx` / `tailwind-merge` / tailwind deps if nothing else uses them
- caveat: check if PostCSS Mantine config in `postcss.config.cjs` still needed for existing CSS syntax before deleting config files blindly

### Docs usefulness

- useful docs to LLM:
  - `docs/MVP.md` good high-level scope / supported combos / critical remaining work
  - `docs/herbalizm-ksiega-mikstur-analysis.md` high value, detailed domain and implementation reasoning
  - `docs/herbalizm-implementation-todo.md` useful execution log / rollout state
  - `docs/talenty-lotr-wojownik-druid.md` useful extraction/source-reference doc
- less useful:
  - `docs/TODO.md` is more raw scratchpad than stable guidance
- general read: `docs/` is useful when touching alchemy/talent/domain features, less useful for day-to-day UI/store refactors

### More dead / cleanup candidates

- `src/assets/react.svg` looks unused
- `src/components/info/LoreInfoTile.tsx` likely dead
- `src/components/info/PhysicalInfoTile.tsx` likely dead
- empty `src/hooks/` directory
- duplicate style import for Mantine core
- probably one of `postcss.config.js` / `postcss.config.cjs` is legacy drift; current dual-config story not obvious

### Overall LLM nav verdict

- generally good repo for LLM compared to average hobby app
- strongest positives:
  - stable top-level buckets
  - rich canonical-source notes in AGENTS
  - ID-first direction mostly established
  - source catalogs separated from runtime lib/store for most domains
- strongest negatives:
  - 3 mega-files dominate important flows
  - a few half-migrated patterns remain (old info tiles, name-based starting skill grants, Tailwind residue)
  - some split-source concepts require learning multiple files before safe edits (`classPaths` vs `paths`, talent abilities vs talent decisions, race raw books vs runtime-enriched book)

## Refactor progress

- stage 1 done: character import/export/repair boundary extracted to `src/domain/character/persistence.ts`
- store now uses one shared path for:
  - localStorage load
  - localStorage save
  - JSON import
  - JSON export
- boundary accepts both:
  - persisted envelope `{ meta, character }`
  - raw character object
- boundary also repairs known legacy cases:
  - string notes -> note array
  - missing `isCreated` -> `true`
- tests added: `src/domain/character/persistence.test.ts`
- stage 2 done: small pure mutation layer extracted to `src/domain/character/mutations.ts`
- store now delegates repeated pure updates for:
  - tracked resources
  - preparation/destiny points
  - energy resource naming
  - skill rank mutation
  - alchemy recipe-known mutation
  - ability/permanent bonus add-update-remove
- tests added: `src/domain/character/mutations.test.ts`
- stage 3 done: `AbilitiesTable` editor helpers extracted to `src/domain/abilities/editor.ts`
- component no longer owns inline logic for:
  - draft creation
  - ability identity keys
  - draft <-> stored ability transforms
  - custom/modified ability detection
- tests added: `src/domain/abilities/editor.test.ts`
- stage 4 done: wizard creation helpers extracted to `src/domain/character/creation.ts`
- wizard no longer owns inline logic for:
  - base characteristic pool bootstrapping
  - duplicate-aware base value option calculation
  - tested race/class/path sets
  - skill grant -> `skillKey` mapping during creation
  - stat label formatting helper
- tests added: `src/domain/character/creation.test.ts`
- stage 5 done: wizard character assembly/grant application moved into `createCharacterFromWizardInput(...)`
- `CharacterCreationWizard.tsx` no longer owns inline logic for:
  - base-character assignment into new character
  - race/origin/class starting grant application
  - class creation choice summary assembly
  - initial pending path decision setup
  - initial pending talent decision derivation
- stage 6 done: consolidation/deletion pass
- removed dead files:
  - `src/components/info/LoreInfoTile.tsx`
  - `src/components/info/PhysicalInfoTile.tsx`
  - `src/assets/react.svg`
  - `src/lib/utils.ts`
- removed stale styling/config residue:
  - `tailwind.config.js`
  - `postcss.config.js`
  - `postcss.config.cjs`
  - Tailwind import from `src/index.css`
- removed unused package deps tied to deleted residue from `package.json`
- stage 7 done: starting race/class skill grants converted from display names to `skillKey`
- `starting/classStartingData.ts` and `starting/raceStartingData.ts` are now ID-first data, not name-keyed data
- wizard/class summary UIs now resolve labels at render time via `getSkillNameByKey(...)`
- creation grant mapping now reads `skillKey` directly instead of re-looking up by localized display name
- stage 8 done: inventory/alchemy mutation boilerplate moved out of `characterStore.ts` into `src/domain/character/mutations.ts`
- store no longer owns repeated manual array/object surgery for:
  - weapons
  - armor
  - inventory items
  - currency / inventory notes / other resource
  - alchemy ingredient stock
  - alchemy brewed potion stock
  - brewing result stock/inventory sync
  - herbalism/alchemy prep counters
  - BUM bonus from equipment
- tests expanded in `src/domain/character/mutations.test.ts`
- stage 9 done: `characterStore.ts` local update flow normalized with small in-file helpers
- added local store helpers for:
  - commit-and-save character updates
  - derived-field updates
  - no-op short-circuit when mutation returns same character
- result: store methods are more uniform and shorter without pushing more code into `domain/`
- stage 10 done: store tail save paths normalized
- `setCharacterFromCreation`, `importJSON`, and `resetCharacter` now go through one immediate-set/save helper
- `replaceCharacter` now follows the same character-update path as the rest of the store
- stage 11 done: alchemy quest completion logic collapsed into one named store-local helper
- `setAlchemyQuestCompleted` no longer owns a long inline apply/rollback branch inside the store body
- kept local to `characterStore.ts` to avoid pushing more one-use code into `domain/`
- stage 12 done: reverted Immer from small Zustand stores where it added syntax but not clarity
- reverted to plain Zustand in:
  - `src/store/uiStore.ts`
  - `src/store/useAuthStore.ts`
  - `src/store/noteEditorModalStore.ts`
  - `src/store/firestoreCharacterRepository.ts`
- rule tightened:
  - keep Immer where nested mutation noise is real (`characterStore`, grant/mutation internals)
  - keep plain Zustand where state is flat and `set({ ... })` is shorter
- persist middleware review:
  - yes, Zustand `persist` can clean up localStorage wiring in `characterStore.ts`
  - no, it cannot replace `src/domain/character/persistence.ts`
  - reason: current boundary does more than storage:
    - tolerant raw/envelope parsing
    - legacy repair
    - normalization/reconciliation
    - explicit JSON import/export
  - best-case use of `persist` here:
    - persist only `character`
    - keep custom serializer/deserializer around `storage` / `merge` / `onRehydrateStorage`
  - read: moderate readability win for store shell, not a large simplification overall
- stage 13 done: `characterStore.ts` now uses Zustand `persist` middleware for the standard localStorage path
- kept `src/domain/character/persistence.ts` as the real compatibility wall
- shape:
  - Zustand `persist` owns hydration/write lifecycle
  - custom persist storage delegates to `loadCharacterFromStorage()` / `saveCharacterToStorage()`
  - legacy parse/repair/normalize logic stays outside the store
- result:
  - more standard Zustand structure
  - no duplicate inline load/save wiring in store body
  - compatibility logic not pushed into middleware callbacks
