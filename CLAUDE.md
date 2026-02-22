# Warcraft RPG Card - Project Guide

## Tech Stack

- **Framework**: Vite + React 19 + TypeScript
- **UI**: Mantine UI 8.x + Tailwind CSS 4.x (for utilities only)
- **State Management**: Zustand
- **Validation**: arktype (not zod)
- **Package Manager**: **pnpm** (always use pnpm, never npm or yarn)

## Important Notes

- Using Mantine UI 8.x for components (NOT shadcn/ui)
- Tailwind CSS 4.x for utility classes only (spacing, flex, etc.)
- PostCSS configured with `postcss-preset-mantine` and `postcss-simple-vars`
- All components wrapped in `MantineProvider`
- All UI text is in **Polish only** — no English translations in the interface

## Commands

```bash
pnpm dev       # Start dev server
pnpm build     # Build for production (tsc + vite build)
pnpm preview   # Preview production build
pnpm lint      # Run Biome linter
pnpm format    # Format files with Biome
pnpm lint:fix  # Biome check with --write --unsafe (auto-fix + format)
```

## Project Structure

```
src/
  components/           # Feature components (all memo-wrapped)
    CharacterCreationWizard.tsx # Step-by-step character creation (Race→Origin→Class→Path)
    AbilitiesTable.tsx   # Active abilities + permanent bonuses
    ArmorTable.tsx       # Armor pieces by body slot
    CharacteristicCard.tsx # Single characteristic row (base/bonus/dev/equip/temp)
    ItemsTable.tsx       # Inventory items
    ResourceCard.tsx     # Health/Energy/Stamina bar (Progress + input)
    ResourcesPanel.tsx   # Grid of 3 ResourceCards (shared between tabs)
    SkillPointsPanel.tsx # PU + PU Podstawowe display (shared between tabs)
    SkillsTable.tsx      # Skills with chance calculation
    TalentsTable.tsx     # Talents grouped by tier (Accordion)
    WeaponsTable.tsx     # Weapons table
  data/
    starting/            # Character creation starting data
      classStartingData.ts  # Per-class stats, skills, abilities, free PU
      raceStartingData.ts   # Per-race and per-origin stats and skills
    abilities/
      classes/classAbilityBook.ts  # Class ability book (isStarter markers)
      races/raceAbilityBook.ts     # Race ability book with origins
  store/
    characterStore.ts    # Zustand store — single character, debounced localStorage
  lib/
    calculations.ts      # All game formulas (XP, health, energy, movement, etc.)
    grants/engine.ts     # Canonical grant ledger engine
    grants/applyUnifiedEffects.ts # Applies resolved grant effects to character state
    utils.ts             # cn() helper
  types/
    enums.ts             # Characteristics, races, classes, sizes
    character.ts         # Character interface (includes isCreated flag), defaults, validation
    grants/unified.ts    # Canonical unified grant + ledger types
    schemas/             # Modular arktype schemas
      characteristics.ts
      combat.ts
      skills.ts
      equipment.ts
      abilities.ts
      resources.ts
      index.ts           # Re-exports all schemas
  App.tsx                # Main app — gates tabs behind isCreated, shows wizard or tabs
  main.tsx               # Entry point
  index.css              # Global styles with Tailwind directives
```

## Architecture

### Character Creation
- New characters (`isCreated: false`) see a step-by-step wizard instead of tabs
- Wizard steps: Rasa → Pochodzenie → Klasa → Ścieżka → Podsumowanie
- On creation, race/origin/class bonuses are auto-applied via unified grant effects + ledger
- Race, origin, class, and path become **read-only** after creation (shown as Badges in InfoTab)
- To change these fields, user must reset and create a new character
- Existing characters from localStorage are migrated with `isCreated: true`

### Tabs Layout (shown after character creation)
1. **Informacje** — Name (editable), race/origin/class/path (read-only), physical attributes, experience, notes
2. **Statystyki** — 9 characteristics grid, PU tracking, preparation/destiny points
3. **Walka** — Resources (HP/Energy/Stamina), combat stats, movement ranges, weapons
4. **Umiejętności** — Skills table, talents accordion, PU tracking
5. **Ekwipunek** — Currency, armor pieces, inventory items
6. **Zdolności** — Active abilities, permanent bonuses

### State Management
- Single Zustand store (`useCharacterStore`) holds all character data
- Debounced localStorage saves (500ms) with visual save status indicator
- Store functions are stable references — pass directly to child components, no useCallback wrappers needed
- Migration logic in `loadFromStorage()` handles missing fields from schema changes

### Game Formulas (src/lib/calculations.ts)
- **Health**: `floor(STA/5) + floor(level*STA/20) + size_modifier`
- **Energy**: `floor(SPT/5) + floor(level*SPT/50) + 4`
- **Stamina**: `floor(STA/2)`
- **Movement**: `max(1, 6 + floor((AGY-10)/2))`
- **Experience coefficient**: `100 + floor(INT/5) %`
- **XP cost for level**: `25 + level*25`
- **PU total**: `5 + 2*(level-1)`, +2 bonus at level 10
- **Basic PU**: `level - 1` (0 at level 1)

### 9 Characteristics (in order)
WS (Walka Wręcz), BS (Strzelnictwo), STR (Siła), AGY (Zręczność), STA (Żywotność), INT (Inteligencja), SPT (Duch), PER (Percepcja), CHA (Charyzma)

Each has 5 sub-values: base, bonus, development, equipment, temporary

### Data Persistence
- Auto-save to localStorage with debounce (500ms)
- JSON export (downloads file)
- JSON import (FileButton + validation)
- Reset with confirmation modal
- Session XP (`sessionRawXP`) persisted in character data

## Conventions

- No form libraries
- All components use `React.memo()` for performance
- Resource values can exceed max (temporary buffs) — shows warning
- Zustand store actions recalculate dependent values inline (e.g. changing STA recalculates health)
- Components shared between tabs: `ResourcesPanel`, `SkillPointsPanel`
- Character creation data lives in `src/data/starting/` — `classStartingData.ts` and `raceStartingData.ts`
- Grant system: unified effects + ledger (`src/types/grants/unified.ts`, `src/lib/grants/engine.ts`)

## Design Direction

- Clean, modern, professional interface
- White/slate background, blue accent for primary actions
- Progress bars for resources (red=health, blue=energy, yellow=stamina)
- Monospace font for numeric badges
- No gradients, no fantasy textures
