/**
 * Why: some numbers hold only in a situation the sheet cannot know ("w locie", "gdy jesteś w ukryciu"). The sheet shows
 * the usual one, and lists the others beside the number instead of asking the player to switch anything.
 * Use in: grants (`when.situation`), the sheet's walk and its "Inaczej" lines.
 * Keep out: what the character does know: a form that is on, worn gear, points left (GrantCondition has its own fields).
 */

/** Exactly one of these holds at a time; a character is on land unless something says otherwise. */
const TERRAIN = ["land", "water", "air"] as const;

/** What each is called on the sheet, before the number it gives. */
export const SITUATIONS = {
  land: "Na lądzie",
  water: "W wodzie",
  air: "W locie",
  hidden: "W ukryciu",
  hiddenMagic: "W magicznym ukryciu",
  fromHiding: "Po rozpoczęciu walki z ukrycia",
  daylight: "W świetle dnia",
  daySky: "W dzień pod gołym niebem",
  night: "W nocy",
  nightSky: "W nocy pod gołym niebem",
  roofed: "W zamkniętym miejscu",
  candleLit: "Gdy Świecunia się pali",
  fightStart3: "W pierwszych 3 turach walki",
  fightStart5: "W pierwszych 5 turach walki",
  alliesNear: "Przy 2 sojusznikach obok",
  juggling: "Podczas żonglowania",
  onHolyGround: "Na uświęconym gruncie",
  farTarget: "Do celu od 10 j.",
  melee: "W walce wręcz",
  charge: "W Szarży",
  chargeAlone: "W Szarży na cel bez twoich sojuszników obok",
  onlySwords: "Z samymi mieczami",
  twoHandedShot: "Z dwuręcznej broni dystansowej",
  closeShot: "Strzałem w zwarciu",
  daggerThrow: "Rzutem sztyletem",
  poisoned: "Zatrutą bronią",
  barricade: "Przy Rozkładanej Barykadzie",
  beforeDamage: "Zanim zadasz obrażenia",
  freeHand: "Z wolną drugą ręką",
  againstEvil: "Przeciw Nieumarłym, Demonom i Pustce",
  againstLarge: "Przeciw dużym celom",
  againstElements: "Przeciw Żywiołakom, Smokom i Demonom",
  fiveImps: "Przy co najmniej 5 Impach",
} as const;
export type SituationId = keyof typeof SITUATIONS;

/** Being in the first also means being in the others. */
const INCLUDES: Partial<Record<SituationId, readonly SituationId[]>> = {
  hiddenMagic: ["hidden"],
  daySky: ["daylight"],
  nightSky: ["night"],
  charge: ["melee"],
  chargeAlone: ["charge", "melee"],
};

/** Whether what holds in `wanted` holds now. Without a situation: the usual one, on land with nothing special. */
export const inSituation = (
  wanted: SituationId,
  now: SituationId | undefined,
): boolean =>
  wanted === "land"
    ? !(TERRAIN as readonly (string | undefined)[]).includes(now) ||
      now === "land"
    : now !== undefined &&
      (wanted === now || INCLUDES[now]?.includes(wanted) === true);
