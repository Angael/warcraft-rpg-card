/**
 * Why: the class tab's small pieces for a handbook path option or talent: its effect chips (from
 * grants.json, see ./grantSummary.ts), an ability name with its card text on hover, and the
 * starting-bonus stat label.
 * Use in: the class tab (path level cards, talent cards, pick dialog, starting bonuses).
 * Keep out: picking state and rules.
 */
import { renderDamageTags } from "@/components/abilities/DamageTagText";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { mapV1Id } from "@/domain/engine/idMap/idMap";
import { CHARACTERISTIC_NAMES, type Characteristic } from "@/types/enums";
import { Badge, Chip, ChipGroup, Text, Tooltip } from "@/ui";
import { grantSummaries } from "./grantSummary";

export const statLabel = (stat: string, bonus: number): string => {
  const sign = bonus >= 0 ? "+" : "";
  const displayName = CHARACTERISTIC_NAMES[stat as Characteristic] ?? stat;
  return `${stat} (${displayName}) ${sign}${bonus}`;
};

/** "Pasywna"/"Aktywna" badge of a handbook entry. */
export const ActivationBadge = ({ entryId }: { entryId: string }) => {
  const ability = handbookAbility(entryId);
  if (!ability?.activation) return null;
  return (
    <Badge
      size="xs"
      variant="light"
      tone={ability.isPassive ? "info" : "success"}
    >
      {ability.isPassive ? "Pasywna" : "Aktywna"}
    </Badge>
  );
};

/** An ability's card text in a tooltip around `children`. */
const AbilityTooltip = ({
  abilityId,
  name,
  children,
}: {
  abilityId: string;
  name: string;
  children: React.ReactElement;
}) => {
  const ability = handbookAbility(abilityId);
  return (
    <Tooltip
      size="md"
      kicker="Zdolność"
      title={ability?.name ?? name}
      aside={ability ? <ActivationBadge entryId={abilityId} /> : undefined}
      label={
        ability?.description
          ? renderDamageTags(ability.description)
          : "Brak opisu."
      }
    >
      {children}
    </Tooltip>
  );
};

/** A starting ability (race, origin, class) as a dotted name with its text on hover. */
export const AbilityHoverCard = ({
  ability,
}: {
  ability: { id: string; name: string; isPassive: boolean };
}) => (
  // Race books still name generated v1 ids; the text comes from the handbook.
  <AbilityTooltip
    abilityId={mapV1Id("abilities", ability.id) ?? ability.id}
    name={ability.name}
  >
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
}: {
  entryId: string;
  picks?: Readonly<Record<string, string>>;
}) => {
  const summaries = grantSummaries(entryId, picks);
  if (summaries.length === 0) return null;
  return (
    <ChipGroup>
      {summaries.map((summary, index) =>
        summary.abilityId ? (
          <AbilityTooltip
            key={index}
            abilityId={summary.abilityId}
            name={summary.label}
          >
            <Chip size="sm" tone="info" tabIndex={0} style={{ cursor: "help" }}>
              {summary.label}
            </Chip>
          </AbilityTooltip>
        ) : (
          <Chip key={index} size="sm">
            {summary.label}
          </Chip>
        ),
      )}
    </ChipGroup>
  );
};
