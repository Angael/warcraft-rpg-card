/**
 * Why: the class tab's small pieces for a handbook path option or talent: its effect chips (from
 * HANDBOOK_GRANTS, see ./grantSummary.ts), an ability name with its wiki preview on hover (the same
 * EntryPreview the wiki's link hovers show, never a second hand-made card), and the starting-bonus
 * stat label.
 * Use in: the class tab (path level cards, talent cards, pick dialog, starting bonuses).
 * Keep out: picking state and rules.
 */
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { CHARACTERISTIC_NAMES, type Characteristic } from "@/types/enums";
import { Badge, Chip, ChipGroup, Text, Tooltip } from "@/ui";
import { EntryPreview } from "@/wiki/components/Entry";
import { getEntry } from "@/wiki/lib/wikiIndex";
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

/** An ability's wiki preview (same card as a wiki link hover) in a tooltip around `children`. */
const AbilityTooltip = ({
  abilityId,
  name,
  children,
}: {
  abilityId: string;
  name: string;
  children: React.ReactElement;
}) => {
  const entry = getEntry(abilityId);
  return entry ? (
    <Tooltip size="lg" maxHeight={520} content={<EntryPreview entry={entry} />}>
      {children}
    </Tooltip>
  ) : (
    <Tooltip size="md" kicker="Zdolność" title={name} label="Brak opisu.">
      {children}
    </Tooltip>
  );
};

/** A starting ability (race, origin, class) as a dotted name with its text on hover. */
export const AbilityHoverCard = ({
  ability,
}: {
  ability: { id: string; name: string };
}) => (
  <AbilityTooltip abilityId={ability.id} name={ability.name}>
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
