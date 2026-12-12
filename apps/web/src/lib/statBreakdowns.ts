/**
 * Why: explain each computed combat number (defence, movement, ranges, load, improvised damage) as a formula with the character's terms.
 * Use in: FormulaBreakdown tooltips of DerivedStatsTile, AttackTile and LoadTile.
 * Keep out: the numbers shown on the sheet (lib/calculations, engine); statBreakdowns.test.ts keeps both equal.
 */
import { characterMagicResistance } from "@/domain/character/combatSummary";
import { reactionChance } from "@/domain/combat/combatChance";
import {
  type CharacterDerived,
  sourceLabel,
} from "@/domain/engine/characterDerived";
import { getAthleticsBonuses } from "@/lib/calculations";
import {
  type ChanceBonus,
  type FormulaSegment,
  type FormulaValues,
  resolveChance,
} from "@/lib/formula";
import { statFormula } from "@/lib/handbookRules";
import {
  getSkillBonusForRank,
  getSkillRankByKey,
  getSkillReferenceByKey,
} from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import { CHARACTERISTICS } from "@/types/enums";

export type StatBreakdown = Extract<FormulaSegment, { type: "formula" }>;

const REACTIONS = {
  parry: "skill:parada",
  dodge: "skill:unik",
  focus: "skill:koncentracja",
  endurance: "skill:wytrzymalosc",
} as const;

export const statBreakdowns = (
  character: Character,
  derived: CharacterDerived,
) => {
  const values: FormulaValues = {};
  for (const stat of CHARACTERISTICS)
    values[stat] = derived.characteristics[stat].total;

  const rankOf = (key: string) => getSkillRankByKey(derived.skillRanks, key);
  const sources = (breakdown: {
    parts: { sourceId: string; amount: number }[];
  }): ChanceBonus[] =>
    breakdown.parts.map(({ sourceId, amount }) => ({
      label: sourceLabel(sourceId, derived.modifierLabels),
      amount,
    }));

  /** `text` is what the tooltip quotes; `chain` the part the parser computes, when the two differ. */
  const explain = (
    text: string,
    bonuses: ChanceBonus[] = [],
    chain = text,
  ): StatBreakdown => {
    const segment = resolveChance(chain, values, bonuses)[0];
    if (segment?.type !== "formula")
      throw new Error(`Unreadable stat formula: ${chain}`);
    return { ...segment, text };
  };

  const { size } = character.physicalAttributes;
  const loadSize = size === "Mały" || size === "Duży" ? size : "Średni";

  /** A formula the handbook prints; the terms the parser doesn't read (level, size) become named bonuses. */
  const explainStat = (
    stat: string,
    bonuses: ChanceBonus[] = [],
    characteristic = "",
  ): StatBreakdown => {
    const named: ChanceBonus[] = [];
    const chain: string[] = [];
    const quoted: string[] = [];
    const formula = statFormula(stat)
      .replace(/\s*%$/, "")
      .replace("Cechy", characteristic);
    for (const term of formula.split("+").map((part) => part.trim())) {
      const sizes = new Map(
        [...term.matchAll(/(\d+) \((\p{L}+)\*\)/gu)].map(([, amount, name]) => [
          name,
          Number(amount),
        ]),
      );
      if (sizes.size) {
        const amount = sizes.get(loadSize.toLocaleLowerCase("pl"));
        if (amount === undefined) throw new Error(`No ${loadSize} in: ${term}`);
        named.push({ label: `Rozmiar: ${loadSize}`, amount });
        quoted.push("rozmiar");
      } else if (term === "poziom") {
        named.push({ label: "Poziom", amount: character.experience.level });
        quoted.push(term);
      } else if (term === "odpowiedni modyfikator") {
        quoted.push("ranga");
      } else {
        chain.push(term);
        quoted.push(term);
      }
    }
    return explain(
      quoted.join(" + "),
      [...named, ...bonuses],
      chain.join(" + "),
    );
  };

  const reaction = (key: (typeof REACTIONS)[keyof typeof REACTIONS]) => {
    const reference = getSkillReferenceByKey(key);
    const skill = derived.skills[key];
    const stat = reference?.characteristics[0];
    if (!reference || !skill || !stat) throw new Error(`Unknown skill: ${key}`);
    return explainStat(
      "Szansa na Umiejętności Bitewne",
      [
        {
          label: `Ranga ${skill.rank}`,
          amount: getSkillBonusForRank(reference, skill.rank),
        },
        ...sources(skill.chanceBonus),
        ...reactionChance(derived, key).bonuses,
      ],
      stat,
    );
  };

  const armorParts: ChanceBonus[] = [
    ...character.equipment.armor.map((piece) => ({
      label: piece.name.trim() ? `${piece.slot}: ${piece.name}` : piece.slot,
      amount: piece.armorValue || 0,
    })),
    ...sources(derived.armorBonus),
    {
      label: "Wytrzymałość, ranga 3",
      amount: rankOf("skill:wytrzymalosc") >= 3 ? 1 : 0,
    },
  ].filter((part) => part.amount !== 0);
  const armor: StatBreakdown = {
    type: "formula",
    text: "Zbroja + premie",
    result: String(
      Math.floor(armorParts.reduce((sum, part) => sum + part.amount, 0)),
    ),
    terms: armorParts.map(({ label, amount }) => ({
      kind: "bonus",
      sign: amount < 0 ? -1 : 1,
      label,
      value: Math.abs(amount),
    })),
  };

  const athletics = rankOf("skill:atletyka");
  const athleticsBonus = getAthleticsBonuses(athletics);
  const fromAthletics = (amount: number): ChanceBonus => ({
    label: `Atletyka, ranga ${athletics}`,
    amount,
  });

  return {
    armor,
    speed: explainStat("Szybkość", [
      {
        label: "Spostrzegawczość, ranga 3",
        amount: rankOf("skill:spostrzegawczosc") >= 3 ? 3 : 0,
      },
      ...sources(derived.speed),
    ]),
    courage: explainStat("Odwaga", sources(derived.derivedStats.courage)),
    magicResistance: {
      type: "formula",
      text: "Wpisana + premie",
      result: String(characterMagicResistance(character)),
      terms: [
        { label: "Wpisana", amount: character.combatStats.resistance ?? 0 },
        ...sources(derived.derivedStats.magicResistance),
      ]
        .filter((part) => part.amount !== 0)
        .map(({ label, amount }) => ({
          kind: "bonus" as const,
          sign: amount < 0 ? (-1 as const) : (1 as const),
          label,
          value: Math.abs(amount),
        })),
    } satisfies StatBreakdown,
    longJump: explain("2 + 1/15 STR", sources(derived.derivedStats.longJump)),
    highJump: explain("1 + 1/20 STR", sources(derived.derivedStats.highJump)),
    parry: reaction(REACTIONS.parry),
    dodge: reaction(REACTIONS.dodge),
    focus: reaction(REACTIONS.focus),
    endurance: reaction(REACTIONS.endurance),
    movement: explainStat("Ruch", sources(derived.movement.bonus.movement)),
    charge: explainStat("Szarża", sources(derived.movement.bonus.charge)),
    run: explainStat("Bieg", sources(derived.movement.bonus.run)),
    shotRange: explainStat("Zasięg Strzału"),
    throwRange: explainStat("Zasięg Rzutu", [
      fromAthletics(athleticsBonus.throwRange),
    ]),
    // Given only in prose: the sentences are checked in handbookRules.test.ts.
    thrownWeaponRange: explain("5 + 1/15 STR"),
    chargeDamage: explain(`1/${athleticsBonus.chargeDamageDivisor} AGY`),
    criticalChance: explainStat("Trafienie Krytyczne"),
    load: explainStat("Obciążenie", [
      fromAthletics(athleticsBonus.maxLoad),
      ...sources(derived.derivedStats.carryCapacity),
    ]),
    fistDamage: explain("1 + 1/20 STR"),
    improvisedOneHanded: explain("1d6 - 1 + 1/20 STR"),
    improvisedTwoHanded: explain("1d10 - 2 + 1/10 STR"),
  };
};
