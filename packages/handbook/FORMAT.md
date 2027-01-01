# Handbook data format rules (v1.1)

Contract between `content/` and the web renderer (`apps/web/src/wiki`). Types are in `src/types.ts` and `src/content.ts`.
Goal: everything a program could use (costs, requirements, quests, stats, tables, ingredients) lives in
typed fields, and `text` is clean prose the renderer can format. Never translate, summarize or reword:
content stays verbatim from the PDF (`.pages/NNN.layout.txt` is the best source for tables).

Grants and mechanics live only in the content entries (`content/`). The sheet and engine read
them through the catalog `src/catalog.ts` computes at import (`HANDBOOK_GRANTS`,
`ENGINE_ABILITY_INDEX`, `ABILITY_TEXT_INDEX`, `HANDBOOK_ENTRIES` from `@wrpg/handbook`), and the wiki
builds its index from the same entries; there is no generated JSON. Run
`node packages/handbook/scripts/fill-mechanics.ts` after changing entries to refresh parsed mechanics.
Hidden Quick Find synonyms live in `content/searchAliases.ts`.

## File layout

Content files are typed TypeScript modules, not JSON. Each one annotates its data with the file type
from `src/content.ts` and default-exports it:
`import type { RaceFile } from "../../src/content.ts"; const data: RaceFile = { ... }; export default data;`.
`pnpm -r typecheck` checks every file's shape (entry kinds, fields, grants, mechanics). `content/index.ts`
imports every file and lists it in `CONTENT_FILES`; add new files there (the validator fails on an
unlisted file). Keep the data plain literals (no code, no computed values); `fill-mechanics.ts` rewrites
modules from their data.

- `races/<race>.ts` holds one race, its abilities, and its origins with their own abilities.
- `classes/<class>.ts` holds one class and its talent tiers with their talents.
  `classes/<class>/paths/<path>.ts` holds one class path, its levels with their options, and any
  path talent tiers with their talents.
- `schools/<school>.ts` holds one ability school and its abilities.
- `rules.ts` holds rules and supplements with their abilities. `creatures.ts` holds creatures with
  their abilities. `crafting.ts` holds recipes with their abilities and a list of ingredients.
- `skills.ts`, `keywords.ts`, `items.ts`, and `tables.ts` each hold an `entries` list.
- `leftovers.ts` holds valid entries without a clear domain owner, with a reason keyed by entry ID.
  These entries still appear in the wiki and count toward source coverage.
- `meta.ts` holds PDF page ranges, unpublished source excerpts flagged for review, the established
  entry and grant order, and the `notGrants`, `abilityNotGrants` and `unlockNotGrants` exceptions. Unpublished excerpts do
  not count toward coverage.

Use the entry ID's slug as the filename for a race, class, path, or school. Nested entries inherit
`parentId` from their enclosing entry. A path inherits its parent from `classId`. Set `parentId`
explicitly for links outside the file's nesting, such as a table attached to a rule.

The flattener visits domain files by earliest entry page, then by relative path, and visits children
in their arrays' order. The wiki and text index use `meta.ts`'s per-range `entryOrder` to preserve
the established reading order across domains. New entries without an explicit position are placed by
PDF page with domain order as a tiebreaker. Add a position when an entry needs a specific place among
entries on its page. Remove any recorded position when retiring an entry. The grants index keeps the
published key order from `grantOrder` and appends new grant IDs in lexical order.

## `text` markup (the only markup allowed)
- Paragraphs: separated by `\n\n`. No hard line wraps inside a paragraph or list item: a single `\n`
  only appears between list items / list and paragraph. Re-join words hyphenated by line wraps.
- Start a new paragraph where the topic changes (what it does / what it costs / how often), also when
  the PDF runs on: players read this mid-session, often on a phone. `readable-descriptions.test.ts`
  catches the worst walls of text.
- Bulleted list: each item on its own line starting with `- `. PDF bullet glyphs (private-use chars
  U+E000–U+F8FF, ``, ``, `•`) become `- `. No private-use characters anywhere.
- Numbered list: `1. `, `2. `…
- Inline sub-heading inside a long rule: its own paragraph `### Heading` (verbatim heading text).
- Term definitions (e.g. stat descriptions): `**Walka wręcz (WS)** odzwierciedla…` — bold only the
  defined term, one paragraph or list item per term.
- No repeated entry name/heading at the start of `text`.
- Missing characters from extraction (dropped letters, quotes „”, dashes –, `%`) must be restored from
  the source page.

## Tables
- A table that appears inside an entry's `text` (columns separated by runs of spaces, or level/cost
  grids) is moved into its own `kind: "table"` entry: id `table:<snake_slug>`, `parentId` = owning
  entry, same `page`, real `columns`/`rows` (each row exactly `columns.length` cells). A cell is one line;
  a long one may use the paragraph and list markup above, like `fields` values and skill ranks. Remove it from the owner's `text` (the renderer shows child tables under the parent).
- A table entry's `text` holds only notes that are not in `rows` (often `""`). Never a raw dump of
  the table.
- Not a table: a creature's WS…CHA characteristics row is part of its stat block → keys in the
  creature's `stats` (`struct-statblock-table`).
- A table or section that continues across a page break ("ciąg dalszy", "(cd.)") is one entry: append
  the rows / reparent the children to the first part (`struct-continuation`).

## Grouping
- `parentId` points at the real handbook section that defines the entry (e.g. keywords → `rule:cechy_i_statystyki`,
  `rule:slowa_kluczowe`). A sub-heading without text of its own is not an entry: put it in `group` on the
  children (`"Główne (decydujące o rodzaju akcji)"`; the part in parentheses renders as a description).
- Don't create an entry that only repeats its parent (same name and text); fold its fields into the parent.

## Abilities / talents / path options
- Header brackets like `[2 PU; Wymagania: Poziom 5]`, `[Brak kosztu PU]`, `(1 PU)` →
  `puCost` (number, `0` for "Brak kosztu PU") and `requirements` (verbatim strings without the
  "Wymagania:" label, e.g. `"Poziom 5"`, `"zdolność „Teleportacja”"`), and are removed from `text`.
- Stat lines / brackets (`Typ:`, `Koszt:`, `Czas rzucania:`, `Zasięg:`, `Szansa:`, `Czas trwania:`,
  `Odnowienie:`, …) → `fields`, removed from `text`.
- Stats told in prose ("Można użyć raz na godzinę, jako darmowej akcji „Inne”", "cel w zasięgu 10 j.")
  → also `fields`, in the stat lines' wording (`Czas rzucania: darmowe`, `Szansa: pewne`, `Odnowienie:
  raz na 2 tury, 3 razy na dzień`, shortest period first); the sentence stays verbatim in `text`. The
  sheet's side column reads only `fields` and `mechanics`. `scripts/prose-stats.test.ts` finds missing
  ones; a false positive goes to its `KNOWN_EXCLUSIONS` with a reason. A plain "Można użyć (maksymalnie /
  nie częściej niż) raz na N tury." needs no `Odnowienie`: `mechanics` reads it.
- `mechanics` (abilities, talents, path options) is **generated**, never hand-edited: run
  `node packages/handbook/scripts/fill-mechanics.ts` after changing `fields` or `text`. It holds the
  engine-readable cost (`[{ resource, amount }]`, `[]` = free), range (`{ base, scale? }`, "5+1/10 PER"
  → `{ base: 5, scale: { characteristic: "PER", add: 1, per: 10 } }`), cast time and cooldown (from
  `Odnowienie:` or a single sentence that is exactly "(Zdolności/Efektu) można użyć (maksymalnie/nie częściej niż) raz na N tury.").
  Values the parser (`src/mechanics.ts`) can't read fully are left out: no cooldown when the text has
  any other frequency clause (conditional or second limit), a scope after it ("raz na turę na cel"),
  or the limit sits in a clause about another ability (a modification; that belongs to `grants`).
  The validator fails when `mechanics` differs from the parser output. This proves reproducibility,
  not correctness.
- `mechanicsCurated` (same shape) is **hand data** for values the parser leaves out or gets wrong; a key set to `null` removes a wrong generated key (e.g. a cooldown that belongs to a nested choice, like Murlok Wyrocznia's action under `ability:murloki:dlugim_marszem_zycie_jest`).
  It wins key by key over `mechanics` (`effectiveMechanics()` in `src/mechanics.ts`; engine code
  reads that, not `mechanics` directly), the fill script never writes it, and the validator checks
  only its shape (known keys, units, resource and characteristic ids).
- Resource ids are English and map to these handbook terms: `energy` Energia, `rage` Gniew,
  `stamina` Kondycja (the resource, not the `STA` characteristic), `health` Życie (punkty Życia),
  `preparation` Punkty Przygotowania, `triumph` Triumf, `runicPower` Moc Runiczna, `vengeance` Moc
  Pomsty, `scrap` Złom, `soulShard` Fragmenty Duszy, `comboPoints` Ładunki Zabójczej Kombinacji, `patronFavor` Szczodrość Pracodawcy,
  `cosmicPower` Kosmiczna Moc, `voltage` Napięcie, `agilityCharge` ładunki Zwinności.
  Characteristics: `STR`, `AGY`, `STA`, `INT`, `SPT`, `CHA`, `PER` (`CHARACTERISTICS` in `src/types.ts`).
- `puDiscount: { boughtId, amount }` reduces a book ability’s price while the prerequisite is bought. A grant alone does not qualify. Recalculate before allocating restricted PU.
- `requirementRules` is generated by `scripts/fill-mechanics.ts` alongside mechanics. It has
  one slot per verbatim `requirements` string, in the same order. Each slot contains the complete
  parsed rules for that string or `null` for prose-only notes. The validator checks parser parity and
  referenced handbook ids.
- `minLevel` (abilities) is hand-curated when a `requirements` string states a level ("poziom 15",
  "poziom >= 20"); the prose requirement stays. The validator checks the number appears next to
  "poziom" in `requirements`. `circle` is not a level.
- `summons` (abilities, talents, path options) is hand-curated: `[{ text: "3 Sadzonki", creatures:
  ["creature:sadzonka"], count: 3 }]`. `text` is the phrase exactly as printed in `text` or
  `quest.reward` (links stripped); the sheet underlines it and calls the creatures from it. Several
  `creatures` are a choice, `count` is a number or dice ("1d4"), `moreAtLevels: [14, 22]` adds one from
  each level. Only what comes to the character's side belongs here, not a mention of a creature.
- Quest abilities (`Zadanie (!): … Nagroda (?): …`) → `activation: "zadanie"`,
  `quest: { task, reward }` (verbatim, without the labels), removed from `text`
  (`text` may become `""` or keep remaining notes).
- Every ability, talent and path option must say what it does: text beyond its name, a quest, stats or
  grants (a one-line path option may be its own rule: "+10 Szaleństwa"). "Wybierz 1 z poniższych:" is
  the path level's `text`, never an option. The validator enforces it (`scripts/describes-itself.ts`).
- `refs`: ids of entries the text points to (e.g. Herbalizm → the ingredient table / ingredient
  entries; "tworzenie mikstur z tabeli mikstur specyficznych" → that table / recipe entries).
  Only existing ids.
- A heading shared by several entries, or unclear outside its section, gets a telling name: mount stat
  blocks are named by their "Przykładowy wierzchowiec" with the heading in `type`, and a rule names its
  subject ("Pancerz" in the mount supplement is "Pancerz wierzchowca").
- Otherwise `name` is the handbook heading only. "Nazwa – opis" → `name: "Nazwa"`, description in `text`
  (`struct-name-description`); `(aktywna)`/`(pasywna)` after a name → `activation`
  (`struct-activation-in-name`).
- Unnamed traits (bullets under "Efekty pasywne:" etc.) are never named after their own first words:
  on creatures they are `actions` with `name: "Cecha"`; unnamed path options use the whole sentence
  as `name` (`struct-truncated-name`). A sentence wrapped across a PDF line must not be cut into
  name + text (`struct-split-sentence`, checked against the source page).
- Tiers/sections of a path or advanced book hang under that path, not next to the class's own
  same-named ones (`struct-sibling-duplicate`).

## Skills
- Skill `ranks[]` can carry an incremental chance bonus as `bonus` (non-negative number, omit when unspecified).
- `bonus` is the chance (or UM for Sztuka Magiczna) a rank adds; MBB/MBS/SM use 10 per rank (PDF p.15: rank × 10; SM's scale is not printed, kept at 10 like MBB/MBS).

## Grants (engine rule data)
What a race, origin, class, path option, talent or ability gives a character lives in
the entry's `grants` array (types and semantics in `src/grants.ts`). Write grants by hand and keep
`text` verbatim. The character sheet reads them through `HANDBOOK_GRANTS` (src/catalog.ts).
- Skill grants, abilities, unlocks and ability modifications exist so far: `skillRank` ("Atletyka (1 i 2)" → rank
  2; "(2, 3, 4)" → 4), `skillRankIncrease` ("+1 poziom umiejętności „Majsterkowanie”", "Podnosi
  „X” na poziom wyżej", "Magia w Żyłach": one level above what the character has), `skillChance`
  ("Zwiększa szansę na „Spostrzegawczość” o 5", "+10 do Koncentracji": a flat bonus to the skill's
  success chance) and `ability`. `skillChance` is for standing bonuses only: a stance ("Styl
  Tygrysa"), an item the option hands out, a companion's bonus or a bonus to one kind of test
  ("w celu tropienia") is not one and stays in `text`.
  Other effects stay in `text` until their engine area lands, so a missing kind is not a claim
  that the entry gives nothing else.
- Numeric bonuses (standing; amounts add up across sources):
  - `characteristic` `{ stat, amount, per? }`: "+2 STA", "-2 AGY", "zwiększa Siłę (STR) o 4"; `stat` is one
    of the sheet's nine (`WS`, `BS`, `STR`, `AGY`, `STA`, `INT`, `SPT`, `CHA`, `PER`). "+N do
    wszystkich Cech" is nine grants. "X lub Y" is a `choice` (id `characteristic`, option ids the
    lowercase stat), e.g. a class's "+2 STA lub +2 CHA".
  - `characteristicChoice` `{ id, amount }`: "+2 do wybranej Cechy"; the pick is a characteristic
    id saved under `<entryId>/<id>` like a choice ("+2 do trzech wybranych Cech" is ids `a`, `b`, `c`).
  - `resourceMax` `{ resource, amount }`: maximum of `health` (Życie), `energy`, `stamina`
    (Kondycja), `preparationPoints` (Punkty Przygotowania), `runicPower` or `triumph` ("Zwiększa
    bazową wartość Triumfu"). The resource itself comes from a
    `pool` grant and is floored once after these bonuses.
  - `pool` `{ resource, formula, sameAsEnergy?, replacesEnergyOf?, onlyWithout?, replacesHealth? }`: a resource the entry
    gives ("Twoja Energia jest równa 5+1/5 poziomu"): `energy`, `rage`, `triumph`, `runicPower`, or `energyOrRage` for the
    one the character lacks ("Zasoby Mórz"). `formula` quotes the maximum word for word; the sheet counts it from those
    words (`compileFormula` in `apps/web/src/lib/handbookRules.ts`, which throws on words it cannot read). `sameAsEnergy`:
    as much as Energia ("Gniew"). `replacesEnergyOf`: the class whose own Energia turns into it. `onlyWithout`: "Jeśli nie
    masz zasobu Energii". `replacesHealth`: "nie masz wartości Punktów Życia". Top-level only. The Energia every class has
    needs no grant. Which of several grants counts: `apps/web/src/domain/engine/pools.ts`.
  - `destinyPoints` `{ amount }`: "+1 Punkt Przeznaczenia", "1 dodatkowy Punkt Przeznaczenia",
    also on an ability ("Szczęście Zabójcy": "Daje dodatkowy Punkt Przeznaczenia").
  - `movement` `{ movement, charge, run }`: "zasięg ruchów +1/+1/+2" (Ruch / Szarża / Bieg).
  - `speed` `{ amount }`: "zwiększa Szybkość o 3".
  - `perLevelUp: true` on a points grant applies its signed amount once per advance from level 1.
  - `availableBooksOnly` limits an ability pool to currently accessible books. `exceptAbilityIds` excludes purchases from that pool only.
  - `addTo` on abilityPoints increases the named ability’s existing pool, inheriting all its restrictions. With no such pool the bonus is inactive.
  - `points` `{ pool, amount }`: PU. `generalPu` ("+1 PU", "Otrzymujesz 2 PU"), `freeBasicPu` (PU for
    basic skills; every class page's "+N PU na wybrane umiejętności podstawowe" is one), `battleSkillPu`, `advancedSkillPu`, `abilityPu`, `alchemyRecipePu` (PU for Księga Tajemnic
    Alchemicznych recipes: "3 PU do wydania na zawartość tejże księgi").
  - `abilityPoints` `{ amount, schoolIds?, maxCircle?, activeOnly? }`: PU for abilities of the
    listed books (any book when omitted), optionally limited to circle I or II and/or active
    abilities. These are separate derived pools. The sheet allocates them before general PU.
  - `abilityOrPoints` `{ abilityId, pool, amount }`: "otrzymujesz talent „X” (jeśli już go posiadasz,
    otrzymujesz zamiast tego +2 PU)": the ability or talent, or the PU when the character already
    owns it (bought, or given by a source gained at the same level or earlier).
  - `armor` `{ amount, unlessArmorInSlot? }`: "zwiększa Pancerz o 1"; halves count. `unlessArmorInSlot: "Głowa"`: "jeśli postać nie nosi
    elementu pancerza na Głowie".
  - `derivedStat` `{ stat, amount, per?, useHigherOf? }`: a standing change of a number with its own formula: `courage`
    (Odwaga), `chargeDamage` (Szarża's damage), `chargeHit` (its chance), `maxLoad` (Maksymalne Obciążenie), `criticalChance` ("szansa na
    trafienie krytyczne o 3%" is 3) or `magicSkills` (UM). `useHigherOf` is "może zastąpić STA wartość SPT we wzorze"
    (only for courage, with `from: "SPT"`). The highest eligible characteristic wins.
  - `per` `{ of, every, times?, max? }` on `characteristic`, `skillChance`, `resourceMax`, `destinyPoints`, `speed`,
    `abilityPoints`, `derivedStat`, `abilityChance` and the `addRange` op: the part of the bonus that grows with another number of the sheet, added to `amount`. "1+1/15 SPT" is
    `amount: 1, per: { of: "SPT", every: 15 }`; "+3 za każdy poziom „Ukrycia”" is `amount: 0, per: { of: "skill:ukrycie",
    every: 1, times: 3 }`; a threshold ("40 STR: … o 4") is `per: { of: "STR", every: 40, times: 4, max: 4 }`. What it can
    grow with is `GrantScaleSource`; `boughtAbilities` and `knownAbilities` (bought or given) count abilities from books,
    narrowed by `abilities: { schoolIds?, exceptSchoolIds?, activeOnly? }`. Every step is rounded down. A "wykupiony poziom" of a skill is every rank the
    character has, bought or given. For `chargeDamage`, only `{ of: characteristic, every }` applies. The sheet rounds once after adding all terms.
  Standing numeric bonuses can appear inside `choice` options. Keep situational effects (forms,
  stances, worn armor or a shield, per item or per ally) and bonuses to unmodelled stats in `text`, and list the entry
  in `apps/web/src/components/abilities/manualEntries.ts`, so the player knows to count it.
  Skipped entries whose text is broken or needs an inner pick the format cannot hold yet:
  `kopyta` ("+0/+1/+/1" typo), `dary_zywiolow` and `wybraniec_wladcy_zywiolow` (choice within a
  choice); `przedsiebiorca` counts all but its PU and Reputacja.
  Size changes stay in prose. Eteryczni’s Energy-dependent
  progression stays in prose. The dragonflight grants use the chosen row’s character blessing.
  TODO(rules): literal readings to confirm: `bukanier` level 13 option grants the "+3 PER" its text states though its name is a skill
  increase; "Otrzymujesz N PU" (`pelne_uswiecenie`, `hold_natury`) and Kolcobestie's "+2 PU (only
  for skills)" are read as `generalPu`; `dziedzictwo_zlodzieja` and `grzybomanta` restricted basic
  PU as `freeBasicPu`; Furbolgi's `dar_ursola` PU also open circle I of the picked book
  (PU could not be spent there otherwise); `cialo_koszmarow` and `ryty_auchenai_ow` preparation points as unconditional.
  `sztuczki` gives the larger restricted pool to characters who start with Magia Uniwersalna
  from Mag or Czarnoksiężnik Czarnego Żniwa. Its later unqualified PU uses `generalPu`.
- `ability` grants list a race's or origin's traits: exactly its child abilities (`parentId`), no
  more and no less (the validator checks both ways). On a class ("Zdolności: „Orzeźwienie”"), a
  path option or a talent ("Otrzymujesz zdolność „Pocisk Błyskawic”") they list the abilities the
  text gives, including talents. The text must name each ability or talent, or state the whole
  class tier for an extra talent pick. Use an ordinary `choice` with `ability` grants for extra
  talents from a closed list or a class tier. They are saved in `grantChoices`. The engine reaches a race ability's grants
  only through its race or origin, never through other ownership, so a misplaced copy of another
  race's ability gives nothing.
- `choice` holds "X lub Y" picks: `{ kind: "choice", id, options: [{ id, grants }] }`, ids are slugs,
  an option's `grants` may be `[]` (its effects are other kinds; it then needs a `label` to show), no nested choices. The pick is
  saved under `<entryId>/<choice id>` (`choiceKey()`).
- Grants other than the three talent progression kinds can have a `when`
  object. All supplied fields must hold:
  - `level`: character level is at least this number. The entry text must state the number, and
    the grant's source order is raised to that level when needed.
  - `has`: a handbook entry id among the entries supplied to the grant walk (such as a picked
    path option or talent) or a bought ability. Abilities reached by following grants do not
    qualify on that basis alone.
  - `lacks`: none of these entries is there, for "jeżeli masz tylko jedno Mistrzostwo".
  - `pick: { key, option }`: the saved pick at `choiceKey(entryId, choiceId)` equals the option.
  - `notPick: { key, option }`: the saved pick exists and differs from the option. Demoniczny
    Rozwój and Poszerzenie Kompetencji use this to unlock the remaining second circles.
    Specjalizacja uses `pick` on Żywiołowy Technik's `krag_ii` because that option opens all
    first circles and asks the player to choose one second circle.
  - `advances`: "Awanse (5)", "(3 Awanse)": the character gained this entry at least that many
    levels ago. A bought ability counts from the level it was bought at (saved with it), a path
    option or a talent from its own level. The entry text must state the number. An `ability` grant
    says otherwise with `advancesFrom`: a level ("Awanse liczą się dopiero od poziomu 8mego
    postaci") or `"all"`.
  - `situation`: the bonus holds only "w locie", "w ukryciu", "przeciw Demonom"… (`src/situations.ts`,
    where each has its label). The sheet never counts it into the number. It shows the usual one and
    lists the others beside it, so never use it for what the character knows (a form, gear, a
    resource). `land` is the usual terrain and is counted. `SITUATION_WORDS` in
    `scripts/grant-checks.ts` holds the words the entry text must have for each.
  A choice whose condition fails is inactive. Its saved pick is retained without becoming
  pending or unresolved.
- Combining: grants are derived from the choices the character has now, never applied or undone.
  `skillRank` sources don't add up (the highest wins); `skillRankIncrease` levels add up and fill
  the lowest levels that are neither granted nor bought (so they never refund a bought level and
  may pass the purchase cap); `skillChance` amounts add up.
- Ruling (decided by the owner, 2026-12-07, #78): starting duplicates (p. 15) are refunded between
  any of race, origin, class and the level 1 path, but only for a level given twice. A level 1 path
  option that names only a higher level ("Parada (2)", not "(1 i 2)") builds on the level below, so
  it sets `firstRank: 2` next to `rank: 2` and repeats nothing when the class gives (1). Races and
  origins come first, so their "Pływanie (3)" covers levels 1-3 and takes no `firstRank`.
- The validator (`scripts/grant-checks.ts`) requires the entry's `text`/`fields`/`quest` to state
  each `skillRank` ("Name (rank)", inflections and handbook typos allowed) and to name the skill of
  each `skillRankIncrease`, and a clause of the text to name the skill of each `skillChance`
  together with its amount (chance mentions have no completeness check: most are situational).
  Each numeric bonus must likewise be stated in the entry's name or text: one comma/"lub"/"i" part of
  a clause holds the amount (with its sign) and names what it raises (the stat id or name, the
  resource, "Przeznaczenia", "PU", "Pancerz", "Szybkość"; for movement the "+1/+1/+2" triple next to
  "ruch"). No completeness check: most such numbers in the text are situational. Every skill rank mention in a grantable entry must be granted at that
  rank (or by an increase on that skill) or listed in `notGrants`:
  `{ "<entryId>": { "reason": "...", "mentions": ["skill:ukrycie (3)"] } }` (`(+)` for an increase
  mention). Listing exact mentions means a new or edited mention in an explained entry still
  fails, and a listed mention that is gone or now granted is reported as stale. Requirements
  (`requirements`) are never read as grants.
- Ruling (decided by the owner, 2026-12-04): "Magia w Żyłach" and its siblings ("SM (1); if you
  already have it [from the class], SM (2) instead; if you also have that, SM (3)") are read as a
  standing +1 level, not a value fixed at creation. A later grant of the same skill therefore
  stays one level below the result (class SM (1), a path option's SM (2) later → SM (3)), and the
  extra level also sits on top of levels bought with PU.

### Talent progression
A granted path option can change the normal pick at level 5, 10, 15, 20 or 25. These
three kinds go directly in the path option's `grants` array. The source text must state each
level and name each referenced talent.

- `talentOption` `{ level, talentIds, replaces? }` adds the named talents to the choices at
  the level. `replaces` withdraws a named talent from the character's class tree at that level.
- `talentAlternative` `{ level, grants }` adds the path option as a choice at the talent level.
  The inner grants follow the same rules as the grants of a `choice` option. An entry can define
  one alternative. Selecting it stores the path option id in `talentIds`, applies the inner
  grants in talent-level order, and leaves the path option's normal grants at their own order.
- `talentLoss` `{ levels }` removes those talent choices. A saved pick at a removed level is
  retained and inactive.

One stored pick counts per offered level. If several stored ids match, the last one wins.

### Unlocks and ability modifications
Kinds (types and semantics: `src/grants.ts`, section "Unlocks and ability modifications"):
- `schoolAccess` `{ schoolId, maxCircle? }`: "zyskujesz dostęp do Księgi X". `maxCircle: 1` when
  the text limits it to circle I; omitted means circles I–II. A bare "dostęp do Księgi X" is read
  as I–II like a class's own books (TODO(rules): the handbook doesn't say). Circle III
  needs `schoolCircle`, in every class (s. 248), unless the book's own circle note opens it at a level.
- `schoolCircle` `{ schoolId, circle: 3 }`: "pozwala na wykupienie zdolności Kręgu III".
- `schoolLoss` `{ schoolId, refund? }`: "traci dostęp do Księgi X" (a class book too). Access and
  loss apply in source order (creation, then path levels and talent tiers by level), so a later
  "przywraca dostęp" wins. `refund: true` records refund sources while the book is lost.
- `abilityLoss` `{ abilityId }`: "tracisz dostęp do zdolności X". Removes earlier ownership
  grants for the named ability, leaving bought ownership intact. A later `ability` grant restores it.
- `schoolChance` `{ schoolId, amount }` and `abilityChance` `{ amount, abilityId?, per? }`: standing success-chance
  bonuses to the named book's abilities, to one ability (`abilityId`) ("Zwiększa szansę na sukces wszystkich zdolności typu Oręża
  o 5") or to every ability ("+10 do szansy na sukces wszystkich zdolności"). The bonuses add up
  on the sheet's "Szansa" line. `abilityChance` applies to `ability:` entries only.
  TODO(rules): Ciemiężyciel's "bonus +5 do wszystkich zdolności z tej księgi" is read as a
  success-chance bonus because Mentalista explicitly gives that bonus for the same book.
- `alchemyFreeRecipes` `{ circle, count }`: "2 wybrane mikstury 1-wszego Kręgu". Counts add up.
  Cooking recipes ("przepisy" of Księga Kucharska) are not alchemy and stay text.
- `modifyAbility` `{ abilityId, ops?, rename?, text?, note?, words?, summons? }`: a standing change to one ability.
  `ops`: `setCost`/`addCost` (per resource; `setCost` 0 removes it), `convertCost`
  `{ from, to }` (moves the amount to another resource, adding it to any existing cost there),
  `setCooldown`/`addCooldown`
  (turns in the cooldown's unit), `setRange`/`addRange`, `setCastTime`, and `addValue`/`setValue`
  `{ value: "damage" | "healing" | "shield", formula }` for the printed formula ("zadaje dodatkowo 1d6 obrażeń"); a value
  that prints more than one formula stays as it is. `rename` is a display name
  ("„Forma Kota” zmienia się w Formę Kobry"); the id and the save keep the ability's id. `note` is
  a verbatim excerpt of the source text that the sheet shows under the ability (decision 6 of
  #35: descriptions render from data plus these notes, never from rewritten text). A note-only
  modification is allowed for a change the mechanics have no field for, e.g. a duration ("Trwałe
  Trucizny": poisons of „Trucizny na Bronie” last an hour instead of a minute).
  `text` is for a transformation ("X zmienia się w Y"): `rename` plus the new ability's whole
  prose, curated (the base text rewritten with the source's sentences), so the sheet shows the new
  ability instead of the old text with a note. No stat lines in it (cost, cast time… stay the base
  ability's, changed by `ops`) and no `note` beside it.
  `words` `[{ was, now }]` replaces words the ability prints that the change makes untrue and no op covers ("1d4
  prawdziwych obrażeń" once „Gruczoły Jadowe” make it 1d6; "Typ: wzmocnienie" once it is a "stan"). Every number of
  `now` must be in the source text. With `words` the target may be a path option or a talent, and the source need not
  name it. `summons` replaces whom the ability calls (`src/creatureVariants.ts` for a creature "o tych samych
  statystykach" as another).
- `modifySchool` `{ schoolId, ops?, note? }`: standing mechanics ops and/or a verbatim note for
  every owned ability of the book. `books: "all"` (every book) or `books: "class"` (the class's own) stands in place of
  `schoolId`; `ofType` narrows it to one kind ("pocisk", "totem"). An op that has nothing to change in an ability (cheaper Energia where none is paid) skips it. Book and individual ability modifications share source order.
- **Op order**: every `set*` op first, in source order (creation, then path level / talent tier
  by level, then pick order), so on a conflict (two sets of one field) the later source wins
  (TODO(rules): no precedence rule in the handbook; this is the literal "now it is X" reading).
  Then every `convertCost` op, then every `add*` op, each in source order. A conversion with a
  known cost and no matching `from` resource counts as applied. A cost never goes below 0. A
  cost op on an ability whose base cost was not parsed is reported as unapplied.
- **Removal**: everything is rebuilt from the current choices; dropping the path option or talent
  drops its access, loss, slots and modifications. Nothing is written back into the save.
- Validator (`scripts/unlock-grant-checks.ts`): books, abilities and resources must exist; the
  entry's name/text must name the book (a word of its name, its class, or a listed old name such
  as "Wiatru" for Powietrze), speak of access/loss, state circle III, the recipe count and circle,
  name the modified ability, state every op number ("Usuwa koszt" for `setCost` 0), the rename,
  and contain each `note` verbatim. Restricted ability PU must state the amount and "PU". An
  ability loss must name the ability and use loss wording. An ability chance bonus must state
  the amount in a clause about chance. Condition ids, choice keys and option ids must exist.
  A replacement `text` needs a `rename` and holds no stat lines. Completeness: an entry whose text speaks of book access
  ("dostęp do … Księgi/Kręgu", "wykupienie zdolności … Kręgu", "traci dostęp do zdolności/Księgi")
  must have an unlock or loss grant or a reason in `unlockNotGrants` (`{ "<entryId>": "reason" }`); a
  listed entry without such wording is stale. Likewise a row or passive that gives a named ability ("otrzymujesz
  zdolność „X”") must have its `ability` grant or a reason in `abilityNotGrants`. Modifications have no completeness check
  (most cost and range sentences are situational); the sheet puts the sentences of owned passives, talents and path
  options that name an owned ability on that ability's card (web `domain/abilities/abilityMentions.ts`).
- `ENGINE_ABILITY_INDEX` (src/catalog.ts) holds the effective mechanics of every
  ability/talent/path option and the names of every entry a grant gives or modifies, so the sheet
  can compute effective costs.

## Entry links in text
The wiki auto-links a name in „quotes” that exactly matches an entry, plus the first mention of each
`refs` id. Anything else (inflected forms, unquoted words, a different target) needs manual markup:
`[[visible text|kind:entry_id]]`, e.g. `poza [[przebijającymi|keyword:przebijajace]]`,
`„[[Atak|keyword:atak_podstawowy]]”`. Allowed in any string (text, fields, rows, quest). The visible text
stays verbatim from the PDF (no `[`, `]`, `|`); the id must exist (the validator errors otherwise).
Manual links win over auto-links; search and previews see only the visible text (`stripLinks`).

## Recipes / ingredients
- `recipe.ingredients`: one string per ingredient, for example `"<N>x <Name>"` or `"1/2 Butelki Destylatu"`; `puCost`, `category` filled;
  `fields` for time/requirements/effect labels. `ingredient.fields` for rarity, price, where found.
- For alternative recipes use `recipe.ingredientVariants` in place of `recipe.ingredients`.
  Each inner list contains the full set required for one variant, including any shared ingredients.
- Potions (`category: "mikstura"`) also carry `alchemy: { circle, imageSrc, ingredients, alternativeIngredients?, weight? }`.
  Circle 0 is the table of specific potions. Each input is `{ ingredientId, amount }` for a plant
  or `{ recipeId, amount }` for a brewed potion, using an existing handbook id and a positive
  whole quantity. Include the input ids in `refs`. With alternatives, `ingredients` is the first
  printed list and each `alternativeIngredients` list is a complete substitute in PDF order.
  Keep the verbatim lists for wiki display. The optional weight overrides the default 0.25
  (p. 420). `imageSrc` points to an existing sheet icon in `/potions/`.
- Herbalism plants carry `alchemy: { commonness, imageSrc, whereToFind?, harvestChecks? }`.
  `commonness` is the numeric part of `fields.Pospolitość`. Location, context and harvest checks
  use the wording of the terrain column. `imageSrc` points to a sheet icon in `/ingredients/`.
  Each plant weighs 0.05 (p. 420).
- `grants` on an entry with a `quest` are its reward: the sheet applies them only once the quest is done.
- Herbalizm quest abilities carry `alchemyPerkId`, the existing save key used to track their
  unlocked perk. The quest text and optional `minLevel` stay on the ability. Standing bonuses
  from completing the quest live in the quest ability’s inline `grants`. Search-roll
  adjustments, additional plants and rerolls stay in `quest.reward`.
- `ABILITY_TEXT_INDEX` includes `alchemy.recipes`, `alchemy.ingredients` and `alchemy.quests`
  keyed by handbook id. The catalog combines the metadata with names, prose, PU prices,
  effective potion weights and quest task/reward text; `HANDBOOK_GRANTS` includes the rewards.

## Illustrations

An entry can have an optional `images` array with one `{ "src": "/wiki/images/<kind>/<slug>.avif",
"page": 21 }` object per illustration, in PDF reading order. `page` records the illustration's
1-based PDF page, which can differ from the entry's first page. Store the files under
`apps/web/public/wiki/images`. Assign artwork to the existing entry it illustrates and omit
decorative headings, repeated symbols, and artwork for material outside the wiki.

## Validation
`node packages/handbook/scripts/validate.ts` must report 0 errors (it checks word coverage per page,
so moved text must still exist somewhere in the entry's fields/rows/quest).
