# Class Paths Implementation Plan

Last updated: 2026-02-16
Owner: Codex + user
Status: Active (direction changed)

## Scope
- Parse and model class path bonuses by level from `public/warcraft-rpg-9.2.0.txt` (`ŚCIEŻKI KLASOWE`).
- Keep level-up UX lightweight: show notification only when new class-path decisions are available.
- Move decision execution to `Klasa` tab (`Decyzje ścieżki`) with actionable slots.
- Support creating, editing, and deleting decisions.
- Apply reversible effects:
  - auto-apply modifiers when decision is set,
  - auto-rollback when decision is deleted or character level is lowered below decision level.
- Distinguish manual vs automatic effects clearly.
- Treat path-provided passive/active abilities as abilities in `Zdolności` with path badge.

## Product Direction (supersedes previous modal-first flow)
1. Leveling:
- XP update does not open forced modal.
- If new unresolved decisions exist, show notification/banner and point user to `Klasa`.

2. `Klasa` tab:
- `Decyzje ścieżki` is the source of truth for making decisions.
- Each level decision appears as:
  - unresolved slot (empty state + centered button),
  - resolved slot (chosen options + effects),
  - editable/deletable state.

3. Decision forms:
- Support mixed effect bundles in one option:
  - ability grant (`Zdolność` badge),
  - stat changes,
  - max resource changes (HP/Energy/Kondycja),
  - selectable stat bonuses (e.g. `+5 wybranej Cechy`),
  - multiple effects together in one selection.

4. Reversibility:
- Decisions must be deterministic and replayable from source data.
- Lowering level must remove out-of-range decisions and roll back all auto-applied effects.

## Source boundaries
- Start anchor: line containing `ŚCIEŻKI KLASOWE`.
- End anchor: first `UMIEJĘTNOŚCI PODSTAWOWE` heading after paths.

## Architecture
1. Path definition model:
- Structured `class -> path -> decision(level) -> options`.
- Option supports:
  - direct numeric grants,
  - ability grants,
  - select-input requirements (e.g. choose characteristic),
  - manual-only informational effects.

2. Character progression model:
- `pathDecisionHistory` stores chosen options + parameters selected by user.
- Replace incremental side-effect mutation with replay-friendly approach:
  - base character + applied decisions in level order = final state.

3. Application engine:
- Unified applier computes deltas for:
  - characteristics,
  - resources max bonuses,
  - ability insert/update with path badges.
- Unified rollback by recomputation when decisions are edited/deleted/invalidated by level.

## Milestones
### M1 - Data completeness
- Expand `CLASS_PATH_DEFINITIONS` to all paths.
- Keep coverage test strict (`WOW_SPECIALIZATIONS_BY_CLASS` parity).

### M2 - Decision model upgrade
- Add parameterized choices for “wybrana Cecha” and similar selectors.
- Encode multi-effect decisions in one option definition.

### M3 - `Klasa` decision workspace
- Render unresolved slots with centered CTA.
- Add decision create/edit/delete flows.
- Show “Zdolność” badge for ability-type decision effects.

### M4 - Leveling notification only
- Remove forced decision modal from XP flow.
- Add “new decisions available” notification with navigation to `Klasa`.

### M5 - Reversible progression
- Implement rollback on:
  - decision delete/edit,
  - level decrease.
- Ensure auto-applied effects are always synced with current decisions.

### M6 - Validation and migration
- Save migration for new decision payload shape.
- Tests for:
  - decision application,
  - rollback and recompute,
  - selector-based decisions.

## Known constraints
- Manual-only effects remain text guidance and are not auto-simulated.
- Permanent max HP/Energy/Kondycja effects must be represented in actual max values (not note-only).
- Naming normalization (`Łotr` vs `Łotrzyk`) must be centralized before full data import.

## Working agreement
- Update `docs/class-paths/TODO.md` during each batch.
- Append major direction/risk changes to `docs/class-paths/DECISIONS_AND_RISKS.md`.
- Keep `APP_CHANGELOG` entries in Polish for visible product changes.
