import type {
  RaceAbilityBook,
  RaceAbilityBookEntry,
} from "@/data/abilities/races/types";
import type {
  ClassStarterAbilities,
  ClassStartingData,
  SkillGrant,
} from "@/data/starting/classStartingData";
import type { RaceEntry } from "@/data/starting/raceStartingData";
import { statLabel } from "@/domain/character/creation";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import type { Characteristic } from "@/types/enums";
import { CHARACTERISTICS } from "@/types/enums";
import { Badge, Card, Group, Stack, Text } from "@/ui";
import { TextInput } from "@mantine/core";
import { memo } from "react";

function BonusPreview({
  stats,
  skills,
  abilities,
  label,
}: {
  stats: Partial<Record<string, number>>;
  skills: SkillGrant[];
  abilities: { name: string; isPassive: boolean }[];
  label: string;
}) {
  const hasContent =
    Object.keys(stats).length > 0 || skills.length > 0 || abilities.length > 0;
  if (!hasContent) return null;

  return (
    <Card surface="inset" padding="sm">
      <Text size="sm" weight="semibold" style={{ marginBottom: 4 }}>
        {label}
      </Text>
      {Object.keys(stats).length > 0 ? (
        <Group style={{ marginBottom: 4 }} gap={6}>
          {Object.entries(stats).map(([stat, bonus]) => {
            const val = bonus ?? 0;
            return (
              <Badge
                key={stat}
                tone={val > 0 ? "info" : "danger"}
                variant="light"
                size="sm"
              >
                {statLabel(stat, val)}
              </Badge>
            );
          })}
        </Group>
      ) : null}
      {skills.length > 0 ? (
        <Group style={{ marginBottom: 4 }} gap={6}>
          {skills.map((sg) => (
            <Badge
              key={`${sg.skillKey}:${sg.rank}`}
              tone="success"
              variant="light"
              size="sm"
            >
              {getSkillNameByKey(sg.skillKey)} ({sg.rank})
            </Badge>
          ))}
        </Group>
      ) : null}
      {abilities.length > 0 ? (
        <Group gap={6}>
          {abilities.map((a) => (
            <Badge key={a.name} tone="magic" variant="light" size="sm">
              {a.name} ({a.isPassive ? "pasywna" : "aktywna"})
            </Badge>
          ))}
        </Group>
      ) : null}
    </Card>
  );
}

interface WizardSummaryStepProps {
  characterName: string;
  setCharacterName: (value: string) => void;
  selectedRaceName: string;
  selectedOrigin: string;
  selectedOriginName: string;
  selectedClassName: string;
  selectedPath: string;
  selectedPathName: string;
  baseCharacteristics: Record<Characteristic, number | null>;
  raceData: RaceEntry | null;
  raceAbilityBook: RaceAbilityBook | null;
  originData: {
    stats: Partial<Record<string, number>>;
    skills: SkillGrant[];
  } | null;
  originAbilities: readonly RaceAbilityBookEntry[];
  classStartingData: ClassStartingData | null;
  classStarterAbilities: ClassStarterAbilities;
  chosenStat: string;
  chosenAbilityId: string;
  advancedChoiceIdx: number;
}

export const WizardSummaryStep = memo(function WizardSummaryStep({
  characterName,
  setCharacterName,
  selectedRaceName,
  selectedOrigin,
  selectedOriginName,
  selectedClassName,
  selectedPath,
  selectedPathName,
  baseCharacteristics,
  raceData,
  raceAbilityBook,
  originData,
  originAbilities,
  classStartingData,
  classStarterAbilities,
  chosenStat,
  chosenAbilityId,
  advancedChoiceIdx,
}: WizardSummaryStepProps) {
  return (
    <Stack gap="md">
      <Text weight="bold" size="lg" align="center">
        Podsumowanie
      </Text>
      <TextInput
        label="Imię postaci"
        placeholder="Wprowadź imię postaci"
        value={characterName}
        onChange={(e) => setCharacterName(e.currentTarget.value)}
      />
      <Card surface="inset" padding="md">
        <Stack gap="xs">
          <Group>
            <Text size="sm" weight="semibold" style={{ width: 100 }}>
              Imię:
            </Text>
            <Text size="sm">{characterName.trim() || "Nowy Bohater"}</Text>
          </Group>
          <Group>
            <Text size="sm" weight="semibold" style={{ width: 100 }}>
              Rasa:
            </Text>
            <Text size="sm">{selectedRaceName || "—"}</Text>
          </Group>
          {selectedOrigin ? (
            <Group>
              <Text size="sm" weight="semibold" style={{ width: 100 }}>
                Pochodzenie:
              </Text>
              <Text size="sm">{selectedOriginName}</Text>
            </Group>
          ) : null}
          <Group>
            <Text size="sm" weight="semibold" style={{ width: 100 }}>
              Klasa:
            </Text>
            <Text size="sm">{selectedClassName || "—"}</Text>
          </Group>
          {selectedPath ? (
            <Group>
              <Text size="sm" weight="semibold" style={{ width: 100 }}>
                Ścieżka:
              </Text>
              <Text size="sm">{selectedPathName}</Text>
            </Group>
          ) : null}
          <Text size="sm" weight="semibold" style={{ marginTop: 6 }}>
            Bazowe Cechy:
          </Text>
          {CHARACTERISTICS.map((characteristic) => (
            <Group key={`summary-${characteristic}`}>
              <Text size="sm" weight="semibold" style={{ width: 100 }}>
                {characteristic}:
              </Text>
              <Text size="sm">
                {baseCharacteristics[characteristic] ?? "—"}
              </Text>
            </Group>
          ))}
        </Stack>
      </Card>

      {raceData ? (
        <BonusPreview
          label={`Bonusy rasowe (${selectedRaceName})`}
          stats={raceData.base.stats}
          skills={raceData.base.skills}
          abilities={
            raceAbilityBook?.baseAbilities.map((a) => ({
              name: a.name,
              isPassive: a.isPassive,
            })) ?? []
          }
        />
      ) : null}
      {originData ? (
        <BonusPreview
          label={`Bonusy z pochodzenia (${selectedOriginName})`}
          stats={originData.stats}
          skills={originData.skills}
          abilities={originAbilities.map((a) => ({
            name: a.name,
            isPassive: a.isPassive,
          }))}
        />
      ) : null}
      {classStartingData ? (
        <BonusPreview
          label={`Bonusy klasowe (${selectedClassName})`}
          stats={{
            ...classStartingData.stats,
            ...(chosenStat && classStartingData.choiceStats
              ? {
                  [chosenStat]:
                    (classStartingData.stats[chosenStat] ?? 0) +
                    classStartingData.choiceStats.bonus,
                }
              : {}),
          }}
          skills={[
            ...classStartingData.basicSkills,
            ...classStartingData.combatSkills,
            ...classStartingData.advancedSkills,
            ...(classStartingData.advancedSkillChoice
              ? (classStartingData.advancedSkillChoice.options[
                  advancedChoiceIdx
                ] ?? [])
              : []),
          ]}
          abilities={[
            ...classStarterAbilities.alwaysGranted.map((a) => ({
              name: a.name,
              isPassive: a.isPassive,
            })),
            ...(chosenAbilityId
              ? classStarterAbilities.choiceGroup
                  .filter((a) => a.id === chosenAbilityId)
                  .map((a) => ({
                    name: a.name,
                    isPassive: a.isPassive,
                  }))
              : []),
          ]}
        />
      ) : null}
    </Stack>
  );
});
