# Combat curation guide

How to give handbook entries their `combat` data (#86 › 4). Types and their docs: `src/combat.ts` (source of truth);
the short reference is FORMAT.md › Combat data. Coverage: `node --test scripts/combat-coverage.test.ts` prints
`handled / total`; `main` needs ≥ 90% handled.

Goal of a pass: EVERY ability / talent / pathOption entry in the assigned files gets a `combat` field (inline, right
after `text`, or after `quest`/`requirements` when they follow it). Style examples: content/schools/walka.ts, orez.ts,
furia.ts, protekcja.ts, classes/wojownik.ts, races/sethrakowie.ts (Dzieci Loa Błyskawic).

## Decide per entry (read its `text`, `fields`, existing `grants`/`mechanics`/`mechanicsCurated`)
1. The ability's own direct effect on its targets (damage, a test it forces, a heal amount) needs no modelling: the
   player reads the card. If that is all → `combat: {}`.
2. Standing bonuses that always hold while owned (armour, characteristics, skill chance, movement, speed, max resource,
   Odporność na Magię, Próg Obłędu, Odwaga, maximum Obciążenie, jump ranges, Współczynnik Doświadczenia — kind
   `derivedStat` —, a cost/cooldown change of one ability or a book) are `grants` (src/grants.ts). Amounts may be
   formulas quoted from the text ("3+1/5 poziomu", "1+1/15 STA", "1/5 INT"); a characteristic formula may read only
   the level. Missing and an existing grant kind fits exactly → add the grant (grant checks must pass); otherwise
   `pending` {need:"passive"}.
3. Scoped or conditional bonuses (basic attack, reactions, type „uderzenie”, a weapon kind, "kiedy jesteś w Stanie X",
   "mając 6 Gniewu", "poniżej połowy Życia") → `passive: CombatBonus[]` with `scope`/`when`. What the app cannot know
   (distance, target size, terrain, "ten cel") → `{kind:"judged", note}`.
4. Typ „stan” (or prose making it a stance) → `effect: {kind:"stance", bonuses, triggers?}`. Self buffs with a duration
   → `effect: {kind:"buff", duration, bonuses}`. Transformations → kind "form"; „podtrzymywane” → kind "sustained" +
   `upkeep`. Buffs castable on others → `effect.target` "ally"/"any". An effect only on others that changes nothing for
   the caster → `combat: {}`.
5. Several costs or ways of use (one-handed vs two-handed, „lub”, „albo”, N targets with N costs) → `ways` (≥2), each
   with `mechanics.cost` etc. A cost scaling without a fixed list ("1 Energii za każdy cel") → `pending` {need:"scaledCost"}.
6. Active entry whose effective mechanics have no `cost` although the text states one → `mechanicsCurated.cost` when
   it is a plain amount of known resources (RESOURCE_IDS in src/types.ts), else `pending` {need:"missingCost"}.
7. Own charges/stacks → `counters`; gaining/spending them or resources on events → `triggers` (use, success, fail,
   hit = hit that dealt damage, crit, kill, damageTaken, turnStart, turnEnd, fightStart, fightEnd). Spending counters
   as a use cost → `ways[].counterCost` (with ≥2 ways) or `pending` {need:"counter"}.
8. A changed failure rule ("w przypadku niepowodzenia nie traci Energii") → `onFail`.
9. The "handled" rule: `pending` is ONLY for what the app should compute for the holder and can't yet (its own
   numbers, costs, resources, counters, durations, toggles). Targets, positions, distances, the GM's judgement, what
   the player clearly does at the table → a `reminder` bonus (optionally with `when`) or a `judged` condition, so the
   sheet shows it with the "not counted" mark at the right moment; that counts as handled. Never duplicate a reminder
   as pending.
   Vocabulary: scope `basicAction` (action:ruch/szarza/bieg/skok/atak/strzal); `reaction` with
   `skillIds`/`exceptSkillIds` (real ids from content/skills.ts); formula amounts as strings ("1/20 AGY",
   "2+1/10 SPT", dice "1d4-1"); bonus `castTime`; effect `consumedBy` (primed one-shot: "następny atak podstawowy w tej
   lub następnej turze" → effect {kind:"buff", duration:{turns:2}, consumedBy:{kind:"basicAttack"}, bonuses}); trigger
   `startsEffect` (an event primes the entry's effect; the app starts it, and `consumedBy` ends it on the matching use);
   `uses: {per: "day"|"fight", count}` for "N razy dziennie"/"raz na walkę" limits of the entry's own use (count may be
   a formula "1+1/10 SPT"; an hourly limit beside it → a `reminder` bonus). Not for rerolls or passive effects.
10. What the types cannot express (summons and their stats, random tables, rerolls, damage redirection, a change to
    another ability that is not a grant op, a use limit on something other than the entry's own use) → `pending: [{need, note}]`, short Polish note quoting the
    numbers. Never invent a value.
11. `textOnly` only for an important effect on the holder's own numbers deliberately left to the table.

## Rules
- Quote numbers exactly. Polish notes keep diacritics; no all-caps.
- Change nothing else in the files (only `combat`, plus `grants`/`mechanicsCurated` per rules 2 and 6).
- After each file `node scripts/validate.ts` reports 0 errors. At the end: `pnpm validate:handbook`,
  `pnpm --filter @wrpg/handbook test`, `pnpm --filter @wrpg/handbook typecheck`, `npx biome check packages/handbook --write`, `pnpm test`.
- Type gaps many entries need: don't edit src/combat.ts, list them with ids in the report.
- Report: counts (entries, `{}`, stances/buffs/forms, passive, ways, triggers/counters, pending by need), every grant or
  mechanicsCurated added, type gaps with ids, the 5 least certain entries, the coverage line.
