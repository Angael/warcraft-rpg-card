# Herbalizm / Księga Mikstur - TODO implementation log

Last updated: 2026-02-25
Owner: Codex
Scope: Recommended Phase 1 from `docs/herbalizm-ksiega-mikstur-analysis.md`

## Status summary
- Phase 1 implementation: COMPLETE
- Fractional PU support for recipes: COMPLETE
- Truciciel/Herbalizm helper panel in UI: COMPLETE
- Structured alchemy data model + stock + brew workflow: COMPLETE
- Quest notes + completion + boost grants: COMPLETE
- Verification: `pnpm lint:fix` passes; `pnpm test` has one pre-existing unrelated failure in class path coverage test

## Completed work

### 1. Domain model and source-backed data
- [x] Added [src/types/alchemy.ts](/home/vanih/repos/warcraft-rpg-card/src/types/alchemy.ts)
  - `AlchemyIngredientDefinition`
  - `AlchemyRecipeDefinition`
  - `AlchemyQuestDefinition`
  - `CharacterAlchemyState`
- [x] Added [src/data/alchemy/ingredients.ts](/home/vanih/repos/warcraft-rpg-card/src/data/alchemy/ingredients.ts)
  - Commonness, where-to-find, source excerpts, harvest checks
- [x] Added [src/data/alchemy/recipes.ts](/home/vanih/repos/warcraft-rpg-card/src/data/alchemy/recipes.ts)
  - Spec recipes + circle 1/2/3 recipes
  - PU costs incl. `0.5`
  - Ingredients, effects, excerpts
- [x] Added [src/data/alchemy/quests.ts](/home/vanih/repos/warcraft-rpg-card/src/data/alchemy/quests.ts)
  - Zielarz chain
  - reward grant effects + perk IDs
- [x] Added [src/data/alchemy/index.ts](/home/vanih/repos/warcraft-rpg-card/src/data/alchemy/index.ts)

### 2. Alchemy engine and validation
- [x] Added [src/lib/alchemy/engine.ts](/home/vanih/repos/warcraft-rpg-card/src/lib/alchemy/engine.ts)
  - Brew ingredient validation
  - Handles both plant ingredient inputs and potion-as-ingredient inputs
  - Weight helpers
- [x] Added tests: [src/lib/alchemy/engine.test.ts](/home/vanih/repos/warcraft-rpg-card/src/lib/alchemy/engine.test.ts)

### 3. Character state and store integration
- [x] Extended character type in [src/types/character.ts](/home/vanih/repos/warcraft-rpg-card/src/types/character.ts)
  - Added `character.alchemy`
  - Added default alchemy state in `createDefaultCharacter`
- [x] Extended store normalization/migration in [src/store/characterStore.ts](/home/vanih/repos/warcraft-rpg-card/src/store/characterStore.ts)
  - Legacy-safe alchemy normalization
  - Added `alchemy` to derived-state pipeline
- [x] Added alchemy actions to Zustand store
  - `setAlchemyIngredientStock`
  - `setAlchemyBrewedPotionStock`
  - `brewAlchemyRecipe`
  - `setAlchemyQuestNote`
  - `setAlchemyQuestCompleted`
  - `addAlchemyHerbalismPrepSpent`
  - `setAlchemyRecipeKnown`
- [x] Implemented auto-sync with inventory `equipment.items`
  - `Składnik: ...`
  - `Mikstura: ...`
  - Quantities kept in sync with alchemy stock
- [x] Implemented quest boost grants with ledger integration
  - Completion applies grant effects
  - Uncomplete rolls back source from ledger and character stats/resources

### 4. Fractional PU support (0.5 PU)
- [x] Updated PU normalization in store for abilities to support half-step costs
- [x] Updated ability cost normalization in [src/lib/abilityCatalog.ts](/home/vanih/repos/warcraft-rpg-card/src/lib/abilityCatalog.ts)
- [x] Updated UI input in [src/components/AbilitiesTable.tsx](/home/vanih/repos/warcraft-rpg-card/src/components/AbilitiesTable.tsx)
  - `NumberInput step={0.5}`
  - Half-step rounding
- [x] Added coverage in [src/lib/puSpending.test.ts](/home/vanih/repos/warcraft-rpg-card/src/lib/puSpending.test.ts)
  - Verifies 0.5 PU is counted

### 5. UX / UI implementation (recommended Phase 1)
- [x] Added herbalism helper panel component
  - [src/components/alchemy/HerbalismHelperPanel.tsx](/home/vanih/repos/warcraft-rpg-card/src/components/alchemy/HerbalismHelperPanel.tsx)
  - [src/components/alchemy/HerbalismHelperPanel.module.css](/home/vanih/repos/warcraft-rpg-card/src/components/alchemy/HerbalismHelperPanel.module.css)
- [x] Connected panel in [src/components/tabs/AbilitiesTab.tsx](/home/vanih/repos/warcraft-rpg-card/src/components/tabs/AbilitiesTab.tsx)
  - Gated by ability presence: `school:prawa_mikstur:herbalizm`
- [x] Panel includes
  - Ingredients to get + where to get + source notes
  - Full recipe list and effects
  - Quest list with freeform notes
  - Quest completion toggles with boosts
  - Brewing with ingredient consumption
  - Recipe known/unknown toggle

## Validation log
- [x] `pnpm lint:fix` -> PASS
- [x] New tests pass (`alchemy engine`, `fractional PU`)
- [ ] `pnpm test` full suite -> one unrelated existing failure remains:
  - [src/data/paths/classPathData.test.ts](/home/vanih/repos/warcraft-rpg-card/src/data/paths/classPathData.test.ts)
  - Failure: missing many class path definitions not touched in this task

## Post-phase backlog (not part of current recommended Phase 1)
- [ ] Add dedicated `Alchemia` top-level tab (Phase 2 IA migration)
- [ ] Add stronger typed IDs (`AlchemyIngredientId`, `AlchemyRecipeId`, `AlchemyQuestId`)
- [ ] Add resolver layer for perk-only quest rewards during herbalism roll simulation
- [ ] Add toxicity/day tracker UI + automated side-effect helper table integration
- [ ] Add optional import parser from `warcraft-rpg-9.2.0.txt` for future updates
