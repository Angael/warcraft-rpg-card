import { TalentsTable } from "@/components/TalentsTable";
import { UiTile } from "@/components/UiTile";
import { ABILITY_SCHOOLS_BY_ID } from "@/data/abilities/classes/schools";
import {
  getRaceAbilityBook,
  getRaceOriginsById,
} from "@/data/abilities/races/raceAbilityBook";
import { getClassPathNameById } from "@/data/classPaths";
import { CLASS_NAME } from "@/data/classes";
import { RACE_NAME } from "@/data/races";
import {
  type SkillGrant,
  getClassStarterAbilities,
  getClassStartingData,
} from "@/data/starting/classStartingData";
import {
  getOriginStartingData,
  getRaceStartingData,
} from "@/data/starting/raceStartingData";
import { getAbilityCatalogEntryById } from "@/lib/abilityCatalog";
import {
  applyPathDecisionSelection,
  buildPathDecisionId,
  getClassPathDefinition,
  getMissingPathDecisionsUpToLevel,
  replacePathDecisionRecord,
  rollbackPathDecisionRecord,
} from "@/lib/classPathDecisions";
import { useCharacterStore } from "@/store/characterStore";
import type {
  PathDecisionOption,
  PathDecisionRecord,
  PendingPathDecision,
} from "@/types/classProgression";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type Characteristic,
} from "@/types/enums";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Grid,
  Group,
  HoverCard,
  Modal,
  Radio,
  Select,
  Stack,
  Text,
} from "@mantine/core";
import { useMemo, useState } from "react";

const normalize = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");

interface ModalState {
  decision: PendingPathDecision;
  existingRecord: PathDecisionRecord | null;
}

interface AbilityPreview {
  name: string;
  isPassive: boolean;
}

const statLabel = (stat: string, bonus: number): string => {
  const sign = bonus >= 0 ? "+" : "";
  const displayName = CHARACTERISTIC_NAMES[stat as Characteristic] ?? stat;
  return `${stat} (${displayName}) ${sign}${bonus}`;
};

const buildSkillGroupKey = (skills: SkillGrant[]): string =>
  skills.map((entry) => `${entry.name} (${entry.rank})`).join(", ");

const formatOptionEffects = (option: PathDecisionOption): string[] => {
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

const BonusSection = ({
  label,
  stats,
  skills,
  abilities,
}: {
  label: string;
  stats: Partial<Record<string, number>>;
  skills: SkillGrant[];
  abilities: AbilityPreview[];
}) => {
  const hasContent =
    Object.keys(stats).length > 0 || skills.length > 0 || abilities.length > 0;
  if (!hasContent) return null;

  return (
    <Card withBorder p="sm">
      <Stack gap={6}>
        <Text size="sm" fw={600}>
          {label}
        </Text>
        {Object.keys(stats).length > 0 ? (
          <Group gap={6}>
            {Object.entries(stats).map(([stat, amount]) => (
              <Badge
                key={`${label}-stat-${stat}`}
                color={(amount ?? 0) >= 0 ? "blue" : "red"}
                variant="light"
                size="sm"
              >
                {statLabel(stat, amount ?? 0)}
              </Badge>
            ))}
          </Group>
        ) : null}
        {skills.length > 0 ? (
          <Group gap={6}>
            {skills.map((skill) => (
              <Badge
                key={`${label}-skill-${skill.name}-${skill.rank}`}
                color="teal"
                variant="light"
                size="sm"
              >
                {skill.name} ({skill.rank})
              </Badge>
            ))}
          </Group>
        ) : null}
        {abilities.length > 0 ? (
          <Group gap={6}>
            {abilities.map((ability) => (
              <Badge
                key={`${label}-ability-${ability.name}`}
                color="grape"
                variant="light"
                size="sm"
              >
                {ability.name} ({ability.isPassive ? "pasywna" : "aktywna"})
              </Badge>
            ))}
          </Group>
        ) : null}
      </Stack>
    </Card>
  );
};

const AbilityHoverCard = ({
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

export function ClassTab() {
  const character = useCharacterStore((state) => state.character);
  const replaceCharacter = useCharacterStore((state) => state.replaceCharacter);
  const classChoices = character.classCreationChoices;
  const pathDecisionHistory = character.pathDecisionHistory;
  const characterClass =
    CLASS_NAME[character.classId as keyof typeof CLASS_NAME] ?? "";
  const characterPath = getClassPathNameById(character.pathId) ?? "";
  const characterRace =
    RACE_NAME[character.raceId as keyof typeof RACE_NAME] ?? "";
  const characterOrigin =
    getRaceOriginsById(character.raceId).find(
      (origin) => origin.id === character.originId,
    )?.name ?? "";
  const classPathTitle = [characterClass.trim(), characterPath.trim()]
    .filter(Boolean)
    .join(" - ");

  const pathDefinition = useMemo(
    () => getClassPathDefinition(character.classId, character.pathId),
    [character.classId, character.pathId],
  );

  const availableDecisionDefs = useMemo(() => {
    if (!pathDefinition) return [];
    return pathDefinition.decisions
      .filter((decision) => decision.level <= character.experience.level)
      .sort((a, b) => a.level - b.level);
  }, [pathDefinition, character.experience.level]);

  const historyByDecisionId = useMemo(() => {
    const map = new Map<string, PathDecisionRecord>();
    for (const record of pathDecisionHistory) {
      map.set(record.decisionId, record);
    }
    return map;
  }, [pathDecisionHistory]);

  const raceData = useMemo(
    () => getRaceStartingData(character.raceId),
    [character.raceId],
  );
  const originData = useMemo(
    () =>
      character.raceId && character.originId
        ? getOriginStartingData(character.raceId, character.originId)
        : null,
    [character.raceId, character.originId],
  );
  const raceAbilityBook = useMemo(
    () => getRaceAbilityBook(character.raceId),
    [character.raceId],
  );
  const originAbilities = useMemo(() => {
    if (!raceAbilityBook || !character.originId) {
      return [] as AbilityPreview[];
    }
    const match = raceAbilityBook.origins.find(
      (origin) =>
        origin.originId === character.originId ||
        normalize(origin.originName) === normalize(characterOrigin),
    );
    return (match?.abilities ?? []).map((entry) => ({
      name: entry.name,
      isPassive: entry.isPassive,
    }));
  }, [raceAbilityBook, character.originId, characterOrigin]);
  const classStartingData = useMemo(
    () => getClassStartingData(character.classId),
    [character.classId],
  );
  const classStarterAbilities = useMemo(
    () => getClassStarterAbilities(character.classId),
    [character.classId],
  );

  const classSummaryStats = useMemo(() => {
    if (!classStartingData) return {} as Partial<Record<string, number>>;
    const stats = { ...classStartingData.stats };
    if (
      classChoices.chosenStat &&
      classStartingData.choiceStats?.options.includes(classChoices.chosenStat)
    ) {
      stats[classChoices.chosenStat] =
        (stats[classChoices.chosenStat] ?? 0) +
        classStartingData.choiceStats.bonus;
    }
    return stats;
  }, [classStartingData, classChoices.chosenStat]);

  const classSummarySkills = useMemo(() => {
    if (!classStartingData) return [] as SkillGrant[];
    const skills = [
      ...classStartingData.basicSkills,
      ...classStartingData.combatSkills,
      ...classStartingData.advancedSkills,
    ];
    if (
      classStartingData.advancedSkillChoice &&
      classChoices.advancedSkillPackage
    ) {
      const selectedGroup = classStartingData.advancedSkillChoice.options.find(
        (group) =>
          buildSkillGroupKey(group) === classChoices.advancedSkillPackage,
      );
      if (selectedGroup) {
        skills.push(...selectedGroup);
      }
    }
    return skills;
  }, [classStartingData, classChoices.advancedSkillPackage]);

  const classSummaryAbilities = useMemo(() => {
    if (!classStarterAbilities) return [] as AbilityPreview[];
    const selectedAbility = classStarterAbilities.choiceGroup.find(
      (ability) => ability.name === classChoices.chosenAbility,
    );
    return [
      ...classStarterAbilities.alwaysGranted.map((ability) => ({
        name: ability.name,
        isPassive: ability.isPassive,
      })),
      ...(selectedAbility
        ? [{ name: selectedAbility.name, isPassive: selectedAbility.isPassive }]
        : []),
    ];
  }, [classStarterAbilities, classChoices.chosenAbility]);

  const [modalState, setModalState] = useState<ModalState | null>(null);
  const [selectedOptionIds, setSelectedOptionIds] = useState<string[]>([]);
  const [selectedParametersByOption, setSelectedParametersByOption] = useState<
    Record<string, Record<string, string>>
  >({});

  const openDecisionModal = (
    decision: PendingPathDecision,
    existingRecord: PathDecisionRecord | null,
  ) => {
    setModalState({ decision, existingRecord });

    if (existingRecord) {
      setSelectedOptionIds(existingRecord.selectedOptionIds);
      const params: Record<string, Record<string, string>> = {};
      for (const option of existingRecord.selectedOptions) {
        params[option.optionId] = option.selectedParameters ?? {};
      }
      setSelectedParametersByOption(params);
      return;
    }

    setSelectedOptionIds([]);
    setSelectedParametersByOption({});
  };

  const closeModal = () => {
    setModalState(null);
    setSelectedOptionIds([]);
    setSelectedParametersByOption({});
  };

  const updateSelectedParameter = (
    optionId: string,
    parameterId: string,
    value: string | null,
  ) => {
    setSelectedParametersByOption((prev) => ({
      ...prev,
      [optionId]: {
        ...(prev[optionId] ?? {}),
        [parameterId]: value ?? "",
      },
    }));
  };

  const activeDecision = modalState?.decision ?? null;

  const selectedOptions = useMemo(() => {
    if (!activeDecision) return [] as PathDecisionOption[];
    return activeDecision.options.filter((option) =>
      selectedOptionIds.includes(option.optionId),
    );
  }, [activeDecision, selectedOptionIds]);

  const areParametersValid = selectedOptions.every((option) => {
    if (!option.parameters || option.parameters.length === 0) return true;
    const selected = selectedParametersByOption[option.optionId] ?? {};
    return option.parameters.every((parameter) => {
      const value = selected[parameter.parameterId];
      if (parameter.kind === "characteristic") {
        return CHARACTERISTICS.includes(
          value as (typeof CHARACTERISTICS)[number],
        );
      }
      return Boolean(value);
    });
  });

  const canSubmitDecision =
    activeDecision !== null &&
    selectedOptionIds.length === activeDecision.chooseCount &&
    areParametersValid;

  const submitDecision = () => {
    if (!modalState || !canSubmitDecision) return;

    const { decision, existingRecord } = modalState;
    const nextCharacter = existingRecord
      ? replacePathDecisionRecord(
          character,
          decision,
          existingRecord,
          selectedOptionIds,
          selectedParametersByOption,
        )
      : applyPathDecisionSelection(
          character,
          decision,
          selectedOptionIds,
          selectedParametersByOption,
        );

    replaceCharacter({
      ...nextCharacter,
      pendingPathDecisions: getMissingPathDecisionsUpToLevel(nextCharacter),
    });
    closeModal();
  };

  const deleteDecision = (record: PathDecisionRecord) => {
    const rolledBack = rollbackPathDecisionRecord(character, record);
    replaceCharacter({
      ...rolledBack,
      pendingPathDecisions: getMissingPathDecisionsUpToLevel(rolledBack),
    });
  };

  const renderOptionBadges = (option: PathDecisionOption) => {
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

  const toPendingDecision = (level: number): PendingPathDecision | null => {
    if (!pathDefinition) return null;
    const decisionDef = availableDecisionDefs.find(
      (decision) => decision.level === level,
    );
    if (!decisionDef) return null;

    return {
      decisionId: buildPathDecisionId(pathDefinition.pathId, decisionDef.level),
      pathId: pathDefinition.pathId,
      classId: character.classId,
      className: characterClass,
      pathName: characterPath,
      level: decisionDef.level,
      prompt: decisionDef.prompt,
      chooseCount: decisionDef.chooseCount,
      options: decisionDef.options,
    };
  };

  return (
    <Stack gap="lg">
      <UiTile title={classPathTitle || "Klasa - Ścieżka"} collapsible={false}>
        <Stack gap="md">
          <Card withBorder p="md">
            <Stack gap="sm">
              <Text fw={700}>Statystyki startowe</Text>
              <Grid gutter="sm">
                <Grid.Col span={{ base: 12, md: 4 }}>
                  {raceData ? (
                    <BonusSection
                      label={`Bonusy rasowe (${characterRace})`}
                      stats={raceData.base.stats}
                      skills={raceData.base.skills}
                      abilities={(raceAbilityBook?.baseAbilities ?? []).map(
                        (entry) => ({
                          name: entry.name,
                          isPassive: entry.isPassive,
                        }),
                      )}
                    />
                  ) : null}
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 4 }}>
                  {originData ? (
                    <BonusSection
                      label={`Bonusy z pochodzenia (${characterOrigin})`}
                      stats={originData.stats}
                      skills={originData.skills}
                      abilities={originAbilities}
                    />
                  ) : null}
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 4 }}>
                  {classStartingData ? (
                    <BonusSection
                      label={`Bonusy klasowe (${characterClass})`}
                      stats={classSummaryStats}
                      skills={classSummarySkills}
                      abilities={classSummaryAbilities}
                    />
                  ) : null}
                </Grid.Col>
              </Grid>
              <Text size="sm">
                Darmowe PU podstawowe: {classChoices.freePUBasic}
              </Text>
            </Stack>
          </Card>

          <Card withBorder p="md">
            <Stack gap="sm">
              <Group justify="space-between" align="center">
                <Text fw={700}>Decyzje ścieżki</Text>
                {character.pendingPathDecisions.length > 0 ? (
                  <Badge color="yellow" variant="light">
                    Nierozstrzygnięte: {character.pendingPathDecisions.length}
                  </Badge>
                ) : (
                  <Badge color="teal" variant="light">
                    Wszystkie decyzje uzupełnione
                  </Badge>
                )}
              </Group>

              {!pathDefinition ? (
                <Text size="sm" c="dimmed">
                  Brak definicji ścieżki dla tej klasy.
                </Text>
              ) : availableDecisionDefs.length === 0 ? (
                <Text size="sm" c="dimmed">
                  Na obecnym poziomie nie ma jeszcze decyzji ścieżki.
                </Text>
              ) : (
                availableDecisionDefs.map((decision) => {
                  const decisionId = buildPathDecisionId(
                    pathDefinition.pathId,
                    decision.level,
                  );
                  const record = historyByDecisionId.get(decisionId) ?? null;
                  const pending = toPendingDecision(decision.level);

                  return (
                    <Card key={decisionId} withBorder p="sm">
                      <Stack gap="sm">
                        <Group justify="space-between" align="center">
                          <Group gap={8}>
                            <Badge variant="light">
                              Poziom {decision.level}
                            </Badge>
                            <Badge variant="outline">{characterPath}</Badge>
                          </Group>
                          {record ? (
                            <Group gap="xs">
                              <Button
                                size="compact-xs"
                                variant="default"
                                onClick={() => {
                                  if (!pending) return;
                                  openDecisionModal(pending, record);
                                }}
                              >
                                Zmień
                              </Button>
                              <Button
                                size="compact-xs"
                                color="red"
                                variant="light"
                                onClick={() => deleteDecision(record)}
                              >
                                Usuń
                              </Button>
                            </Group>
                          ) : null}
                        </Group>

                        <Text size="sm">{decision.prompt}</Text>

                        {!record ? (
                          <Group justify="center" py="sm">
                            <Button
                              onClick={() => {
                                if (!pending) return;
                                openDecisionModal(pending, null);
                              }}
                            >
                              Podejmij decyzję
                            </Button>
                          </Group>
                        ) : (
                          <Stack gap={6}>
                            {record.selectedOptions.map((option) => {
                              const sourceOption = decision.options.find(
                                (candidate) =>
                                  candidate.optionId === option.optionId,
                              );
                              const optionEffects = sourceOption
                                ? formatOptionEffects(sourceOption)
                                : [];
                              const hasAbilityGrant = Boolean(
                                sourceOption?.grants?.abilities &&
                                  sourceOption.grants.abilities.length > 0,
                              );
                              const isAppliedAutomatically = Boolean(
                                sourceOption?.grants?.statBonuses ||
                                  sourceOption?.grants
                                    ?.selectedCharacteristicBonuses?.length ||
                                  sourceOption?.grants?.resourceMaxBonuses ||
                                  sourceOption?.grants?.skills?.length ||
                                  sourceOption?.grants?.abilities?.length,
                              );

                              return (
                                <Card
                                  key={`${record.decisionId}-${option.optionId}`}
                                  withBorder
                                  p="xs"
                                >
                                  <Stack gap={4}>
                                    <Group
                                      justify="space-between"
                                      align="center"
                                    >
                                      <Text size="sm" fw={600}>
                                        {option.title}
                                      </Text>
                                      <Group gap={6}>
                                        {hasAbilityGrant ? (
                                          <Badge
                                            size="xs"
                                            color="blue"
                                            variant="light"
                                          >
                                            Zdolność
                                          </Badge>
                                        ) : null}
                                        {isAppliedAutomatically ? (
                                          <Badge
                                            size="xs"
                                            variant="filled"
                                            color="teal"
                                          >
                                            Aplikowane automatycznie
                                          </Badge>
                                        ) : null}
                                      </Group>
                                    </Group>
                                    {optionEffects.length > 0 ||
                                    (sourceOption?.grants?.abilities?.length ??
                                      0) > 0 ? (
                                      <Stack gap={2}>
                                        <Text size="xs" fw={600}>
                                          Efekty:
                                        </Text>
                                        {optionEffects.map((effect) => (
                                          <Text
                                            key={`${record.decisionId}-${option.optionId}-${effect}`}
                                            size="xs"
                                            c="dimmed"
                                          >
                                            • {effect}
                                          </Text>
                                        ))}
                                        {(
                                          sourceOption?.grants?.abilities ?? []
                                        ).map((abilityGrant) => (
                                          <AbilityHoverCard
                                            key={`${record.decisionId}-${option.optionId}-ability-${abilityGrant.id}`}
                                            ability={abilityGrant}
                                          />
                                        ))}
                                      </Stack>
                                    ) : null}
                                    {Object.entries(option.selectedParameters)
                                      .length > 0 ? (
                                      <Group gap={6}>
                                        {Object.entries(
                                          option.selectedParameters,
                                        ).map(([parameterId, selected]) => (
                                          <Badge
                                            key={`${record.decisionId}-${option.optionId}-${parameterId}`}
                                            size="xs"
                                            variant="outline"
                                          >
                                            {sourceOption?.parameters?.find(
                                              (parameter) =>
                                                parameter.parameterId ===
                                                parameterId,
                                            )?.label ?? parameterId}
                                            : {selected}
                                          </Badge>
                                        ))}
                                      </Group>
                                    ) : null}
                                  </Stack>
                                </Card>
                              );
                            })}
                          </Stack>
                        )}
                      </Stack>
                    </Card>
                  );
                })
              )}
            </Stack>
          </Card>
        </Stack>
      </UiTile>

      <UiTile title="Talenty" collapsible={false}>
        <TalentsTable />
      </UiTile>

      <Modal
        opened={Boolean(modalState)}
        onClose={closeModal}
        title="Decyzja ścieżki"
        centered
        size="lg"
      >
        {activeDecision ? (
          <Stack gap="md">
            <Group gap={8}>
              <Badge variant="light">Poziom {activeDecision.level}</Badge>
              <Badge variant="outline">{activeDecision.pathName}</Badge>
            </Group>
            <Text size="sm" fw={600}>
              {activeDecision.prompt}
            </Text>

            {activeDecision.chooseCount === 1 ? (
              <Radio.Group
                value={selectedOptionIds[0] ?? ""}
                onChange={(value) => setSelectedOptionIds(value ? [value] : [])}
              >
                <Stack gap={8}>
                  {activeDecision.options.map((option) =>
                    (() => {
                      const optionEffects = formatOptionEffects(option);
                      return (
                        <Radio
                          key={option.optionId}
                          value={option.optionId}
                          label={
                            <Stack gap={4}>
                              <Group justify="space-between" align="center">
                                <Text size="sm" fw={600}>
                                  {option.title}
                                </Text>
                                {renderOptionBadges(option)}
                              </Group>
                              {optionEffects.length > 0 ||
                              (option.grants?.abilities?.length ?? 0) > 0 ? (
                                <Stack gap={2}>
                                  <Text size="xs" fw={600}>
                                    Efekty:
                                  </Text>
                                  {optionEffects.map((effect) => (
                                    <Text
                                      key={`${option.optionId}-${effect}`}
                                      size="xs"
                                      c="dimmed"
                                    >
                                      • {effect}
                                    </Text>
                                  ))}
                                  {(option.grants?.abilities ?? []).map(
                                    (abilityGrant) => (
                                      <AbilityHoverCard
                                        key={`${option.optionId}-ability-${abilityGrant.id}`}
                                        ability={abilityGrant}
                                      />
                                    ),
                                  )}
                                </Stack>
                              ) : null}
                            </Stack>
                          }
                        />
                      );
                    })(),
                  )}
                </Stack>
              </Radio.Group>
            ) : (
              <Checkbox.Group
                value={selectedOptionIds}
                onChange={(values) =>
                  setSelectedOptionIds(
                    values.slice(0, activeDecision.chooseCount),
                  )
                }
              >
                <Stack gap={8}>
                  {activeDecision.options.map((option) =>
                    (() => {
                      const optionEffects = formatOptionEffects(option);
                      return (
                        <Checkbox
                          key={option.optionId}
                          value={option.optionId}
                          label={
                            <Stack gap={4}>
                              <Group justify="space-between" align="center">
                                <Text size="sm" fw={600}>
                                  {option.title}
                                </Text>
                                {renderOptionBadges(option)}
                              </Group>
                              {optionEffects.length > 0 ||
                              (option.grants?.abilities?.length ?? 0) > 0 ? (
                                <Stack gap={2}>
                                  <Text size="xs" fw={600}>
                                    Efekty:
                                  </Text>
                                  {optionEffects.map((effect) => (
                                    <Text
                                      key={`${option.optionId}-${effect}`}
                                      size="xs"
                                      c="dimmed"
                                    >
                                      • {effect}
                                    </Text>
                                  ))}
                                  {(option.grants?.abilities ?? []).map(
                                    (abilityGrant) => (
                                      <AbilityHoverCard
                                        key={`${option.optionId}-ability-${abilityGrant.id}`}
                                        ability={abilityGrant}
                                      />
                                    ),
                                  )}
                                </Stack>
                              ) : null}
                            </Stack>
                          }
                        />
                      );
                    })(),
                  )}
                </Stack>
              </Checkbox.Group>
            )}

            {selectedOptions.map((option) => {
              if (!option.parameters || option.parameters.length === 0)
                return null;
              return (
                <Card key={`params-${option.optionId}`} withBorder p="sm">
                  <Stack gap="xs">
                    <Text size="sm" fw={600}>
                      Parametry: {option.title}
                    </Text>
                    {option.parameters.map((parameter) => (
                      <Select
                        key={`${option.optionId}-${parameter.parameterId}`}
                        label={parameter.label}
                        placeholder="Wybierz"
                        data={CHARACTERISTICS}
                        value={
                          selectedParametersByOption[option.optionId]?.[
                            parameter.parameterId
                          ] ?? null
                        }
                        onChange={(value) =>
                          updateSelectedParameter(
                            option.optionId,
                            parameter.parameterId,
                            value,
                          )
                        }
                        searchable={false}
                        clearable={false}
                      />
                    ))}
                  </Stack>
                </Card>
              );
            })}

            <Text size="xs" c="dimmed">
              Wymagany wybór: {activeDecision.chooseCount}
            </Text>
            <Group justify="flex-end">
              <Button variant="default" onClick={closeModal}>
                Anuluj
              </Button>
              <Button disabled={!canSubmitDecision} onClick={submitDecision}>
                Zapisz decyzję
              </Button>
            </Group>
          </Stack>
        ) : null}
      </Modal>
    </Stack>
  );
}
