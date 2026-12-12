/**
 * Why: one place that turns the engine's combat breakdown into what a chance on the sheet shows: the
 * bonuses the app counts (labelled, marked as combat so they render in the info tone) and what it
 * can't count (judged conditions, dice) as notes beside the value. Also maps a saved weapon to the
 * handbook weapon kinds a `WeaponFilter` asks for.
 * Use in: basic attack/shot rows, ability cards (via abilityItems), the attack tile.
 * Keep out: UI, rule data (`@wrpg/handbook` combat entries).
 */
import {
  type CharacterDerived,
  sourceLabel,
} from "@/domain/engine/characterDerived";
import { combatBreakdown } from "@/domain/engine/combat";
import type { DerivedCharacter } from "@/domain/engine/derive";
import { calculateWeaponHitCalculation } from "@/lib/calculations";
import type { ChanceBonus } from "@/lib/formula";
import { tableRows } from "@/lib/handbookRules";
import type { Character } from "@/types/character";
import type { Weapon } from "@/types/schemas/combat";
import type { ActionFacts, WeaponFilter } from "@wrpg/handbook";

/** Something about a number the app does not count: the GM or the player weighs it. */
export interface NotCountedNote {
  source: string;
  note: string;
}

export interface CombatChance {
  bonuses: ChanceBonus[];
  notCounted: NotCountedNote[];
}

/** Combat chance bonuses for one action, and the notes about what the app leaves to the table. */
export const combatChance = (
  derived: DerivedCharacter,
  facts: ActionFacts,
  modifierLabels: Record<string, string> = {},
): CombatChance => {
  const label = (id: string) => sourceLabel(id, modifierLabels);
  const breakdown = combatBreakdown(derived, "chance", facts);
  return {
    bonuses: breakdown.parts.map((part) => ({
      label: label(part.sourceId),
      amount: part.amount,
      combat: true,
    })),
    notCounted: [
      ...breakdown.judged.map(({ sourceId, note }) => ({
        source: label(sourceId),
        note: note ?? "Prowadzący ocenia, czy premia obowiązuje.",
      })),
      ...breakdown.dice.map(({ sourceId, amount }) => ({
        source: label(sourceId),
        note: `${amount} do szansy: rzuć osobno i dodaj.`,
      })),
    ],
  };
};

const lower = (text: string) => text.toLocaleLowerCase("pl");

const tableNames = (id: string): Set<string> =>
  new Set(
    tableRows(id).flatMap((cells) =>
      lower(cells[0] ?? "")
        .split("/")
        .map((part) => part.trim()),
    ),
  );

const TWO_HANDED = new Set([
  ...tableNames("table:bronie_dwureczna"),
  ...tableNames("table:bronie_zasiegowa_dwureczna_2"),
]);
const ONE_HANDED = new Set([
  ...tableNames("table:bronie_jednoreczne"),
  ...tableNames("table:bronie_zasiegowa_jednoreczna_2"),
]);

/**
 * Handbook weapon kinds of a saved weapon: its type, and its hands from the name (the handbook
 * weapon tables, or "dwuręczny"/"jednoręczny" in the name or notes). A shield is a shield.
 */
export const weaponFilters = (weapon: Weapon): WeaponFilter[] => {
  const name = lower(weapon.name.trim());
  const text = `${name} ${lower(weapon.notes)}`;
  if (/tarcz/.test(name)) return ["shield"];
  const filters: WeaponFilter[] = [];
  if (weapon.type === "melee") filters.push("melee");
  if (weapon.type === "ranged") filters.push("ranged");
  if (weapon.type === "thrown") filters.push("thrown");
  if (/dwur[eę]czn/.test(text) || TWO_HANDED.has(name))
    filters.push("twoHanded");
  else if (/jednor[eę]czn/.test(text) || ONE_HANDED.has(name))
    filters.push("oneHanded");
  return filters;
};

/** Weapons a basic attack or shot can use, by kind ("other" items such as shields can't). */
export const attackWeapons = (
  weapons: readonly Weapon[],
  kind: "basicAttack" | "basicShot",
): Weapon[] =>
  weapons.filter((weapon) =>
    kind === "basicAttack"
      ? weapon.type === "melee"
      : weapon.type === "ranged" || weapon.type === "thrown",
  );

export interface BasicAttackChance {
  total: number;
  /** The hit calculation, then one row per combat bonus (`combat`: shown in the info tone). */
  rows: { label: string; value: string; combat?: true }[];
  /** A combat bonus is in the total. */
  combat: boolean;
  notCounted: NotCountedNote[];
}

/**
 * Hit chance of a basic attack or shot for this character: WS/BS + weapon mastery (+ the weapon's own
 * modifier when one is picked), plus the combat bonuses that match the action and that weapon.
 */
export const basicAttackChance = (
  derived: CharacterDerived,
  kind: "basicAttack" | "basicShot",
  weapon?: Weapon,
  /** The character carries a shield ("z tarczą" bonuses). */
  withShield = false,
): BasicAttackChance => {
  const rank = (key: `skill:${string}`) => derived.skills[key]?.rank ?? 0;
  const type =
    kind === "basicAttack"
      ? "melee"
      : weapon?.type === "thrown"
        ? "thrown"
        : "ranged";
  const hit = calculateWeaponHitCalculation(
    type,
    derived.characteristics.WS.total,
    derived.characteristics.BS.total,
    rank("skill:mistrzostwo_broni_bialej"),
    rank("skill:mistrzostwo_broni_strzeleckiej"),
    weapon?.hitModifier ?? 0,
  );
  const weapons = [
    ...(weapon ? weaponFilters(weapon) : []),
    ...(withShield ? (["shield"] as const) : []),
  ];
  const combat = combatChance(
    derived,
    {
      kind,
      actionId: kind === "basicAttack" ? "action:atak" : "action:strzal",
      ...(weapons.length ? { weapons } : {}),
    },
    derived.modifierLabels,
  );
  const bonus = combat.bonuses.reduce((sum, part) => sum + part.amount, 0);
  return {
    total: hit.totalChance + bonus,
    rows: [
      ...hit.breakdownParts,
      ...combat.bonuses.map((part) => ({
        label: part.label,
        value: part.amount < 0 ? String(part.amount) : `+${part.amount}`,
        combat: true as const,
      })),
    ],
    combat: combat.bonuses.length > 0,
    notCounted: combat.notCounted,
  };
};

/** The reaction skills (the "Reakcje" block): their chance takes `reaction`-scoped bonuses. */
export const REACTION_SKILL_IDS = [
  "skill:parada",
  "skill:unik",
  "skill:koncentracja",
  "skill:wytrzymalosc",
] as const;

export const isReactionSkill = (skillId: string): boolean =>
  (REACTION_SKILL_IDS as readonly string[]).includes(skillId);

export interface ReactionChance extends CombatChance {
  /** The skill's chances with the counted combat bonuses added. */
  chances: number[];
  /** Sum of the counted combat bonuses. */
  bonus: number;
}

/**
 * Chance of a reaction skill with the combat bonuses whose scope covers it (`reaction`, with its
 * `skillIds`/`exceptSkillIds`). A skill that isn't a reaction gets no combat bonus.
 */
export const reactionChance = (
  derived: CharacterDerived,
  skillId: string,
): ReactionChance => {
  const chances = derived.skills[skillId as `skill:${string}`]?.chances ?? [];
  if (!isReactionSkill(skillId))
    return { bonuses: [], notCounted: [], chances, bonus: 0 };
  const combat = combatChance(
    derived,
    { kind: "reaction", skillId },
    derived.modifierLabels,
  );
  const bonus = combat.bonuses.reduce((sum, part) => sum + part.amount, 0);
  return {
    ...combat,
    bonus,
    chances: chances.map((chance) => chance + bonus),
  };
};

export interface AttackWeaponPick {
  /** Weapons that fit the action. */
  weapons: Weapon[];
  /** The picked one (or the first that fits), if any fits. */
  weapon?: Weapon;
  /** The character carries a shield ("z tarczą" bonuses). */
  withShield: boolean;
}

/**
 * The weapon a basic attack or shot uses: the player's saved pick (`attackWeapons`, an index into
 * all weapons) when it still fits the action, else the first weapon that fits.
 */
export const attackWeaponPick = (
  character: Pick<Character, "weapons" | "attackWeapons">,
  kind: "basicAttack" | "basicShot",
): AttackWeaponPick => {
  const weapons = attackWeapons(character.weapons, kind);
  const saved = character.attackWeapons[kind];
  const pickedWeapon =
    saved === undefined ? undefined : character.weapons[saved];
  const weapon =
    pickedWeapon && weapons.includes(pickedWeapon) ? pickedWeapon : weapons[0];
  return {
    weapons,
    ...(weapon ? { weapon } : {}),
    withShield: character.weapons.some((item) =>
      weaponFilters(item).includes("shield"),
    ),
  };
};
