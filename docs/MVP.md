# MVP Requirements

Last updated: 2026-02-20

## Goal

The app must fully support 3 specific race/class/path combinations end-to-end before it can be used in actual gameplay. All spellbooks, class decisions, talents, race abilities, and origin abilities must work correctly for these combos.

---

## MVP Combos

### 1. Ludzie / Wojownik / Gladiator

| Layer | Status | Notes |
|---|---|---|
| Race abilities (Ludzie) | Done | `src/data/abilities/races/books/ludzie.ts` |
| Origin abilities | Done | Origins defined in race book |
| Class starting data | Verified | `TODO_CLASS_STARTING_DATA.md` — OK |
| Class ability schools | Done | Furia, Oręż, Protekcja |
| Path decisions (Gladiator) | Verified | All 6 levels (1/4/7/11/16/22) — OK |
| Path abilities | Done | `src/data/abilities/paths/wojownik/gladiator.ts` |
| **Talents** | **NOT DONE** | Needs talent definitions for Wojownik |

### 2. Draenei / Łotr / Truciciel

| Layer | Status | Notes |
|---|---|---|
| Race abilities (Draenei) | Done | `src/data/abilities/races/books/draenei.ts` |
| Origin abilities | Done | Origins defined in race book |
| Class starting data | Verified | `TODO_CLASS_STARTING_DATA.md` — OK |
| Class ability schools | Done | Zabójstwo, Mistrzostwo Cieni, Walka (+Prawa Mikstur unlocked by path) |
| Path decisions (Truciciel) | Verified | All 6 levels (1/4/9/13/16/21) — OK |
| Path abilities | Done | `src/data/abilities/paths/lotr/truciciel.ts` |
| **Talents** | **NOT DONE** | Needs talent definitions for Łotr |

### 3. Sethrak / Druid / Druid Kła

| Layer | Status | Notes |
|---|---|---|
| Race abilities (Sethrak) | Done | `src/data/abilities/races/books/sethrakowie.ts` |
| Origin abilities | Done | Origins defined in race book |
| Class starting data | Verified | `TODO_CLASS_STARTING_DATA.md` — OK |
| Class ability schools | Done | Równowaga, Dzikość, Odnowienie |
| Path decisions (Druid Kła) | Verified | All 6 levels (1/4/9/12/17/22) — OK |
| Path abilities | Done | `src/data/abilities/paths/druid/druid_kla.ts` |
| **Talents** | **NOT DONE** | Needs talent definitions for Druid |

---

## Talent System — MVP Feature

### Current state

Talents are manually entered via `TalentsTable.tsx`. Users type name/description freely. Tiers are hardcoded at levels 5, 10, 15, 20, 25. No class-specific talent data exists.

### What needs to happen

1. **Data extraction**: Extract talent definitions per class from `public/warcraft-rpg-9.2.0.txt`.
   - Source section: `TALENTY KLASOWE` or equivalent in each class description.
   - Each class has talent options at specific levels (typically 5, 10, 15, 20, 25).
   - Each talent option has: name, description, tier/level, passive/active flag.

2. **Human verification required**: Extracted talent data must be manually verified against the source PDF (`public/Warcraft-RPG-9.2.0.pdf`) before being committed. LLM extraction from the .txt may have formatting issues or ambiguities.

3. **Data model**: Create `src/data/talents/` with per-class talent definitions.
   - Structure: `class -> tier -> talent options[]`.
   - Each talent option: `{ id, name, description, isPassive, tier }`.
   - Player chooses 1 talent per tier when reaching that level.

4. **UI changes**: Update `TalentsTable.tsx` to:
   - Show available talent options from class data (not free-text entry).
   - Allow selecting one talent per tier.
   - Still support custom/homebrew talents for flexibility.
   - Mark selected vs available talents clearly.

5. **Integration**: Connect talent selection to the class tab or a dedicated section. Talents should appear as a picking UI when reaching the required level.

### Priority order for talent data

Only 3 classes need talent data for MVP:
1. **Wojownik** — for Ludzie/Gladiator combo
2. **Łotr** — for Draenei/Truciciel combo
3. **Druid** — for Sethrak/Druid Kła combo

---

## Prawa Mikstur — Truciciel-critical school

The Prawa Mikstur ability school is unlocked by Truciciel path and is critical for the Draenei/Łotr/Truciciel MVP combo. It needs:

1. **More purchaseable potions**: The school needs the full potion list from source doc, including potions that cost 0.5 PU. This requires half-PU cost support in the ability/PU system.
2. **Ability helper modals**: A new system where non-custom (catalog) abilities can have a custom helper dialog defined by the developer. Use cases:
   - "Zadania" — quest/task tracking helpers attached to specific abilities.
   - Ingredient lists for potion crafting.
   - Potion recipe lists and effects reference.
   - Any ability that benefits from a supplementary reference panel.
3. **Data extraction**: Full potion/ingredient data from `public/warcraft-rpg-9.2.0.txt` Prawa Mikstur section.

---

## Remaining work checklist

- [ ] Extract Wojownik talents from source doc
- [ ] Extract Łotr talents from source doc
- [ ] Extract Druid talents from source doc
- [ ] Human verification of extracted talent data against PDF
- [ ] Create `src/data/talents/` data model and files
- [ ] Update `TalentsTable.tsx` to use class talent data
- [ ] Expand Prawa Mikstur school with full potion list (including 0.5 PU costs)
- [ ] Add ability helper modal system for catalog abilities
- [ ] Add helper content for Prawa Mikstur abilities (ingredients, recipes, tasks)
- [ ] End-to-end test: create Ludzie/Wojownik/Gladiator character, verify all systems work
- [ ] End-to-end test: create Draenei/Łotr/Truciciel character, verify all systems work
- [ ] End-to-end test: create Sethrak/Druid/Druid Kła character, verify all systems work
