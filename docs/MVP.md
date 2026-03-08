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
| Class starting data | Verified | `src/data/starting/classStartingData.ts` — OK |
| Class ability schools | Done | Furia, Oręż, Protekcja |
| Path decisions (Gladiator) | Verified | All 6 levels (1/4/7/11/16/22) — OK |
| Path abilities | Done | `src/data/abilities/paths/wojownik/gladiator.ts` |
| Talents | Done | Class talent decisions implemented |

### 2. Draenei / Łotr / Truciciel

| Layer | Status | Notes |
|---|---|---|
| Race abilities (Draenei) | Done | `src/data/abilities/races/books/draenei.ts` |
| Origin abilities | Done | Origins defined in race book |
| Class starting data | Verified | `src/data/starting/classStartingData.ts` — OK |
| Class ability schools | Done | Zabójstwo, Mistrzostwo Cieni, Walka (+Prawa Mikstur unlocked by path) |
| Path decisions (Truciciel) | Verified | All 6 levels (1/4/9/13/16/21) — OK |
| Path abilities | Done | `src/data/abilities/paths/lotr/truciciel.ts` |
| Talents | Done | Class talent decisions implemented |

### 3. Sethrak / Druid / Druid Kła

| Layer | Status | Notes |
|---|---|---|
| Race abilities (Sethrak) | Done | `src/data/abilities/races/books/sethrakowie.ts` |
| Origin abilities | Done | Origins defined in race book |
| Class starting data | Verified | `src/data/starting/classStartingData.ts` — OK |
| Class ability schools | Done | Równowaga, Dzikość, Odnowienie |
| Path decisions (Druid Kła) | Verified | All 6 levels (1/4/9/12/17/22) — OK |
| Path abilities | Done | `src/data/abilities/paths/druid/druid_kla.ts` |
| Talents | Done | Class talent decisions implemented |

---

## Talent System — MVP Feature (Status Update)

Talent decisions are implemented and integrated (Wojownik, Łotr, Druid), including apply/replace/rollback and pending-tier flow.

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

- [x] Extract Wojownik talents from source doc
- [x] Extract Łotr talents from source doc
- [x] Extract Druid talents from source doc
- [x] Human verification of extracted talent data against PDF
- [x] Create `src/data/talents/` data model and files
- [x] Update talent UI to use class talent decision data
- [ ] Expand Prawa Mikstur school with full potion list (including 0.5 PU costs)
- [ ] Add ability helper modal system for catalog abilities
- [ ] Add helper content for Prawa Mikstur abilities (ingredients, recipes, tasks)
- [x] End-to-end test: create Ludzie/Wojownik/Gladiator character, verify all systems work
- [x] End-to-end test: create Draenei/Łotr/Truciciel character, verify all systems work
- [x] End-to-end test: create Sethrak/Druid/Druid Kła character, verify all systems work
