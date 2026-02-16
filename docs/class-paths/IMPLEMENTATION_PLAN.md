# Class Paths Implementation Plan

Last updated: 2026-02-16
Owner: Codex + user
Status: Planning

## Scope
- Parse and model class path bonuses by level from `public/warcraft-rpg-9.2.0.txt` (section `ŚCIEŻKI KLASOWE`).
- Add a dedicated `Klasa` tab with read-only history of class/path choices.
- Extend character creation so selected path immediately applies level 1 path decisions.
- Add a decision modal flow triggered by XP level-up when unresolved class path choices exist.
- Mark class-path-granted abilities with a badge naming the class path.
- Document logic gaps and future risks discovered during extraction/modeling.

## Current Baseline (important)
- Path in wizard is only a plain optional select; no path bonus application.
- XP add/set directly mutates level and XP with no pending-choice gate.
- Talents live in `Umiejętności` tab (`src/components/tabs/SkillsTab.tsx`).
- Abilities have no source metadata for class-path badge.
- Resource/combat schemas do not model many path-specific modifiers/effects.

## Architecture Direction
1. Data source pipeline:
- Build deterministic extraction layer from `warcraft-rpg-9.2.0.txt` -> normalized path JSON.
- Keep parsing source text and normalized output versioned in repo.

2. Domain model:
- Add typed model for:
  - class path definitions (levels, choices, grants, free-text effects),
  - per-character chosen path decisions (read-only history),
  - pending level-up decisions queue.
- Use stable IDs (`classId:pathId:level:choiceId`) to avoid name collisions.

3. Application flow:
- Wizard:
  - path selection required for classes that have paths,
  - resolve level 1 path choices immediately before creation finish.
- XP level-up:
  - detect newly unlocked path levels,
  - block final XP commit until required decisions are made in modal,
  - persist decision entries as immutable history.

4. UI:
- New `Klasa` tab:
  - section A: class choices from creation (stat/ability/advanced-skill picks),
  - section B: path decision history by level (read-only).
- Abilities list:
  - show badge with path name for abilities granted by path decisions.

## Source boundaries (current working assumption)
- Start anchor: `public/warcraft-rpg-9.2.0.txt` line containing `ŚCIEŻKI KLASOWE` (currently near line 3467).
- End anchor: first `UMIEJĘTNOŚCI PODSTAWOWE` heading after class paths (currently near line 11000+).
- Note: exact line numbers may shift when source text version changes.

## Proposed milestones
### M1 - Parser and data contract
- Define parser contract and normalized JSON schema.
- Implement robust text normalization for PDF-extracted artifacts (column break handling).
- Extract all class paths and levels into structured JSON.
- Manual validation pass on at least 1 path per class (Gladiator included).

### M2 - Store and schema expansion
- Extend `Character` with class/path decision history + pending decisions queue.
- Add save migration for older characters.
- Add source metadata on granted abilities (`sourceType`, `sourceClass`, `sourcePath`, `sourceLevel`).

### M3 - Wizard path level 1 decisions
- Replace optional-only path step with decision-aware step.
- Apply level 1 path grants at creation.
- Persist selected choices as immutable history records.

### M4 - Level-up decision modal
- Intercept XP updates when levels gained.
- Build decision resolver modal for "choose X of Y" and conditional branches.
- Commit XP update only after choices are resolved.

### M5 - `Klasa` tab and talents move
- Add `Klasa` tab route and UI.
- Move `Talenty` out of `Umiejętności` and into `Klasa`.
- Show creation class picks + path choices as read-only timeline.

### M6 - Ability badge and consistency
- Render class-path badge in abilities list.
- Ensure badged entries survive import/export and migrations.

### M7 - Hardening
- Regression checks for import/export and localStorage migration.
- Targeted tests for parser, level-up queue logic, and grants application.
- Update app changelog in Polish after product-visible milestones.

## Newly identified mutable variables not fully supported yet
- Separate/extra resource pools beyond `energy` and `other`:
  - `Gniew` coexistence with `Energia`,
  - path-specific pools (e.g. `Triumf`, `Ekscytacja`, `PE`, `WD`, `GP`, `Szaleństwo`).
- Dynamic caps and formulas:
  - max health/energy overrides from path bonuses,
  - conditional regeneration rules.
- Non-resource combat modifiers with stateful conditions:
  - parry/dodge/block conditional bonuses,
  - temporary armor/resistance stacks,
  - initiative/speed/movement formula modifiers.
- Action economy changes:
  - extra reaction types/charges,
  - free actions with constraints/cooldowns.
- Conditional book access and alternative PU pools:
  - "bonus PU only for specific books",
  - path branches and subpaths (e.g. split path at higher level).

## Known logical risks and future problems
- PDF text extraction is column-interleaved; "Poziom" blocks are frequently out of order.
- Some entries use conditional wording ("w zależności od...") requiring state context.
- Some path names repeat across classes (e.g. identical labels in different classes); IDs must include class.
- App class naming is inconsistent across files (`Łotr` vs `Łotrzyk`; enums include classes not in book paths). Normalization mapping is required.
- Current grants system (`applyGrants`) handles only stat/skill/ability additions; many path effects are not expressible as simple grants.
- Current talents behavior auto-creates editable slots by level; moving talents to `Klasa` may conflict with read-only design unless split into separate editable/read-only sections.
- XP can grant multiple levels at once; modal flow must resolve all unlocked path levels in deterministic order.
- Import/export compatibility risk is high once decision history and ability source metadata are introduced.

## Working agreement for tracking
- After each implementation session:
  - update `docs/class-paths/TODO.md` checkboxes,
  - append decision notes to `docs/class-paths/DECISIONS_AND_RISKS.md`,
  - if behavior changed for users, update `src/lib/appMetadata.ts` changelog (Polish).
