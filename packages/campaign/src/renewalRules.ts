/**
 * Why: the handbook rules that change what a character regains from the flow of turns (a fight's start, the start and
 * the end of its own turn), as data keyed by the handbook entry's id. The API and the sheet count with the same table.
 * How a rule gets counted (`use`):
 * - `auto`: the app knows all it needs (the sheet owns the entry);
 * - `day`: one question to the player before a fight, remembered until the next day (is the Pandaren well fed?);
 * - `turn`: a question in every turn that has something to give (did the turn start in Ukrycie?).
 * Use in: renewal.ts (the counting) and the web's question (campaign/renewal/ownRenewal.ts has its words).
 * Keep out: names and rule texts (the handbook has them), React, and points that come from using abilities, hits,
 * upkeep or items: the player moves those on the bar.
 */

/** A rule gives only to a pool the character has. */
export type RenewalPool =
  | "energy"
  | "rage"
  | "destinyPoints"
  | "health"
  | "stamina";

export interface RenewalRule {
  /** Handbook entry id; `#option` for one picked option of it. */
  id: string;
  use: "auto" | "day" | "turn";
  /** When its points come. */
  at: "fightStart" | "start" | "end";
  gain?: Partial<Record<RenewalPool, number>>;
  /** Opens a fight with the whole Moc Runiczna instead of half. */
  fullRunic?: true;
  /** The answer that gives the points; "yes" when absent. */
  paidBy?: "no";
  /** It is the natural +1 of Energia that waits for the answer; there is no `gain` of its own. */
  holdsNatural?: true;
  /** Every pool that grows by itself at the turn's start ("generacja Energii / Gniewu") grows by 1 more. */
  raisesNatural?: true;
  /** Works only in the first N turns of a fight in which the pool is not full. */
  missing?: number;
  /** Works only with health at or below 1/3 of its maximum. */
  lowHealth?: true;
  /** Works only with at least this much Gniew. */
  minRage?: number;
  /** Apply only while this handbook stance is active. */
  stance?: string;
}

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
    fullRunic: true,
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
    raisesNatural: true,
    lowHealth: true,
  },
  {
    id: "pathOption:szaman:kultysta_mlota_zmierzchu:22:zywiolowe_wywyzszenie#woda",
    use: "auto",
    at: "start",
    gain: { energy: 1 },
  },

  // ---------- asked once a day ----------
  {
    id: "ability:pandareni:wielki_apetyt",
    use: "day",
    at: "start",
    gain: { energy: 1 },
    missing: 4,
  },
  {
    id: "pathOption:lowca:wybraniec_dzikich_ostepow:6:blogoslawienstwo_bogini",
    use: "day",
    at: "start",
    gain: { energy: 1 },
  },

  // ---------- asked in the turn ----------
  {
    id: "ability:cien:forma_cienia",
    use: "turn",
    at: "start",
    holdsNatural: true,
    paidBy: "no",
  },
  {
    id: "ability:mistrzostwo_cieni:mroczne_serce",
    use: "turn",
    at: "start",
    gain: { energy: 1 },
  },
  {
    id: "talent:czarnoksieznik:5:potega_samotnosci",
    use: "turn",
    at: "end",
    gain: { energy: 1 },
    paidBy: "no",
  },
  {
    id: "pathOption:lotr:blazen:1:jazda_na_monocyklu",
    use: "turn",
    at: "end",
    gain: { energy: 1 },
  },
  {
    id: "pathOption:wojownik:gladiator:16:mistrz_areny",
    use: "turn",
    at: "end",
    gain: { rage: 1 },
  },
  {
    id: "pathOption:wojownik:dziki_barbarzynca:22:bohater_ostepow",
    use: "turn",
    at: "start",
    gain: { rage: 1 },
  },
  {
    id: "pathOption:mag:akolita_kultu_potepionych:18:armia_umarlych",
    use: "turn",
    at: "start",
    gain: { energy: 1 },
  },
  {
    // Earned at a turn's end, but the point comes at the start of the next one, so it is asked there.
    id: "pathOption:kaplan:dziedzic_starozytnych:17:armie_bogow",
    use: "turn",
    at: "start",
    gain: { energy: 1 },
  },
  {
    // Its Fragment Dusz, Osłona and Szaleństwo are not resources of a fight here: the player adds them.
    id: "pathOption:majster:inzynieria_plagi:12:duma_konstruktora",
    use: "turn",
    at: "end",
    gain: { health: 1, energy: 1, stamina: 1 },
  },
  {
    id: "ability:furia:ulepszony_stan_berserkera",
    use: "turn",
    at: "end",
    gain: { health: 2 },
    minRage: 6,
    stance: "ability:furia:stan_berserkera",
  },
];

const byId = new Map(RENEWAL_RULES.map((rule) => [rule.id, rule]));
export const renewalRule = (id: string) => byId.get(id);

/** Entries that decide who has Gniew and whether it grows by itself. */
export const RAGE_ID = "ability:furia:gniew";
export const HARPOON_ID = "ability:ksiega_harpunnika:zasoby_morz";
export const RUNIC_ID = "ability:czarna_ksiega_smierci:moc_runiczna";
/** Every handbook id the API asks about; the sheet reports those the character owns (`meta.renewalIds`). */
export const RENEWAL_IDS: readonly string[] = [
  ...RENEWAL_RULES.map(({ id }) => id),
  RAGE_ID,
  HARPOON_ID,
].sort();

/** What the caster confirms. A recipient never starts a hold for receiving a spell. */
export const ENERGY_HOLDS: ReadonlyMap<string, "casting" | "effect" | "storm"> =
  new Map([
    ...[
      "ability:cien:mroczne_wizje",
      "ability:woda:rytual_stworzenia_wody",
      "ability:magia_uniwersalna:wyczarowanie_jedzenia",
      "ability:magia_uniwersalna:wyczarowanie_napoju",
      "ability:magia_uniwersalna:utworzenie_krysztalow_komunikacji",
      "ability:magia_uniwersalna:utworzenie_krysztalu_many",
      "ability:inzynieria_ogolna:mecha_zwierzak",
      "ability:wladza_nad_zwierzetami:zwierzecy_towarzysz",
    ].map((id) => [id, "casting"] as const),
    ...[
      "ability:cien:siec_mysli",
      "ability:cien:forma_cienia",
      "ability:cien:kontrola_cieni",
      "ability:cien:wejrzenie_w_cienie",
      "ability:zakazana_ksiega_nekromancji:wejrzenie_w_cienie",
      "ability:czarna_ksiega_smierci:oczy_ciemnosci",
      "ability:mistrzostwo_cieni:oczy_ciemnosci",
      "ability:dzikosc:mowca_zwierzat",
      "ability:woda:banka",
      "ability:magia_uniwersalna:lewitacja",
      "ability:magia_uniwersalna:iluzja",
      "ability:magia_uniwersalna:specjalizacja_w_iluzjach",
      "ability:zniszczenie:mroczny_portal",
      "ability:demonologia:rytual_komunikacji_z_wirujaca_otchlania",
    ].map((id) => [id, "effect"] as const),
    ["ability:powietrze:furia_burzy", "storm"] as const,
  ]);

export const holdTurns = (id: string) =>
  ENERGY_HOLDS.get(id) === "storm" ? 3 : null;
