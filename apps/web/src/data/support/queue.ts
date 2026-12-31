/**
 * Why: which combination `/agent-playtest` takes next: every class path once, most important first; the
 * race column covers every race and origin along the way. What is already tested is not marked here,
 * playtests/*.ts say it.
 * Use in: the skill's status.ts and domain/support/support.test.ts. Reorder or add rows freely, for example
 * a second class for a race: a race counts as fully tested only after two classes.
 */
import type { ClassPathId, OriginId, RaceId } from "@/types/enums";

/** Race (or origin, where the race has them), class path, note. */
export type QueuedCombination = readonly [
  RaceId | OriginId,
  ClassPathId,
  string?,
];

export const PLAYTEST_QUEUE: readonly {
  title: string;
  combinations: readonly QueuedCombination[];
}[] = [
  {
    title: "Current campaign",
    combinations: [
      [
        "origin:ludzie:upadle_krolestwa",
        "classPath:wojownik:gladiator",
        "Dalinar; Gniew, Triumf, shield and axes",
      ],
      [
        "race:sethrakowie",
        "classPath:druid:druid_kla",
        "Sali; forms, the path's cobra transformation",
      ],
      [
        "race:sethrakowie",
        "classPath:druid:adept_astromancji",
        "Sali's proposed rebuild; Gwiezdny Pył, a mage's book",
      ],
      [
        "origin:draenei:draenei_z_exodaru",
        "classPath:lotr:truciciel",
        "Zhaara; poisons, alchemy",
      ],
    ],
  },
  {
    title: "MMO staples",
    combinations: [
      [
        "origin:ludzie:krolestwo_stormwind",
        "classPath:paladyn:rycerz_srebrnej_dloni",
        "the classic paladin",
      ],
      [
        "origin:orkowie:orkowie_hordy",
        "classPath:wojownik:berserker",
        "fury warrior",
      ],
      [
        "origin:wysokie_elfy:wysokie_elfy_srebrne_przymierze",
        "classPath:mag:mag_dalaranu",
        "the classic mage",
      ],
      [
        "origin:nocne_elfy:kaldorei",
        "classPath:druid:nauki_cenariusa",
        "the classic druid",
      ],
      [
        "origin:nieumarli:porzuceni_mieszkancy_lordaeronu",
        "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
        "the classic warlock; demons",
      ],
      [
        "origin:krasnoludy:klan_miedziobrodych",
        "classPath:kaplan:wyznawca_swietego_swiatla",
        "holy priest",
      ],
      [
        "origin:ogry:mok_nathal",
        "classPath:lowca:wladca_bestii",
        "beast master; the pet's own stats",
      ],
      [
        "origin:taureni:klan_krwawego_kopyta",
        "classPath:szaman:szaman_bitewny",
        "enhancement shaman; totems",
      ],
      [
        "origin:wysokie_elfy:krwawe_elfy_pakt_upadku",
        "classPath:lotr:zawodowiec",
        "the classic rogue",
      ],
      ["race:pandareni", "classPath:mnich:droga_piesci", "the classic monk"],
      [
        "origin:gobliny:kartele_goblinow",
        "classPath:majster:goblinska_inzynieria",
        "the classic tinker; gadgets",
      ],
      [
        "origin:ludzie:upadle_krolestwa",
        "classPath:paladyn:rycerz_smierci",
        "death knight; runes, starts at level 3",
      ],
      [
        "origin:nocne_elfy:kaldorei",
        "classPath:czarnoksieznik:lowca_demonow",
        "demon hunter",
      ],
      [
        "origin:krasnoludy:klan_miedziobrodych",
        "classPath:wojownik:rycerz",
        "armoured tank",
      ],
      [
        "origin:wysokie_elfy:krwawe_elfy_laska_slonca",
        "classPath:mag:piromanta",
        "fire mage",
      ],
      [
        "origin:nieumarli:porzuceni_mieszkancy_lordaeronu",
        "classPath:kaplan:kultysta_przedwiecznych_bogow",
        "shadow priest; madness",
      ],
      [
        "origin:draenei:armia_swiatlosci",
        "classPath:paladyn:obronca",
        "protection paladin",
      ],
      [
        "origin:krolestwo_gilneas:worgeni",
        "classPath:lotr:msciciel",
        "worgen form on a rogue",
      ],
      [
        "origin:krasnoludy:klan_dzikiego_mlota",
        "classPath:lowca:lowca_grubego_zwierza",
        "marksman",
      ],
      [
        "origin:draenei:draenei_z_exodaru",
        "classPath:szaman:elementalista_kregu_ziemi",
        "elemental shaman",
      ],
      [
        "origin:gnomy:gnomy_gnomeregan",
        "classPath:majster:gnomia_inzynieria",
        "gnome tinker",
      ],
      [
        "race:trolle_mrocznej_wloczni",
        "classPath:kaplan:lowca_cieni",
        "shadow hunter",
      ],
      ["race:pandareni", "classPath:mnich:droga_ziol", "healing monk; brews"],
      [
        "origin:wysokie_elfy:krwawe_elfy_laska_slonca",
        "classPath:paladyn:sloncowierca",
        "blood knight",
      ],
      [
        "origin:orkowie:orkowie_hordy",
        "classPath:czarnoksieznik:sluzebnik_legionu",
        "demonology warlock",
      ],
      [
        "origin:nocne_elfy:wysoko_urodzeni",
        "classPath:mag:mag_starszej_drogi",
        "arcane mage",
      ],
      [
        "origin:taureni:klan_krwawego_kopyta",
        "classPath:druid:mowca_lasu",
        "healing druid; treants",
      ],
      ["origin:orkowie:orkowie_maghar", "classPath:szaman:prorok", "far seer"],
      [
        "race:trolle_mrocznej_wloczni",
        "classPath:lowca:lowca_glow",
        "headhunter",
      ],
      ["origin:ludzie:krolestwo_kultiras", "classPath:lotr:bukanier", "pirate"],
    ],
  },
  {
    title: "Heavy bookkeeping",
    combinations: [
      // Common enough to play, and the most likely to need something a text field cannot hold: summons, recipes, stacks, extra resources.
      [
        "origin:gnomy:gnomy_gnomeregan",
        "classPath:mag:alchemik",
        "recipes, ingredients, brewing",
      ],
      [
        "origin:nieumarli:porzuceni_mieszkancy_lordaeronu",
        "classPath:czarnoksieznik:nekrolita",
        "undead summons",
      ],
      [
        "origin:nieumarli:san_layn",
        "classPath:mag:akolita_kultu_potepionych",
        "undead summons",
      ],
      [
        "race:trolle_zandalari",
        "classPath:druid:dinomanta",
        "companions; Loa choice",
      ],
      [
        "origin:krasnoludy:klan_miedziobrodych",
        "classPath:majster:krasnoludzka_inzynieria",
        "turrets, gadgets",
      ],
      [
        "race:pandareni",
        "classPath:wojownik:karczemny_awanturnik",
        "brews, drunkenness",
      ],
      [
        "origin:gobliny:kartele_goblinow",
        "classPath:lowca:szalony_naukowiec",
        "inventions",
      ],
      [
        "race:zarodnikowce",
        "classPath:druid:grzybomanta",
        "mushrooms, extra talent tree",
      ],
      ["origin:gnomy:gnomy_mechagon", "classPath:mag:technomag", "constructs"],
      [
        "origin:wysokie_elfy:wysokie_elfy_srebrne_przymierze",
        "classPath:mag:arkaniczny_animator",
        "animated objects",
      ],
      [
        "origin:plemiona_trolli:trolle_gurubashi",
        "classPath:szaman:wiedzma",
        "hexes",
      ],
      ["origin:ogry:ogry_wojownicy", "classPath:lotr:szef_kuchni", "cooking"],
      [
        "origin:taureni:taureni_wysokogorscy",
        "classPath:szaman:mowca_duchow",
        "spirits",
      ],
      [
        "origin:krolestwo_gilneas:ludzie_z_gilneas",
        "classPath:druid:druid_koszmaru",
      ],
      [
        "origin:ludzie:krolestwo_stormwind",
        "classPath:kaplan:straznik_umarlych",
        "an army of souls",
      ],
    ],
  },
  {
    title: "Recognisable, less played",
    combinations: [
      [
        "origin:krasnoludy:klan_czarnorytnych",
        "classPath:wojownik:kowal_wojenny",
      ],
      [
        "origin:vrykule:klany_burzowych_szczytow",
        "classPath:wojownik:wojownik_zywiolow",
      ],
      [
        "origin:plemiona_trolli:trolle_amani",
        "classPath:wojownik:dziki_barbarzynca",
      ],
      ["origin:vrykule:ymirjar", "classPath:wojownik:zolnierz_upadlych"],
      ["origin:ogry:ogry_wojownicy", "classPath:wojownik:pogromca"],
      [
        "origin:vrykule:nadmorskie_klany",
        "classPath:wojownik:piesniarz_bitewny",
      ],
      [
        "origin:wysokie_elfy:krwawe_elfy_pakt_upadku",
        "classPath:paladyn:lamacz_zaklec",
      ],
      [
        "origin:krasnoludy:klan_czarnorytnych",
        "classPath:paladyn:kleryk_kuzni",
      ],
      ["origin:ludzie:krolestwo_stormwind", "classPath:paladyn:tarczownik"],
      [
        "origin:smoczy_sluzebnicy:dracthyr",
        "classPath:paladyn:smoczy_czempion",
      ],
      [
        "origin:nocne_elfy:kaldorei",
        "classPath:lowca:wybraniec_dzikich_ostepow",
      ],
      ["origin:orkowie:orkowie_maghar", "classPath:lowca:jazda_partyzancka"],
      [
        "origin:nocne_elfy:wysoko_urodzeni",
        "classPath:lowca:demoniczny_tropiciel",
      ],
      ["origin:ludzie:krolestwo_kultiras", "classPath:lotr:szybkostrzelny"],
      ["origin:orkowie:orkowie_hordy", "classPath:lotr:zwadzca"],
      ["origin:gobliny:kartele_goblinow", "classPath:lotr:przedsiebiorca"],
      ["origin:krasnoludy:klan_dzikiego_mlota", "classPath:lotr:komandos"],
      [
        "origin:wysokie_elfy:krwawe_elfy_pakt_upadku",
        "classPath:kaplan:krwawy_apostol",
      ],
      [
        "origin:plemiona_trolli:trolle_farraki",
        "classPath:kaplan:kaplan_dzikich_bogow",
      ],
      ["origin:draenei:draenei_z_exodaru", "classPath:kaplan:prorok"],
      [
        "origin:krasnoludy:klan_miedziobrodych",
        "classPath:kaplan:kaplan_tytanow",
      ],
      ["origin:nieumarli:porzuceni_umarle_elfy", "classPath:kaplan:mentalista"],
      ["race:pandareni", "classPath:mnich:droga_niebian"],
      ["origin:nocne_elfy:kaldorei", "classPath:mnich:droga_ostrza"],
      ["origin:nieumarli:porzuceni_umarle_elfy", "classPath:mnich:droga_cieni"],
      ["origin:draenei:armia_swiatlosci", "classPath:mnich:droga_rownowagi"],
      ["race:pandareni", "classPath:mnich:droga_burzy_ziemi_i_ognia"],
      ["origin:nocne_elfy:kaldorei", "classPath:druid:druid_plomieni"],
      ["origin:orkowie:spaczeni_orkowie", "classPath:szaman:mroczny_szaman"],
      [
        "origin:krasnoludy:klan_dzikiego_mlota",
        "classPath:szaman:zaklinacz_bojowy",
      ],
      [
        "origin:orkowie:orkowie_hordy",
        "classPath:szaman:kultysta_mlota_zmierzchu",
      ],
      [
        "origin:gobliny:kartele_goblinow",
        "classPath:szaman:goblinska_szkola_szamanizmu",
      ],
      [
        "origin:ludzie:upadle_krolestwa",
        "classPath:czarnoksieznik:czarownik_pustki",
      ],
      [
        "origin:orkowie:spaczeni_orkowie",
        "classPath:czarnoksieznik:plugawiciel_krwi",
      ],
      [
        "origin:wysokie_elfy:krwawe_elfy_laska_slonca",
        "classPath:mag:magiczne_ostrze",
      ],
      [
        "origin:wysokie_elfy:krwawe_elfy_pakt_upadku",
        "classPath:mag:spaczony_mag",
      ],
      ["origin:ludzie:krolestwo_kultiras", "classPath:mag:zaklinacz_bojowy"],
      ["origin:gnomy:gnomy_gnomeregan", "classPath:mag:wedrujacy_w_czasie"],
      [
        "origin:draenei:draenei_z_exodaru",
        "classPath:majster:inzynieria_draenei",
      ],
      [
        "origin:krasnoludy:klan_miedziobrodych",
        "classPath:majster:tytaniczna_inzynieria",
      ],
      [
        "origin:gobliny:kartele_goblinow",
        "classPath:majster:inzynieria_saperska",
      ],
    ],
  },
  {
    title: "Obscure",
    combinations: [
      // Rare paths and rare races, paired so that both get covered.
      ["origin:vulpera:voldunai", "classPath:lowca:treser_cyrkowy"],
      ["race:hozeni", "classPath:lotr:blazen"],
      ["race:eteryczni", "classPath:kaplan:kaplan_banku_swiatowego"],
      ["origin:draenei:zlamani", "classPath:szaman:medrzec_glebin"],
      ["race:murloki", "classPath:szaman:bagienny_pustelnik"],
      ["race:furbolgi", "classPath:szaman:stroz_duchow_dziczy"],
      [
        "origin:arakkoa:przeklety_arakkoa",
        "classPath:czarnoksieznik:lamacz_umyslow",
      ],
      ["race:koboldy", "classPath:kaplan:opiekun_swietych_plomieni"],
      ["race:gnolle", "classPath:kaplan:kaplan_uczty"],
      [
        "origin:arakkoa:wysocy_arakkoa",
        "classPath:kaplan:dziedzic_starozytnych",
      ],
      [
        "origin:smoczy_sluzebnicy:drakonidzi",
        "classPath:kaplan:zawierzony_smokom",
      ],
      ["race:mogu", "classPath:majster:inzynieria_mogu"],
      ["origin:aqir:nerubianie", "classPath:majster:inzynieria_plagi"],
      [
        "origin:ogry:ogrzy_magowie",
        "classPath:majster:inzynieria_plonacego_legionu",
      ],
      ["race:tolvir", "classPath:mag:dziedzic_tytanow"],
      ["origin:jinyu:jinyu_z_pearlfin", "classPath:druid:mieszkaniec_moczarow"],
      ["race:kolcobestie", "classPath:druid:kaznodzieja_xaviusa"],
      ["race:grummle", "classPath:mnich:droga_pokoju"],
      ["race:tortollanie", "classPath:mnich:droga_duszy"],
      [
        "origin:smoczy_sluzebnicy:smocze_pomioty",
        "classPath:mnich:droga_plomienia",
      ],
      ["race:niffeni", "classPath:wojownik:technologiczna_piechota"],
      ["origin:aqir:mantydzi", "classPath:wojownik:zwojownik"],
      ["race:eteryczni", "classPath:czarnoksieznik:prawnik_z_piekla_rodem"],
      [
        "origin:gobliny:kartele_goblinow",
        "classPath:czarnoksieznik:imp_onujacy_czarownik",
      ],
      // Paths are all covered above; these only add the remaining races and origins, on paths worth a second look.
      ["origin:taureni:taunka", "classPath:szaman:szaman_bitewny"],
      [
        "origin:plemiona_trolli:trolle_drakkari",
        "classPath:wojownik:berserker",
      ],
      ["race:tuskarrowie", "classPath:lowca:lowca_grubego_zwierza"],
      ["origin:nagi:myrmidon", "classPath:wojownik:gladiator"],
      ["origin:nagi:syrena", "classPath:mag:mag_starszej_drogi"],
      ["origin:jinyu:ankoanie", "classPath:kaplan:prorok"],
      ["race:saurokowie", "classPath:lotr:zawodowiec"],
      ["race:centaury", "classPath:lowca:lowca_glow"],
    ],
  },
];
