# Warcraft RPG Card

A Polish-language character sheet and searchable handbook for **Warcraft RPG 10.1.0**. Build a character, level up between sessions, and track resources during combat. You can play locally without an account or sign in with Google to sync characters across devices.

![Character sheet showing attributes, defenses, skills, and remaining resources][stats]

- **Create a character.** Choose a race, origin, class, and path. The sheet calculates your stats and shows how each total was derived.
- **Play a turn.** Check attack chances, use abilities, and track health, energy, and stamina alongside your session notes.
- **Look up a rule.** Search the handbook for abilities, equipment, and alchemy recipes. Follow links between entries or hover to preview them.

| Abilities and costs | Handbook search and categories |
| --- | --- |
| ![Ability cards with costs and cooldowns][abilities] | ![Handbook categories and search field][wiki] |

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
- **Development** — Storybook, Vitest, Playwright, and Biome.

[stats]: https://raw.githubusercontent.com/Angael/warcraft-rpg-card/00c7e37cbd3f81ec64eca4dabc9679b8c6d56fc0/readme/stats.png
[abilities]: https://raw.githubusercontent.com/Angael/warcraft-rpg-card/00c7e37cbd3f81ec64eca4dabc9679b8c6d56fc0/readme/abilities.png
[wiki]: https://raw.githubusercontent.com/Angael/warcraft-rpg-card/00c7e37cbd3f81ec64eca4dabc9679b8c6d56fc0/readme/wiki.png
