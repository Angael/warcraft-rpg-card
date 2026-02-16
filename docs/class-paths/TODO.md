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
- [ ] Add `Character` field(s) for creation-time class choices history (read-only).
- [ ] Add `Character` field(s) for class path decision history (read-only).
- [ ] Add `Character` field(s) for pending unresolved path decisions (for level-up flow).
- [ ] Add source metadata for abilities granted by path bonuses.
- [ ] Add save migration for old JSON and localStorage entries.
- [ ] Bump save/app version once schema changes are finalized.

## 3. Creation wizard
- [ ] Upgrade path step from "optional select only" to "select + level 1 decision resolver".
- [ ] Enforce class-path selection policy (required if class has paths).
- [ ] Persist level 1 path decisions to immutable history.
- [ ] Apply supported level 1 grants via grant engine.
- [ ] Mark unsupported effects as unresolved/manual notes in history.

## 4. XP and level-up choice modal
- [ ] Add pre-commit level-up projection service that returns unlocked decision points.
- [ ] Add modal for "choose one/two/etc" decisions.
- [ ] Support chained decisions when multiple levels are gained at once.
- [ ] Prevent XP commit until required decisions are completed.
- [ ] Persist resolved choices in path decision history.

## 5. UI tab changes (`Klasa`)
- [ ] Add new app tab and route: `Klasa`.
- [ ] Move `Talenty` UI from `Umiejętności` to `Klasa`.
- [ ] Add read-only section: class choices made in creation.
- [ ] Add read-only section: class path choices made at each level.
- [ ] Keep editing restrictions explicit in UI text.

## 6. Abilities integration
- [ ] Extend ability model with source badge metadata.
- [ ] Render class-path badge in `Zdolności` list cards/rows.
- [ ] Ensure filtering/search still works with badge rendering.
- [ ] Verify import/export persistence for badge metadata.

## 7. Compatibility and quality
- [ ] Resolve class/path naming normalization (`Łotr` vs `Łotrzyk`, duplicates).
- [ ] Add targeted tests for parser and level-up decision resolver.
- [ ] Run `pnpm lint:fix` after implementation batches.
- [ ] Update `APP_CHANGELOG` in Polish for user-visible changes.

## 8. Open product decisions (needs confirmation)
- [ ] Decide if non-automatable path effects are stored as read-only textual effects only.
- [ ] Decide if non-automatable path effects use partial calculators plus textual remainder.
- [ ] Decide if talents remain editable in `Klasa` or become partially read-only.
- [ ] Decide UX for backfilling missed decisions on imported high-level characters.
