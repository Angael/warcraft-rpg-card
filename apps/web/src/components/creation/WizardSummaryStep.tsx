/**
 * Why: the wizard's last step: the name field and the character as derive() will build it (identity,
 * size, starting characteristics, skills and abilities), so the player sees exactly what the sheet
 * will hold before creating it.
 * Use in: the creation wizard.
 */
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { identityName } from "@/domain/character/creationOptions";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { classPathName } from "@/domain/engine/progression";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import { CHARACTERISTICS, CHARACTERISTIC_NAMES } from "@/types/enums";
import {
  Card,
  Chip,
  ChipGroup,
  SimpleGrid,
  Stack,
  Stat,
  Text,
  TextInput,
} from "@/ui";
import { memo, useMemo } from "react";

interface WizardSummaryStepProps {
  characterName: string;
  setCharacterName: (value: string) => void;
  /** The character creation would make now; null off the last step. */
  preview: Character | null;
  /** A cloud character already has this name: creating saves over it at once (#82). */
  nameTaken?: boolean;
}

export const WizardSummaryStep = memo(function WizardSummaryStep({
  characterName,
  setCharacterName,
  preview,
  nameTaken = false,
}: WizardSummaryStepProps) {
  const derived = useMemo(
    () => (preview ? deriveCharacter(preview) : null),
    [preview],
  );
  if (!preview || !derived) return null;
  const skills = Object.entries(derived.skills)
    .filter(([, skill]) => skill.rank > 0)
    .map(([key, skill]) => `${getSkillNameByKey(key)} (${skill.rank})`)
    .sort((a, b) => a.localeCompare(b, "pl"));
  const abilities = Object.values(derived.abilities)
    .map(
      (ability) =>
        ability.name ??
        handbookAbility(ability.handbookId)?.name ??
        ability.handbookId,
    )
    .sort((a, b) => a.localeCompare(b, "pl"));
  const identity = [
    { label: "Rasa", value: identityName(preview.raceId) },
    { label: "Pochodzenie", value: identityName(preview.originId) },
    { label: "Klasa", value: identityName(preview.classId) },
    { label: "Ścieżka", value: classPathName(preview.pathId) ?? "" },
    { label: "Rozmiar", value: preview.physicalAttributes.size },
  ].filter((row) => row.value);

  return (
    <Stack gap="md">
      <TextInput
        label="Imię postaci"
        placeholder="Nowy Bohater"
        value={characterName}
        onChange={(event) => setCharacterName(event.currentTarget.value)}
        description={
          nameTaken ? (
            <Text as="span" color="warning">
              Masz już w chmurze postać o tym imieniu. Utworzenie nowej ją
              nadpisze.
            </Text>
          ) : undefined
        }
      />
      <SimpleGrid minColWidth={140} spacing="xs">
        {identity.map((row) => (
          <Stat key={row.label} label={row.label} value={row.value} size="sm" />
        ))}
      </SimpleGrid>
      <Card surface="inset" padding="md">
        <Stack gap="sm">
          <Text size="sm" weight="semibold">
            Cechy startowe
          </Text>
          <SimpleGrid minColWidth={110} spacing="xs">
            {CHARACTERISTICS.map((stat) => {
              const { base, total } = derived.characteristics[stat];
              return (
                <Stat
                  key={stat}
                  layout="split"
                  size="sm"
                  label={stat}
                  hint={`${CHARACTERISTIC_NAMES[stat]}: bazowa ${base}, z bonusami ${total}`}
                  value={total}
                />
              );
            })}
          </SimpleGrid>
        </Stack>
      </Card>
      <Card surface="inset" padding="md">
        <Stack gap="sm">
          <Text size="sm" weight="semibold">
            Umiejętności
          </Text>
          <ChipGroup>
            {skills.map((label) => (
              <Chip key={label} size="sm" tone="success">
                {label}
              </Chip>
            ))}
          </ChipGroup>
          <Text size="sm" weight="semibold">
            Zdolności
          </Text>
          <ChipGroup>
            {abilities.map((name) => (
              <Chip key={name} size="sm" tone="magic">
                {name}
              </Chip>
            ))}
          </ChipGroup>
        </Stack>
      </Card>
    </Stack>
  );
});
