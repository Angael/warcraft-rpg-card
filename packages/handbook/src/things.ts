/**
 * Why: things from the backpack that abilities make and use up: doses of poison, traps, arrows, magic dust. An item of
 * the player's is one of them by its name, however they wrote it down, so nothing has to be added in a special way.
 * Use in: a price or `makes` in abilityUseRules.ts, and the sheet (apps/web › domain/abilities/things).
 * Keep out: how many the player has (Character.gear).
 *
 * Own interpretations: „jednostka Pyłu Magicznego” is one portion as the shop sells it („1x Pył Magiczny”), not 1 j. of
 * weight. A thing the character makes by itself has to be in the backpack to be used; anything else (`isMade` absent)
 * may as well lie on the table or be paid by a friend, so without enough of it the sheet only says what to take away.
 */

export interface ThingRule {
  /** In the singular, as a price says it: „Kryształ Magiczny”. */
  name: string;
  /** Names of items that are this thing. */
  match: RegExp;
  /** Names `match` would take by mistake. */
  not?: RegExp;
  /** Weight of one. */
  weight: number;
  isMade?: true;
  /** What can be made, when there are several: names, with the text of their row in this table. */
  kinds?: { table: string; name: string };
}

export const THINGS = {
  trucizna: {
    name: "Trucizna",
    match: /truci[zź]n/i,
    weight: 0.1,
    isMade: true,
    kinds: { table: "table:trucizny_na_bronie_trucizny", name: "Trucizna " },
  },
  pulapka: { name: "Pułapka", match: /pułap/i, weight: 0.5, isMade: true },
  "ognista-pulapka": {
    name: "Ognista pułapka",
    match: /ognist\p{L}* pułap|pułap\p{L}* ognist/iu,
    weight: 0.5,
    isMade: true,
  },
  "zamrazajaca-pulapka": {
    name: "Zamrażająca pułapka",
    match: /zamrażaj\p{L}* pułap|pułap\p{L}* zamrażaj/iu,
    weight: 0.5,
    isMade: true,
  },
  "jadowita-pulapka": {
    name: "Jadowita pułapka",
    match: /jadowit\p{L}* pułap|pułap\p{L}* jadowit/iu,
    weight: 0.5,
    isMade: true,
  },
  "wybuchowy-pocisk": {
    name: "Wybuchowy pocisk",
    match: /wybuchow\p{L}* (?:pocisk|strzał|bełt)/iu,
    weight: 0.02,
    isMade: true,
  },
  "strzala-urokow": {
    name: "Strzała Uroków",
    match: /strzał\p{L}*(?: \p{L}+)? urok/iu,
    weight: 0.02,
    isMade: true,
  },
  "beczka-prochu": {
    name: "Beczka Prochu",
    match: /beczk\p{L}* prochu/iu,
    weight: 0.5,
    isMade: true,
  },
  specyfik: {
    name: "Ładunek Miotacza Spreju",
    match: /(?:miotacz\p{L}* spreju|specyfik)/iu,
    weight: 0,
    isMade: true,
  },
  "krysztal-many": {
    name: "Kryształ Many",
    match: /kryształ\p{L}* many/iu,
    weight: 0,
    isMade: true,
  },
  "krysztal-komunikacji": {
    name: "Kryształ Komunikacji",
    match: /kryształ\p{L}* komunikacj/iu,
    weight: 0,
    isMade: true,
  },
  "magiczne-ciastko": {
    name: "Magiczne ciastko",
    match: /magiczn\p{L}* ciast|ciast\p{L}* magiczn/iu,
    weight: 0,
    isMade: true,
  },
  "kamien-zycia": {
    name: "Kamień Życia",
    match: /kamie\p{L}* życia/iu,
    weight: 0.05,
    isMade: true,
  },
  "kamien-duszy": {
    name: "Kamień Duszy",
    match: /kamie\p{L}* duszy/iu,
    weight: 0,
    isMade: true,
  },
  "krwawy-fetysz": {
    name: "Krwawy Fetysz",
    match: /krwaw\p{L}* fetysz/iu,
    weight: 0,
    isMade: true,
  },
  "sok-wroga": {
    name: "Eliksir: Sok Wroga",
    match: /sok\p{L}* wrog/iu,
    weight: 0,
    isMade: true,
  },
  "sok-przyjaciela": {
    name: "Eliksir: Sok Przyjaciela",
    match: /sok\p{L}* przyjaci/iu,
    weight: 0,
    isMade: true,
  },

  amunicja: {
    name: "Strzała, bełt lub pocisk",
    match: /^(?:strzał[ayęo]?\b|strzały|bełt|pocisk|amunicj|nab[oó]j)/iu,
    not: /wybuchow|urok|truj|zatru|przynęt/i,
    weight: 0.02,
  },
  "zolty-proch": {
    name: "Żółty Proch",
    match: /żółt\p{L}* proch/iu,
    weight: 0.02,
  },
  "pyl-magiczny": {
    name: "Pył Magiczny",
    match: /pył\p{L}* magiczn|magiczn\p{L}* pył/iu,
    weight: 0.02,
  },
  "krysztal-magiczny": {
    name: "Kryształ Magiczny",
    match: /kryształ\p{L}* magiczn|magiczn\p{L}* kryszta/iu,
    weight: 0.5,
  },
  "serce-magii": {
    name: "Serce Magii",
    match: /ser(?:c|du)\p{L}* magii/iu,
    weight: 1,
  },
  zelazo: { name: "Żelazo", match: /^żelaz[oa]$/iu, weight: 0.25 },
  granat: { name: "Granat", match: /granat/i, weight: 0.25 },
  maka: { name: "Mąka", match: /mąk[aięą]/iu, weight: 0.05 },
  przyprawa: { name: "Przyprawa", match: /przypraw/i, weight: 0 },
  prowiant: { name: "Prowiant", match: /prowiant/i, weight: 0.1 },
  "zwoj-pomniejszego-zaklecia": {
    name: "Zwój pomniejszego zaklęcia",
    match: /zw[oó]j\p{L}* .*pomniejsz/iu,
    weight: 0,
  },
  "zwoj-wiekszego-zaklecia": {
    name: "Zwój większego zaklęcia",
    match: /zw[oó]j\p{L}* .*większ/iu,
    weight: 0,
  },
  "zwoj-najwyzszego-zaklecia": {
    name: "Zwój najwyższego zaklęcia",
    match: /zw[oó]j\p{L}* .*najwyższ/iu,
    weight: 0,
  },
  "zwoj-energii": {
    name: "Zwój zaklętej energii magicznej",
    match: /zw[oó]j\p{L}* .*energii/iu,
    weight: 0,
  },
  "zwoj-oslony": {
    name: "Zwój osłony magicznej",
    match: /zw[oó]j\p{L}* .*osłony/iu,
    weight: 0,
  },
  "zwoj-ochrony": {
    name: "Zaklęty zwój ochrony lokacji",
    match: /zw[oó]j\p{L}* .*ochrony/iu,
    weight: 0,
  },
  "zwoj-teleportacji": {
    name: "Zwój teleportacji",
    match: /zw[oó]j\p{L}* .*teleport/iu,
    weight: 0,
  },
} as const satisfies Record<string, ThingRule>;

export type ThingId = keyof typeof THINGS;
export const THING_RULES: Readonly<Record<ThingId, ThingRule>> = THINGS;
export const isThingId = (id: string): id is ThingId =>
  Object.hasOwn(THINGS, id);
export const isThing = (id: ThingId, name: string) => {
  const { match, not }: ThingRule = THING_RULES[id];
  return match.test(name) && !not?.test(name);
};
