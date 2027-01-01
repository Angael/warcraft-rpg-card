/**
 * Why: every resource an ability of the handbook brings with it beside the class ones: charges gathered in a fight
 * („Napięcie”, „Lodowe Sople”) and points of a path (Punkty Opieki). A character that owns one of `from` has it, with
 * this name and maximum; `gains` is all the sheet can count by itself, the rest the player adds on the bar.
 * Use in: the sheet's resources and the "use" buttons (apps/web › domain/abilities/charges), and as the `resource` of a
 * price in abilityUseRules.ts. Never rename an id: it is saved.
 * Keep out: Triumf and Moc Runiczna (grants `pool`), and what the sheet cannot know (a crit, a move, a lost shield).
 *
 * Own interpretations: a maximum the handbook does not give is 10 (30 where a use costs 15), so the bar has an end;
 * „pod koniec tury” counts the character's own turns; a loss "w ciągu N minut bez walki" comes at the end of them.
 */

/** What makes a charge come (or go, with an amount below zero). */
export type ChargeGain = {
  /** Counts only for a character that also owns this entry. */
  owner?: string;
  /** How many, a formula of the character's numbers, or `max`: up to the full. Default 1. */
  amount?: number | string;
} & (
  | {
      /** A use went well (`used`) or badly (`failed`); `damage`: it, or a basic attack, took somebody's Życie. */
      on: "used" | "failed" | "damage";
      /** Only these abilities: ids, or their beginnings with ":" at the end. */
      of?: readonly string[];
      /** Only abilities whose „Typ” or numbers say so. */
      only?: "ability" | "healing" | "shot";
      /** Only while fighting. */
      inFight?: true;
      /** Asked after a success: how many times it counts. */
      each?: string;
    }
  | {
      /** A basic attack made, whatever came of it; `hits`: only one that did damage. */
      on: "attack";
      with?: "melee" | "shot" | "oneHanded";
      hits?: true;
      inForm?: true;
    }
  | {
      /** The end of the character's own turn. */
      on: "turnEnd";
      /** Points of Energia and Gniew spent in it, at least. */
      spent?: number;
      ifDamaged?: boolean;
      ifUsed?: boolean;
      inForm?: true;
    }
  /** Paying with Życie, using a Punkt Przeznaczenia, a new day, a new session. */
  | { on: "lifePaid" | "destiny" | "session" }
  | { on: "day"; ifSum?: { of: readonly string[]; least: number } }
);

export interface ChargeRule {
  name: string;
  /** Any of these entries gives it. */
  from: readonly string[];
  /** A number or a formula; `health`: as much as the most Życia. */
  max: number | string;
  /** An entry that makes the maximum higher, and how high. */
  raised?: { by: string; max: number | string };
  /** At the start of every fight there are this many. */
  start?: number;
  /** When they are lost. `minutes` out of a fight: all of them, or one for each such time with `one`. */
  until?: "fight" | "day" | "halfDay" | { minutes: number; one?: true };
  gains?: readonly ChargeGain[];
  /** What the player adds or takes on the bar, because the sheet cannot see it. Shown at the entry. */
  byHand?: string;
  /** These lose all of them: the next use takes the whole pile. */
  spentBy?: readonly string[];
  /** Basic attacks that hit take them all. */
  spentByAttack?: true;
  /** Each makes these uses cheaper by one Energia. */
  cheapens?: readonly string[];
  /** At the maximum the next one takes them all instead of adding. */
  wraps?: true;
  /** A player who kept it by hand before may have called it so. */
  known?: RegExp;
  icon?:
    | "gem"
    | "flame"
    | "moon"
    | "skull"
    | "leaf"
    | "shield"
    | "sword"
    | "drop"
    | "eye"
    | "potion";
  color?: "slate" | "teal" | "rose" | "indigo" | "umber";
}

const MINUTE = { minutes: 1 };
const SEALS = {
  ogien: ["szaman:zaklinacz_bojowy:9:pieczec_ognia", "ability:ogien:"],
  woda: ["szaman:zaklinacz_bojowy:9:pieczec_wody", "ability:woda:"],
  wiatr: ["szaman:zaklinacz_bojowy:9:pieczec_wiatru", "ability:powietrze:"],
  ziemia: ["szaman:zaklinacz_bojowy:9:pieczec_ziemi", "ability:ziemia:"],
  ogienMaga: ["mag:zaklinacz_bojowy:9:pieczec_ognia", "ability:ksiega_ognia:"],
  lod: ["mag:zaklinacz_bojowy:9:pieczec_lodu", "ability:ksiega_mrozu:"],
  tajemna: [
    "mag:zaklinacz_bojowy:9:pieczec_tajemna",
    "ability:ksiega_mocy_tajemnych:",
  ],
} as const;

export const CHARGES = {
  determinacja: {
    name: "Determinacja",
    from: [
      "ability:ludzie:determinacja",
      "ability:krolestwo_gilneas_ludzie_z_gilneas:determinacja",
      "ability:nieumarli_porzuceni_mieszkancy_lordaeronu:determinacja",
    ],
    max: 7,
    // A failed use is a failed test; a skill's the sheet does not see.
    gains: [{ on: "failed" }],
    byHand: "Dodaj ładunek po niezdanym teście umiejętności.",
    known: /determinacj/i,
    icon: "shield",
    color: "umber",
  },
  utwardzenie: {
    name: "Utwardzenie",
    from: ["ability:tortollanie:pancerna_skorupa"],
    max: 10,
    until: { minutes: 10 },
    byHand: "Dodaj ładunek, gdy wróg zada Ci obrażenia.",
    known: /utwardzen/i,
    icon: "shield",
    color: "teal",
  },
  napiecie: {
    name: "Napięcie",
    from: ["ability:sethrakowie:dzieci_loa_blyskawic"],
    max: 10,
    until: "fight",
    gains: [{ on: "turnEnd", spent: 3 }],
    known: /napięci/i,
    icon: "flame",
    color: "indigo",
  },
  grzmot: {
    name: "Grzmot",
    from: ["ability:mogu:potega_krola_grzmotu"],
    max: 10,
    until: "day",
    gains: [{ on: "damage" }],
    known: /grzmot/i,
    icon: "flame",
    color: "indigo",
  },
  zwinnosc: {
    name: "Zwinność",
    from: ["ability:jinyu_ankoanie:taniec_ostrzy"],
    max: 5,
    byHand: "Dodaj ładunek po turze z ruchem o 4 j. i akcją ofensywną.",
    known: /zwinnoś/i,
    icon: "leaf",
    color: "teal",
  },
  brutalnosc: {
    name: "Brutalność",
    from: ["ability:saurokowie:lud_brutali"],
    max: 7,
    start: 3,
    until: "fight",
    gains: [
      { on: "turnEnd", ifDamaged: true },
      { on: "turnEnd", ifDamaged: false, amount: -1 },
    ],
    known: /brutalnoś/i,
    icon: "sword",
    color: "rose",
  },
  lupienie: {
    name: "Łupienie",
    from: ["ability:vrykule_nadmorskie_klany:atak_lupiezcy"],
    max: 20,
    until: "fight",
    gains: [{ on: "turnEnd", ifDamaged: true }],
    byHand: "Na początku walki ustaw tyle, ilu wrogów widzisz do 25 j.",
    known: /łupieni/i,
    icon: "sword",
    color: "umber",
  },
  konstelacje: {
    name: "Konstelacje",
    from: ["pathOption:lowca:wybraniec_dzikich_ostepow:21:potega_konstelacji"],
    max: "1+1/20 SPT",
    until: "fight",
    gains: [{ on: "attack", hits: true }],
    known: /konstelacj/i,
    icon: "moon",
    color: "indigo",
  },
  ekscytacja: {
    name: "Ekscytacja",
    from: ["pathOption:lotr:szybkostrzelny:14:strzelecka_satysfakcja"],
    max: "5+1/5 PER",
    gains: [{ on: "attack", with: "shot" }],
    known: /ekscytacj/i,
    icon: "flame",
    color: "rose",
  },
  "sztuczki-kuglarza": {
    name: "Sztuczki Kuglarza",
    from: ["pathOption:lotr:blazen:1:sztuczki_kuglarza"],
    // 5 a day, and one more with two weapons.
    max: 6,
    until: "day",
    byHand: "Na początku dnia ustaw liczbę zdanych testów Kuglarstwa.",
    known: /sztuczk/i,
    icon: "eye",
    color: "rose",
  },
  postrach: {
    name: "Postrach",
    from: ["pathOption:lotr:bukanier:23:postrach_morz"],
    max: 30,
    gains: [{ on: "damage" }],
    known: /postrach/i,
    icon: "skull",
    color: "slate",
  },
  wyzysk: {
    name: "Wyzysk",
    from: ["pathOption:kaplan:kaplan_banku_swiatowego:10:slowo_cienia_wyzysk"],
    max: 10,
    until: { minutes: 1, one: true },
    gains: [{ on: "damage", of: ["ability:cien:"] }],
    known: /wyzysk/i,
    icon: "eye",
    color: "indigo",
  },
  "punkty-opieki": {
    name: "Punkty Opieki",
    from: ["pathOption:kaplan:kaplan_dzikich_bogow:1:opieka_bogow"],
    max: 3,
    gains: [{ on: "day", amount: "max" }],
    known: /opiek/i,
    icon: "leaf",
    color: "teal",
  },
  "przeplyw-mocy": {
    name: "Przepływ Mocy",
    from: ["pathOption:kaplan:kaplan_tytanow:11:przeplyw_mocy"],
    max: 4,
    until: { minutes: 10 },
    gains: [
      { on: "used", of: ["ability:swiatlo_kaplana:", "ability:dyscyplina:"] },
    ],
    spentBy: ["ability:ksiega_mocy_tajemnych:"],
    cheapens: ["ability:ksiega_mocy_tajemnych:"],
    known: /przepływ mocy/i,
    icon: "gem",
    color: "indigo",
  },
  "sprzezenie-tajemne": {
    name: "Sprzężenie Tajemne",
    from: ["pathOption:kaplan:kaplan_tytanow:11:sprzezenie_tajemne"],
    max: 5,
    until: { minutes: 10 },
    gains: [{ on: "used", of: ["ability:ksiega_mocy_tajemnych:"] }],
    known: /sprzężeni/i,
    icon: "gem",
    color: "rose",
  },
  "boski-hymn": {
    name: "Boski Hymn",
    from: ["ability:swiatlo_kaplana:boski_hymn"],
    max: 4,
    until: MINUTE,
    gains: [{ on: "used", only: "healing" }],
    known: /hymn/i,
    icon: "gem",
    color: "umber",
  },
  kontrola: {
    name: "Kontrola",
    from: ["ability:dyscyplina:kontrola_nad_soba"],
    max: 5,
    byHand: "Dodaj ładunek, gdy pęknie osłona ze „Słowa Mocy”.",
    known: /kontrol/i,
    icon: "eye",
    color: "teal",
  },
  widmo: {
    name: "Widmo",
    from: ["ability:cien:slowo_cienia_widmo_spoza_czasu"],
    max: 7,
    gains: [
      { on: "damage", only: "ability" },
      { on: "failed", of: ["ability:cien:pocisk_pustki"], amount: -2 },
      { on: "turnEnd", ifUsed: false, amount: -1 },
    ],
    known: /widm/i,
    icon: "skull",
    color: "indigo",
  },
  fala: {
    name: "Fala",
    from: ["pathOption:mnich:droga_piesci:4:fala"],
    max: 6,
    until: MINUTE,
    gains: [{ on: "turnEnd", spent: 3 }],
    known: /\bfal[aię]/i,
    icon: "drop",
    color: "teal",
  },
  "gwiezdny-pyl": {
    name: "Gwiezdny Pył",
    from: ["pathOption:druid:adept_astromancji:1:materia_miedzygwiezdna"],
    max: "5+1/5 poziomu",
    until: { minutes: 10 },
    gains: [
      {
        on: "used",
        of: ["ability:rownowaga:", "ability:ksiega_mocy_tajemnych:"],
        inFight: true,
      },
      { on: "turnEnd", inForm: true },
      {
        on: "attack",
        hits: true,
        inForm: true,
        owner: "pathOption:druid:adept_astromancji:3:ulotna_materia",
      },
    ],
    known: /gwiezdn\p{L}* pył|^gp$/iu,
    icon: "moon",
    color: "indigo",
  },
  furia: {
    name: "Furia",
    from: ["pathOption:szaman:szaman_bitewny:3:furia_przodkow"],
    max: 6,
    until: { minutes: 10 },
    gains: [{ on: "attack", hits: true }],
    known: /^furi/i,
    icon: "flame",
    color: "rose",
  },
  "punkty-ewolucji": {
    name: "Punkty Ewolucji",
    from: ["pathOption:szaman:mroczny_szaman:1:mistrz_ewolucji"],
    max: 25,
    gains: [{ on: "session" }],
    byHand:
      "Na koniec sesji dodaj 1 za każdy niewykorzystany Punkt Przeznaczenia.",
    known: /ewolucj|^pe$/i,
    icon: "leaf",
    color: "rose",
  },
  "wir-duchow": {
    name: "Wir Duchów",
    from: ["pathOption:szaman:mowca_duchow:1:duchowy_wir"],
    max: 10,
    raised: {
      by: "pathOption:szaman:mowca_duchow:18:komunia_z_zywiolami",
      max: 15,
    },
    gains: [
      {
        on: "used",
        of: [
          "pathOption:szaman:mowca_duchow:12:to_ten_totem",
          "pathOption:szaman:mowca_duchow:18:duch_zycia",
        ],
      },
    ],
    byHand: "O świcie dodaj 2d4.",
    known: /wir duch|^wd$/i,
    icon: "moon",
    color: "teal",
  },
  "pula-rytualna": {
    name: "Pula Rytualna",
    from: [
      "ability:harmonia_zywiolow:zasoby_rytualne",
      "ability:ksiega_zmierzchu:zasoby_rytualne",
    ],
    max: 15,
    gains: [
      {
        on: "used",
        of: [
          "ability:harmonia_zywiolow:zasoby_rytualne",
          "ability:ksiega_zmierzchu:zasoby_rytualne",
        ],
      },
      { on: "day", owner: "pathOption:szaman:mowca_duchow:8:rytualista" },
    ],
    byHand: "Gdy płacisz z niej za rytuał, odejmij punkty na pasku.",
    known: /pul\p{L}* rytualn/iu,
    icon: "leaf",
    color: "umber",
  },
  pieczecie: {
    name: "Pieczęcie",
    from: Object.values(SEALS).map(([id]) => `pathOption:${id}`),
    max: 10,
    gains: Object.values(SEALS).map(([id, book]) => ({
      on: "used" as const,
      of: [book],
      owner: `pathOption:${id}`,
    })),
    known: /pieczęc/i,
    icon: "gem",
    color: "rose",
  },
  infuzja: {
    name: "Infuzja",
    from: ["pathOption:czarnoksieznik:nekrolita:17:infuzja"],
    max: 10,
    until: { minutes: 60, one: true },
    byHand: "Dodaj ładunek, gdy upadnie Twoja przywołana istota.",
    known: /infuzj/i,
    icon: "skull",
    color: "teal",
  },
  zasilenie: {
    name: "Zasilenie",
    from: ["pathOption:czarnoksieznik:plugawiciel_krwi:1:zasilenie_zyciem"],
    max: 10,
    until: { minutes: 60 },
    gains: [{ on: "lifePaid" }],
    byHand: "Dodaj ładunek, gdy zadasz sobie obrażenia.",
    known: /zasileni/i,
    icon: "drop",
    color: "rose",
  },
  piromanta: {
    name: "Piromanta",
    from: ["pathOption:mag:spaczony_mag:20:piromanta"],
    max: 10,
    byHand:
      "Dodaj ładunek za obrażenia w czasie. Odejmij po turze bez zdolności ofensywnej.",
    known: /piroman/i,
    icon: "flame",
    color: "rose",
  },
  "piaski-czasu": {
    name: "Piaski Czasu",
    from: ["pathOption:mag:wedrujacy_w_czasie:1:skradziony_czas"],
    max: 4,
    gains: [
      {
        on: "used",
        of: ["ability:ksiega_mocy_tajemnych:zaklecie_spowalniajace"],
      },
      {
        on: "used",
        of: ["ability:ksiega_mrozu:lodowe_sople"],
        owner: "pathOption:mag:wedrujacy_w_czasie:3:zamrozony_czas",
      },
      { on: "destiny" },
    ],
    known: /piask|^pc$/i,
    icon: "eye",
    color: "umber",
  },
  "forma-tytanow": {
    name: "Tury Formy Tytanów",
    from: ["pathOption:mag:dziedzic_tytanow:1:forma_wykuta_przez_tytanow"],
    max: "2+poziom",
    gains: [{ on: "day", amount: "max" }],
    known: /tur\p{L}* formy/iu,
    icon: "shield",
    color: "umber",
  },
  perfekcjonizm: {
    name: "Perfekcjonizm",
    from: ["pathOption:majster:gnomia_inzynieria:4:perfekcjonizm"],
    max: "1/10 INT",
    until: "halfDay",
    byHand: "Dodaj ładunek przy 5 lub więcej stopniach sukcesu.",
    known: /perfekcjoni/i,
    icon: "gem",
    color: "teal",
  },
  // Own interpretation: every damage dealt is taken as dealt to the chosen enemy; damage from him the player adds.
  jucha: {
    name: "Jucha",
    from: ["ability:furia:pragnienie_juchy"],
    max: 10,
    until: "fight",
    gains: [{ on: "damage" }],
    byHand: "Dodaj ładunek, gdy wybrany wróg zada Ci obrażenia.",
    known: /juch/i,
    icon: "drop",
    color: "rose",
  },
  "niezachwiany-obronca": {
    name: "Niezachwiany Obrońca",
    from: ["ability:ochrona:niezachwiany_obronca"],
    max: 10,
    byHand: "Dodaj ładunek po turze bez ruchu.",
    known: /niezachwian/i,
    icon: "shield",
    color: "umber",
  },
  "obronca-niewinnych": {
    name: "Obrońca Niewinnych",
    from: ["ability:ochrona:swiety_cel_tyra"],
    max: 10,
    until: "fight",
    byHand: "Dodaj ładunek, gdy cel otrzyma obrażenia. Wyzeruj, gdy je zada.",
    known: /obrońc\p{L}* niewinn/iu,
    icon: "shield",
    color: "teal",
  },
  "moc-pomsty": {
    name: "Moc Pomsty",
    from: ["ability:pomsta:moc_pomsty"],
    max: 10,
    gains: [{ on: "damage", of: ["ability:pomsta:cios_krzyzowca"] }],
    byHand: "Dodaj 2 po trafieniu krytycznym z Ciosem Krzyżowca.",
    known: /pomst/i,
    icon: "sword",
    color: "umber",
  },
  "staly-grunt": {
    name: "Stały Grunt",
    from: ["ability:strzelectwo:staly_grunt"],
    max: 7,
    start: 2,
    byHand: "Dodaj ładunek po turze bez ruchu.",
    known: /stał\p{L}* grunt/iu,
    icon: "leaf",
    color: "umber",
  },
  pokrojenie: {
    name: "Pokrojenie",
    from: ["ability:przetrwanie:pokrojenie"],
    max: 8,
    until: MINUTE,
    gains: [{ on: "attack", with: "melee" }],
    known: /pokrojeni/i,
    icon: "sword",
    color: "rose",
  },
  mangusta: {
    name: "Furia Mangusty",
    from: ["ability:przetrwanie:furia_mangusty"],
    max: 3,
    until: MINUTE,
    gains: [{ on: "damage", of: ["ability:przetrwanie:cios_mangusty"] }],
    wraps: true,
    known: /mangust/i,
    icon: "sword",
    color: "teal",
  },
  skrytobojstwo: {
    name: "Skrytobójstwo",
    from: ["ability:zabojstwo:skrytobojca"],
    max: 3,
    until: MINUTE,
    gains: [
      { on: "attack", with: "melee", hits: true },
      {
        on: "attack",
        with: "melee",
        hits: true,
        owner: "pathOption:lotr:szef_kuchni:19:na_ostrzu_noza",
      },
    ],
    wraps: true,
    known: /skrytobój/i,
    icon: "sword",
    color: "slate",
  },
  "zabojcza-kombinacja": {
    name: "Zabójcza Kombinacja",
    from: ["ability:mistrzostwo_cieni:zabojcza_kombinacja"],
    max: 4,
    gains: [{ on: "turnEnd", ifUsed: true, ifDamaged: true }],
    known: /kombinacj/i,
    icon: "sword",
    color: "indigo",
  },
  "natarcie-burzy": {
    name: "Natarcie Burzy",
    from: ["ability:powietrze:natarcie_burzy"],
    max: 3,
    until: MINUTE,
    gains: [{ on: "attack", with: "oneHanded", hits: true }],
    wraps: true,
    known: /natarci/i,
    icon: "flame",
    color: "indigo",
  },
  "moc-i-sila": {
    name: "Moc i Siła",
    from: ["ability:harmonia_zywiolow:moc_i_sila"],
    max: 4,
    gains: [{ on: "used" }],
    spentByAttack: true,
    known: /moc i sił/i,
    icon: "sword",
    color: "umber",
  },
  "starozytna-sila": {
    name: "Starożytna Siła",
    from: ["ability:ziemia:starozytna_sila"],
    max: 10,
    until: "day",
    byHand: "Dodaj ładunek po trafieniu krytycznym.",
    known: /starożytn/i,
    icon: "gem",
    color: "umber",
  },
  przyplyw: {
    name: "Przypływ",
    from: ["ability:woda:przyplyw"],
    max: 10,
    gains: [
      {
        on: "used",
        of: ["ability:woda:uzdrawiajaca_fala"],
        each: "Uleczone cele",
      },
    ],
    known: /przypływ/i,
    icon: "drop",
    color: "teal",
  },
  nagrzanie: {
    name: "Nagrzanie",
    from: ["ability:ksiega_ognia:nagrzewanie"],
    max: 10,
    byHand: "Dodaj ładunek po rzucie w zakresie trafienia krytycznego.",
    known: /nagrz/i,
    icon: "flame",
    color: "rose",
  },
  "lodowe-sople": {
    name: "Lodowe Sople",
    from: ["ability:ksiega_mrozu:lodowe_sople"],
    max: 5,
    until: MINUTE,
    gains: [
      { on: "used", of: ["ability:ksiega_mrozu:"] },
      {
        on: "used",
        of: ["ability:woda:"],
        owner: "pathOption:szaman:medrzec_glebin:9:zamarzajace_nurty",
      },
    ],
    known: /sopl/i,
    icon: "gem",
    color: "teal",
  },
  przeladowanie: {
    name: "Przeładowanie",
    from: ["ability:ksiega_mocy_tajemnych:mistrzostwo_energii"],
    max: 4,
    gains: [
      { on: "used", of: ["ability:ksiega_mocy_tajemnych:tajemny_wybuch"] },
      {
        on: "failed",
        of: ["ability:ksiega_mocy_tajemnych:tajemny_wybuch"],
        amount: -4,
      },
    ],
    spentBy: ["ability:ksiega_mocy_tajemnych:tajemne_pociski"],
    known: /przeładowan/i,
    icon: "gem",
    color: "indigo",
  },
  "salwa-maszynowa": {
    name: "Salwa Maszynowa",
    from: ["ability:rozbiorka:specyfikacja_broni_karabin_maszynowy"],
    max: 3,
    until: MINUTE,
    gains: [
      { on: "damage", only: "shot" },
      { on: "attack", with: "shot", hits: true },
    ],
    known: /salw/i,
    icon: "sword",
    color: "slate",
  },
  "analiza-leczenia": {
    name: "Analiza Leczenia",
    from: ["ability:wsparcie:analiza_postepowania_leczniczego"],
    max: "1/5 INT",
    until: { minutes: 10, one: true },
    gains: [
      {
        on: "used",
        of: [
          "ability:wsparcie:defibrylacja",
          "ability:wsparcie:procedury_leczenia_bojowego",
        ],
      },
    ],
    byHand: "Dodaj ładunek za leczenie miksturą lub Stacją uzdrawiającą.",
    known: /analiz/i,
    icon: "potion",
    color: "teal",
  },
  flary: {
    name: "Flary",
    from: ["ability:wsparcie:oslepiajace_flary"],
    max: 10,
    until: "fight",
    byHand: "Dodaj ładunek za każde 25 punktów Życia uzdrowione w walce.",
    known: /flar/i,
    icon: "flame",
    color: "umber",
  },
  "tarcza-antymagiczna": {
    name: "Tarcza Antymagiczna",
    from: ["talent:paladyn:25:ladunek_antymagiczny"],
    max: 6,
    start: 3,
    until: "fight",
    gains: [{ on: "turnEnd" }],
    known: /antymagi/i,
    icon: "shield",
    color: "indigo",
  },
  "szczodrosc-pracodawcy": {
    name: "Szczodrość Pracodawcy",
    from: ["ability:ksiega_paktow:duchowe_transakcje"],
    max: "1/10 INT+1/10 PER",
    gains: [
      { on: "day" },
      { on: "day", ifSum: { of: ["INT", "PER"], least: 70 } },
    ],
    known: /^sp$|szczodroś|przychylno|siła paktu/i,
    icon: "eye",
    color: "rose",
  },
  "kosmiczna-moc": {
    name: "Kosmiczna Moc",
    from: ["ability:ksiega_kosmosu:ucielesnienie_magii_tajemnej"],
    max: "1/5 INT",
    byHand:
      "Na początku dnia dodaj 1d4+1. Obrażenia od Mocy Tajemnej zwiększ o 1.",
    known: /^km$|kosmiczn/i,
    icon: "moon",
    color: "indigo",
  },
  "fragmenty-duszy": {
    name: "Fragmenty Duszy",
    from: ["ability:zakazana_ksiega_nekromancji:kolekcjoner_dusz"],
    max: "health",
    gains: [{ on: "damage", only: "ability" }],
    byHand:
      "Dodaj 2, gdy zginie zraniony przez Ciebie wróg. Gdy zatrzymasz Dusze po walce, cofnij powrót Kondycji i Przygotowania.",
    known: /fragment\p{L}* dusz/iu,
    icon: "skull",
    color: "teal",
  },
  zlom: {
    name: "Złom",
    from: ["ability:inzynieria_ogolna:zlom"],
    max: 30,
    gains: [
      { on: "day", amount: "1/15 INT" },
      { on: "day", owner: "talent:majster:5:zlomiarz" },
    ],
    known: /^złom/i,
    icon: "gem",
    color: "slate",
  },
  "lepszy-zlom": {
    name: "Lepszy Złom",
    from: ["ability:inzynieria_ogolna:wiekszy_zlom"],
    max: 10,
    gains: [{ on: "day" }],
    known: /(?:lepsz|większ)\p{L}* złom/iu,
    icon: "gem",
    color: "umber",
  },
} as const satisfies Record<string, ChargeRule>;

export type ChargeId = keyof typeof CHARGES;
export const CHARGE_RULES: Readonly<Record<ChargeId, ChargeRule>> = CHARGES;
export const CHARGE_IDS = Object.keys(CHARGES) as ChargeId[];
export const isChargeId = (id: string): id is ChargeId =>
  Object.hasOwn(CHARGES, id);
