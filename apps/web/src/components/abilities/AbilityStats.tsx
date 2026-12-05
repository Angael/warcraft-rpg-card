/**
 * Why: an ability's stats (Typ, Czas rzucania, Koszt, Odnowienie, Szansa…) shown once, as a grid,
 * with the rules' effective value where a talent or path changed one (#35): accent mark, tooltip
 * with the handbook value and the source. Built by ./abilityText.ts.
 * Use in: AbilityCard.
 */
import type { AbilityTextStat } from "@/components/abilities/abilityText";
import { FormulaText } from "@/components/shared/FormulaText";
import type { ChanceBonus, FormulaValues } from "@/lib/formula";
import { Text, Tooltip, cx } from "@/ui";
import s from "./AbilityStats.module.css";

interface AbilityStatsProps {
  stats: AbilityTextStat[];
  chanceBonuses?: readonly ChanceBonus[];
  /** Battle view: tighter grid, smaller text. */
  compact?: boolean;
  /** Override the character's values (stories). */
  values?: FormulaValues | null;
}

const isChance = (label: string) => label.toLowerCase() === "szansa";

export function AbilityStats({
  stats,
  chanceBonuses,
  compact = false,
  values,
}: AbilityStatsProps) {
  if (stats.length === 0) return null;
  return (
    <div className={cx(s.grid, compact && s.compact)}>
      {stats.map((stat) => {
        const value = (
          <FormulaText
            text={stat.value}
            standalone
            chance={isChance(stat.label)}
            chanceBonuses={chanceBonuses}
            values={values}
          />
        );
        return (
          <div key={stat.key} className={s.stat}>
            <Text
              as="span"
              size="xs"
              weight="semibold"
              uppercase
              className={s.label}
            >
              {stat.label}
            </Text>
            <Text as="span" size={compact ? "xs" : "sm"}>
              {stat.changed ? (
                <Tooltip
                  title={`Zmienione: ${stat.changed.sources.join(", ")}`}
                  label={
                    stat.changed.was
                      ? `W podręczniku: ${stat.changed.was}`
                      : "Podręcznik nie podaje tej wartości."
                  }
                >
                  <span className={s.changed}>{value}</span>
                </Tooltip>
              ) : (
                value
              )}
            </Text>
          </div>
        );
      })}
    </div>
  );
}
