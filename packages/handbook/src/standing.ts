/**
 * Why: things an ability puts on the field that have Życie of their own but no stat block in the book (totems, a
 * Majster's stations, statues, pillars): only a sentence of the ability says how much they take. The sheet keeps them
 * as companions, like summoned creatures, so their Życie has a place.
 * Use in: the sheet (apps/web › domain/companions). Keyed by the ability that puts them up; that id is also saved as
 * the companion's `creatureId`, so never rename one.
 * Keep out: creatures with a stat block (content/creatures.ts and `summons` on the entry), cost and duration
 * (abilityUses.ts). scripts/standing.test.ts checks the numbers against the text.
 */

export type StandingKind = "totem" | "station" | "statue" | "other";

export interface StandingThing {
  kind: StandingKind;
  /** When it is not called like its ability. */
  name?: string;
  health: number;
  armor?: number;
  /** As the book writes it. */
  size?: string;
  /** How many one use puts up. */
  count?: number;
  /** Only one at a time: a new one takes the place of the old one of the same ability, or of any of its kind. */
  only?: "ability" | "kind";
}

const TOTEM = {
  kind: "totem",
  health: 5,
  armor: 1,
  only: "ability",
} as const;
const STATION = {
  kind: "station",
  health: 20,
  armor: 4,
  size: "średni",
} as const;
const STATUE = {
  kind: "statue",
  health: 8,
  size: "średni",
  only: "kind",
} as const;

export const STANDING_THINGS: Readonly<Record<string, StandingThing>> = {
  "ability:ogien:totem_ognistego_jezyka": TOTEM,
  "ability:powietrze:totem_furii_wichru": TOTEM,
  "ability:woda:totem_zyciodajny": TOTEM,
  "ability:woda:totem_przeplywu_many": TOTEM,
  "ability:woda:totem_uzdrawiajacej_glebi": TOTEM,
  "ability:ziemia:totem_ziemiochwytny": { ...TOTEM, health: 7, armor: 2 },
  "talent:szaman:20:totem_podniebny": { kind: "totem", health: 25, armor: 4 },

  "ability:rozbiorka:mechanizm_stacja_z_uzbrojeniem": STATION,
  "ability:wsparcie:mechanizm_stacja_uzdrawiajaca": STATION,
  "ability:fortyfikacja:mechanizm_stacja_fortyfikacji": STATION,
  "talent:majster:20:mechanizm_stacja_automatycznego_ostrzalu": STATION,
  "pathOption:majster:inzynieria_draenei:7:mechanizm_stacja_teleportacji":
    STATION,
  "pathOption:szaman:goblinska_szkola_szamanizmu:1:mechanizm_stacja_meteorologiczna":
    { kind: "station", health: 20, armor: 4 },

  "ability:chodzacy_po_wietrze:statuetka_bialego_tygrysa": STATUE,
  "ability:tkanie_mgiel:statuetka_jadeitowego_smoka": STATUE,
  "ability:gorzelnik:statuetka_czarnego_wolu": {
    ...STATUE,
    health: 10,
    armor: 3,
  },

  "ability:ziemia:gniew_skal": {
    kind: "other",
    name: "Kamienny filar",
    health: 20,
    armor: 4,
    count: 3,
  },
  "pathOption:majster:inzynieria_plonacego_legionu:18:portale_kosmiczne": {
    kind: "other",
    name: "Portal",
    health: 100,
    armor: 3,
  },
};

/** What an entry the character has always adds to its things, when they are put up. */
export interface StandingBonus {
  by: string;
  kind: StandingKind;
  /** Only things of the books, not of a path or a talent. */
  fromBooks?: true;
  /** A number, or a formula with the owner's values. */
  health?: number | string;
  armor?: number;
}

export const STANDING_BONUSES: readonly StandingBonus[] = [
  {
    by: "pathOption:szaman:mowca_duchow:8:totemista",
    kind: "totem",
    health: 5,
    armor: 1,
  },
  {
    by: "ability:fortyfikacja:ufortyfikowane_stacje",
    kind: "station",
    fromBooks: true,
    health: 5,
  },
  {
    by: "pathOption:majster:inzynieria_draenei:1:krystaliczna_technologia",
    kind: "station",
    health: "1/8 SPT",
  },
  {
    by: "pathOption:majster:tytaniczna_inzynieria:1:konstrukcje_z_kamienia",
    kind: "station",
    armor: -1,
  },
];
