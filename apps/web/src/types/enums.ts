// Races from WoW RPG
export const RACES = [
  "Człowiek", // Human
  "Krasnolud", // Dwarf
  "Gnom", // Gnome
  "Nocny Elf", // Night Elf
  "Draenei",
  "Worgen",
  "Ork", // Orc
  "Goblin",
  "Tauren",
  "Troll",
  "Nieumarły", // Undead
  "Elf Krwi", // Blood Elf
  "Pandaren",
] as const;

export type Race = (typeof RACES)[number];

export const RACE_ID = {
  ludzie: "ludzie",
  krasnoludy: "krasnoludy",
  gnomy: "gnomy",
  krolestwo_gilneas: "krolestwo_gilneas",
  draenei: "draenei",
  nocne_elfy: "nocne_elfy",
  wysokie_elfy: "wysokie_elfy",
  orkowie: "orkowie",
  taureni: "taureni",
  ogry: "ogry",
  plemiona_trolli: "plemiona_trolli",
  plemie_mrocznej_wloczni: "plemie_mrocznej_wloczni",
  gobliny: "gobliny",
  nieumarli: "nieumarli",
  pandareni: "pandareni",
  tuskarrowie: "tuskarrowie",
  tortollanie: "tortollanie",
  sethrakowie: "sethrakowie",
  trolle_zandalari: "trolle_zandalari",
  arakkoa: "arakkoa",
  aqir: "aqir",
  mogu: "mogu",
  tol_vir: "tol_vir",
  murloki: "murloki",
  nagi: "nagi",
  jinyu: "jinyu",
  hozeni: "hozeni",
  furbolgi: "furbolgi",
  smoczy_sluzebnicy: "smoczy_sluzebnicy",
  vrykule: "vrykule",
  centaury: "centaury",
  kolcobestie: "kolcobestie",
  gnolle: "gnolle",
  koboldy: "koboldy",
  eteryczni: "eteryczni",
  vulpera: "vulpera",
  saurokowie: "saurokowie",
  grummle: "grummle",
  zarodnikowce: "zarodnikowce",
  niffeni: "niffeni",
} as const;

export type RaceId = (typeof RACE_ID)[keyof typeof RACE_ID];

// Classes
export const CLASSES = [
  "Wojownik", // Warrior
  "Paladyn", // Paladin
  "Łowca", // Hunter
  "Łotrzyk", // Rogue
  "Kapłan", // Priest
  "Szaman", // Shaman
  "Mag", // Mage
  "Czarnoksiężnik", // Warlock
  "Mnich", // Monk
  "Druid",
  "Łowca Demonów", // Demon Hunter
  "Rycerz Śmierci", // Death Knight
  "Majster", // Tinker
] as const;

export type Class = (typeof CLASSES)[number];

export const CLASS_ID = {
  wojownik: "wojownik",
  paladyn: "paladyn",
  lowca: "lowca",
  lotr: "lotr",
  kaplan: "kaplan",
  mnich: "mnich",
  druid: "druid",
  szaman: "szaman",
  czarnoksieznik: "czarnoksieznik",
  mag: "mag",
  majster: "majster",
} as const;

export type ClassId = (typeof CLASS_ID)[keyof typeof CLASS_ID];

export const CLASS_PATH_ID = {
  wojownik_rycerz: "wojownik_rycerz",
  wojownik_gladiator: "wojownik_gladiator",
  wojownik_berserker: "wojownik_berserker",
  wojownik_pogromca: "wojownik_pogromca",
  wojownik_wojownik_zywiolow: "wojownik_wojownik_zywiolow",
  wojownik_karczemny_awanturnik: "wojownik_karczemny_awanturnik",
  wojownik_kowal_wojenny: "wojownik_kowal_wojenny",
  wojownik_dziki_barbarzynca: "wojownik_dziki_barbarzynca",
  wojownik_zolnierz_upadlych: "wojownik_zolnierz_upadlych",
  wojownik_piesniarz_bitewny: "wojownik_piesniarz_bitewny",
  wojownik_zwojownik: "wojownik_zwojownik",
  paladyn_rycerz_srebrnej_dloni: "paladyn_rycerz_srebrnej_dloni",
  paladyn_kleryk_kuzni: "paladyn_kleryk_kuzni",
  paladyn_sloncowierca: "paladyn_sloncowierca",
  paladyn_obronca: "paladyn_obronca",
  paladyn_smoczy_czempion: "paladyn_smoczy_czempion",
  paladyn_tarczownik: "paladyn_tarczownik",
  lowca_wybraniec_dzikich_ostepow: "lowca_wybraniec_dzikich_ostepow",
  lowca_lowca_grubego_zwierza: "lowca_lowca_grubego_zwierza",
  lowca_wladca_bestii: "lowca_wladca_bestii",
  lowca_jazda_partyzancka: "lowca_jazda_partyzancka",
  lowca_szalony_naukowiec: "lowca_szalony_naukowiec",
  lowca_lowca_glow: "lowca_lowca_glow",
  lowca_demoniczny_tropiciel: "lowca_demoniczny_tropiciel",
  lotr_zawodowiec: "lotr_zawodowiec",
  lotr_truciciel: "lotr_truciciel",
  lotr_szybkostrzelny: "lotr_szybkostrzelny",
  lotr_blazen: "lotr_blazen",
  lotr_przedsiebiorca: "lotr_przedsiebiorca",
  lotr_zwadzca: "lotr_zwadzca",
  lotr_komandos: "lotr_komandos",
  lotr_bukanier: "lotr_bukanier",
  kaplan_wyznawca_swietego_swiatla: "kaplan_wyznawca_swietego_swiatla",
  kaplan_kultysta_przedwiecznych_bogow: "kaplan_kultysta_przedwiecznych_bogow",
  kaplan_kaplan_tytanow: "kaplan_kaplan_tytanow",
  kaplan_kaplan_dzikich_bogow: "kaplan_kaplan_dzikich_bogow",
  kaplan_krwawy_apostol: "kaplan_krwawy_apostol",
  kaplan_zawierzony_smokom: "kaplan_zawierzony_smokom",
  kaplan_lowca_cieni: "kaplan_lowca_cieni",
  kaplan_prorok: "kaplan_prorok",
  kaplan_kaplan_banku_swiatowego: "kaplan_kaplan_banku_swiatowego",
  kaplan_mentalista: "kaplan_mentalista",
  mnich_droga_duszy: "mnich_droga_duszy",
  mnich_droga_ostrza: "mnich_droga_ostrza",
  mnich_droga_rownowagi: "mnich_droga_rownowagi",
  mnich_droga_cieni: "mnich_droga_cieni",
  mnich_droga_niebian: "mnich_droga_niebian",
  mnich_droga_piesci: "mnich_droga_piesci",
  mnich_droga_ziol: "mnich_droga_ziol",
  druid_nauki_cenariusa: "druid_nauki_cenariusa",
  druid_dinomanta: "druid_dinomanta",
  druid_mowca_lasu: "druid_mowca_lasu",
  druid_mieszkaniec_moczarow: "druid_mieszkaniec_moczarow",
  druid_grzybomanta: "druid_grzybomanta",
  druid_druid_plomieni: "druid_druid_plomieni",
  druid_adept_astromancji: "druid_adept_astromancji",
  druid_druid_kla: "druid_druid_kla",
  szaman_szaman_bitewny: "szaman_szaman_bitewny",
  szaman_prorok: "szaman_prorok",
  szaman_elementalista_kregu_ziemi: "szaman_elementalista_kregu_ziemi",
  szaman_mroczny_szaman: "szaman_mroczny_szaman",
  szaman_wiedzma: "szaman_wiedzma",
  szaman_stroz_duchow_dziczy: "szaman_stroz_duchow_dziczy",
  szaman_medrzec_glebin: "szaman_medrzec_glebin",
  szaman_kultysta_mlota_zmierzchu: "szaman_kultysta_mlota_zmierzchu",
  szaman_mowca_duchow: "szaman_mowca_duchow",
  szaman_zaklinacz_bojowy: "szaman_zaklinacz_bojowy",
  szaman_bagienny_pustelnik: "szaman_bagienny_pustelnik",
  czarnoksieznik_czarnoksieznik_czarnego_zniwa:
    "czarnoksieznik_czarnoksieznik_czarnego_zniwa",
  czarnoksieznik_lowca_demonow: "czarnoksieznik_lowca_demonow",
  czarnoksieznik_imp_onujacy_czarownik: "czarnoksieznik_imp_onujacy_czarownik",
  czarnoksieznik_sluzebnik_legionu: "czarnoksieznik_sluzebnik_legionu",
  czarnoksieznik_nekrolita: "czarnoksieznik_nekrolita",
  czarnoksieznik_prawnik_z_piekla_rodem:
    "czarnoksieznik_prawnik_z_piekla_rodem",
  czarnoksieznik_czarownik_pustki: "czarnoksieznik_czarownik_pustki",
  czarnoksieznik_lamacz_umyslow: "czarnoksieznik_lamacz_umyslow",
  czarnoksieznik_plugawiciel_krwi: "czarnoksieznik_plugawiciel_krwi",
  mag_mag_dalaranu: "mag_mag_dalaranu",
  mag_mag_starszej_drogi: "mag_mag_starszej_drogi",
  mag_akolita_kultu_potepionych: "mag_akolita_kultu_potepionych",
  mag_spaczony_mag: "mag_spaczony_mag",
  mag_dziedzic_tytanow: "mag_dziedzic_tytanow",
  mag_magiczne_ostrze: "mag_magiczne_ostrze",
  mag_alchemik: "mag_alchemik",
  mag_technomag: "mag_technomag",
  mag_arkaniczny_animator: "mag_arkaniczny_animator",
  mag_zaklinacz_bojowy: "mag_zaklinacz_bojowy",
  majster_gnomia_inzynieria: "majster_gnomia_inzynieria",
  majster_goblinska_inzynieria: "majster_goblinska_inzynieria",
  majster_krasnoludzka_inzynieria: "majster_krasnoludzka_inzynieria",
  majster_inzynieria_draenei: "majster_inzynieria_draenei",
  majster_inzynieria_plagi: "majster_inzynieria_plagi",
  majster_inzynieria_plonacego_legionu: "majster_inzynieria_plonacego_legionu",
  majster_tytaniczna_inzynieria: "majster_tytaniczna_inzynieria",
  majster_inzynieria_mogu: "majster_inzynieria_mogu",
  majster_inzynieria_saperska: "majster_inzynieria_saperska",
} as const;

export type ClassPathId = (typeof CLASS_PATH_ID)[keyof typeof CLASS_PATH_ID];

export const ORIGIN_ID = {
  ludzie__krolestwo_stormwind: "ludzie__krolestwo_stormwind",
  ludzie__krolestwo_kul_tiras: "ludzie__krolestwo_kul_tiras",
  ludzie__upadle_krolestwa: "ludzie__upadle_krolestwa",
  krasnoludy__klan_dzikiego_mlota: "krasnoludy__klan_dzikiego_mlota",
  krasnoludy__klan_czarnorytnych: "krasnoludy__klan_czarnorytnych",
  krasnoludy__klan_miedziobrodych: "krasnoludy__klan_miedziobrodych",
  gnomy__gnomy_gnomereganu: "gnomy__gnomy_gnomereganu",
  gnomy__gnomy_mechagonu: "gnomy__gnomy_mechagonu",
  krolestwo_gilneas__ludzie_z_gilneas: "krolestwo_gilneas__ludzie_z_gilneas",
  krolestwo_gilneas__worgeni: "krolestwo_gilneas__worgeni",
  draenei__armia_swiatlosci: "draenei__armia_swiatlosci",
  draenei__zlamani: "draenei__zlamani",
  draenei__draenei_z_exodaru: "draenei__draenei_z_exodaru",
  nocne_elfy__kaldorei: "nocne_elfy__kaldorei",
  nocne_elfy__wysoko_urodzeni: "nocne_elfy__wysoko_urodzeni",
  wysokie_elfy__pakt_upadku: "wysokie_elfy__pakt_upadku",
  wysokie_elfy__swiatlo_studni: "wysokie_elfy__swiatlo_studni",
  wysokie_elfy__tajemna_czystosc: "wysokie_elfy__tajemna_czystosc",
  orkowie__orkowie_mag_har: "orkowie__orkowie_mag_har",
  orkowie__orkowie_hordy: "orkowie__orkowie_hordy",
  orkowie__spaczeni_orkowie: "orkowie__spaczeni_orkowie",
  taureni__taureni_wysokogorscy: "taureni__taureni_wysokogorscy",
  taureni__klan_krwawego_kopyta: "taureni__klan_krwawego_kopyta",
  taureni__taunka: "taureni__taunka",
  ogry__ogrzy_magowie: "ogry__ogrzy_magowie",
  ogry__mok_nathal: "ogry__mok_nathal",
  ogry__ogry_wojownicy: "ogry__ogry_wojownicy",
  plemiona_trolli__trolle_drakkari: "plemiona_trolli__trolle_drakkari",
  plemiona_trolli__trolle_amani: "plemiona_trolli__trolle_amani",
  plemiona_trolli__trolle_gurubashi: "plemiona_trolli__trolle_gurubashi",
  plemiona_trolli__trolle_farraki: "plemiona_trolli__trolle_farraki",
  nieumarli__porzuceni_umarle_elfy: "nieumarli__porzuceni_umarle_elfy",
  nieumarli__porzuceni_nieumarle_umysly:
    "nieumarli__porzuceni_nieumarle_umysly",
  nieumarli__san_layn: "nieumarli__san_layn",
  arakkoa__wysocy_arakkoa: "arakkoa__wysocy_arakkoa",
  arakkoa__przeklety_arakkoa: "arakkoa__przeklety_arakkoa",
  aqir__mantydzi: "aqir__mantydzi",
  aqir__nerubianie: "aqir__nerubianie",
  nagi__syrena: "nagi__syrena",
  jinyu__jinyu_z_pearlfin: "jinyu__jinyu_z_pearlfin",
  smoczy_sluzebnicy__drakonidzi: "smoczy_sluzebnicy__drakonidzi",
  smoczy_sluzebnicy__dracthyr: "smoczy_sluzebnicy__dracthyr",
  smoczy_sluzebnicy__smocze_pomioty: "smoczy_sluzebnicy__smocze_pomioty",
  vrykule__klany_burzowych_szczytow: "vrykule__klany_burzowych_szczytow",
  vrykule__nadmorskie_klany: "vrykule__nadmorskie_klany",
  vrykule__vrykule_ymirjar: "vrykule__vrykule_ymirjar",
} as const;

export type OriginId = (typeof ORIGIN_ID)[keyof typeof ORIGIN_ID];

export const ABILITY_SCHOOL_ID = {
  chodzacy_po_wietrze: "chodzacy_po_wietrze",
  cien: "cien",
  cierpienie: "cierpienie",
  czarna_ksiega_smierci: "czarna_ksiega_smierci",
  demonologia: "demonologia",
  dyscyplina: "dyscyplina",
  dzikosc: "dzikosc",
  furia: "furia",
  gorzelnik: "gorzelnik",
  harmonia_zywiolow: "harmonia_zywiolow",
  ksiega_dominacji: "ksiega_dominacji",
  ksiega_harpunnika: "ksiega_harpunnika",
  ksiega_kosmosu: "ksiega_kosmosu",
  ksiega_krwi: "ksiega_krwi",
  ksiega_magii_chaosu: "ksiega_magii_chaosu",
  ksiega_manewrow_jezdzieckich: "ksiega_manewrow_jezdzieckich",
  ksiega_mocy_tajemnych: "ksiega_mocy_tajemnych",
  ksiega_moczarow: "ksiega_moczarow",
  ksiega_mrozu: "ksiega_mrozu",
  ksiega_ognia: "ksiega_ognia",
  ksiega_paktow: "ksiega_paktow",
  ksiega_pojedynkow: "ksiega_pojedynkow",
  ksiega_tarczownika: "ksiega_tarczownika",
  ksiega_technologii: "ksiega_technologii",
  ksiega_zaklinania: "ksiega_zaklinania",
  ksiega_zmierzchu: "ksiega_zmierzchu",
  magia_uniwersalna: "magia_uniwersalna",
  mistrzostwo_cieni: "mistrzostwo_cieni",
  ochrona: "ochrona",
  odnowienie: "odnowienie",
  ogien: "ogien",
  orez: "orez",
  pomsta: "pomsta",
  powietrze: "powietrze",
  poziom_20: "poziom_20",
  prawa_inskrypcji: "prawa_inskrypcji",
  prawa_mikstur: "prawa_mikstur",
  protekcja: "protekcja",
  przetrwanie: "przetrwanie",
  rownowaga: "rownowaga",
  strzelectwo: "strzelectwo",
  swiatlo: "swiatlo",
  tkanie_mgiel: "tkanie_mgiel",
  walka: "walka",
  wielka_ksiega_grzybow: "wielka_ksiega_grzybow",
  wladza_nad_zwierzetami: "wladza_nad_zwierzetami",
  woda: "woda",
  wzmocnienia_przedmiotow_kleryka_kuzni:
    "wzmocnienia_przedmiotow_kleryka_kuzni",
  zabojstwo: "zabojstwo",
  zakazana_ksiega_nekromancji: "zakazana_ksiega_nekromancji",
  ziemia: "ziemia",
  zniszczenie: "zniszczenie",
  fortyfikacja: "fortyfikacja",
  inzynieria_ogolna: "inzynieria_ogolna",
  rozbiorka: "rozbiorka",
  wsparcie: "wsparcie",
} as const;

export type AbilitySchoolId =
  (typeof ABILITY_SCHOOL_ID)[keyof typeof ABILITY_SCHOOL_ID];

const RACE_ID_SET = new Set<string>(Object.values(RACE_ID));
const CLASS_ID_SET = new Set<string>(Object.values(CLASS_ID));
const CLASS_PATH_ID_SET = new Set<string>(Object.values(CLASS_PATH_ID));
const ORIGIN_ID_SET = new Set<string>(Object.values(ORIGIN_ID));
const ABILITY_SCHOOL_ID_SET = new Set<string>(Object.values(ABILITY_SCHOOL_ID));

export const isRaceId = (value: string): value is RaceId =>
  RACE_ID_SET.has(value);

export const isClassId = (value: string): value is ClassId =>
  CLASS_ID_SET.has(value);

export const isClassPathId = (value: string): value is ClassPathId =>
  CLASS_PATH_ID_SET.has(value);

export const isOriginId = (value: string): value is OriginId =>
  ORIGIN_ID_SET.has(value);

export const isAbilitySchoolId = (value: string): value is AbilitySchoolId =>
  ABILITY_SCHOOL_ID_SET.has(value);

// Size categories
export const SIZES = [
  "Mały", // Small
  "Średni", // Medium
  "Duży", // Large
] as const;

export type Size = (typeof SIZES)[number];

// Size modifiers for health calculation
export const SIZE_HEALTH_MODIFIERS: Record<Size, number> = {
  Mały: 8,
  Średni: 10,
  Duży: 12,
};

// Characteristics (9 core stats)
export const CHARACTERISTICS = [
  "WS",
  "BS",
  "STR",
  "AGY",
  "STA",
  "INT",
  "SPT",
  "PER",
  "CHA",
] as const;

export type Characteristic = (typeof CHARACTERISTICS)[number];

// Characteristic full names
export const CHARACTERISTIC_NAMES: Record<Characteristic, string> = {
  WS: "Walka Wręcz",
  BS: "Strzelnictwo",
  STR: "Siła",
  AGY: "Zręczność",
  STA: "Żywotność",
  INT: "Inteligencja",
  SPT: "Duch",
  PER: "Percepcja",
  CHA: "Charyzma",
};
