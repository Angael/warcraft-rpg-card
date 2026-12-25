/**
 * Why: the player's own bonuses to companions ("Wiedźma: +5 szansy ataku, +1 obrażeń"), added to the stat block
 * when it is shown. The block is text ("1d6+2 [fizyczne], 45%", "20 + 1/2 CHA"), so this file is the one that knows
 * how to add to such a text; one it cannot read keeps its words and the bonus is written after it.
 * Use in: companionStats.ts (every view of a companion), the companion card and the bonus dialog.
 * Keep out: saving them (character/mutations/companions.ts); riding (domain/engine/riding.ts).
 */
import type { FormulaTerm } from "@/lib/formula";
import type {
  Companion,
  CompanionBlock,
  CompanionBonus,
  CompanionBonusTarget,
  CompanionStatKey,
} from "@/types/companions";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type Characteristic,
} from "@/types/enums";

type TargetLabel = readonly [CompanionBonusTarget, string];

/** Everything a bonus can change, in the order of the card. */
export const COMPANION_BONUS_GROUPS: readonly {
  title: string;
  targets: readonly TargetLabel[];
}[] = [
  {
    title: "Atak podstawowy",
    targets: [
      ["attackChance", "Szansa"],
      ["attackDamage", "Obrażenia"],
    ],
  },
  {
    title: "Zdrowie i siły",
    targets: [
      ["health", "Maks. Życie"],
      ["armor", "Pancerz"],
      ["courage", "Odwaga"],
      ["stamina", "Kondycja"],
      ["reactions", "Akcje reakcji"],
    ],
  },
  {
    title: "Szanse",
    targets: [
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
    targets: [
      ["move", "Ruch"],
      ["charge", "Szarża"],
      ["run", "Bieg"],
      ["capacity", "Udźwig"],
    ],
  },
  {
    title: "Cechy",
    targets: CHARACTERISTICS.map((stat): TargetLabel => [stat, stat]),
  },
];

const SHORT_LABELS: Partial<Record<CompanionBonusTarget, string>> = {
  attackChance: "szansa ataku",
  attackDamage: "obrażenia",
};
const TARGETS = COMPANION_BONUS_GROUPS.flatMap(({ targets }) => targets);

const DAMAGE = /^\+?(?:\d+d)?\d+(?:[+-]\d+(?!d|\d)|\+\d+d\d+)*$|^-\d+$/;

/** The amount as it is saved ("5" to "+5"); undefined when it cannot be added. */
export const readBonusAmount = (
  target: CompanionBonusTarget,
  typed: string,
): string | undefined => {
  const text = typed.replace(/[−–]/g, "-").replace(/[\s%]/g, "").toLowerCase();
  const valid =
    target === "attackDamage" ? DAMAGE.test(text) : /^[+-]?\d+$/.test(text);
  if (!valid) return undefined;
  return /^[+-]/.test(text) ? text : `+${text}`;
};

const minus = (text: string) => text.replace(/-/g, "−");

/** "szansa ataku +5, obrażenia +1, +1 Odporności na Magię" */
export const describeCompanionBonus = ({
  changes,
  text,
}: Pick<CompanionBonus, "changes" | "text">): string =>
  [
    ...TARGETS.flatMap(([target, label]) => {
      const amount = changes[target];
      return amount
        ? [`${SHORT_LABELS[target] ?? label} ${minus(amount)}`]
        : [];
    }),
    text,
  ]
    .filter(Boolean)
    .join(", ");

/** The bonuses that concern this companion, switched off ones too. */
export const bonusesFor = (
  { id, kind }: Pick<Companion, "id" | "kind">,
  bonuses: readonly CompanionBonus[],
): CompanionBonus[] =>
  bonuses.filter(({ scope }) =>
    "kind" in scope ? scope.kind === kind : scope.companionId === id,
  );

export interface Boost {
  /** The value before the bonuses. */
  base: string;
  parts: { label: string; amount: string }[];
}

export interface AppliedBonuses {
  block: CompanionBlock;
  boosts: Partial<Record<CompanionBonusTarget, Boost>>;
}

export const boostTotal = (boost: Boost | undefined): number =>
  (boost?.parts ?? []).reduce((sum, { amount }) => sum + Number(amount), 0);

/** Rows of a calculation, one per bonus. */
export const boostTerms = (boost: Boost | undefined): FormulaTerm[] =>
  (boost?.parts ?? []).map(({ label, amount }) => ({
    kind: "bonus",
    sign: amount.startsWith("-") ? -1 : 1,
    label,
    value: Math.abs(Number(amount)),
  }));

const signed = (amount: number) =>
  amount < 0 ? ` - ${-amount}` : ` + ${amount}`;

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

const addToChance = (attack: string, amount: number): string =>
  !amount
    ? attack
    : CHANCE_CHAIN.test(attack)
      ? attack.replace(CHANCE_CHAIN, (chain) => addToValue(chain, amount, 0))
      : `${attack}, szansa${signed(amount).replace(/ (.) /, " $1")}%`;

/** The block with these bonuses added; a value the creature does not have is not made up, except Pancerz. */
export const applyCompanionBonuses = (
  block: CompanionBlock,
  bonuses: readonly CompanionBonus[],
): AppliedBonuses => {
  const boosts: AppliedBonuses["boosts"] = {};
  if (!bonuses.length) return { block, boosts };
  const stats = { ...block.stats };
  const characteristics = { ...block.characteristics };
  const isCharacteristic = (key: string): key is Characteristic =>
    key in CHARACTERISTIC_NAMES;

  for (const [target] of TARGETS) {
    const parts = bonuses.flatMap(({ name, changes }) => {
      const amount = changes[target];
      return amount ? [{ label: name, amount }] : [];
    });
    if (!parts.length) continue;
    const isAttack = target === "attackChance" || target === "attackDamage";
    const base = isAttack
      ? block.stats.attack
      : isCharacteristic(target)
        ? block.characteristics[target]
        : (block.stats[target] ?? (target === "armor" ? "0" : undefined));
    if (!base) continue;
    const boost: Boost = { base, parts };
    boosts[target] = boost;
    if (target === "attackDamage")
      stats.attack = parts.reduce(
        (attack, { amount }) => addToDamage(attack, amount),
        stats.attack ?? base,
      );
    else if (target === "attackChance")
      stats.attack = addToChance(stats.attack ?? base, boostTotal(boost));
    else if (isCharacteristic(target))
      characteristics[target] = addToValue(base, boostTotal(boost), 0);
    else
      stats[target satisfies CompanionStatKey] = addToValue(
        base,
        boostTotal(boost),
        target === "health" ? 1 : 0,
      );
  }
  return { block: { ...block, stats, characteristics }, boosts };
};
