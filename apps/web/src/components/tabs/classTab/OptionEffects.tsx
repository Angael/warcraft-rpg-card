/**
 * Why: the class tab's small pieces for a handbook path option or talent: its effect list (from
 * HANDBOOK_GRANTS, see ./grantSummary.ts), an ability name with its sheet card on hover (the same
 * AbilityCard the abilities tab shows, never a second hand-made card), and the starting-bonus stat
 * label.
 * Use in: the class tab (path level cards, talent cards, pick dialog, starting bonuses).
 * Keep out: picking state and rules.
 */
import { AbilityCard } from "@/components/abilities/AbilityCard";
import { resolveAbility } from "@/domain/abilities/handbookAbilities";
import type { FormulaValues } from "@/lib/formula";
import { MarkerList, Tooltip } from "@/ui";
import s from "./OptionEffects.module.css";
import { grantSummaries, talentAlternativeSummaries } from "./grantSummary";

/** An ability as the sheet's own card (stats with this character's numbers, or its quest) on hover. */
export const AbilityTooltip = ({
  abilityId,
  children,
  values,
}: {
  abilityId: string;
  children: React.ReactElement;
  /** Another character's numbers (the wizard's); null shows the formulas. Default: the open character. */
  values?: FormulaValues | null;
}) => (
  <Tooltip
    size="lg"
    maxHeight={520}
    content={
      <AbilityCard
        abilityIndex={-1}
        ability={resolveAbility({ abilityId, bought: false })}
        variant="battle"
        readOnly
        values={values}
      />
    }
  >
    {children}
  </Tooltip>
);

/** An ability's name in a list, underlined because it opens the ability's card. */
export const AbilityName = ({
  abilityId,
  values,
  children,
}: {
  abilityId: string;
  values?: FormulaValues | null;
  children: React.ReactNode;
}) => (
  <AbilityTooltip abilityId={abilityId} values={values}>
    <span className={s.ability}>{children}</span>
  </AbilityTooltip>
);

/** Effects of a path option or talent as a marker list; nothing when it has no grant data. */
export const OptionEffects = ({
  entryId,
  picks,
  alternative,
  values,
}: {
  entryId: string;
  values?: FormulaValues | null;
  alternative?: boolean;
  picks?: Readonly<Record<string, string>>;
}) => {
  const summaries = alternative
    ? talentAlternativeSummaries(entryId, picks)
    : grantSummaries(entryId, picks);
  if (summaries.length === 0) return null;
  return (
    <MarkerList size="sm">
      {summaries.map((summary, index) =>
        summary.abilityId ? (
          <AbilityName
            key={index}
            abilityId={summary.abilityId}
            values={values}
          >
            {summary.label}
          </AbilityName>
        ) : (
          <span key={index} className={s.effect}>
            {summary.label}
          </span>
        ),
      )}
    </MarkerList>
  );
};
