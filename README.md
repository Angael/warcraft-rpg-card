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
pnpm --filter @wrpg/web dev
```

Open [localhost:5173](http://localhost:5173). Characters are saved in this browser.

For **Google sign-in and cloud saves**, install Bun, copy `apps/api/.env.example` to `apps/api/.env`, and set `GOOGLE_CLIENT_ID` to your Google OAuth web client ID. Register `http://localhost:5173/api/auth/google/callback` as an authorized redirect URI. Replace the web-only command above with `pnpm dev` to start both the web app and API.

## Stack

- **[Web](apps/web)** — React 19, TypeScript, Vite, Zustand, and CSS Modules.
- **[API](apps/api)** — Bun, Hono, and SQLite.
- **[Handbook](packages/handbook)** — Typed TypeScript entries shared by the rules engine and wiki.
- **[Campaigns](packages/campaign)** — Campaign state and turn rules shared by the API and the web app.
- **Development** — Storybook, Vitest, Playwright, and Biome.

## MCP

Sign in with Google and open **Integracje MCP** from the account menu. Copy the
server URL into a remote Streamable HTTP client. Authorize the connection in
the browser after checking the callback address. A client without OAuth can
use a personal token from the same page in its Authorization header
(`Bearer <token>`). Keep it in the client's secret store. Connections expire
after 30 days and can be disconnected earlier. See [MCP access and examples](docs/mcp.md).
