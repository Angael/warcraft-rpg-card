import { TalentsTable } from "@/components/TalentsTable";
import { UiTile } from "@/components/UiTile";
import {
  applyPathDecisionSelection,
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
import { CHARACTERISTICS } from "@/types/enums";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Group,
  Modal,
  Radio,
  Select,
  Stack,
  Text,
} from "@mantine/core";
import { useMemo, useState } from "react";

const normalize = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");

const buildDecisionId = (
  className: string,
  pathName: string,
  level: number,
): string => `${normalize(className)}::${normalize(pathName)}::${level}`;

interface ModalState {
  decision: PendingPathDecision;
  existingRecord: PathDecisionRecord | null;
}

export function ClassTab() {
  const character = useCharacterStore((state) => state.character);
  const replaceCharacter = useCharacterStore((state) => state.replaceCharacter);
  const classChoices = character.classCreationChoices;
  const pathDecisionHistory = character.pathDecisionHistory;
  const characterClass = character.class;
  const characterPath = character.path;
  const classPathTitle = [characterClass.trim(), characterPath.trim()]
    .filter(Boolean)
    .join(" - ");

  const pathDefinition = useMemo(
    () => getClassPathDefinition(characterClass, characterPath),
    [characterClass, characterPath],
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
    const decisionDef = availableDecisionDefs.find(
      (decision) => decision.level === level,
    );
    if (!decisionDef) return null;

    return {
      decisionId: buildDecisionId(
        characterClass,
        characterPath,
        decisionDef.level,
      ),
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
            <Stack gap="xs">
              <Text fw={700}>Wybory z tworzenia postaci</Text>
              {classChoices.chosenStat && (
                <Text size="sm">
                  Wybrana cecha klasowa: {classChoices.chosenStat}
                </Text>
              )}
              {classChoices.chosenAbility && (
                <Text size="sm">
                  Wybrana zdolność klasowa: {classChoices.chosenAbility}
                </Text>
              )}
              {classChoices.advancedSkillPackage && (
                <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                  Wybrany pakiet umiejętności zaawansowanych:{" "}
                  {classChoices.advancedSkillPackage}
                </Text>
              )}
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
                  const decisionId = buildDecisionId(
                    characterClass,
                    characterPath,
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
                                    {option.description.trim() ? (
                                      <Text
                                        size="xs"
                                        c="dimmed"
                                        style={{ whiteSpace: "pre-wrap" }}
                                      >
                                        {option.description}
                                      </Text>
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
                  {activeDecision.options.map((option) => (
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
                          <Text
                            size="xs"
                            c="dimmed"
                            style={{ whiteSpace: "pre-wrap" }}
                          >
                            {option.description}
                          </Text>
                        </Stack>
                      }
                    />
                  ))}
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
                  {activeDecision.options.map((option) => (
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
                          <Text
                            size="xs"
                            c="dimmed"
                            style={{ whiteSpace: "pre-wrap" }}
                          >
                            {option.description}
                          </Text>
                        </Stack>
                      }
                    />
                  ))}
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
