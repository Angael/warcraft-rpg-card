/**
 * Why: the class tab's small pieces for a handbook path option or talent: its effect chips (from
 * HANDBOOK_GRANTS, see ./grantSummary.ts), an ability name with its sheet card on hover (the same
 * AbilityCard the abilities tab shows, never a second hand-made card), and the starting-bonus stat
 * label.
 * Use in: the class tab (path level cards, talent cards, pick dialog, starting bonuses).
 * Keep out: picking state and rules.
 */
import { AbilityCard } from "@/components/abilities/AbilityCard";
import { resolveAbility } from "@/domain/abilities/handbookAbilities";
import { CHARACTERISTIC_NAMES, type Characteristic } from "@/types/enums";
import { Chip, ChipGroup, Text, Tooltip } from "@/ui";
import { grantSummaries, talentAlternativeSummaries } from "./grantSummary";

export const statLabel = (stat: string, bonus: number): string => {
  const sign = bonus >= 0 ? "+" : "";
  const displayName = CHARACTERISTIC_NAMES[stat as Characteristic] ?? stat;
  return `${stat} (${displayName}) ${sign}${bonus}`;
};

/** An ability as the sheet's own card (stats with this character's numbers, or its quest) on hover. */
export const AbilityTooltip = ({
  abilityId,
  children,
}: {
  abilityId: string;
  children: React.ReactElement;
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
      />
    }
  >
    {children}
  </Tooltip>
);

/** A starting ability (race, origin, class) as a dotted name with its text on hover. */
export const AbilityHoverCard = ({
  ability,
}: {
  ability: { id: string; name: string };
}) => (
  <AbilityTooltip abilityId={ability.id}>
    <Text
      size="xs"
      color="muted"
      style={{
        textDecoration: "underline",
        marginRight: "auto",
        cursor: "help",
        textDecorationStyle: "dotted",
      }}
    >
      • Zdolność: {ability.name}
    </Text>
  </AbilityTooltip>
);

/** Effect chips of a path option or talent; nothing when it has no grant data. */
export const OptionEffects = ({
  entryId,
  picks,
  alternative,
}: {
  entryId: string;
  alternative?: boolean;
  picks?: Readonly<Record<string, string>>;
}) => {
  const summaries = alternative
    ? talentAlternativeSummaries(entryId, picks)
    : grantSummaries(entryId, picks);
  if (summaries.length === 0) return null;
  return (
    <ChipGroup>
      {summaries.map((summary, index) =>
        summary.abilityId ? (
          <AbilityTooltip key={index} abilityId={summary.abilityId}>
            <Chip size="sm" tone="info" tabIndex={0} style={{ cursor: "help" }}>
              {summary.label}
            </Chip>
          </AbilityTooltip>
        ) : (
          <Chip
            key={index}
            size="sm"
            style={{ whiteSpace: "normal", overflowWrap: "anywhere" }}
          >
            {summary.label}
          </Chip>
        ),
      )}
    </ChipGroup>
  );
};
