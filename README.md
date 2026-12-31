<div align="center">

# Warcraft RPG Card

**From your first talent to your last hit point.**

A Polish-language character sheet and searchable handbook for Warcraft RPG 10.1.0.

[Character progression](#build-your-character) · [Combat](#take-your-turn) · [Mobile](#at-the-table) · [Run locally](#run-locally)

</div>

![Sali, a level 10 druid, on the character selection screen](https://raw.githubusercontent.com/Angael/warcraft-rpg-card/79d00c78ff4003f03805639f09d7dd0e4046e78b/readme/tour-home.png)

## Build your character

Choose a race, origin, class, and path. Spend points on talents and skills as you level up. The sheet recalculates your stats and lets you inspect the math behind each total.

![Sali’s druid path, level milestones, and talent choices](https://raw.githubusercontent.com/Angael/warcraft-rpg-card/79d00c78ff4003f03805639f09d7dd0e4046e78b/readme/tour-class.png)

## Take your turn

Sali has **8 HP left**. Check the odds of a melee hit, read what Cobra Form costs, and decide whether to shift. Your resources, attacks, and abilities share one screen.

![Combat view with Sali’s health, hit chances, and Cobra Form ability](https://raw.githubusercontent.com/Angael/warcraft-rpg-card/79d00c78ff4003f03805639f09d7dd0e4046e78b/readme/tour-battle.png)

## At the table

Check a stat, pull up an ability, or settle a rules question from your phone. Play in your browser without an account, or sign in with Google to sync characters across devices.

| Character sheet | Ability book | Handbook |
| :---: | :---: | :---: |
| ![Attributes and defenses on mobile](https://raw.githubusercontent.com/Angael/warcraft-rpg-card/79d00c78ff4003f03805639f09d7dd0e4046e78b/readme/tour-stats.png) | ![Ability costs and effects on mobile](https://raw.githubusercontent.com/Angael/warcraft-rpg-card/79d00c78ff4003f03805639f09d7dd0e4046e78b/readme/tour-abilities.png) | ![Searchable rule categories on mobile](https://raw.githubusercontent.com/Angael/warcraft-rpg-card/79d00c78ff4003f03805639f09d7dd0e4046e78b/readme/tour-wiki.png) |

## Run locally

From the repository root with Node.js 24 and pnpm 10 installed, run

```sh
pnpm install
pnpm dev
```

Open the address Vite prints, usually [localhost:5173](http://localhost:5173). No environment variables or other setup are needed: accounts, cloud saves, campaigns, the admin panel and MCP all work.

- **Sign-in** asks only for a name. `Admin` has the admin panel. Use a separate browser profile for each person at the table.
- **Data** is in `apps/api/data`, separate for each worktree. Delete the folder to start over.
- **Ports** are picked automatically, so several worktrees can run at once.
- **MCP** is at `/mcp` with the key from [`devLogin.ts`](apps/api/src/devLogin.ts).

To use **Google sign-in** instead, copy `apps/api/.env.example` to `apps/api/.env`, set `GOOGLE_CLIENT_ID` to your Google OAuth web client ID and register `http://localhost:5173/api/auth/google/callback` as an authorized redirect URI. Production always requires it.

## Stack

- **[Web](apps/web)** — React 19, TypeScript, Vite, Zustand, and CSS Modules.
- **[API](apps/api)** — Bun, Hono, and SQLite.
- **[Handbook](packages/handbook)** — Typed TypeScript entries shared by the rules engine and wiki.
- **[Campaigns](packages/campaign)** — Campaign state and turn rules shared by the API and the web app.
- **Development** — Storybook, Vitest, Playwright, and Biome.

## MCP and Markdown

The optional MCP key grants access to all cloud characters across accounts,
including their notes and backstories. Existing characters start read-only. A
separate, logged admin override can still change them. See [setup and
permissions](docs/mcp.md). Public wiki pages have Markdown alternatives at
`/wiki.md`, `/wiki/klasy.md` and `/wiki/wpis/class%3Awojownik.md`.
