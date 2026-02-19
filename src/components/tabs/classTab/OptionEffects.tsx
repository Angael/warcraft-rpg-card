import { ABILITY_SCHOOLS_BY_ID } from "@/data/abilities/classes/schools";
import { getAbilityCatalogEntryById } from "@/lib/abilityCatalog";
import type { PathDecisionOption } from "@/types/classProgression";
import { CHARACTERISTIC_NAMES, type Characteristic } from "@/types/enums";
import { Badge, Group, HoverCard, Stack, Text } from "@mantine/core";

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

  for (const skill of grants.skills ?? []) {
    effects.push(`${skill.name} (${skill.rank})`);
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
  const catalogEntry = getAbilityCatalogEntryById(ability.id);
  const description = catalogEntry?.description ?? "";

  return (
    <HoverCard width={360} shadow="md">
      <HoverCard.Target>
        <Text
          size="xs"
          c="dimmed"
          td="underline"
          style={{ cursor: "help", textDecorationStyle: "dotted" }}
          mr="auto"
        >
          • Zdolność: {ability.name}
        </Text>
      </HoverCard.Target>
      <HoverCard.Dropdown>
        <Stack gap={4}>
          <Group gap={6}>
            <Text size="sm" fw={700}>
              {ability.name}
            </Text>
            <Badge
              size="xs"
              variant="light"
              color={ability.isPassive ? "blue" : "teal"}
            >
              {ability.isPassive ? "Pasywna" : "Aktywna"}
            </Badge>
          </Group>
          <Text size="xs" style={{ whiteSpace: "pre-wrap" }}>
            {description || "Brak opisu."}
          </Text>
        </Stack>
      </HoverCard.Dropdown>
    </HoverCard>
  );
};

export const OptionBadges = ({ option }: { option: PathDecisionOption }) => {
  const hasAbilityGrant = Boolean(
    option.grants?.abilities && option.grants.abilities.length > 0,
  );
  const isAppliedAutomatically = Boolean(
    option.grants?.statBonuses ||
      option.grants?.selectedCharacteristicBonuses?.length ||
      option.grants?.resourceMaxBonuses ||
      option.grants?.skills?.length ||
      option.grants?.abilities?.length,
  );

  return (
    <Group gap={6}>
      {hasAbilityGrant ? (
        <Badge size="xs" color="blue" variant="light">
          Zdolność
        </Badge>
      ) : null}
      {isAppliedAutomatically ? (
        <Badge size="xs" variant="filled" color="teal">
          Aplikowane automatycznie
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
      <Text size="xs" fw={600}>
        Efekty:
      </Text>
      {optionEffects.map((effect) => (
        <Text key={`${keyPrefix}-${effect}`} size="xs" c="dimmed">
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
