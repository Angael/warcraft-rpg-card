# Class Paths TODO

Last updated: 2026-02-16
Status legend: `[ ]` pending, `[~]` in progress, `[x]` done

## 1. Parsing and source modeling
- [ ] Define normalized schema for class path data (`class -> path -> level -> options/effects`).
- [ ] Add parser utility for `public/warcraft-rpg-9.2.0.txt` scoped to `ŚCIEŻKI KLASOWE`.
- [ ] Implement normalization pass for PDF artifacts (page markers, broken lines, interleaved columns).
- [ ] Extract all path definitions into versioned data file(s) under `src/data/paths/`.
- [ ] Add parser validation report (missing levels, malformed choices, unresolved references).
- [ ] Manually validate at least one path per class against source text.
- [ ] Validate `Gladiator` path end-to-end against source sample.

## 2. Domain and persistence
- [x] Add `Character` field(s) for creation-time class choices history (read-only).
- [x] Add `Character` field(s) for class path decision history (read-only).
- [x] Add `Character` field(s) for pending unresolved path decisions (for level-up flow).
- [x] Add source metadata for abilities granted by path bonuses.
- [ ] Add save migration for old JSON and localStorage entries.
- [ ] Bump save/app version once schema changes are finalized.

## 3. Creation wizard
- [x] Upgrade path step from "optional select only" to "select + level 1 decision resolver".
- [x] Enforce class-path selection policy (required if class has paths).
- [x] Persist level 1 path decisions to immutable history.
- [x] Apply supported level 1 grants via grant engine.
- [x] Mark unsupported effects as unresolved/manual notes in history.

## 4. XP and level-up choice modal
- [x] Add pre-commit level-up projection service that returns unlocked decision points.
- [x] Add modal for "choose one/two/etc" decisions.
- [x] Support chained decisions when multiple levels are gained at once.
- [x] Prevent XP commit until required decisions are completed.
- [x] Persist resolved choices in path decision history.

## 5. UI tab changes (`Klasa`)
- [x] Add new app tab and route: `Klasa`.
- [x] Move `Talenty` UI from `Umiejętności` to `Klasa`.
- [x] Add read-only section: class choices made in creation.
- [x] Add read-only section: class path choices made at each level.
- [x] Keep editing restrictions explicit in UI text.

## 6. Abilities integration
- [x] Extend ability model with source badge metadata.
- [x] Render class-path badge in `Zdolności` list cards/rows.
- [x] Ensure filtering/search still works with badge rendering.
- [~] Verify import/export persistence for badge metadata.

## 7. Compatibility and quality
- [ ] Resolve class/path naming normalization (`Łotr` vs `Łotrzyk`, duplicates).
- [~] Add targeted tests for parser and level-up decision resolver.
- [x] Run `pnpm lint:fix` after implementation batches.
- [ ] Update `APP_CHANGELOG` in Polish for user-visible changes.

## 9. Current implementation coverage
- [x] Seed structured class-path decision data for `Wojownik -> Gladiator`.
- [ ] Expand structured data coverage to all classes and paths from source text.
- [x] Add coverage gate test: all paths from `WOW_SPECIALIZATIONS_BY_CLASS` must exist in `CLASS_PATH_DEFINITIONS`.
- [~] Keep `pnpm test` green by expanding `CLASS_PATH_DEFINITIONS` coverage (currently failing intentionally until full data is added).

## 10. Resource UI interludes
- [x] Add editable max bonus modifier for `Zdrowie`, `Energia`, `Kondycja` from resource cards.
- [x] Show current max bonus modifier next to each edited resource.
- [x] Remove manual editing of energy resource name from UI.

## 11. Class tab readability interludes
- [x] Remove duplicated selected-option text in `Decyzje ścieżki (read-only)`.
- [x] Remove redundant `Manualne efekty:` line when badges already mark manual handling.
- [x] Rename badges to `Zaaplikowane` and `Wymaga manualnej zmiany`.

## 8. Open product decisions (needs confirmation)
- [ ] Decide if non-automatable path effects are stored as read-only textual effects only.
- [ ] Decide if non-automatable path effects use partial calculators plus textual remainder.
- [ ] Decide if talents remain editable in `Klasa` or become partially read-only.
- [ ] Decide UX for backfilling missed decisions on imported high-level characters.
