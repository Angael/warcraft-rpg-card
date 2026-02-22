# Warcraft RPG Card

Web app for creating and managing Warcraft RPG characters (Polish UI).

## Stack

- Vite + React + TypeScript
- Mantine UI
- Zustand (state)
- Vitest (tests)
- Biome (lint/format)

## Run

```bash
pnpm install
pnpm dev
```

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

`pnpm test` currently includes a strict class-path coverage test (`src/data/paths/classPathData.test.ts`) that fails until all planned path definitions are implemented.
