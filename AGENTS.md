# Bare-Min Agent Notes

## Campaigns and live combat
Read [#86](https://github.com/Angael/warcraft-rpg-card/issues/86) before campaign work. It owns release scope, UX decisions, blockers and deferred experiments. Check the current branch against origin/main before assuming a feature shipped. Keep the table playable without logging dice rolls or every action.
- `packages/campaign` — campaign state, turn rules and actions (pure, shared by API and web). A change of the state is always a `CampaignAction`; add new ones there, with a test.
- API: `apps/api/src/campaignRoutes.ts` (access, live event stream), `campaignDb.ts` (storage). Web: `src/campaign` (live store, components), `src/pages/campaigns`.
- Notes: `packages/campaign/src/notes.ts` (tree, `NoteEdit`, what players get), `apps/api/src/campaignNotes*.ts`, `noteFiles.ts` (files in `campaign-files` beside the SQLite file, type checked by bytes, never SVG/HTML), web `src/campaign/notes`. A change is always a `NoteEdit`; players only ever get `notesForPlayers`, and a hidden file is a 404 to them.
- GM = the user who created the campaign; there is no separate GM account. A character is in one campaign at a time.
- Turn order, statuses and NPCs live in the campaign, never in a character's save. A character's numbers live in its save. The GM edits only current values (maxima come from the sheet), through the API's `editResources`, which reapplies them to saves with an older `meta.gmRev`.
- Saves shared with the campaign go through `sharedSave` (private texts removed). A new private text field in the save must be added there.
- Statuses count down at the end of their holder's turn (handbook p. 11).
- Regeneration: the app counts only what comes from the flow of turns and time. The handbook rules that change it are data in `packages/campaign/src/renewalRules.ts` (counted by itself, asked once a day, or asked in the turn); the question's words are in web `campaign/renewal/ownRenewal.ts`. Ask with one full-screen question (`RenewalQuestion`: source, question, result on each answer), never with switches or a settings dialog. Points from using, channelling or failing abilities, hits, upkeep and items are the player's, on the bar. Every owned entry whose standing effect is left to the player (points on an event, charges, numbers the sheet does not add) carries a small mark (`ManualMark`; the reviewed lists and what does not belong there are in `components/abilities/manualEntries.ts`). Once the app counts one, take it off the list. The counting is only in `renewal.ts`, shared by the API (which writes the save) and the sheet. The API has no handbook engine: the save's envelope names the owned rules (`meta.renewalIds`).
- Energia and Gniew are two separate resources everywhere (character, save, limits, renewal): `resources.energy` is always Energia, `resources.rage` always Gniew, and each exists only when the character has it (a warrior has no `energy`). Never tell them apart by class or name. Who has which, and the maxima, is `domain/engine/pools.ts` (from owned handbook entries). Triumf and Moc Runiczna are known class resources with their own keys (`resources.triumph`, `resources.runicPower`, `domain/engine/classResources.ts`), the same ids handbook costs use; the player's own ones are the list `resources.custom` (`{id, name, current, max, icon?, color?}`), changed only by the player. `domain/character/extraPools.ts` gives both to the UI.
- Most of a campaign is role-play, not fighting: between fights nothing on the page speaks of one (no initiative, no "before/after the fight"). Initiative exists only while `state.rolling` (`callInitiative` until `startCombat` or `cancelInitiative`).
- The fight is driven only from `FightBar` (page header; GM's stays under the top bar while scrolling): one main button starts it and ends turns, a click on a waiting picture gives the turn; rows have no such button. Every participant is one DOM element there for the whole fight, moved by CSS and `tokenMotion.ts`; never remount or reorder them, and animate only opacity and transforms. A new round shows `RoundCurtain`. Health is typed in a popover (`ResourceValue`), a creature without a maximum pulls it out (`MaxPull`); health of enemies and NPCs is coloured by condition, the same as the players' heart; an ally's is plain, because players read its numbers.
- `gmPlace.ts` says whether the user is now a GM of a campaign or a character (the last one opened): the top bar shows it and leads back to it, and `FormulaText` leaves formulas as they are for a GM. The GM's switch to the players' view is in the top bar (`playerView.ts`), never on the page.

## Layout (pnpm workspace)
- `apps/web` — the app; all `src/...` paths below are relative to `apps/web`.
- `packages/handbook` — handbook domain files (`content/`), types, validator (`node packages/handbook/scripts/validate.ts`).
- Content files are typed TS modules (`const data: RaceFile = {...}; export default data;`, file types in `packages/handbook/src/content.ts`), listed in `content/index.ts` (`CONTENT_FILES`); typecheck checks their shape. Never add JSON rule data.
- Handbook data comes from `@wrpg/handbook` (`CONTENT_FILES` and the catalog `packages/handbook/src/catalog.ts` computes at import: `HANDBOOK_ENTRIES`, `HANDBOOK_GRANTS`, `ENGINE_ABILITY_INDEX`, `ABILITY_TEXT_INDEX`, `SEARCH_ALIASES`), loaded eagerly everywhere (sheet, wizard, wiki); no JSON rule data, no dynamic imports of handbook data.
- Wiki code: `apps/web/src/wiki`. Its indexes are built once at import: `wiki/lib/handbookIndex.ts` (full entries) and `wiki/lib/wikiIndex.ts` (listing summaries).
- Handbook text links: `[[visible text|kind:entry_id]]` for manual wiki links (inflections, unquoted terms); see `packages/handbook/FORMAT.md` › Entry links. Parser: `packages/handbook/src/links.ts`.
- Routing: react-router in `apps/web/src/App.tsx`; sheet tabs in `components/shell/SheetView.tsx`. The top bar shows only the place you are in (`AppTopBar`); every other place is in `AppMenu`. A player's fight follows them on every page in the `TurnDock` (`campaign/components/TurnDock.tsx`: whose turn, round, order, end turn); battle mode keeps only their own statuses (`FightPanel.tsx`). The table tools ("Helpery") are a top bar popover on the sheet (`components/helpers/HelpersButton.tsx`).

## Non-obvious invariants (keep)
- The sheet is derived at runtime by `src/domain/engine`; saves hold only player choices, never derived values. Keep `src/domain/character/v1Saves.golden.test.ts` green or extend its allowlist.
- `Character.isCreated` gates app: `false` wizard, `true` normal tabs.
- Race/origin/class/path immutable after creation; change requires reset/new character.
- Existing localStorage chars migrated with `isCreated: true`.

## UI (design system)
- No component library: build on `@/ui`. If a primitive is missing, add it there (tokens only, story required) instead of hand-rolling it in the feature.
- Reusable UI lives in `src/ui` and is imported from `@/ui`: `ui/primitives` (Box/Stack/Group/Text/Button/IconButton/Badge/Card/IconMark/Segmented/ChoiceList/Tabs/Table/Tooltip/Popover/Menu/Dialog/Sheet…), `ui/composites` (UiTile, Stat, Readout/FactStrip, MarkerList/InlineList, ActionCard, EmptyState…), `ui/tokens.css`. `src/ui` stays domain-free (no `@/store`, `@/lib`, `@/data`, `@/wiki`, `@/components`); domain-aware shared pieces go in `src/components/shared`. Enforced by `src/ui/uiBoundary.test.ts`.
- Colours are semantic only: `--text-*`, `--bg-*`, `--border*`, `--tone-{accent,neutral,success,warning,danger,info,magic}`. Never `--palette-*` or hex in components; the accent is `--accent-0..9` (future user theme). Showcase: Storybook › Shared/Foundations/Tokens.
- A dark place on the light page (the GM's screen, `GmScreen`) is `data-surface="night"` (`tokens.css`): it re-points the semantic tokens, so components inside need no dark styles of their own. `data-surface="day"` inside it puts the light tokens back: the creatures' cards on the GM's screen are the same paper as on the table, so a dragged card never changes colours.
- The GM's board (`GmBoard`) moves rows without React: `rowDrag.ts` holds one (nothing renders until the drop), `rowMotion.ts` slides the rest (FLIP) after every change of the order. The GM's screen has the height the GM pulled it to (`screenResize.ts`, also without React) and its leaves scroll (`ScrollShade`): adding a creature never moves it. Showing and hiding on the board is only dragging (the handle works from the keyboard too), no eye buttons. Anywhere above the screen is the table and anywhere on it is behind it. Creatures and materials are held the same way: the thing itself in the hand with an eye on its corner (`heldMark.ts`), a mark where it lands, and the whole other side lit (`data-peek`/`data-reveal`/`data-target` on the screen), never a label or button saying "drop here"; a folded screen opens a crack (`data-peek`) while something is held. Its rule cribs are `campaign/ruleCrib.ts`, always handbook text.
- Primitives take no style shorthand props at all (no `w`/`maw`/`pos`/`m`/`p`/`c`/`fw`…). Space with a parent `gap` or Card `padding`; size/position with `style` or a CSS-module class (a className always beats primitive defaults: primitive CSS is zero-specificity `:where()`). Colour via semantic `tone` (actions, badges) or `color` (Text).
- `Text` inherits everything you leave out (size, weight, colour) and cascades what you set, like CSS. Props: `as` (`p` default, `span` for inline runs), `size`, `weight` (regular/medium/semibold/bold/black), `color`, `align`, `truncate`, `lineClamp`.
- No all-caps text: no `text-transform: uppercase`, no tracked small-caps labels, no caps-only typefaces. Headings, names and big numbers use `--font-display` (Alegreya, sentence case; big numbers add `lining-nums tabular-nums`); small labels are sentence case, sans, `--fs-xs` or larger, weight 600, muted, no letter-spacing. Abbreviations that are capitals in the source (WS, AGY, PU) stay as written.
- `IconButton` requires `tooltip` (a string also becomes its aria-label); pass `tooltip={null}` + `aria-label` only when the icon is self-evident.
- Tooltips: only `Tooltip` from `@/ui` (no native `title=` hints).
- Custom clickable areas (rows, avatar triggers): `PlainButton` (reset native button). A card with tooltips or buttons of its own is not wrapped in one: put the toggle (`aria-pressed`) in its header.
- Before hand-rolling a styled block, use the existing piece: label+value card → `Stat`; header counter or row of facts → `Readout`/`FactStrip`; 2–4 short pick-one options or a filter → `Segmented`; pick one of a longer list → `ChoiceList`; a list of names → `MarkerList` (column) or `InlineList` (sentence with middots); icon in a tinted square → `IconMark`; clickable link/button card → `ActionCard`; "nothing here" → `EmptyState`; data table → `Table`. No pills: there is no Chip; set facts and lists as type (rules, small caps, markers), not as rows of rounded boxes.
- Sheet values are read first, edited second: show the result (total, rank pips, text), never a wall of inputs. Edit one thing in a `Popover` on the value itself, a whole section in a `Dialog` behind a header pencil, a lone number with `NumberInput variant="inline"`, free text with `TextPad`. One way to edit a value: no table or dialog repeating what its popovers already edit. Computed numbers show the result for this character, with the formula in a `FormulaBreakdown` tooltip (`lib/statBreakdowns.ts`). Opening an editor must not move the page.
- Every new, reworked or redesigned component gets a story (`*.stories.tsx` next to it; `pnpm storybook`). Group by route: `Home`, `Creation`, `Sheet/<tab>`, `Wiki`, `App shell`; truly shared pieces under `Shared/` (`Foundations`, `Primitives`, `Overlays`, `Composites` for `src/ui`, `Domain` for `components/shared`).
- Modals: `ResponsiveDialog` (`components/shared`) is a `Dialog` on desktop and a bottom `Sheet` on tablets/phones; `ModalLayer` only for a modal that draws its own frame (quick find). Dropdown of actions → `Menu`; sibling sections of a panel → `Tabs`; a message from anywhere, also outside React → `showToast`.
- `SimpleGrid minColWidth` stretches items over the row; open-ended card galleries add `keepEmptyColumns`.
- A `@container x` rule never restyles the element that is container `x`: put the layout on an inner wrapper. Cards of one list must not each pick a layout by their own width; let the view or viewport decide.
- An editor with a debounced save must `flush()` on unmount, never `clear()`.
- Visual changes are done only after you have looked at them. Typecheck/lint/tests can't catch layout bugs. Run the app (`pnpm dev`) or the story (`pnpm storybook`), screenshot at desktop width (~1400px) and phone width (~400px), and check width use, alignment, overflow. Say in your report what you looked at; if you couldn't render it, say so plainly instead of implying it's done.

## Canonical sources
- Rules (races, origins, classes, paths, talents, abilities, grants): `packages/handbook` only. There is no v1 rule data in the app any more.
- Rule text, stat formulas and rule tables on the sheet (tooltips, BUM, skill prices, starter weapon stats): read them with `src/lib/handbookRules.ts`, never retype them. A number the handbook only gives in prose may be typed in code, with its sentence checked in `handbookRules.test.ts`.
- Runtime engine: `src/domain/engine/derive.ts` (inputs in `inputs.ts`); path levels/talent tiers: `src/domain/engine/progression.ts`.
- Ability text/price/requirements: `src/domain/abilities/handbookAbilities.ts`; buy book access: `src/domain/abilities/abilityBook.ts`.
- Carried items (weapons, armor, backpack) are one list, `character.gear`: types, worn armor and load in `src/domain/character/gear.ts`; the numbers an item adds to the sheet in `src/domain/character/gearEffects.ts`. An item saves only its text and which written bonuses are on. Saddlebags are not a second list: `GearItem.carriedBy` names the companion that holds the item, and then it weighs nothing on the character and gives nothing (`isOnCharacter`). Move items with `moveGear`; bags and their capacity are in `src/domain/companions/bags.ts`.
- Creation options (races/origins/classes/paths): `src/domain/character/creationOptions.ts`; starter kits (app data, the handbook only has prose): `src/data/starterKits.ts`.
- Companions (mounts and summons on the sheet): `src/domain/companions` (catalogue from handbook creatures, stats shown per companion); saves keep the creature id plus the player's changes, a custom companion keeps its own stats. The player's changes ("Modyfikacje", one form per companion: `35` sets, `+5` adds) are `companion.modifications`, put on the block only when shown (`companionModifications.ts`, through `companionView`), never written into it. `CompanionDetails` shows any companion from its owner's values, so the campaign uses it for other players' ones; there the GM edits only current Życie (`companion:<id>` in `editResources`), under the owner's row (`CompanionRows`). Riding modifiers: `src/domain/engine/riding.ts`.
- Mount comparison: `src/components/shared/MountTable.tsx`, shown on `/wiki/wierzchowce` and in the mount supplement.
- Save versions and pure migration steps: `src/domain/save/saveV2.ts`, `src/domain/save/migrations/*`.
- v1 saves: `src/domain/save/migrateV1.ts` + frozen tables in `src/domain/save/v1/`. Migrator-only; never import them from sheet code, never regenerate them.

## ID-first rules (strict)
- Use ID types from `src/types/enums.ts` (`RaceId`, `OriginId`, `ClassId`) and `HandbookSchoolId` from `src/domain/engine/derive.ts`; they are handbook entry ids (`race:…`, `class:…`, `abilitySchool:…`).
- Persist/use IDs, not labels; no name-keyed fallbacks unless explicitly requested.
- Never rename an existing persisted ID/key (handbook entry ids, `grantChoices` keys, `skillKey`). Changing labels is safe; changing persisted IDs corrupts save compatibility.
- Avoid `Record<string, ...>` for race/origin/class/school maps; use typed records.
- Catalog ability (`abilityId`) => persist only `abilityId`, ownership and the player's note (`helperNote`). Never override its name/text/cost: the engine applies path changes (renames, a transformation's own text, cost/cooldown ops shown in the card's stat rows); a GM's or player's change goes in the note.
- Custom ability (no `abilityId`, e.g. GM-granted) => persists its own name/description/type/cost.
- A quest ability (`quest` on the entry) gives its grants only once it is done: rules and counters in `src/domain/quests/quests.ts`, the player's marks in `character.quests`, state for the UI in `derived.quests`. The "Zielarz" quests have no marks: the Herbalizm counter (`alchemy.herbalismPrepSpentTotal`) alone completes them, on the alchemy page and on a card alike. A task the app cannot fully see is counted by the player, never guessed.
- Player picks inside a grant (class characteristic, starter ability, skill package, Loa, path-level choices) persist in `grantChoices[choiceKey(entryId, choiceId)]` as the option id.

## Abilities, schools, paths
- Saves store handbook ids only: abilities (`ability:<school>:<slug>`, `talent:…`, `pathOption:…`), `pathOptionIds`, `talentIds`, identities. v1 ids exist only in the save migrators.
- Define character grants inline on their entries in `packages/handbook/content/`. A standing bonus is always a grant, also one that grows with another number (`per`) or changes a number with its own formula (`derivedStat`: Odwaga, critical chance, Obciążenie, UM); it then shows under its source in the breakdowns (`statBreakdowns.ts`, `maxBreakdown.ts`) by itself.

## Validation commands
- Package manager: `pnpm`.
- Default post-change validation: `pnpm lint:fix`. It reformats JSON: list byte-compared fixture dirs in `biome.json` › `files.ignore`.
- If handbook data or grants changed: also run `pnpm validate:handbook` and `pnpm test`.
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
