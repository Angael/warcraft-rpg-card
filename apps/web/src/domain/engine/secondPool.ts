/**
 * Why: Energia and Gniew are one pool for most characters (a warrior's Energia "zamienia się w Gniew"), but some own
 * both. This says which class pool a character has and which handbook entry gives the other one beside it, with the
 * maximum from that entry's text.
 * Use in: derive.ts (the maximum) and domain/character/secondPool.ts (current values). Keep out: UI, save writes, and
 * what a pool regains (packages/campaign › renewal.ts).
 * Checked (2026-12-22): every handbook text that gives a resource named Energia or Gniew.
 */
import type { Characteristic } from "@/types/enums";
import { HARPOON_ID, RAGE_ID } from "@wrpg/campaign";

export type PoolName = "Energia" | "Gniew";

interface PoolValues {
  stat: (stat: Characteristic) => number;
  level: number;
  /** Maximum of the main pool, bonuses included. */
  mainMax: number;
}

export interface SecondPoolRule {
  /** The owned handbook entry that gives the pool. */
  entryId: string;
  name: PoolName;
  /** The maximum as the entry's text gives it. */
  formula: string;
  /** Unfloored; derive floors base + bonuses once. */
  base: (values: PoolValues) => number;
}

const levelEnergy = (
  entryId: string,
  start: number,
  stat?: Characteristic,
): SecondPoolRule => ({
  entryId,
  name: "Energia",
  formula: `${start}+1/5 poziomu${stat ? `+1/10 ${stat}` : ""}`,
  base: (values) =>
    start + values.level / 5 + (stat ? values.stat(stat) / 10 : 0),
});

const HARPOON = {
  entryId: HARPOON_ID,
  formula: "6+1/5 SPT",
  base: ({ stat }: PoolValues) => 6 + stat("SPT") / 5,
};

/** The first owned entry counts. */
const ENERGY_BESIDE_RAGE: readonly SecondPoolRule[] = [
  levelEnergy("pathOption:wojownik:rycerz:1:swiety_wojownik", 5),
  levelEnergy("pathOption:wojownik:wojownik_zywiolow:1:moc_zywiolow", 5),
  levelEnergy(
    "pathOption:wojownik:zwojownik:1:kompetencje_na_pismie",
    5,
    "SPT",
  ),
  levelEnergy(
    "pathOption:wojownik:technologiczna_piechota:1:zasilanie",
    5,
    "INT",
  ),
  {
    entryId: "pathOption:wojownik:karczemny_awanturnik:1:pijak",
    name: "Energia",
    formula: "4+1/5 STA",
    base: ({ stat }) => 4 + stat("STA") / 5,
  },
  { ...HARPOON, name: "Energia" },
  // Races give theirs only to those without Energia ("Jeśli nie masz zasobu Energii"), so they come last.
  levelEnergy("ability:furbolgi:dar_ursola", 6),
  levelEnergy("ability:koboldy:swiecunia", 6),
  levelEnergy("ability:zarodnikowce:magia_zarodnikow", 5),
];

const RAGE_BESIDE_ENERGY: readonly SecondPoolRule[] = [
  {
    entryId: "ability:ksiega_pojedynkow:temperament",
    name: "Gniew",
    formula: "6",
    base: () => 6,
  },
  { ...HARPOON, name: "Gniew" },
  {
    // "Maksymalna wartość Gniewu, jaką możesz zebrać to 6."
    entryId: "pathOption:mnich:droga_ostrza:1:mistrzostwo_oreza",
    name: "Gniew",
    formula: "6",
    base: () => 6,
  },
  {
    // Outside the warrior class it always comes with "nie tracisz jednak dostępu do Energii".
    entryId: RAGE_ID,
    name: "Gniew",
    formula: "Maksymalna ilość Energii to maksymalna ilość Gniewu",
    base: ({ mainMax }) => mainMax,
  },
];

export const SECOND_POOL_RULES = [...ENERGY_BESIDE_RAGE, ...RAGE_BESIDE_ENERGY];

/** The pool the character has beside its class's own one, if any. */
export const secondPoolRule = (
  classId: string | undefined,
  owns: (entryId: string) => boolean,
): SecondPoolRule | undefined => {
  const isRageClass = classId === "class:wojownik" && owns(RAGE_ID);
  return (isRageClass ? ENERGY_BESIDE_RAGE : RAGE_BESIDE_ENERGY).find(
    ({ entryId }) => owns(entryId),
  );
};
