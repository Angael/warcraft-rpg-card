# Class Paths TODO

Last updated: 2026-02-16
Status legend: `[ ]` pending, `[~]` in progress, `[x]` done

## 1. Data extraction and coverage

- [x] Add strict test gate: each path from `WOW_SPECIALIZATIONS_BY_CLASS` must exist in `CLASS_PATH_DEFINITIONS`.
- [ ] Expand `CLASS_PATH_DEFINITIONS` to all classes and paths.
- [ ] Add parser utility for `ŚCIEŻKI KLASOWE` extraction from `public/warcraft-rpg-9.2.0.txt`.
- [ ] Resolve naming normalization map (`Łotr`/`Łotrzyk`, duplicates).
- [ ] Keep `pnpm test` green after each added path batch.

## 2. Decision model capabilities

- [x] Persist decision history in character state.
- [x] Add parameterized decision payloads (e.g. `+5 wybranej Cechy` -> selected stat).
- [ ] Support mixed effects in one option:
- [ ] `Zdolność` + stat bonus.
- [ ] `Zdolność` + resource max changes.
- [x] stat bonus + resource max changes.
- [x] Ensure ability-type effects are tagged (`Zdolność`) in decision rendering.

## 3. `Klasa` tab decision workflow

- [x] Add `Klasa` tab and route.
- [x] Move `Talenty` from `Umiejętności` to `Klasa`.
- [x] Render unresolved decision slots with centered CTA button.
- [x] Allow creating decision in-slot.
- [x] Allow editing existing decision.
- [x] Allow deleting existing decision.
- [x] Change tile title from static to `${class} - ${path}`.

## 4. Leveling UX (new direction)

- [x] Remove forced decision modal from XP flow.
- [x] Add lightweight notification/banner when new decisions are available.
- [x] Add quick navigation from notification to `Klasa` tab.

## 5. Automatic apply/rollback engine

- [x] Apply basic automatic grants from selected options.
- [ ] Rework to replay/recompute model for deterministic rollback.
- [x] On decision delete: rollback auto-applied effects.
- [x] On decision edit: rollback previous and apply new values.
- [x] On level decrease: remove out-of-range decisions and rollback their effects.
- [x] Keep max HP/Energy/Kondycja synchronized with applied decision effects.

## 6. Abilities integration

- [x] Ability model supports path badge metadata.
- [x] `Zdolności` UI shows class-path badge.
- [x] Ensure path decision ability grants are inserted/removed through unified engine.
- [ ] Verify import/export compatibility for ability badge + decision payloads.
- [x] Replace school architecture with direct per-school ability catalogs (no `RAW_CLASS_ABILITY_BOOK_BY_CLASS`, no `index-internal`).
- [x] Change school ids/lookup keys to snake_case and keep display names in school definitions.
- [x] Remove legacy `fromClassAbilityBook` path-grant mode and keep only explicit ability references/object pointers.
- [x] Keep class->schools mapping simple and direct; remove fallback helper mapping (`toSchoolDefinition`).
- [x] Add dev-only autofill of base `Cechy` pool in character creation wizard.

## 7. Migration and quality

- [ ] Add explicit save migration/version bump for new decision payload shape.
- [x] Add targeted tests:
- [x] decision apply + edit + delete rollback.
- [x] level decrease rollback.
- [x] selector-based decisions (`wybrana Cecha`).
- [x] Run `pnpm lint:fix` after each implementation batch.

## 9. Live progress log

- [x] 2026-02-16: `ExperiencePanel` changed to notification-only flow (no blocking decision modal).
- [x] 2026-02-16: XP set/add now refreshes pending decisions from unresolved slots.
- [x] 2026-02-16: Level decrease now prunes out-of-range decisions and rolls back auto-applied effects.
- [x] 2026-02-16: `ClassTab` now renders unresolved decision slots with centered `Podejmij decyzję`.
- [x] 2026-02-16: `ClassTab` supports decision create/edit/delete with rollback/apply engine.
- [x] 2026-02-16: Parameter inputs added to decision modal for selector-based effects (`wybrana Cecha`).
- [x] 2026-02-16: Decision cards simplified to remove duplicated name/description text blocks.
- [x] 2026-02-16: Decision badges unified (`Zaaplikowane` / `Wymaga manualnej zmiany`) plus `Zdolność`.
- [x] 2026-02-16: Creator step for path no longer auto-commits level 1 decision; it queues pending decision for `Klasa`.
- [x] 2026-02-16: Validation run: `pnpm lint:fix` passed after refactor.
- [~] 2026-02-16: Validation run: `pnpm test` still fails on intentional coverage gate (missing path definitions outside current Gladiator subset).
- [x] 2026-02-16: Added `src/lib/classPathDecisions.test.ts` for apply/edit/delete/prune and selector-based decisions.
- [x] 2026-02-16: New decision-engine tests pass (`3/3` in `classPathDecisions.test.ts`).
- [x] 2026-02-16: XP notification now opens `Klasa` tab in-app (without full page reload).
- [x] 2026-02-16: Gladiator `Specjalizacja:*` options now grant path abilities (including `Specjalizacja: Topory`) that are removed on edit/delete.
- [x] 2026-02-16: Rollback now restores previous skill ranks from decision-applied deltas (fix for `Parada` revert on `Zawodowiec` change).
- [x] 2026-02-16: Added regression tests for specialization ability replacement/removal and skill-rank rollback.
- [x] 2026-02-16: Validation update: `classPathDecisions.test.ts` now has `5` passing tests; global `pnpm test` remains red only on class-path coverage gate.
- [x] 2026-02-16: Badge policy updated in `Klasa`: only `Aplikowane automatycznie` and `Zdolność` are shown.
- [x] 2026-02-16: Remaining Gladiator manual-only options were migrated to ability grants to match new badge policy.
- [x] 2026-02-16: Gladiator poziom 16 changed to grant both effects together (`Mistrz Areny` + `+2 STR` + `+2 CHA`) with full equation description.
- [x] 2026-02-16: Added full path definition for `Łotr - Truciciel` (levels 1/4/9/13/16/21, with equations and formulas kept in descriptions).
- [x] 2026-02-16: Added full path definition for `Druid - Druid Kła` (levels 1/4/9/12/17/22, with full effect text).
- [x] 2026-02-16: Validation after adding `Truciciel` and `Druid Kła`: `lint:fix` passed, coverage-gate test still expectedly red (missing paths reduced to 82).
- [x] 2026-02-16: `ClassTab` section renamed to `Statystyki startowe` and now mirrors wizard summary sources (race/origin/class stats, skills, abilities).
- [x] 2026-02-18: `Truciciel` lvl 1 now grants `Trucizny na Bronie` via canonical ability-book lookup (no duplicated custom text), and alchemy entries are mapped as abilities (`Herbalizm`, `„Specyficzne Wywary”`).
- [x] 2026-02-18: Added regression test for class-book-resolved path abilities (`classPathDecisions.test.ts`).
- [x] 2026-02-18: Reworked class ability architecture: `CLASS_ABILITY_BOOK` now maps class -> schools, and school definitions were moved to per-school files in `src/data/abilities/classes/schools/`.
- [x] 2026-02-18: Added persisted `unlockedClassAbilitySchools` in character abilities; path decisions can now unlock ability schools and rollback them.
- [x] 2026-02-18: Removed `hasTrucicielAlchemyUnlocked` UI hack; `AbilitiesTable` now reads unlocked schools from character state.
- [x] 2026-02-18: Truciciel lvl 1 grants now use ability object references (`ABILITY_*`) instead of name-string lookup.
- [x] 2026-02-18: Refactor complete: schools now contain full `abilities` objects (ability id -> ability object), class map points directly to school ids, and `raw` catalog was removed.
- [x] 2026-02-18: Removed `fromClassAbilityBook` grants; path grants now use explicit ability object references.
- [x] 2026-02-18: Added dev-only base Cechy autofill in character creation (`14,16,18,18,20,20,22,22,24`).

## 8. UI interludes (done)

- [x] Resource cards: editable max bonus modifier for HP/Energy/Kondycja.
- [x] Remove manual energy-name editing.
- [x] Decision badges renamed to `Zaaplikowane` / `Wymaga manualnej zmiany`.
- [x] Removed duplicated text in read-only decision cards.

## 9. Zdolności:

- Zdolności in /abilities should be grouped by race, origin, class path, and school, in this sorting order.
- Expand ability schema to include information about how they were granted. This will allow us to make puCost: undefined, and know that it wasn't customized but added for free by some source
- Make ability deletion require confirm, basic browser confirm will do fine.

## 10. /class:

- Remove description from decisions. So like:

```
{
  optionId: "truciciel-prawdziwy-alchemik",
  title: "Prawdziwy Alchemik",
  description:
    "Otrzymujesz dostęp do 3-ciego Kręgu Księgi Tajemnic Alchemicznych i 3 PU do wydania na zawartość tej Księgi.",
  grants: {
    abilities: [PATH_TRUCICIEL_ABILITIES.prawdziwy_alchemik],
  },
}
```

description here is redundant, because granted ability has it's own description.

- Add hover feature on abilities listed in "Efekty" section of decision cards, using HoverCard from Mantine.
  Usage example:

```
<HoverCard width={280} shadow="md">
  <HoverCard.Target>
    <Button>Hover to reveal the card</Button>
  </HoverCard.Target>
  <HoverCard.Dropdown>
    <Text size="sm">
      Hover card is revealed when user hovers over target element, it will be hidden once
      mouse is not over both target and dropdown elements
    </Text>
  </HoverCard.Dropdown>
</HoverCard>
```

Try to reuse as much as posible when displaying abilities.

- I can see some issue in Efekty in a decision card: "+5 do wybranej cechy (selectedCharacteristic)"
