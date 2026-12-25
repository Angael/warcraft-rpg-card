/**
 * Why: the player's changes to a companion's numbers ("+5" adds, "35" sets), put on the stat block when it is shown.
 * The block is text ("1d6+2 [fizyczne], 45%", "20 + 1/2 CHA"), so this file is the one that knows how to change such
 * a text; a part of an attack it cannot find keeps its words and the change is written after it.
 * Use in: companionStats.ts (every view of a companion), the companion card and the modifications dialog.
 * Keep out: riding (domain/engine/riding.ts).
 */
import type { FormulaTerm } from "@/lib/formula";
import type {
  CompanionBlock,
  CompanionModifications,
  CompanionStatKey,
  ModifiedStat,
} from "@/types/companions";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type Characteristic,
} from "@/types/enums";

type StatLabel = readonly [ModifiedStat, string];

/** Everything that can be modified, in the order of the card. */
export const MODIFIED_STAT_GROUPS: readonly {
  title: string;
  stats: readonly StatLabel[];
}[] = [
  {
    title: "Atak podstawowy",
    stats: [
      ["attackChance", "Szansa"],
      ["attackDamage", "Obrażenia"],
    ],
  },
  {
    title: "Zdrowie i siły",
    stats: [
      ["health", "Maks. Życie"],
      ["armor", "Pancerz"],
      ["courage", "Odwaga"],
      ["stamina", "Kondycja"],
      ["reactions", "Akcje reakcji"],
    ],
  },
  {
    title: "Szanse",
    stats: [
      ["dodge", "Unik"],
      ["parry", "Parada"],
      ["endurance", "Wytrzymałość"],
      ["focus", "Koncentracja"],
      ["perception", "Spostrzegawczość"],
      ["stealth", "Ukrycie"],
    ],
  },
  {
    title: "Ruch",
    stats: [
      ["move", "Ruch"],
      ["charge", "Szarża"],
      ["run", "Bieg"],
      ["capacity", "Udźwig"],
    ],
  },
  {
    title: "Cechy",
    stats: CHARACTERISTICS.map((stat): StatLabel => [stat, stat]),
  },
];

const STATS = MODIFIED_STAT_GROUPS.flatMap(({ stats }) => stats);
const SHORT_LABELS: Partial<Record<ModifiedStat, string>> = {
  attackChance: "Szansa ataku",
};

const DAMAGE = /^[+-]?(?:\d+d)?\d+(?:[+-](?:\d+d)?\d+)*$/;

/** The change as it is saved ("+ 5 %" to "+5"); undefined when it is neither a value nor a change of one. */
export const readChange = (
  stat: ModifiedStat,
  typed: string,
): string | undefined => {
  const text = typed.replace(/[−–]/g, "-").replace(/[\s%]/g, "").toLowerCase();
  return (stat === "attackDamage" ? DAMAGE : /^[+-]?\d+$/).test(text)
    ? text
    : undefined;
};

/** "35" replaces the value, "+5" and "-5" change it. */
const isSet = (change: string) => !/^[+-]/.test(change);

const withMinus = (text: string) => text.replace(/-/g, "−");

/** ["Maks. Życie 35", "Obrażenia +1", "+1 Odporności na Magię"] */
export const describeModifications = ({
  changes,
  text,
}: CompanionModifications): string[] => [
  ...STATS.flatMap(([stat, label]) => {
    const change = changes[stat];
    return change
      ? [`${SHORT_LABELS[stat] ?? label} ${withMinus(change)}`]
      : [];
  }),
  ...(text ? [text] : []),
];

/** How a number shown on the card came to be. */
export interface Boost {
  /** The value without modifications; empty when the creature has none. */
  base: string;
  /** What it was replaced with. */
  set?: string;
  /** What was added to it. */
  parts: { label: string; amount: string }[];
}

export interface ModifiedBlock {
  block: CompanionBlock;
  boosts: Partial<Record<ModifiedStat, Boost>>;
}

/** Rows of a calculation after its base. */
export const boostTerms = ({ set, parts }: Boost): FormulaTerm[] => [
  ...(set === undefined
    ? []
    : [
        {
          kind: "bonus",
          sign: 1,
          label: "Ustawione",
          value: Number(set),
        } as const,
      ]),
  ...parts.map(
    ({ label, amount }): FormulaTerm => ({
      kind: "bonus",
      sign: amount.startsWith("-") ? -1 : 1,
      label,
      value: Math.abs(Number(amount)),
    }),
  ),
];

const signed = (amount: number) =>
  amount < 0 ? ` - ${-amount}` : ` + ${amount}`;

/** "7 j." set to 9 is "9 j."; a remark in brackets stays. */
const setValue = (value: string, next: string): string => {
  const [, unit = "", remark = ""] =
    /^[^[]*?(\s*j\.)?(\s*\[.*)?$/s.exec(value) ?? [];
  return `${next}${unit}${remark}`;
};

const CERTAIN = /^(?:pewn|∞)/i;

/** "30" to "35", "7 j." to "9 j.", "20 + 1/2 CHA" to "20 + 1/2 CHA + 5"; "pewne" stays certain. */
const addToValue = (value: string, amount: number, least: number): string => {
  if (!amount || CERTAIN.test(value)) return value;
  const [, head = value, remark = ""] =
    /^([^[]*?)(\s*\[.*)?$/s.exec(value) ?? [];
  const plain = /^(-?\d+)(\s*j\.)?$/.exec(head);
  return plain
    ? `${Math.max(least, Number(plain[1]) + amount)}${plain[2] ?? ""}${remark}`
    : `${head}${signed(amount)}${remark}`;
};

const STAT = "(?:WS|BS|STR|AGY|STA|INT|SPT|PER|CHA|MBB|MBS|SM|UM)";
const FRACTION = `\\d+\\/\\d+\\s*(?:${STAT}|poziomu)`;
const DAMAGE_CHAIN = new RegExp(
  `^\\d+d\\d+(?:\\s*[+-]\\s*(?:\\d+d\\d+|${FRACTION}|\\d+(?![\\d/d%])))*`,
);
const CHANCE_CHAIN = new RegExp(
  `(?<![\\p{L}\\d/])(?:${FRACTION}|${STAT}|\\d+)(?:\\s*[+-]\\s*(?:${FRACTION}|${STAT}|\\d+))*(?=\\s*%)`,
  "u",
);

/** Dice first, then one number, then the parts that depend on the owner. */
const addToDamage = (attack: string, amount: string): string => {
  const chain = DAMAGE_CHAIN.exec(attack)?.[0];
  if (!chain) return `${attack}, obrażenia ${amount}`;
  const terms = [
    ...`${chain}${amount}`.replace(/\s/g, "").matchAll(/([+-]?)([^+-]+)/g),
  ].map(([, sign, term = ""]) => ({ sign: sign || "+", term }));
  const constant = terms
    .filter(({ term }) => /^\d+$/.test(term))
    .reduce((sum, { sign, term }) => sum + Number(sign + term), 0);
  const joined = [
    ...terms.filter(({ term }) => /^\d+d\d+$/.test(term)),
    ...(constant
      ? [{ sign: constant < 0 ? "-" : "+", term: String(Math.abs(constant)) }]
      : []),
    ...terms.filter(({ term }) => !/^\d+(?:d\d+)?$/.test(term)),
  ]
    .map(
      ({ sign, term }) => `${sign}${term.replace(/(\/\d+)(\p{L})/u, "$1 $2")}`,
    )
    .join("")
    .replace(/^\+/, "");
  return joined + attack.slice(chain.length);
};

const changeDamage = (attack: string, change: string): string => {
  if (!isSet(change)) return addToDamage(attack, change);
  if (!attack) return change;
  return DAMAGE_CHAIN.test(attack)
    ? attack.replace(DAMAGE_CHAIN, change)
    : `${attack}, obrażenia ${change}`;
};

const changeChance = (attack: string, change: string): string => {
  if (!attack) return `${change}%`;
  if (!CHANCE_CHAIN.test(attack))
    return `${attack}${isSet(change) ? ", " : ", szansa "}${change}%`;
  return attack.replace(CHANCE_CHAIN, (chain) =>
    isSet(change) ? change : addToValue(chain, Number(change), 0),
  );
};

/** The modified block; a value the creature does not have can be set but not raised, except Pancerz. */
export const modifyBlock = (
  block: CompanionBlock,
  modifications: CompanionModifications | undefined,
): ModifiedBlock => {
  const boosts: ModifiedBlock["boosts"] = {};
  if (!modifications) return { block, boosts };
  const stats = { ...block.stats };
  const characteristics = { ...block.characteristics };
  const isCharacteristic = (key: string): key is Characteristic =>
    key in CHARACTERISTIC_NAMES;
  const changeValue = (stat: ModifiedStat, base: string, change: string) =>
    isSet(change)
      ? setValue(base || (stat === "capacity" ? "0 j." : ""), change)
      : addToValue(base, Number(change), stat === "health" ? 1 : 0);

  // Damage before the chance: a creature without an attack gets "1d6, 45%".
  for (const stat of [
    "attackDamage" as const,
    ...STATS.map(([key]) => key).filter((key) => key !== "attackDamage"),
  ]) {
    const change = modifications.changes[stat];
    if (!change) continue;
    const isAttack = stat === "attackChance" || stat === "attackDamage";
    const base =
      (isAttack
        ? block.stats.attack
        : isCharacteristic(stat)
          ? block.characteristics[stat]
          : block.stats[stat]) ?? (stat === "armor" ? "0" : "");
    if (!base && !isSet(change)) continue;
    boosts[stat] = {
      base,
      ...(isSet(change)
        ? { set: change, parts: [] }
        : { parts: [{ label: "Modyfikacja", amount: change }] }),
    };
    if (stat === "attackDamage")
      stats.attack = changeDamage(stats.attack ?? "", change);
    else if (stat === "attackChance")
      stats.attack = changeChance(stats.attack ?? "", change);
    else if (isCharacteristic(stat))
      characteristics[stat] = changeValue(stat, base, change);
    else
      stats[stat satisfies CompanionStatKey] = changeValue(stat, base, change);
  }
  return { block: { ...block, stats, characteristics }, boosts };
};
