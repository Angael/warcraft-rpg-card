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
- [ ] Add parameterized decision payloads (e.g. `+5 wybranej Cechy` -> selected stat).
- [ ] Support mixed effects in one option:
- [ ] `Zdolność` + stat bonus.
- [ ] `Zdolność` + resource max changes.
- [ ] stat bonus + resource max changes.
- [ ] Ensure ability-type effects are tagged (`Zdolność`) in decision rendering.

## 3. `Klasa` tab decision workflow
- [x] Add `Klasa` tab and route.
- [x] Move `Talenty` from `Umiejętności` to `Klasa`.
- [ ] Render unresolved decision slots with centered CTA button.
- [ ] Allow creating decision in-slot.
- [ ] Allow editing existing decision.
- [ ] Allow deleting existing decision.
- [ ] Change tile title from static to `${class} - ${path}`.

## 4. Leveling UX (new direction)
- [ ] Remove forced decision modal from XP flow.
- [ ] Add lightweight notification/banner when new decisions are available.
- [ ] Add quick navigation from notification to `Klasa` tab.

## 5. Automatic apply/rollback engine
- [x] Apply basic automatic grants from selected options.
- [ ] Rework to replay/recompute model for deterministic rollback.
- [ ] On decision delete: rollback auto-applied effects.
- [ ] On decision edit: rollback previous and apply new values.
- [ ] On level decrease: remove out-of-range decisions and rollback their effects.
- [ ] Keep max HP/Energy/Kondycja synchronized with applied decision effects.

## 6. Abilities integration
- [x] Ability model supports path badge metadata.
- [x] `Zdolności` UI shows class-path badge.
- [ ] Ensure path decision ability grants are inserted/removed through unified engine.
- [ ] Verify import/export compatibility for ability badge + decision payloads.

## 7. Migration and quality
- [ ] Add explicit save migration/version bump for new decision payload shape.
- [ ] Add targeted tests:
- [ ] decision apply + edit + delete rollback.
- [ ] level decrease rollback.
- [ ] selector-based decisions (`wybrana Cecha`).
- [x] Run `pnpm lint:fix` after each implementation batch.

## 8. UI interludes (done)
- [x] Resource cards: editable max bonus modifier for HP/Energy/Kondycja.
- [x] Remove manual energy-name editing.
- [x] Decision badges renamed to `Zaaplikowane` / `Wymaga manualnej zmiany`.
- [x] Removed duplicated text in read-only decision cards.
