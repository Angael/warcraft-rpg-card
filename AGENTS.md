# Repository Guidelines

## Project Structure & Module Organization
This is a Vite + React + TypeScript app for a Warcraft RPG character card.

- `src/main.tsx` bootstraps the app.
- `src/App.tsx` contains the main page layout, tab routing, and character creation gating (`isCreated` flag).
- `src/components/` holds UI feature components (`WeaponsTable.tsx`, `SkillsTable.tsx`, etc.).
- `src/components/CharacterCreationWizard.tsx` is the step-by-step character creation wizard (Race → Origin → Class → Path → Summary).
- `src/store/characterStore.ts` contains Zustand state and update actions.
- `src/types/` defines domain types and enums; `src/types/schemas/` contains validation/schema definitions.
- `src/types/grants.ts` defines `GrantManifest` for applying race/origin/class bonuses.
- `src/lib/` stores shared calculations and utilities.
- `src/lib/grants.ts` contains `applyGrants()` — a pure function that applies stat/skill/ability grants to a character.
- `src/data/starting/` contains starting data for character creation:
  - `classStartingData.ts` — per-class stat bonuses, skills, abilities, and free PU.
  - `raceStartingData.ts` — per-race and per-origin stat bonuses and skills.
- `src/data/abilities/classes/classAbilityBook.ts` — class -> school mapping and flattened class ability listing API.
- `src/data/abilities/classes/classSchoolMap.ts` — canonical mapping from `ClassId` to `AbilitySchoolId[]`.
- `src/data/abilities/classes/schools/` — one file per school; each file contains full school definition and all abilities in that school.
- `src/data/abilities/races/raceAbilityBook.ts` — race ability book with origins.
- `public/` and `src/assets/` hold static assets.
- `dist/` is build output (do not edit manually).

## Source Book Files
This app is built against the Warcraft RPG source book content.

- `public/Warcraft-RPG-9.2.0.pdf` is the canonical source handbook bundled for in-app download/reference.
- `public/warcraft-rpg-9.2.0.txt` is the text extract used for fast parsing/lookup workflows (including LLM-assisted tasks).
- Keep these two files in sync by version when source material changes.

## Build, Test, and Development Commands
Use `pnpm` (lockfile is `pnpm-lock.yaml`).

- `pnpm dev`: start local dev server with HMR.
- `pnpm build`: run `tsgo` project build and production Vite build.
- `pnpm preview`: serve the built app locally.
- `pnpm lint`: run Biome linter.
- `pnpm format`: format files with Biome formatter.
- `pnpm lint:fix`: run Biome unsafe autofix + format and TypeScript checks via `tsgo`.

## Coding Style & Naming Conventions
- Language: TypeScript (`.ts`/`.tsx`) with strict compiler settings.
- Indentation: 2 spaces; keep semicolon usage consistent within edited files.
- Components and types: `PascalCase` (`CharacteristicCard`, `Character`).
- Variables/functions/hooks: `camelCase` (`calculateLevelUps`, `useCharacterStore`).
- Path alias: prefer `@/*` imports for `src/*` (configured in `tsconfig.app.json`).
- Linting/formatting: Biome (`biome.json`); run `pnpm lint` before PRs and `pnpm lint:fix` for automatic fixes.
- For domain identifiers, always use const-ID types from `src/types/enums.ts`:
  - `RaceId` (`RACE_ID`)
  - `OriginId` (`ORIGIN_ID`)
  - `ClassId` (`CLASS_ID`)
  - `AbilitySchoolId` (`ABILITY_SCHOOL_ID`)
- Avoid new `Record<string, ...>` for race/origin/class/school keyed maps. Use typed records, e.g. `Record<ClassId, ...>`.
- Avoid name-based lookups as primary API. Names are UI labels; IDs are canonical.

## Testing Guidelines
Automated tests are not configured yet (`package.json` has no `test` script).

> Update (2026-02-16): test runner is now configured. Use `pnpm test`.

- Minimum validation before PR: `pnpm lint:fix`.
- Default agent validation after changes: run `pnpm lint:fix` (skip `pnpm build` unless explicitly requested).
- LLM/agent note: after changing class path definitions, run `pnpm test` to validate coverage against `WOW_SPECIALIZATIONS_BY_CLASS`.
- For behavior-heavy changes (store logic/calculations), add focused tests when introducing a test runner.
- Suggested naming when tests are added: `*.test.ts` / `*.test.tsx` near the feature or under `src/__tests__/`.

## Commit & Pull Request Guidelines
Current history favors concise, imperative commit subjects (e.g., `Enhance SkillPointsPanel layout...`).

- Commit format: imperative, specific subject line; keep it scoped to one logical change.
- PRs should include: summary, key UI/state changes, validation steps run, and linked issue/task.
- Add screenshots or short recordings for visible UI changes.
- Call out follow-up work explicitly if a change is intentionally partial.
- After important product-facing changes, update `src/lib/appMetadata.ts` (`APP_CHANGELOG`) so the in-app version modal stays current.
- `APP_CHANGELOG` entries must be written in Polish.

## Character Creation System
- `Character.isCreated` flag gates the app: `false` → show creation wizard, `true` → show normal tabs.
- Race, origin, class, and path are **read-only** after creation. To change them, user must reset and create a new character.
- The wizard auto-applies stat bonuses, skills, and abilities from race/origin/class via `applyGrants()`.
- Class choices (stat pick, ability pick, advanced skill pick) are shown inline in the wizard when applicable.
- Existing characters loaded from localStorage are migrated with `isCreated: true`.
- Path bonuses are handled by class-path decisions (`pendingPathDecisions` + `pathDecisionHistory`) and can auto-apply grants.

## Class Paths And Schools Architecture
- Class path source of truth is `src/data/paths/classPathData.ts`.
- Each path decision option can grant:
  - stat bonuses / selected-stat bonuses,
  - skills,
  - abilities,
  - resource max bonuses,
  - unlocked class ability schools (`abilitySchoolUnlocks`).
- Class path decision state and rollback:
  - types: `src/types/classProgression.ts`
  - apply/replace/rollback engine: `src/lib/classPathDecisions.ts`
  - persisted character fields: `pathDecisionHistory`, `pendingPathDecisions`, `abilities.unlockedClassAbilitySchools`

### School Definitions
- Each school file in `src/data/abilities/classes/schools/` must export one object in this shape:
  - `id`: stable snake_case key (used for lookups and persistence),
  - `name`: user-facing school name,
  - `abilities`: object map `abilityId -> ability`.
- Ability object shape (inside school `abilities`):
  - `id`, `name`, `description`, `isPassive`, `puCost`, `krag`, optional `isStarter`.
- `ABILITY_SCHOOLS_BY_ID` in `src/data/abilities/classes/schools/index.ts` must use snake_case keys that match each school `id`.

### Class Ability Book API
- `CLASS_ABILITY_BOOK` should remain a simple `ClassId -> AbilitySchoolId[]` map (no fallback mapping helpers).
- `getClassAbilityBook(classId, extraSchoolIds?)` should return flattened ability entries from:
  - class-default schools,
  - extra unlocked schools from character state.

### ID Usage Rules
- New code should accept and persist IDs, not labels, for race/origin/class/path/school fields.
- If UI provides a free-text value, treat it as input only; convert/validate to typed ID via helpers from `src/types/enums.ts`.
- Do not add backward-compat fallback layers keyed by old names unless explicitly requested.

### Granting Rules
- Do not use name-based legacy grant flags (e.g. `fromClassAbilityBook`).
- For path/race/class grants, prefer explicit ability object references from school files, e.g.:
  - `SCHOOL_FURIA.abilities.gniew`
- This avoids typo-prone string lookups and keeps grants refactor-safe.

### Maintenance Rules
- When editing an existing ability in a school, edit it in the school file only.
- When adding a new ability:
  - add it to the owning school file,
  - reference it from grants by object reference,
  - add/update tests if decision behavior changes.
- If class-path definitions change, run:
  - `pnpm test` (coverage gate includes `WOW_SPECIALIZATIONS_BY_CLASS` checks).

## TODO Backlog
- [x] Rename `Talenty` in `/skills` to `Zdolności`.
- [x] Move `Zdolności` from `/skills` to `/abilities` tab (no circle split needed).
- [x] Show `Zdolności` in a 2-column layout for denser overview.
- [x] Render each `Zdolność` description with `white-space: pre-wrap` (preserve newlines).
- [x] Give each `Zdolność` a custom PU cost (default `1`) and remove `Darmowy talent` switch.
- [x] Add sticky filters above `Zdolności`: `passive`, `active`, and search by name/description.
- [x] Remove current `/abilities` content and replace with the new `Zdolności` view.
- [x] Re-add `Talenty` as simple name + description entries with one slot per each 5 levels (`0` at lvl 1, `1` at lvl 5, etc.).
- [x] In `/info` under Lore, add a character background `Textarea`.
- [x] Change all derived calculations in `src/lib/calculations.ts` from rounding to `Math.floor`.
- [x] Rework `/combat` -> `Statystyki walki` to focus on: `Pancerz`, `Odporność na magię`, `Osłona`, `Odwaga`.
- [x] Make `Pancerz` suggested from equipped armor sum, but still editable by user.
- [x] Rework `/equipment` armor into fixed slots: `Głowa`, `Tułów`, `Ręce`, `Nogi`.
- [x] Sum armor values from fixed armor slots and use that as the typical `Pancerz` suggestion.
- [x] Rework `Przedmioty i ekwipunek` into one large `Textarea` (remove extra logic-heavy UI).
- [x] Character creation wizard: step-by-step Race → Origin → Class → Path → Summary.
- [x] Extract race/origin starting data from source book (all 36 races).
- [x] Extract class starting data (stats, skills, abilities) for all 10 classes.
- [x] Make race/origin/class/path read-only after creation.
- [x] Fix class free basic PU handling: bonuses like `+X PU na wybrane umiejętności podstawowe` must increase available `PU Podstawowe`.
- [x] Character creator step 1: assign base Cechy from fixed pool `14, 16, 18, 18, 20, 20, 22, 22, 24`.
- [ ] Rework class path bonuses model and application (deferred for now; do not start yet, high complexity).
- [x] Prepare class path implementation planning docs and trackers in `docs/class-paths/`.
