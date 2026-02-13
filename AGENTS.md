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

## Build, Test, and Development Commands
Use `pnpm` (lockfile is `pnpm-lock.yaml`).

- `pnpm dev`: start local dev server with HMR.
- `pnpm build`: run TypeScript project build and production Vite build.
- `pnpm preview`: serve the built app locally.
- `pnpm lint`: run Biome linter.
- `pnpm format`: format files with Biome formatter.
- `pnpm lint:fix`: run Biome check with `--write --unsafe` (auto-fix + format in one step).

## Coding Style & Naming Conventions
- Language: TypeScript (`.ts`/`.tsx`) with strict compiler settings.
- Indentation: 2 spaces; keep semicolon usage consistent within edited files.
- Components and types: `PascalCase` (`CharacteristicCard`, `Character`).
- Variables/functions/hooks: `camelCase` (`calculateLevelUps`, `useCharacterStore`).
- Path alias: prefer `@/*` imports for `src/*` (configured in `tsconfig.app.json`).
- Linting/formatting: Biome (`biome.json`); run `pnpm lint` before PRs and `pnpm lint:fix` for automatic fixes.

## Testing Guidelines
Automated tests are not configured yet (`package.json` has no `test` script).

- Minimum validation before PR: `pnpm lint` and `pnpm build`.
- For behavior-heavy changes (store logic/calculations), add focused tests when introducing a test runner.
- Suggested naming when tests are added: `*.test.ts` / `*.test.tsx` near the feature or under `src/__tests__/`.

## Commit & Pull Request Guidelines
Current history favors concise, imperative commit subjects (e.g., `Enhance SkillPointsPanel layout...`).

- Commit format: imperative, specific subject line; keep it scoped to one logical change.
- PRs should include: summary, key UI/state changes, validation steps run, and linked issue/task.
- Add screenshots or short recordings for visible UI changes.
- Call out follow-up work explicitly if a change is intentionally partial.
