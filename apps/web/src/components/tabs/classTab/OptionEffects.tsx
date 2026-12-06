import { renderDamageTags } from "@/components/abilities/DamageTagText";
import { ABILITY_SCHOOLS_BY_ID } from "@/data/abilities/classes/schools";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { mapV1Id } from "@/domain/engine/idMap/idMap";
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import type { PathDecisionOption } from "@/types/classProgression";
import { CHARACTERISTIC_NAMES, type Characteristic } from "@/types/enums";
import { Badge, Group, Stack, Text, Tooltip } from "@/ui";

export const statLabel = (stat: string, bonus: number): string => {
  const sign = bonus >= 0 ? "+" : "";
  const displayName = CHARACTERISTIC_NAMES[stat as Characteristic] ?? stat;
  return `${stat} (${displayName}) ${sign}${bonus}`;
};

export const formatOptionEffects = (option: PathDecisionOption): string[] => {
  const effects: string[] = [];
  const grants = option.grants;
  if (!grants) return effects;

  if (grants.statBonuses) {
    for (const [stat, value] of Object.entries(grants.statBonuses)) {
      effects.push(statLabel(stat, value ?? 0));
    }
  }

  for (const selectable of grants.selectedCharacteristicBonuses ?? []) {
    const paramLabel =
      option.parameters?.find((p) => p.parameterId === selectable.parameterId)
        ?.label ?? selectable.parameterId;
    effects.push(`+${selectable.amount} do wybranej cechy (${paramLabel})`);
  }

  for (const skill of grants.skillRanks ?? []) {
    const skillName =
      getSkillReferenceByKey(skill.skillKey)?.name ?? skill.skillKey;
    effects.push(`${skillName} (${skill.rank})`);
  }

  for (const schoolId of grants.abilitySchoolUnlocks ?? []) {
    const schoolName = ABILITY_SCHOOLS_BY_ID[schoolId]?.name ?? schoolId;
    effects.push(`Odblokowanie szkoły zdolności: ${schoolName}`);
  }

  if (grants.resourceMaxBonuses) {
    for (const [resource, value] of Object.entries(grants.resourceMaxBonuses)) {
      effects.push(
        `Maks. ${resource}: ${(value ?? 0) >= 0 ? "+" : ""}${value}`,
      );
    }
  }

  return effects;
};

export const AbilityHoverCard = ({
  ability,
}: {
  ability: { id: string; name: string; isPassive: boolean };
}) => {
  // Path data still names v1 ids (until PR B); the text comes from the handbook.
  const catalogEntry = handbookAbility(
    mapV1Id("abilities", ability.id) ?? ability.id,
  );
  const description = catalogEntry?.description ?? "";

  return (
    <Tooltip
      size="md"
      kicker="Zdolność"
      title={ability.name}
      aside={
        <Badge
          size="xs"
          variant="light"
          tone={ability.isPassive ? "info" : "success"}
        >
          {ability.isPassive ? "Pasywna" : "Aktywna"}
        </Badge>
      }
      label={description ? renderDamageTags(description) : "Brak opisu."}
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
    </Tooltip>
  );
};

export const OptionBadges = ({ option }: { option: PathDecisionOption }) => {
  const hasAbilityGrant = Boolean(
    option.grants?.abilities && option.grants.abilities.length > 0,
  );

  return (
    <Group gap={6}>
      {hasAbilityGrant ? (
        <Badge size="xs" tone="info" variant="light">
          Zdolność
        </Badge>
      ) : null}
    </Group>
  );
};

export const EffectsList = ({
  option,
  keyPrefix,
}: {
  option: PathDecisionOption;
  keyPrefix: string;
}) => {
  const optionEffects = formatOptionEffects(option);
  const abilityGrants = option.grants?.abilities ?? [];

  if (optionEffects.length === 0 && abilityGrants.length === 0) return null;

  return (
    <Stack gap={2}>
      <Text size="xs" weight="semibold">
        Efekty:
      </Text>
      {optionEffects.map((effect) => (
        <Text key={`${keyPrefix}-${effect}`} size="xs" color="muted">
          • {effect}
        </Text>
      ))}
      {abilityGrants.map((abilityGrant) => (
        <AbilityHoverCard
          key={`${keyPrefix}-ability-${abilityGrant.id}`}
          ability={abilityGrant}
        />
      ))}
    </Stack>
  );
};
