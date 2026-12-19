# Warcraft RPG Card

Web app for creating and managing Warcraft RPG characters (Polish UI).

## Stack

- Vite + React + TypeScript
- Own design system in `apps/web/src/ui` (CSS modules, Floating UI), shown in Storybook
- Zustand (state)
- Vitest (tests)
- Biome (lint/format)

See [#86](https://github.com/Angael/warcraft-rpg-card/issues/86) for the campaign release plan and [AGENTS.md](AGENTS.md) for development conventions. Features described here reflect this branch.

## Layout

- `apps/web` — the app (character sheet, hub at `/`, handbook wiki at `/wiki`, campaigns at `/campaigns`).
- `packages/handbook` — the Warcraft RPG 10.1.0 handbook in typed TypeScript modules (`content/`), entry types and
  validator. Source of truth for the wiki; the sheet and wiki share the eagerly loaded catalog.
- `packages/campaign` — campaign state and turn rules, shared by the API and the web app.
- `apps/api` — sign-in, cloud saves and live campaigns (Hono on Bun, SQLite).

## Run

Install Bun for the API. Copy `apps/api/.env.example` to `apps/api/.env` and set `GOOGLE_CLIENT_ID`.
For Google sign-in, register `http://localhost:5173/api/auth/google/callback` as an authorized redirect URI for that client.

```bash
pnpm install
pnpm dev
```

`pnpm dev` starts Vite and the API together. Open `http://localhost:5173`.

## Storybook

With Node 22.12 or newer, run `pnpm storybook` to open the local workshop on port 6006.
The Emberwake story shows the animated Warcraft crest used for app loading states.
`pnpm build-storybook` exports a static preview to `apps/storybook/dist`.
The Dokploy Docker build excludes the Storybook workspace.

## Useful commands

```bash
pnpm lint:fix   # default validation (Biome + TS checks)
pnpm test       # full Vitest suite
pnpm build      # production build
```

## Current architecture highlights

- Character creation uses unified grant effects + grant ledger.
- Path decisions and talent decisions use the same grant ownership model.
- Ability ownership supports `bought` + multiple `grantedBySourceIds`.
- PU spending is computed from canonical character state (no manual spent-PU input).

## Note on tests

Rules come from `packages/handbook`; `pnpm validate:handbook` checks its data and `pnpm test` covers the engine and the v1 save migration (golden tests on real saves).
