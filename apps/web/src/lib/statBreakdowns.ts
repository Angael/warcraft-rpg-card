/**
 * Why: explain each computed combat number (defence, movement, ranges, load, improvised damage) as a formula with the character's terms.
 * Use in: FormulaBreakdown tooltips of DerivedStatsTile, AttackTile and LoadTile.
 * Keep out: the numbers shown on the sheet (lib/calculations, engine); statBreakdowns.test.ts keeps both equal.
 */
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

const SIZE_LOAD = { Mały: 1, Średni: 3, Duży: 5 } as const;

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

  const reaction = (key: (typeof REACTIONS)[keyof typeof REACTIONS]) => {
    const reference = getSkillReferenceByKey(key);
    const skill = derived.skills[key];
    const stat = reference?.characteristics[0];
    if (!reference || !skill || !stat) throw new Error(`Unknown skill: ${key}`);
    return explain(
      `1/2 ${stat} + 10 + ranga`,
      [
        {
          label: `Ranga ${skill.rank}`,
          amount: getSkillBonusForRank(reference, skill.rank),
        },
        ...sources(skill.chanceBonus),
      ],
      `1/2 ${stat} + 10`,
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
  const { size } = character.physicalAttributes;
  const loadSize = size === "Mały" || size === "Duży" ? size : "Średni";

  return {
    armor,
    speed: explain("1/5 AGY", [
      {
        label: "Spostrzegawczość, ranga 3",
        amount: rankOf("skill:spostrzegawczosc") >= 3 ? 3 : 0,
      },
      ...sources(derived.speed),
    ]),
    courage: explain(
      "20 + poziom + 1/2 SPT",
      [{ label: "Poziom", amount: character.experience.level }],
      "20 + 1/2 SPT",
    ),
    parry: reaction(REACTIONS.parry),
    dodge: reaction(REACTIONS.dodge),
    focus: reaction(REACTIONS.focus),
    endurance: reaction(REACTIONS.endurance),
    movement: explain("1 + 1/10 AGY", sources(derived.movement.bonus.movement)),
    charge: explain("3 + 1/10 AGY", sources(derived.movement.bonus.charge)),
    run: explain("4 + 1/5 AGY", sources(derived.movement.bonus.run)),
    shotRange: explain("6 + 1/10 PER"),
    throwRange: explain("5 + 1/20 STR", [
      fromAthletics(athleticsBonus.throwRange),
    ]),
    thrownWeaponRange: explain("5 + 1/15 STR"),
    chargeDamage: explain(`1/${athleticsBonus.chargeDamageDivisor} AGY`),
    criticalChance: explain("10 + 1/5 PER"),
    load: explain(
      "1/5 STR + 1/10 STA + rozmiar",
      [
        { label: `Rozmiar: ${loadSize}`, amount: SIZE_LOAD[loadSize] },
        fromAthletics(athleticsBonus.maxLoad),
      ],
      "1/5 STR + 1/10 STA",
    ),
    fistDamage: explain("1 + 1/20 STR"),
    improvisedOneHanded: explain("1d6 - 1 + 1/20 STR"),
    improvisedTwoHanded: explain("1d10 - 2 + 1/10 STR"),
  };
};
