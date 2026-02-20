# TODO Talents

Last updated: 2026-02-20

## Scope

Implement class talent decisions (Wojownik, Łotr, Druid) as auto-applied grants with rollback, similar to class path decisions.

## Milestones

- [x] M1: Prepare tracking + conventions
  - [x] Add this TODO file
  - [x] Update AGENTS.md with `class:talent:*` ability ID rules
  - [x] Add class talent ability catalog scaffolding
- [x] M2: Data model for talent decisions and persisted history/pending state
  - [x] Add `src/types/talentProgression.ts`
  - [x] Add `talentDecisionHistory` and `pendingTalentDecisions` in character state
  - [x] Add model for school circle unlocks (`abilities.unlockedClassAbilityCircles`)
  - [x] Add model for hidden skill chance bonuses (`skillChanceBonusesByKey`)
- [x] M3: Talent grant/rollback engine (stats/resources/skills/abilities/schools/circles/points)
  - [x] Add `src/lib/talentDecisions.ts` with apply/replace/rollback/prune/pending logic
  - [x] Apply deterministic grants: stats/resources/armor/skills/hidden skill chance/abilities/schools/circles/points
  - [x] Add storage fields used by engine (`combatStats.armorBonusFromTalents`, `talentPointBonuses`)
  - [x] Include hidden skill chance in `getSkillChance()`
  - [x] Include free basic PU talent bonus in `SkillPointsPanel` totals
- [x] M4: Talent datasets for Wojownik, Łotr, Druid (all tiers/options)
  - [x] Define all tier decisions for 5/10/15/20/25 in `src/data/talents/*.ts`
  - [x] Add `class:talent:*` ability entries for all listed talent options
  - [x] Connect deterministic grants (where explicit) and runtime effect carrier abilities
  - [x] Wire class talent datasets into `CLASS_TALENT_DEFINITIONS`
- [x] M5: UI flow in Class tab for selecting/changing talents
  - [x] Replace manual `TalentsTable` editor with class decision picker modal
  - [x] Add support for changing talent choice (rollback + reapply)
  - [x] Show pending talent alerts in `ExperiencePanel`
  - [x] Recalculate pending talents on creation/level changes/path updates
- [x] M6: Wire talent effects into skill chance calculation and abilities filtering by school circle
  - [x] Skill chance now includes hidden talent bonus (`skillChanceBonusesByKey`)
  - [x] Filter class abilities by unlocked school circle in `AbilitiesTable`
  - [x] Show armor bonus from talents near armor field in `CombatTab`
- [x] M7: Tests, migrations, cleanup
  - [x] Add talent decision engine tests
  - [x] Keep backward-compatible migration defaults in store normalization

## Functional checklist

- [ ] Direct stat bonuses
- [ ] Resource max bonuses (HP/Energy/Stamina)
- [ ] Armor bonus field (visible next to armor value)
- [ ] Skill rank upgrades
- [ ] Hidden skill chance bonuses (separate from rank)
- [ ] Ability grants:
  - [ ] talent-unique abilities under `class:talent:*`
  - [ ] grants from existing school abilities
- [ ] School unlocks
- [ ] School circle unlocks per school (configurable level)
- [ ] Other points/resources: Triumf baseline, Preparation points, free basic PU
- [ ] Runtime rule modifiers represented as passive `class:talent:*` abilities

## Notes

- Work is split into checkpoints so changes can be committed separately.
- All TODO checkboxes should be updated after each milestone.
