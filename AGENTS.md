# Repository Guidelines

## Project Structure & Module Organization
This is a Vite + React + TypeScript app for a Warcraft RPG character card.

- `src/main.tsx` bootstraps the app.
- `src/App.tsx` contains the main page layout and feature wiring.
- `src/components/` holds UI feature components (`WeaponsTable.tsx`, `SkillsTable.tsx`, etc.).
- `src/store/characterStore.ts` contains Zustand state and update actions.
- `src/types/` defines domain types and enums; `src/types/schemas/` contains validation/schema definitions.
- `src/lib/` stores shared calculations and utilities.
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

## Testing Guidelines
Automated tests are not configured yet (`package.json` has no `test` script).

- Minimum validation before PR: `pnpm lint:fix`.
- Default agent validation after changes: run `pnpm lint:fix` (skip `pnpm build` unless explicitly requested).
- For behavior-heavy changes (store logic/calculations), add focused tests when introducing a test runner.
- Suggested naming when tests are added: `*.test.ts` / `*.test.tsx` near the feature or under `src/__tests__/`.

## Commit & Pull Request Guidelines
Current history favors concise, imperative commit subjects (e.g., `Enhance SkillPointsPanel layout...`).

- Commit format: imperative, specific subject line; keep it scoped to one logical change.
- PRs should include: summary, key UI/state changes, validation steps run, and linked issue/task.
- Add screenshots or short recordings for visible UI changes.
- Call out follow-up work explicitly if a change is intentionally partial.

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
