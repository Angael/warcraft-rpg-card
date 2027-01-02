# Bare-Min Agent Notes

## Read before you work on
| Task | Read |
|---|---|
| Any UI: components, styles, tooltips, stories | [docs/agents/ui.md](docs/agents/ui.md) |
| Campaigns, turns, fights, the GM's screen, notes, calendar, weather, regeneration | [docs/agents/campaigns.md](docs/agents/campaigns.md) |
| Energia/Gniew and other resources, items, ability cards, quests, grants | [docs/agents/character.md](docs/agents/character.md) |
| Companions, mounts, summons | [docs/agents/companions.md](docs/agents/companions.md) |
| World map: regions, terrain, names on it | [map-maker skill](.claude/skills/map-maker/SKILL.md) |
| MCP | [docs/mcp.md](docs/mcp.md) |

These files are rules, not background. Put new detail there and keep this file short.

## Layout (pnpm workspace)
- `apps/web` — the app; all `src/...` paths below are relative to `apps/web`.
- `packages/handbook` — handbook domain files (`content/`), types, validator (`node packages/handbook/scripts/validate.ts`).
- Content files are typed TS modules (`const data: RaceFile = {...}; export default data;`, file types in `packages/handbook/src/content.ts`), listed in `content/index.ts` (`CONTENT_FILES`); typecheck checks their shape. Never add JSON rule data.
- Handbook data comes from `@wrpg/handbook` (`CONTENT_FILES` and the catalog `packages/handbook/src/catalog.ts` computes at import: `HANDBOOK_ENTRIES`, `HANDBOOK_GRANTS`, `ENGINE_ABILITY_INDEX`, `ABILITY_TEXT_INDEX`, `SEARCH_ALIASES`), loaded eagerly everywhere (sheet, wizard, wiki); no JSON rule data, no dynamic imports of handbook data.
- Wiki code: `apps/web/src/wiki`. Its indexes are built once at import: `wiki/lib/handbookIndex.ts` (full entries) and `wiki/lib/wikiIndex.ts` (listing summaries).
- Handbook text links: `[[visible text|kind:entry_id]]` for manual wiki links (inflections, unquoted terms); see `packages/handbook/FORMAT.md` › Entry links. Parser: `packages/handbook/src/links.ts`.
- Routing: react-router in `apps/web/src/App.tsx`; sheet tabs in `components/shell/SheetView.tsx`. The top bar shows only the place you are in (`AppTopBar`); every other place is in `AppMenu`. A player's fight follows them on every page in the `TurnDock` (`campaign/components/TurnDock.tsx`: whose turn, round, order, end turn), except while they act as a GM (`campaign/gmPlace.ts`), where only the home page and the wiki show it; battle mode keeps only their own statuses (`FightPanel.tsx`). The table tools ("Helpery") are a top bar popover on the sheet (`components/helpers/HelpersButton.tsx`).

## Non-obvious invariants (keep)
- The sheet is derived at runtime by `src/domain/engine`; saves hold only player choices, never derived values. Keep `src/domain/character/v1Saves.golden.test.ts` green or extend its allowlist.
- `Character.isCreated` gates app: `false` wizard, `true` normal tabs.
- Race/origin/class/path immutable after creation; change requires reset/new character.
- Existing localStorage chars migrated with `isCreated: true`.

## UI
- Players roll real dice at their table. The app never rolls for them and never tells them to roll: it only takes the result.
- Build on `@/ui` with semantic tokens only; no component library, raw colours, all-caps text or native `title=` hints.
- Visual changes are done only after you have looked at them. Typecheck/lint/tests can't catch layout bugs. Run the app (`pnpm dev`) or the story (`pnpm storybook`), screenshot at desktop width (~1400px) and phone width (~400px), and check width use, alignment, overflow. Say in your report what you looked at; if you couldn't render it, say so plainly instead of implying it's done.

## Canonical sources
- Rules (races, origins, classes, paths, talents, abilities, grants): `packages/handbook` only. There is no v1 rule data in the app any more.
- Rule text, stat formulas and rule tables on the sheet (tooltips, BUM, skill prices, starter weapon stats): read them with `src/lib/handbookRules.ts`, never retype them. A number the handbook only gives in prose may be typed in code, with its sentence checked in `handbookRules.test.ts`.
- Runtime engine: `src/domain/engine/derive.ts` (inputs in `inputs.ts`); path levels/talent tiers: `src/domain/engine/progression.ts`.
- Ability text/price/requirements: `src/domain/abilities/handbookAbilities.ts`; buy book access: `src/domain/abilities/abilityBook.ts`.
- Creation options (races/origins/classes/paths): `src/domain/character/creationOptions.ts`; starter kits (app data, the handbook only has prose): `src/data/starterKits.ts`.
- Save versions and pure migration steps: `src/domain/save/saveV2.ts`, `src/domain/save/migrations/*`.
- v1 saves: `src/domain/save/migrateV1.ts` + frozen tables in `src/domain/save/v1/`. Migrator-only; never import them from sheet code, never regenerate them.
- How well the app supports each race, origin, class and path: `src/data/support` (one file per playtest, written only by `/agent-playtest`), turned into a level by `src/domain/support/support.ts` and shown by `components/support/SupportMark.tsx`. Never mark anything as working without a playtest. Each playtest has a test of the same name in `src/test/playtests`: when one fails, check the app and correct the report with the test, never the expected value alone.

## ID-first rules (strict)
- Use ID types from `src/types/enums.ts` (`RaceId`, `OriginId`, `ClassId`) and `HandbookSchoolId` from `src/domain/engine/derive.ts`; they are handbook entry ids (`race:…`, `class:…`, `abilitySchool:…`).
- Persist/use IDs, not labels; no name-keyed fallbacks unless explicitly requested.
- Never rename an existing persisted ID/key (handbook entry ids, `grantChoices` keys, `skillKey`). Changing labels is safe; changing persisted IDs corrupts save compatibility.
- Avoid `Record<string, ...>` for race/origin/class/school maps; use typed records.
- Catalog ability (`abilityId`) => persist only `abilityId`, ownership, the player's note (`helperNote`) and star (`favorite`). Never override its name/text/cost: the engine applies path changes (renames, a transformation's own text, cost/cooldown ops shown in the card's stat rows); a GM's or player's change goes in the note.
- Custom ability (no `abilityId`, e.g. GM-granted) => persists its own name/description/type/cost.
- Player picks inside a grant (class characteristic, starter ability, skill package, Loa, path-level choices) persist in `grantChoices[choiceKey(entryId, choiceId)]` as the option id.
- Saves store handbook ids only: abilities (`ability:<school>:<slug>`, `talent:…`, `pathOption:…`), `pathOptionIds`, `talentIds`, identities. v1 ids exist only in the save migrators.

## Running the app
- `pnpm install && pnpm dev` runs everything (web, API, sign-in, campaigns, MCP) with no env files; keep it that way. A new env variable needs a working development default.
- Open the URL Vite prints: ports move when another worktree holds them. "Zaloguj" asks only for a name (`Admin` is the admin). A script signs in with `POST /api/auth/dev`, form field `name`.

## Validation commands
- Package manager: `pnpm`.
- Default post-change validation: `pnpm lint:fix`. It reformats JSON: list byte-compared fixture dirs in `biome.json` › `files.ignore`.
- If handbook data or grants changed: also run `pnpm validate:handbook`, `pnpm test` and `pnpm test:abilities` (every ability; its own workflow in CI).
- Flows (saves, creation, level-up, buy book, alchemy, cloud): `*.flow.test.tsx` in vitest, run by `pnpm test`. They mount the whole app in happy-dom with `src/test/renderApp.tsx` (`openApp` again = reload). New flow tests go here.
- `pnpm e2e` (Playwright, `apps/web/e2e`; locally set `PLAYWRIGHT_CHROMIUM_PATH=/usr/bin/chromium`) is only for what needs a real browser: layout, scrolling, drag, hover, chunk loading. `campaign.spec.ts` runs several players against the real API (`apps/api/e2e/server.ts`); set `E2E_PORT` when another worktree uses port 5197.
  Browser tests are most of the CI time: a rule covered in `packages/campaign`, the API or a flow test gets no browser test of its own. A test runs on the desktop only; add `@phone` to its title when the phone lays out or handles that thing differently, `@phone-only` for touch.
- Changing the save format: bump `SAVE_VERSION`; the API refuses (409) saves whose `character.schemaVersion` is older than the stored one and keeps replaced saves in `character_versions` (`apps/api/src/db.ts`).
- Save migration: `domain/save/migrateLegacySave.ts` is loaded lazily for saves older than the current version; keep the migrator and `domain/save/v1/` out of the main chunk.

## Deployment
- `main` auto-deploys to production (Dokploy): whatever lands there goes live.
- For the campaign release follow [#86](https://github.com/Angael/warcraft-rpg-card/issues/86). Keep changes off `main` until the user authorizes the release.

## Logic file headers
- Add a short header comment at the top of every new or significantly edited logic file.
- Include: why the file exists, where it should be used, and optionally what should not live there.
- Skip this for pure data catalogs, tiny type-only files, and obvious framework entrypoints.

## Source handbook sync
- Keep version sync:
  - `apps/web/public/Warcraft-RPG-10.1.0.pdf`
  - `apps/web/public/warcraft-rpg-10.1.0.txt` (also read by the handbook validator)

## PR visuals

Any visible UI change, even one button, needs current screenshots (WebP) in the PR description, and a WebM or animated WebP for motion. Reference local files in the body and upload them with `gh pr edit <PR> --body-file body.md --attach shot.webp`. Don't commit PR media.
