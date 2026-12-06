# Bare-Min Agent Notes

Current major effort: #35 (derive the character at runtime, save only player choices; new engine in `src/domain/engine`, shadow mode only for now); keep `src/domain/character/v1Saves.golden.test.ts` green or extend its allowlist.

## Layout (pnpm workspace)
- `apps/web` — the app; all `src/...` paths below are relative to `apps/web`.
- `packages/handbook` — handbook JSON (`data/`), types, validator (`node packages/handbook/scripts/validate.ts`).
- Wiki code: `apps/web/src/wiki` (lazy chunk). Never import `wiki/lib/loadHandbook` or handbook entry data (`packages/handbook/data`) from eager sheet code. Exceptions, imported directly: engine rule data (`@wrpg/handbook/grants.json`, hand-curated) and the generated indexes `@wrpg/handbook/abilities.json` (mechanics) and `@wrpg/handbook/ability-text.json` (ability/talent/path option text for cards and the buy book).
- Handbook text links: `[[visible text|kind:entry_id]]` for manual wiki links (inflections, unquoted terms); see `packages/handbook/FORMAT.md` › Entry links. Parser: `packages/handbook/src/links.ts`.
- Routing: react-router in `apps/web/src/App.tsx`; sheet tabs in `components/shell/SheetView.tsx`.

## Non-obvious invariants (keep)
- `Character.isCreated` gates app: `false` wizard, `true` normal tabs.
- Race/origin/class/path immutable after creation; change requires reset/new character.
- Existing localStorage chars migrated with `isCreated: true`.

## UI (design system, Mantine phase-out)
- No new code can use Mantine; it's being phased out. Touching a file that uses Mantine: prefer migrating what you touch.
- Reusable UI lives in `src/ui` and is imported from `@/ui`: `ui/primitives` (Box/Stack/Group/Text/Button/IconButton/Badge/Card/Chip/IconMark/Table/Tooltip…), `ui/composites` (UiTile, Stat, ActionCard, EmptyState, LegendInputGrid…), `ui/tokens.css`. `src/ui` stays domain-free (no `@/store`, `@/lib`, `@/data`, `@/wiki`, `@/components`, Mantine); domain-aware shared pieces go in `src/components/shared`. Enforced by `src/ui/uiBoundary.test.ts`.
- Colours are semantic only: `--text-*`, `--bg-*`, `--border*`, `--tone-{accent,neutral,success,warning,danger,info,magic}`. Never `--palette-*` or hex in components; the accent is `--accent-0..9` (future user theme). Showcase: Storybook › Foundations/Tokens.
- Primitives are not a Mantine clone: no style shorthand props at all (no `w`/`maw`/`pos`/`m`/`p`/`c`/`fw`…). Space with a parent `gap` or Card `padding`; size/position with `style` or a CSS-module class (a className always beats primitive defaults: primitive CSS is zero-specificity `:where()`). Colour via semantic `tone` (actions, badges) or `color` (Text).
- `Text` inherits everything you leave out (size, weight, colour) and cascades what you set, like CSS. Props: `as` (`p` default, `span` for inline runs), `size`, `weight` (regular/medium/semibold/bold/black), `color`, `align`, `uppercase`, `truncate`, `lineClamp`.
- `IconButton` requires `tooltip` (a string also becomes its aria-label); pass `tooltip={null}` + `aria-label` only when the icon is self-evident.
- Tooltips: only `Tooltip` from `@/ui` (no Mantine Tooltip/HoverCard, no native `title=` hints).
- Custom clickable areas (rows, avatar triggers): `PlainButton` (reset native button), not Mantine `UnstyledButton`.
- Before hand-rolling a styled block, use the existing piece: label+value → `Stat`; pill/tag/fact/filter toggle → `Chip`; icon in a tinted square → `IconMark`; clickable link/button card → `ActionCard`; "nothing here" → `EmptyState`; data table → `Table`.
- Every new, reworked or redesigned component gets a story (`*.stories.tsx` next to it; `pnpm storybook`). Groups: `Foundations`, `Primitives`, `Overlays`, `Composites`.
- Migrating off Mantine: load the `mantine-to-primitive` skill (`.claude/skills/mantine-to-primitive/SKILL.md`) first, and add any new lesson to it.
- Visual changes are done only after you have looked at them. Typecheck/lint/tests can't catch layout bugs. Run the app (`pnpm dev`) or the story (`pnpm storybook`), screenshot at desktop width (~1400px) and phone width (~400px), and check width use, alignment, overflow, dark mode. Say in your report what you looked at; if you couldn't render it, say so plainly instead of implying it's done.

## Canonical sources
- Class paths: `src/data/paths/classPathData.ts`.
- Grant ledger types: `src/types/grants/unified.ts`.
- Grant engine: `src/lib/grants/engine.ts`.
- Unified effects applier: `src/lib/grants/applyUnifiedEffects.ts`.
- Class path decision logic: `src/lib/classPathDecisions.ts`.
- Ability text/price/requirements: `src/domain/abilities/handbookAbilities.ts` (handbook ids; `lib/abilityCatalog.ts` is v1, migrator only).

## ID-first rules (strict)
- Use enum IDs from `src/types/enums.ts` (`RaceId`, `OriginId`, `ClassId`, `AbilitySchoolId`).
- Persist/use IDs, not labels; no name-keyed fallbacks unless explicitly requested.
- Never rename an existing persisted ID/key (`optionId`, `skillKey`, ability IDs, enum IDs). Changing labels is safe; changing persisted IDs corrupts save compatibility.
- Avoid `Record<string, ...>` for race/origin/class/school maps; use typed records.
- Catalog ability (`abilityId`) => persist only `abilityId`, ownership and the player's note (`helperNote`). Never override its name/text/cost: the engine applies path changes (renames, a transformation's own text, cost/cooldown ops shown in the card's stat rows); a GM's or player's change goes in the note.
- Custom ability (no `abilityId`, e.g. GM-granted) => persists its own name/description/type/cost.

## Abilities, schools, paths
- School file (`src/data/abilities/classes/schools/*`) exports one school object:
  - `id` snake_case, `name`, `abilities`.
- `ABILITY_SCHOOLS_BY_ID` keys must match school `id` exactly.
- Path abilities live at `src/data/abilities/paths/<class>/<path>.ts`.
- Path ability ID format: `path:<classSlug>:<pathSlug>:<abilitySlug>`.
- Class talent ID format: `class:talent:<classSlug>:<abilitySlug>`.
- In path decisions, reference ability objects (not inline ability defs, not string lookups), eg `PATH_X_ABILITIES.y` / `SCHOOL_X.abilities.y`.
- Skill rank grants use `skillKey` IDs, not localized names.
- Race/origin ability IDs currently generated at runtime in `src/lib/raceAbilityBook.ts` (`withEntryIds`), not hardcoded in book files.
- Saves store handbook ability ids (`ability:<school>:<slug>`, `talent:…`, `pathOption:…`); v1 ids exist only in the save migrators.
- If you add ability files (schools/paths/race books/talents), register in aggregator index or tests fail.

## Class ability book contract
- `CLASS_ABILITY_BOOK`: simple `ClassId -> AbilitySchoolId[]`.
- `getClassAbilityBook(classId, extraSchoolIds?)`: flatten default + extra unlocked schools.

## Validation commands
- Package manager: `pnpm`.
- Default post-change validation: `pnpm lint:fix`.
- If class-path defs changed: also run `pnpm test`.

## Logic file headers
- Add a short header comment at the top of every new or significantly edited logic file.
- Include: why the file exists, where it should be used, and optionally what should not live there.
- Skip this for pure data catalogs, tiny type-only files, and obvious framework entrypoints.

## Source handbook sync
- Keep version sync:
  - `apps/web/public/Warcraft-RPG-10.1.0.pdf`
  - `apps/web/public/warcraft-rpg-10.1.0.txt` (also read by the handbook validator)
