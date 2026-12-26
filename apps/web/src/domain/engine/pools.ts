/**
 * Why: Energia and Gniew are two resources, and each class pool on the sheet is always the one it is named after. This
 * says which of them a character has and with what maximum: every class has Energia, a warrior's turns into Gniew, and
 * some handbook entries give the other one beside it.
 * Use in: derive.ts (the maxima) and where a pool is reset. Keep out: UI, save writes, and what a pool regains
 * (packages/campaign › renewal.ts).
 * Checked (2026-12-22): every handbook text that gives a resource named Energia or Gniew.
 */
import { calculateMaxEnergy } from "@/lib/calculations";
import type { Characteristic, Size } from "@/types/enums";
import type { Resource, Resources } from "@/types/schemas";
import { HARPOON_ID, RAGE_ID } from "@wrpg/campaign";

interface PoolValues {
  stat: (stat: Characteristic) => number;
  level: number;
  size: Size;
  /** Maximum of Energia, bonuses included; 0 without it. */
  energyMax: number;
}

export interface PoolRule {
  /** The owned handbook entry that gives the pool; absent for the Energia every class has. */
  entryId?: string;
  /** The maximum as the entry's text gives it. */
  formula?: string;
  /** Unfloored; derive floors base + bonuses once. */
  base: (values: PoolValues) => number;
  /** The character has no Życie: hits and healing go to this pool. */
  replacesHealth?: true;
}

const levelEnergy = (
  entryId: string,
  start: number,
  stat?: Characteristic,
): PoolRule => ({
  entryId,
  formula: `${start}+1/5 poziomu${stat ? `+1/10 ${stat}` : ""}`,
  base: (values) =>
    start + values.level / 5 + (stat ? values.stat(stat) / 10 : 0),
});

const CLASS_ENERGY: PoolRule = {
  base: ({ stat, level }) => calculateMaxEnergy(stat("SPT"), level),
};

const SIZE_LIFE: Record<Size, number> = { Mały: 10, Średni: 12, Duży: 14 };

/** "nie masz wartości Punktów Życia (…) Zyskujesz nowy wzór na Energię": whoever reaches the ability, of any class. */
const ENERGY_BODY: PoolRule = {
  entryId: "ability:ksiega_kosmosu:wywyzszenie_konstelara",
  formula:
    "1/5 STA + 1/5 SPT + (poziom x (SPT + STA)) / 20 + 10 (mały) lub 12 (średni) lub 14 (duży)",
  base: ({ stat, level, size }) =>
    (stat("STA") + stat("SPT")) / 5 +
    (level * (stat("SPT") + stat("STA"))) / 20 +
    SIZE_LIFE[size],
  replacesHealth: true,
};

const RAGE = {
  entryId: RAGE_ID,
  formula: "Maksymalna ilość Energii to maksymalna ilość Gniewu",
};

const HARPOON: PoolRule = {
  entryId: HARPOON_ID,
  formula: "6+1/5 SPT",
  base: ({ stat }) => 6 + stat("SPT") / 5,
};

/** What gives a warrior Energia beside Gniew. The first owned entry counts. */
const WARRIOR_ENERGY: readonly PoolRule[] = [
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
    formula: "4+1/5 STA",
    base: ({ stat }) => 4 + stat("STA") / 5,
  },
  HARPOON,
  // Races give theirs only to those without Energia ("Jeśli nie masz zasobu Energii"), so they come last.
  levelEnergy("ability:furbolgi:dar_ursola", 6),
  levelEnergy("ability:koboldy:swiecunia", 6),
  levelEnergy("ability:zarodnikowce:magia_zarodnikow", 5),
];

/** What gives Gniew to a character with Energia. */
const RAGE_BESIDE_ENERGY: readonly PoolRule[] = [
  {
    entryId: "ability:ksiega_pojedynkow:temperament",
    formula: "6",
    base: () => 6,
  },
  HARPOON,
  {
    // "Maksymalna wartość Gniewu, jaką możesz zebrać to 6."
    entryId: "pathOption:mnich:droga_ostrza:1:mistrzostwo_oreza",
    formula: "6",
    base: () => 6,
  },
  {
    // Outside the warrior class it always comes with "nie tracisz jednak dostępu do Energii".
    ...RAGE,
    base: ({ energyMax }) => energyMax,
  },
];

export const POOL_RULES = [
  ENERGY_BODY,
  ...WARRIOR_ENERGY,
  ...RAGE_BESIDE_ENERGY,
];

/** The pools a character has; one it lacks is absent. */
export const poolRules = (
  classId: string | undefined,
  owns: (entryId: string) => boolean,
): { energy?: PoolRule; rage?: PoolRule } => {
  const owned = (rules: readonly PoolRule[]) =>
    rules.find(({ entryId }) => entryId && owns(entryId));
  const body = owned([ENERGY_BODY]);
  return classId === "class:wojownik" && owns(RAGE_ID)
    ? {
        energy: body ?? owned(WARRIOR_ENERGY),
        rage: { ...RAGE, ...CLASS_ENERGY },
      }
    : { energy: body ?? CLASS_ENERGY, rage: owned(RAGE_BESIDE_ENERGY) };
};

const full = <T extends Resource>(pool: T): T => ({
  ...pool,
  current: pool.max,
});

type RestingPools = Pick<
  Resources,
  "energy" | "rage" | "triumph" | "runicPower" | "custom"
>;

/** "Bazowo twoja Energia jest pełna", "Poza walką Gniew zawsze wynosi 0"; the rest is full too, but for the player's own charges that are
 * gathered in a fight. */
export const restingPools = ({
  energy,
  rage,
  triumph,
  runicPower,
  custom,
}: RestingPools): RestingPools => ({
  ...(energy ? { energy: full(energy) } : {}),
  ...(rage ? { rage: { ...rage, current: 0 } } : {}),
  ...(triumph ? { triumph: full(triumph) } : {}),
  ...(runicPower ? { runicPower: full(runicPower) } : {}),
  custom: custom.map((pool) =>
    pool.startsEmpty ? { ...pool, current: 0 } : full(pool),
  ),
});
