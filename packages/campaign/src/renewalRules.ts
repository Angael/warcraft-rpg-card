/**
 * Why: every handbook rule that changes what a character regains turn by turn, at the start of a fight or while time
 * passes, as data keyed by the handbook entry's id. The API and the sheet count with the same table.
 * How a rule gets counted (`use`):
 * - `auto`: the app knows all it needs (the sheet owns the entry);
 * - `mark`: a state or a timed effect the player switches on, because owning an ability does not mean it is active;
 * - `ask`: one question to the player, remembered until the next day (is the Pandaren well fed?).
 * Gains that depend on dice or on what happened at the table (a hit, a kill, a move) are not here: the sheet lists them
 * as reminders (apps/web › renewalCoverage.ts, whose test makes sure that nothing in the handbook is left out).
 * Use in: renewal.ts (the counting) and the web's Regeneracja dialog. Keep out: names and rule texts (the handbook has
 * them) and React.
 */

/** `main` is Energia or Gniew, whichever is the character's main pool ("Energii / Gniewu"). */
export type RenewalPool =
  | "main"
  | "energy"
  | "rage"
  | "runic"
  | "stamina"
  | "health"
  | "destinyPoints";

export interface RenewalRule {
  /** Handbook entry id; `#variant` when the entry holds several effects. */
  id: string;
  use: "auto" | "mark" | "ask";
  /** When its points come. */
  at?: "fightStart" | "start" | "end";
  /** Points; below zero it is an upkeep. */
  gain?: Partial<Record<RenewalPool, number>>;
  /** Share of the pool's maximum instead of points, rounded up ("10% maksymalnego Życia"). */
  healthShare?: number;
  /** Fills the pool to its maximum. */
  full?: RenewalPool;
  /**
   * What it stops: `base` the natural +1 of Energia, `start` all Energia of the turn's start, `all` every gain of
   * Energia.
   */
  block?: "base" | "start" | "all";
  /** What it doubles: the natural +1, the other gains of Energia, or everything that gives Gniew. */
  double?: "base" | "bonus" | "rage";
  /** How many times it works before it runs out. Absent: until switched off. */
  times?: number;
  /** Works only in the first N turns of a fight in which the pool is not full. */
  missing?: number;
  /** Works only with health at or below 1/3 of its maximum. */
  lowHealth?: true;
  /** Works only with at least this much Gniew. */
  minRage?: number;
  /** An upkeep that costs 1 Zdrowia when there is no Energia left. */
  orHealth?: true;
  /** While time passes: multiplies what comes back, or stops it. */
  rest?: { times: number } | { stops: true };
  /** A mark is cleared by the end of the fight (default), by the next day, or only by the player. */
  lasts?: "fight" | "day" | "kept";
  /** Comes from an ally, food or an item: offered to everybody, not only to the entry's owner. */
  anyone?: true;
  /** Offered to the owner of this entry instead (the rule sits in a creature's text). */
  ownedWith?: string;
  /** Tells variants of one entry apart. */
  variant?: string;
}

const block = (
  id: string,
  kind: RenewalRule["block"] = "base",
  rest: Partial<RenewalRule> = {},
): RenewalRule => ({ id, use: "mark", block: kind, ...rest });

export const RENEWAL_RULES: readonly RenewalRule[] = [
  // ---------- counted by itself ----------
  {
    id: "talent:wojownik:15:zapas_gniewu",
    use: "auto",
    at: "fightStart",
    gain: { rage: 3 },
  },
  {
    id: "pathOption:wojownik:gladiator:11:opt_2",
    use: "auto",
    at: "fightStart",
    gain: { rage: 1 },
  },
  {
    id: "pathOption:paladyn:rycerz_smierci:22:ostateczna_moc",
    use: "auto",
    at: "fightStart",
    full: "runic",
  },
  {
    id: "pathOption:druid:dinomanta:14:dar_gonka",
    use: "auto",
    at: "fightStart",
    gain: { destinyPoints: 1 },
  },
  {
    id: "ability:plemiona_trolli_trolle_drakkari:upor_polnocy",
    use: "auto",
    at: "start",
    gain: { main: 1 },
    lowHealth: true,
  },
  {
    id: "pathOption:szaman:kultysta_mlota_zmierzchu:22:zywiolowe_wywyzszenie#woda",
    use: "auto",
    at: "start",
    gain: { energy: 1 },
    variant: "Woda",
  },

  // ---------- one question ----------
  {
    id: "ability:pandareni:wielki_apetyt",
    use: "ask",
    at: "start",
    gain: { energy: 1 },
    missing: 4,
  },

  // ---------- switched on: more at the start of the turn ----------
  {
    id: "pathOption:lowca:wybraniec_dzikich_ostepow:6:blogoslawienstwo_bogini",
    use: "mark",
    at: "start",
    gain: { energy: 1 },
    lasts: "kept",
  },
  {
    id: "pathOption:wojownik:dziki_barbarzynca:22:bohater_ostepow",
    use: "mark",
    at: "start",
    gain: { rage: 1 },
  },
  {
    id: "pathOption:wojownik:berserker:23:niepohamowany_szal",
    use: "mark",
    double: "rage",
    // Two turns, the current one included: one more start of a turn.
    times: 1,
  },
  {
    id: "ability:mistrzostwo_cieni:mroczne_serce",
    use: "mark",
    at: "start",
    gain: { energy: 1 },
  },
  {
    id: "ability:walka:naplyw_adrenaliny",
    use: "mark",
    at: "start",
    gain: { energy: 2 },
    times: 3,
  },
  {
    id: "talent:majster:20:zasilanie_awaryjne",
    use: "mark",
    at: "start",
    gain: { energy: 1 },
    times: 4,
  },
  {
    id: "pathOption:kaplan:dziedzic_starozytnych:17:armie_bogow",
    use: "mark",
    at: "start",
    gain: { energy: 1 },
  },
  {
    id: "pathOption:mag:akolita_kultu_potepionych:18:armia_umarlych",
    use: "mark",
    at: "start",
    gain: { energy: 1 },
  },
  {
    id: "creature:duchowy_smok",
    use: "mark",
    at: "start",
    gain: { energy: 2 },
    times: 5,
    ownedWith: "pathOption:mnich:droga_duszy:1:duchowa_manifestacja",
    variant: "Opoka Jadeitowego Płomienia",
  },
  {
    id: "ability:dzikosc:dzika_regeneracja",
    use: "mark",
    at: "start",
    healthShare: 0.1,
    times: 3,
  },

  // ---------- switched on: more at the end of the turn ----------
  {
    id: "pathOption:wojownik:wojownik_zywiolow:4:dary_zywiolow#ogien",
    use: "mark",
    at: "end",
    gain: { rage: 1 },
    times: 10,
    variant: "Dar Ognia",
  },
  {
    id: "pathOption:wojownik:wojownik_zywiolow:4:dary_zywiolow#woda",
    use: "mark",
    at: "end",
    gain: { energy: 1 },
    times: 10,
    variant: "Dar Wody",
  },
  {
    id: "pathOption:wojownik:wojownik_zywiolow:13:wieksze_dary_zywiolow#woda",
    use: "mark",
    at: "end",
    gain: { health: 2 },
    times: 10,
    variant: "Dar Wody",
  },
  {
    id: "pathOption:wojownik:gladiator:16:mistrz_areny",
    use: "mark",
    at: "end",
    gain: { rage: 1 },
  },
  {
    id: "ability:furia:ulepszony_stan_berserkera",
    use: "mark",
    at: "end",
    gain: { health: 2 },
    minRage: 6,
  },
  {
    id: "pathOption:lotr:blazen:1:jazda_na_monocyklu",
    use: "mark",
    at: "end",
    gain: { energy: 1 },
  },
  {
    id: "talent:czarnoksieznik:5:potega_samotnosci",
    use: "mark",
    at: "end",
    gain: { energy: 1 },
    lasts: "kept",
  },
  {
    id: "ability:zakazana_ksiega_nekromancji:udreczone_fragmenty#energia",
    use: "mark",
    at: "end",
    gain: { energy: 1 },
    variant: "Energia",
  },
  {
    id: "ability:zakazana_ksiega_nekromancji:udreczone_fragmenty#zycie",
    use: "mark",
    at: "end",
    gain: { health: 1 },
    variant: "Życie",
  },
  {
    id: "pathOption:mag:akolita_kultu_potepionych:22:nekrolord",
    use: "mark",
    at: "end",
    gain: { health: 1, energy: 1 },
  },
  {
    id: "pathOption:majster:inzynieria_plagi:12:duma_konstruktora",
    use: "mark",
    at: "end",
    gain: { health: 1, energy: 1, stamina: 1 },
  },

  // ---------- switched on: from an ally, food or an item ----------
  {
    id: "recipe:gotowanie_pyszny_czekoladowy_tort",
    use: "mark",
    at: "start",
    gain: { main: 1 },
    missing: 3,
    lasts: "day",
    anyone: true,
  },
  {
    id: "ability:ksiega_inskrypcji:zwoj_zakletej_energii_magicznej",
    use: "mark",
    at: "start",
    gain: { energy: 2 },
    times: 3,
    anyone: true,
  },
  {
    id: "ability:wielka_ksiega_grzybow:dobre_grzyby",
    use: "mark",
    at: "end",
    gain: { health: 4, energy: 2, stamina: 1 },
    times: 4,
    anyone: true,
    variant: "Grzyb pełen Życia",
  },
  {
    id: "ability:woda:totem_przeplywu_many",
    use: "mark",
    at: "end",
    gain: { energy: 1 },
    times: 3,
    anyone: true,
  },
  {
    id: "talent:mnich:15:aura_wytrwalosci",
    use: "mark",
    at: "end",
    gain: { stamina: 1 },
    anyone: true,
  },
  {
    id: "ability:czarna_ksiega_smierci:nieczysta_aura",
    use: "mark",
    at: "start",
    gain: { health: 1 },
    anyone: true,
  },
  {
    id: "recipe:mikstura_fotosyntezy",
    use: "mark",
    at: "start",
    gain: { health: 2 },
    times: 6,
    anyone: true,
  },
  {
    id: "pathOption:druid:mieszkaniec_moczarow:17:mulista_esencja",
    use: "mark",
    at: "start",
    gain: { energy: 1 },
    anyone: true,
  },
  {
    id: "ability:ksiega_kosmosu:manipulacja_energia_prozni#wiecej",
    use: "mark",
    at: "start",
    gain: { energy: 1 },
    anyone: true,
    variant: "strefa dodaje Energię",
  },
  {
    id: "ability:ksiega_kosmosu:manipulacja_energia_prozni#mniej",
    use: "mark",
    at: "start",
    gain: { energy: -1 },
    anyone: true,
    variant: "strefa zabiera Energię",
  },
  {
    id: "recipe:suplement_magicznych_wynalazkow:arkano_amplifikator_m4n4",
    use: "mark",
    double: "bonus",
    lasts: "kept",
    anyone: true,
  },
  {
    id: "recipe:suplement_magicznych_wynalazkow:arkano_amplifikator_m4n4#ladunki",
    use: "mark",
    double: "base",
    anyone: true,
    variant: "5 ładunków",
  },

  // ---------- switched on: while time passes ----------
  {
    id: "pathOption:kaplan:kaplan_uczty:1:blogoslawiony_posilek",
    use: "mark",
    rest: { times: 3 },
    lasts: "day",
    anyone: true,
  },
  {
    id: "ability:zakazana_ksiega_nekromancji:kolekcjoner_dusz",
    use: "mark",
    rest: { stops: true },
    lasts: "kept",
  },

  // ---------- switched on: stops regeneration ----------
  block("ability:cien:forma_cienia", "start"),
  {
    id: "ability:cien:forma_cienia#pustka",
    use: "mark",
    at: "start",
    gain: { energy: -1 },
    block: "start",
    orHealth: true,
    variant: "Forma Pustki",
  },
  block("ability:cien:siec_mysli"),
  block("ability:cien:kontrola_cieni"),
  block("ability:cien:wejrzenie_w_cienie"),
  block("ability:zakazana_ksiega_nekromancji:wejrzenie_w_cienie"),
  block("ability:mistrzostwo_cieni:oczy_ciemnosci"),
  block("ability:czarna_ksiega_smierci:oczy_ciemnosci"),
  block("ability:powietrze:furia_burzy", "base", { times: 3 }),
  block("ability:magia_uniwersalna:lewitacja"),
  block("ability:magia_uniwersalna:iluzja", "base", { lasts: "kept" }),
  block("ability:magia_uniwersalna:specjalizacja_w_iluzjach", "base", {
    lasts: "kept",
  }),
  block("ability:dzikosc:mowca_zwierzat", "base", { lasts: "kept" }),
  block("ability:woda:banka", "base", { lasts: "kept" }),
  block("ability:zniszczenie:mroczny_portal"),
  block("ability:ksiega_mocy_tajemnych:portal", "all"),
  block("pathOption:majster:inzynieria_plonacego_legionu:18:portale_kosmiczne"),
  // Long castings outside a fight: they matter while time passes.
  block("ability:cien:mroczne_wizje", "start"),
  block("ability:wladza_nad_zwierzetami:zwierzecy_towarzysz", "start"),
  block("ability:wladza_nad_zwierzetami:wylizanie_ran"),
  block("ability:woda:rytual_stworzenia_wody"),
  block("ability:cierpienie:kamien_zycia"),
  block("ability:zakazana_ksiega_nekromancji:kamien_duszy", "start"),
  block("ability:demonologia:rytual_komunikacji_z_wirujaca_otchlania", "start"),
  block("ability:magia_uniwersalna:wyczarowanie_jedzenia"),
  block("ability:magia_uniwersalna:wyczarowanie_napoju"),
  block("ability:magia_uniwersalna:utworzenie_krysztalow_komunikacji", "start"),
  block("ability:magia_uniwersalna:utworzenie_krysztalu_many", "start"),
  block("ability:inzynieria_ogolna:mecha_zwierzak"),

  // ---------- switched on: an upkeep every turn ----------
  {
    id: "ability:ksiega_magii_chaosu:aura_plomieni",
    use: "mark",
    at: "start",
    gain: { energy: -1 },
  },
  {
    id: "ability:demonologia:oko_kilrogga",
    use: "mark",
    at: "start",
    gain: { energy: -1 },
  },
  {
    id: "ability:tkanie_mgiel:chmurka",
    use: "mark",
    at: "start",
    gain: { energy: -1 },
  },
  {
    id: "pathOption:druid:dinomanta:22:forma_diablozaura",
    use: "mark",
    at: "start",
    gain: { stamina: -3, energy: -1 },
  },
  {
    id: "pathOption:kaplan:kultysta_przedwiecznych_bogow:23:wrota_nyalotha",
    use: "mark",
    at: "start",
    gain: { energy: -3 },
  },
  {
    id: "ability:powietrze:burza_z_piorunami",
    use: "mark",
    at: "start",
    gain: { energy: -3 },
  },
  {
    id: "ability:zakazana_ksiega_nekromancji:wiezienie_ciala",
    use: "mark",
    at: "start",
    gain: { energy: -1 },
  },
  {
    id: "ability:ksiega_tarczownika:przekazanie_ochrony",
    use: "mark",
    at: "start",
    gain: { energy: -3 },
  },
  {
    id: "ability:ksiega_mocy_tajemnych:zebranie_magii",
    use: "mark",
    at: "end",
    gain: { energy: -1 },
  },
  {
    id: "pathOption:druid:druid_plomieni:21:forma_ognistej_wiwerny",
    use: "mark",
    at: "end",
    gain: { energy: -1 },
  },
];

const byId = new Map(RENEWAL_RULES.map((rule) => [rule.id, rule]));
export const renewalRule = (id: string) => byId.get(id);

/** Entries that decide how a second pool behaves (`resourcePools`). */
export const RAGE_ID = "ability:furia:gniew";
export const HARPOON_ID = "ability:ksiega_harpunnika:zasoby_morz";
export const RUNIC_ID = "ability:czarna_ksiega_smierci:moc_runiczna";
export const TRIUMPH_ID = "ability:orez:triumf";
/** Every id the sheet reports to the API when the character owns it. */
export const POOL_IDS = [RAGE_ID, HARPOON_ID, RUNIC_ID, TRIUMPH_ID] as const;
