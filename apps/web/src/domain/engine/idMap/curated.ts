/**
 * Hand-curated part of the v1 → handbook id map (checked against handbook 10.1.0).
 * The generator (./buildIdMap.ts) seeds its output with CURATED before matching,
 * so ids that depend on a curated parent (abilities of a curated race) resolve too.
 * Every v1 id the generator cannot match must be listed here or in UNMAPPED
 * (enforced by idMap.test.ts).
 */
import type { IdMapCategory } from "./buildIdMap";

export const CURATED: Partial<Record<IdMapCategory, Record<string, string>>> = {
  races: {
    // v1 "Plemię Mrocznej Włóczni" = handbook "Trolle Mrocznej Włóczni".
    plemie_mrocznej_wloczni: "race:trolle_mrocznej_wloczni",
  },
  origins: {
    // Same stats/abilities as the handbook origins.
    wysokie_elfy__pakt_upadku: "origin:wysokie_elfy:krwawe_elfy_pakt_upadku",
    wysokie_elfy__swiatlo_studni:
      "origin:wysokie_elfy:krwawe_elfy_laska_slonca",
    wysokie_elfy__tajemna_czystosc:
      "origin:wysokie_elfy:wysokie_elfy_srebrne_przymierze",
    nieumarli__porzuceni_nieumarle_umysly:
      "origin:nieumarli:porzuceni_mieszkancy_lordaeronu",
    vrykule__vrykule_ymirjar: "origin:vrykule:ymirjar",
  },
  schools: {
    prawa_mikstur: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
    prawa_inskrypcji: "abilitySchool:ksiega_inskrypcji_krag_i",
  },
  abilities: {
    "school:swiatlo:swiatlo_swietlik": "ability:swiatlo_kaplana:swietlik",
    // v1 Światło holds the paladin list, then the priest list; the second
    // copies of these names are the priest entries.
    "school:swiatlo:oczyszczenie_2": "ability:swiatlo_kaplana:oczyszczenie",
    // v1 priest "Zbawienie" is an older text of the priest's Wskrzeszenie
    // (same two uses, same catalysts).
    "school:swiatlo:zbawienie_2": "ability:swiatlo_kaplana:wskrzeszenie",
    // Renamed in 10.1.0; same text (the handbook book has no "Zamaszysty Cios").
    "school:ksiega_pojedynkow:ksiega_pojedynkow_zamaszysty_cios":
      "ability:ksiega_pojedynkow:zamaszyste_uderzenie",
    "school:protekcja:ulepszony_stan_defensywny":
      "ability:protekcja:ulepszony_stan_obronny",
    "school:wielka_ksiega_grzybow:zgrzybialy_druid":
      "ability:wielka_ksiega_grzybow:zgrzybialy_osobnik",
    "school:prawa_inskrypcji:prawa_inskrypcji_odczarowanie":
      "ability:ksiega_inskrypcji:odczarowanie",
    "school:poziom_20:trujacy_jak_muchomor":
      "talent:druid:grzybomanta:20:trujacy_jak_muchomor",
    "path:wojownik:gladiator:dodatkowy_gniew_na_start":
      "pathOption:wojownik:gladiator:11:opt_2",
    // Truciciel "extra potions" are the free-recipe options of levels 4 and 16.
    "path:lotr:truciciel:dodatkowe_mikstury_1":
      "pathOption:lotr:truciciel:4:2_wybrane_mikstury_pierwszego_poziomu",
    "path:lotr:truciciel:dodatkowe_mikstury_2_3":
      "pathOption:lotr:truciciel:16:2_wybrane_mikstury_drugiego_poziomu",
    // v1 put Szał bitewny under Mag'har; the handbook lists it for all orcs.
    "origin:orkowie:orkowie_mag_har:szal_bitewny":
      "ability:orkowie:szal_bitewny",
    "origin:taureni:taureni_wysokogorscy:duch_echo_re":
      "ability:taureni_taureni_wysokogorscy:duch_eche_ro",
    // v1 "BONUSY DODATKOWE" of Vrykule are the Ymirjar origin abilities.
    "origin:vrykule:bonusy_dodatkowe:przegnily_umysl":
      "ability:vrykule_ymirjar:przegnily_umysl",
    "origin:vrykule:bonusy_dodatkowe:wola_nieumarlego":
      "ability:vrykule_ymirjar:wola_nieumarlego",
    // v1 Naga "Origin 1" placeholder holds the Syrena abilities.
    "origin:nagi:origin_1:magia_w_zylach": "ability:nagi_syrena:magia_w_zylach",
    "origin:nagi:origin_1:wezowe_cialo": "ability:nagi_syrena:wezowe_cialo",
  },
  ingredients: {
    "ingredient:dziki_zelaznokwiat": "ingredient:dziki_zelazno_kwiat",
  },
};

/**
 * Extra handbook parents to search, in order, when a v1 ability is not found
 * under its own parent. Keyed by the v1 id prefix ("school:<id>", "race:<id>").
 * The generator never matches outside the own parent and these lists.
 */
export const FALLBACK_ABILITY_PARENTS: Record<string, string[]> = {
  // v1 bundles books the handbook splits.
  "school:swiatlo": ["abilitySchool:swiatlo_kaplana"],
  "school:prawa_inskrypcji": ["abilitySchool:ksiega_inskrypcji_kregi_ii_iii"],
  "school:mistrzostwo_cieni": [
    "abilitySchool:walka",
    "abilitySchool:zabojstwo",
  ],
  "school:furia": ["abilitySchool:orez"],
  // v1 race books that reuse another race's abilities (v1 data, kept as is:
  // the ability is the same handbook entry whichever race lists it).
  "race:furbolgi": ["race:hozeni"],
  "race:koboldy": ["race:gnolle"],
  "race:kolcobestie": ["race:centaury"],
  "race:plemie_mrocznej_wloczni": ["race:gobliny"],
  "race:tol_vir": ["race:mogu"],
  "race:tuskarrowie": ["race:pandareni"],
};

/**
 * Handbook ability ids that more than one v1 ability id maps to, on purpose (v1 lists the same
 * entry twice). Any other collision fails idMap.test.ts, because derive() and
 * the migrator would merge two different v1 abilities into one.
 */
export const ALLOWED_ALIASES: Record<string, string> = {
  "ability:nagi_syrena:wezowe_cialo":
    "v1 Naga 'Origin 1' placeholder repeats the Syrena abilities",
};

/** v1 path options ("<v1PathId>/<optionId>") the generator cannot match. */
export const CURATED_PATH_OPTIONS: Record<string, string[]> = {
  "wojownik_gladiator/bonus-gniew-start": [
    "pathOption:wojownik:gladiator:11:opt_2",
  ],
};

const PLACEHOLDER_ORIGIN =
  "v1 race-book placeholder section ('Origin N'), not a real origin";
const RACE_EXTRAS =
  "v1 race-book section 'BONUSY DODATKOWE' (race-wide extras), not a selectable origin";

/** "<category>:<v1Id>" with no handbook counterpart, and why. */
export const UNMAPPED: Record<string, string> = {
  "origins:wysokie_elfy__origin_1": PLACEHOLDER_ORIGIN,
  "origins:wysokie_elfy__origin_2": PLACEHOLDER_ORIGIN,
  "origins:nieumarli__origin_1": PLACEHOLDER_ORIGIN,
  "origins:nagi__origin_1": PLACEHOLDER_ORIGIN,
  "origins:jinyu__origin_1": PLACEHOLDER_ORIGIN,
  "origins:wysokie_elfy__bonusy_dodatkowe": RACE_EXTRAS,
  "origins:orkowie__bonusy_dodatkowe": RACE_EXTRAS,
  "origins:taureni__bonusy_dodatkowe": RACE_EXTRAS,
  "origins:nieumarli__bonusy_dodatkowe": RACE_EXTRAS,
  "origins:aqir__bonusy_dodatkowe": RACE_EXTRAS,
  "origins:vrykule__bonusy_dodatkowe": RACE_EXTRAS,
  "schools:poziom_20":
    "v1 pseudo-school grouping level-20 talent abilities; not a handbook book",
  "schools:wzmocnienia_przedmiotow_kleryka_kuzni":
    "v1 pseudo-school for a Kleryk Kuźni path feature; not a handbook book",
  "abilities:school:poziom_20:3_aspekt_dziczy":
    "talent text fragment ('3. Aspekt Dziczy') of Łowca tier 20, not a standalone entry",
  "abilities:school:wzmocnienia_przedmiotow_kleryka_kuzni:nazwa_kowal":
    "v1 placeholder entry ('Nazwa: Kowal')",
  "abilities:school:wzmocnienia_przedmiotow_kleryka_kuzni:nazwa_zaklinanie":
    "v1 placeholder entry ('Nazwa: Zaklinanie')",
  "abilities:school:wladza_nad_zwierzetami:oswojenie":
    "not an ability in handbook 10.1.0 Władza nad Zwierzętami",
};
