# Handbook extraction guide (for extraction agents)

Transcribe the assigned pages of the Warcraft RPG 10.1.0 handbook into the relevant domain files
under `packages/handbook/content/`. Read `FORMAT.md`, `src/content.ts`, and `src/types.ts` before editing.

## Inputs
- `packages/handbook/.pages/NNN.txt` — page NNN text in reading order (primary source).
- `packages/handbook/.pages/NNN.layout.txt` — same page with visual layout (use for tables and two-column pages).
- If `.pages/` is missing run: `node packages/handbook/scripts/pages.ts`.

## Golden rules
1. **Lossless.** Every sentence on your pages must end up in some entry's `text` (or a structured field, or an unpublished source excerpt in `meta.ts`).
   Do not summarize, shorten, translate, or fix typos. Keep Polish characters and the exact numbers.
2. **One entry per heading-level thing** (rule section, race, origin, path, path level, option, ability, talent, creature, table, item, recipe...).
3. `text` = the entry's own body text. Do not repeat the heading line. Do not include text of child entries in the parent.
   Join lines broken by wrapping into normal sentences. Paragraphs: `"\n\n"`. List items: `"\n- item"`.
4. Put labeled facts in structured fields and keep prose in `text`. Store each fact once.
   Follow `FORMAT.md` for markup and field placement.
5. Skip only: page footers `Strona | N`, empty pages, and the legal notice header/footer.
6. Pages: `page` = page where the heading is; `pageEnd` only when the entry continues to later pages.
7. If something can't be placed, record the excerpt in the relevant range’s `leftovers` in `meta.ts` with the page and a short reason. Better leftovers than lost text.
8. Edit typed TypeScript modules following `FORMAT.md`. Preserve existing IDs and choice keys.

## IDs (deterministic — follow exactly)
`slug(x)` = lowercase, Polish letters → ascii (ą→a ć→c ę→e ł→l ń→n ó→o ś→s ź→z ż→z), every run of other non `[a-z0-9]` chars → `_`, trim `_`.
Example: `slug("Łowca Głów") = "lowca_glow"`, `slug("Specjalizacja: Topory") = "specjalizacja_topory"`.

| kind | id pattern | example |
|---|---|---|
| rule | `rule:<slug(section)>` or `rule:<slug(section)>:<slug(subsection)>` | `rule:mechaniki_gry:atak_podstawowy` |
| keyword | `keyword:<slug(name)>` | `keyword:oglusznie` |
| supplement | `supplement:<slug(name)>` | `supplement:suplement_kowala` |
| race | `race:<slug(race)>` | `race:ludzie` |
| origin | `origin:<slug(race)>:<slug(origin)>` | `origin:ludzie:krolestwa_wschodu` |
| class | `class:<classSlug>` | `class:wojownik` |
| classPath | `classPath:<classSlug>:<slug(path)>` | `classPath:wojownik:gladiator` |
| pathLevel | `pathLevel:<classSlug>:<pathSlug>:<level>` | `pathLevel:wojownik:gladiator:4` |
| pathOption | `pathOption:<classSlug>:<pathSlug>:<level>:<slug(option name)>` | `pathOption:wojownik:gladiator:4:specjalizacja_topory` |
| skill | `skill:<slug(name without [STAT])>` | `skill:jezdziectwo` |
| abilitySchool | `abilitySchool:<slug(school name)>` | `abilitySchool:orez`, `abilitySchool:ksiega_mrozu` |
| ability | `ability:<schoolSlug>:<slug(ability name)>` | `ability:orez:stan_bitewny` |
| talentTier | `talentTier:<classSlug>:<level>` | `talentTier:wojownik:5` |
| talent | `talent:<classSlug>:<level>:<slug(name)>` | `talent:wojownik:5:krzykacz` |
| creature | `creature:<slug(name)>` | `creature:zywiolak_ognia` |
| table | `table:<slug(name)>` | `table:tabela_inflacji` |
| item | `item:<slug(name)>` | `item:topor_do_miotania` |
| recipe | `recipe:<slug(name)>` | `recipe:mikstura_leczenia` |
| ingredient | `ingredient:<slug(name)>` | `ingredient:platki_marzen` |

Class slugs (fixed): `wojownik, paladyn, lowca, lotr, kaplan, mnich, druid, szaman, czarnoksieznik, mag, majster`.
If a path/ability/option has no explicit name (e.g. "+2 STR, +2 CHA"), use `opt_<n>` in the **id** (n = 1-based position in the level) and set `name` to the option text itself (e.g. name "+2 STR, +2 CHA").
If two ids would collide in the handbook, append `_2`, `_3`.

## Per-kind hints
- **Path pages**: `classPath` entry (intro text, if any) → one `pathLevel` per "Poziom N:" (with `choose` from "Wybierz N z poniższych") → one `pathOption` per bullet/option. Granted (non-choice) lines are options too.
- **Abilities**: heading like `Stan bitewny (aktywna) [2 PU]` → name `Stan bitewny`, activation `aktywna`, puCost 2. "[Brak kosztu PU ...]" → puCost 0 and the rest of the bracket into `requirements`. Circle from the latest `KRĄG I/II/III` header (1/2/3). Lines like `Typ: natychmiastowe`, `Zasięg: 10`, `Szansa: UM + 10` → `fields`.
- **Talents**: `TALENTY X` / `POZIOM 5` → one `talentTier`, numbered talents `1. „Name” (pasywna) – ...` → `talent` entries.
- **Creatures**: stat lines (`Życie: 11 [istota średnia]`, WS, BS, Pancerz, ...) → `stats` (key = label, value = verbatim rest), size from the brackets, attacks/abilities → `actions`.
- **Tables**: `columns` = header cells, `rows` = one array per row, every row same length (pad with ""). Use the `.layout.txt` file. Put any prose around the table in `text`.
- **Races/origins**: race intro + rules → `race`; each origin/subrace heading (e.g. "KRÓLESTWA WSCHODU") → `origin` nested under the race. Bonus lines (cechy, umiejętności, zdolności) → keep in `text`; optional `fields`.
- `refs`: optional; add only ids you are confident about.

## Done criteria
Run `node packages/handbook/scripts/validate.ts <chunkId>` and fix until it prints 0 errors for your chunk
(coverage ≥ 90% of words per page), then run `pnpm validate:handbook` and `pnpm test`. Register new modules in `content/index.ts`. Catalog indexes are computed at import.
Report the page range, edited domain files, entry count, validator summary, and any unresolved questions.
