/**
 * Why: builds the calculation tooltips for skills (where the rank comes from, what adds to the bonus)
 * as Breakdown rows with readable source names ("Klasa: Druid"), so no screen shows raw engine terms.
 * Use in: the skill popover (SkillList).
 */
import type { ReactionChance } from "@/domain/combat/combatChance";
import { sourceLabel } from "@/domain/engine/characterDerived";
import type { DerivedSkill } from "@/domain/engine/derive";
import { Breakdown, type BreakdownRow, Text } from "@/ui";
import type { ReactNode } from "react";

const signed = (value: number) => (value >= 0 ? `+${value}` : String(value));

/** Indented rows explaining how the skill reached its rank. */
const rankSourceRows = (
  skill: DerivedSkill,
  labels: Record<string, string>,
): BreakdownRow[] => [
  ...skill.grantedBy.map((part) => ({
    label: sourceLabel(part.sourceId, labels),
    value: `ranga ${part.amount}`,
    sub: true,
  })),
  ...skill.grantedIncreases.map((part) => ({
    label: sourceLabel(part.sourceId, labels),
    value: `${signed(part.amount)} ranga`,
    sub: true,
  })),
  ...(skill.boughtLevels.length > 0
    ? [
        {
          label: `Kupione za PU (${skill.puSpent} PU)`,
          value: signed(skill.boughtLevels.length),
          sub: true,
        },
      ]
    : []),
  ...skill.rankModifiers.parts.map((part) => ({
    label: sourceLabel(part.sourceId, labels),
    value: signed(part.amount),
    sub: true,
  })),
];

/** Bonus tooltip: rank (with sources), the rank's bonus, then flat bonuses. */
export function SkillBonusBreakdown({
  title,
  skill,
  rankBonus,
  labels,
  total,
  chanceFrom,
  combat,
}: {
  title: ReactNode;
  skill: DerivedSkill;
  rankBonus: number;
  labels: Record<string, string>;
  total?: { label: ReactNode; value: ReactNode };
  /** Tested characteristics (name, total): adds the chance formula rows. */
  chanceFrom?: {
    stats: Array<{ stat: string; value: number }>;
    battle: boolean;
  };
  /** Combat bonuses of a reaction skill: rows in the info tone, added to the chance. */
  combat?: ReactionChance;
}) {
  const fmt = (n: number) => String(Math.floor(n * 10) / 10);
  const chanceRows: BreakdownRow[] = chanceFrom
    ? [
        ...chanceFrom.stats.map(({ stat, value }) => ({
          label: `Połowa cechy ${stat} (${fmt(value)})`,
          value: `+${fmt(value / 2)}`,
        })),
        {
          label: chanceFrom.battle
            ? "Stała premia (umiejętność bojowa)"
            : "Stała premia",
          value: chanceFrom.battle ? "+10" : "+15",
        },
      ]
    : [];
  const rows: BreakdownRow[] = [
    ...chanceRows,
    { label: `Ranga ${skill.rank}`, value: signed(rankBonus) },
    ...rankSourceRows(skill, labels),
    ...skill.chanceBonus.parts.map((part) => ({
      label: sourceLabel(part.sourceId, labels),
      value: signed(part.amount),
    })),
    ...(combat?.bonuses ?? []).map((part) => ({
      label: (
        <Text as="span" color="info">
          {part.label}
        </Text>
      ),
      value: (
        <Text as="span" color="info">
          {signed(part.amount)}
        </Text>
      ),
    })),
  ];
  return (
    <Breakdown
      title={title}
      rows={rows}
      total={
        total ??
        (chanceFrom
          ? {
              label: "Szansa",
              value: `${(combat?.chances ?? skill.chances).join(" / ")}%`,
            }
          : { label: "Premia", value: signed(skill.bonus) })
      }
    />
  );
}
