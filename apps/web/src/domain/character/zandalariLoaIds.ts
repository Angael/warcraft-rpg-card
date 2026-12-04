/** Option ids of the handbook choice (`packages/handbook/grants.json`). Persisted: never rename. */
export const ZANDALARI_LOA_IDS = [
  "rezan",
  "gonk",
  "paku",
  "bwonsamdi",
  "torga",
  "kragwa",
  "akunda",
  "jani",
] as const;
export type ZandalariLoaId = (typeof ZANDALARI_LOA_IDS)[number];

export const isZandalariLoaId = (value: unknown): value is ZandalariLoaId =>
  typeof value === "string" &&
  (ZANDALARI_LOA_IDS as readonly string[]).includes(value);

/** Engine grantChoices key (`choiceKey()` in packages/handbook/src/grants.ts). */
export const ZANDALARI_LOA_CHOICE_KEY =
  "ability:plemiona_trolli_trolle_zandalari:kraina_bogow/loa";
