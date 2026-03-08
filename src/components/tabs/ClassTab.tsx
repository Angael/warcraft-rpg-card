import { TalentsTable } from "@/components/TalentsTable";
import { UiTile } from "@/components/UiTile";
import {
  type AbilityPreview,
  BonusSection,
} from "@/components/tabs/classTab/BonusSection";
import { PathDecisionModal } from "@/components/tabs/classTab/PathDecisionModal";
import { ResolvedDecisionCard } from "@/components/tabs/classTab/ResolvedDecisionCard";
import { PanelHeader } from "@/components/ui/PanelHeader";
import { CLASS_NAME } from "@/data/classes";
import { RACE_NAME } from "@/data/races";
import type { SkillGrant } from "@/data/starting/classStartingData";
import {
  getOriginStartingData,
  getRaceStartingData,
} from "@/data/starting/raceStartingData";
import { getClassPathNameById } from "@/lib/classPathCatalog";
import {
  applyPathDecisionSelection,
  buildPathDecisionId,
  getClassPathDefinition,
  getMissingPathDecisionsUpToLevel,
  replacePathDecisionRecord,
  rollbackPathDecisionRecord,
} from "@/lib/classPathDecisions";
import {
  getClassStarterAbilities,
  getClassStartingData,
} from "@/lib/classStartingData";
import { getRaceAbilityBook, getRaceOriginsById } from "@/lib/raceAbilityBook";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import { getMissingTalentDecisionsUpToLevel } from "@/lib/talentDecisions";
import { useCharacterStore } from "@/store/characterStore";
import type {
  PathDecisionOption,
  PathDecisionRecord,
  PendingPathDecision,
} from "@/types/classProgression";
import { CHARACTERISTICS } from "@/types/enums";
import { Badge, Grid, Group, Stack, Text } from "@mantine/core";
import {
  ArrowBigRightDash,
  GitBranchPlus,
  Sparkles,
  Sword,
} from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";

const normalize = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");

interface ModalState {
  decision: PendingPathDecision;
  existingRecord: PathDecisionRecord | null;
}

const buildSkillGroupKey = (skills: SkillGrant[]): string =>
  skills
    .map((entry) => `${getSkillNameByKey(entry.skillKey)} (${entry.rank})`)
    .join(", ");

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
      id: entry.id,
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
        id: ability.id,
        name: ability.name,
        isPassive: ability.isPassive,
      })),
      ...(selectedAbility
        ? [
            {
              id: selectedAbility.id,
              name: selectedAbility.name,
              isPassive: selectedAbility.isPassive,
            },
          ]
        : []),
    ];
  }, [classStarterAbilities, classChoices.chosenAbility]);

  const startingBonusSections = useMemo(() => {
    const sections: Array<{ key: string; content: ReactNode }> = [];

    if (raceData) {
      sections.push({
        key: "race",
        content: (
          <BonusSection
            label={`Bonusy rasowe (${characterRace})`}
            stats={raceData.base.stats}
            skills={raceData.base.skills}
            abilities={(raceAbilityBook?.baseAbilities ?? []).map((entry) => ({
              id: entry.id,
              name: entry.name,
              isPassive: entry.isPassive,
            }))}
          />
        ),
      });
    }

    if (originData) {
      sections.push({
        key: "origin",
        content: (
          <BonusSection
            label={`Bonusy z pochodzenia (${characterOrigin})`}
            stats={originData.stats}
            skills={originData.skills}
            abilities={originAbilities}
          />
        ),
      });
    }

    if (classStartingData) {
      sections.push({
        key: "class",
        content: (
          <BonusSection
            label={`Bonusy klasowe (${characterClass})`}
            stats={classSummaryStats}
            skills={classSummarySkills}
            abilities={classSummaryAbilities}
          />
        ),
      });
    }

    return sections;
  }, [
    raceData,
    characterRace,
    raceAbilityBook,
    originData,
    characterOrigin,
    originAbilities,
    classStartingData,
    characterClass,
    classSummaryStats,
    classSummarySkills,
    classSummaryAbilities,
  ]);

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
      setSelectedOptionIds(
        existingRecord.selectedOptions.map((option) => option.optionId),
      );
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
  const activeDecisionPrompt = useMemo(() => {
    if (!activeDecision) return "";
    return (
      availableDecisionDefs.find(
        (decision) => decision.level === activeDecision.level,
      )?.prompt ?? ""
    );
  }, [activeDecision, availableDecisionDefs]);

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
      pendingTalentDecisions: getMissingTalentDecisionsUpToLevel(nextCharacter),
    });
    closeModal();
  };

  const deleteDecision = (record: PathDecisionRecord) => {
    const rolledBack = rollbackPathDecisionRecord(character, record);
    replaceCharacter({
      ...rolledBack,
      pendingPathDecisions: getMissingPathDecisionsUpToLevel(rolledBack),
      pendingTalentDecisions: getMissingTalentDecisionsUpToLevel(rolledBack),
    });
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
      level: decisionDef.level,
      chooseCount: decisionDef.chooseCount,
      options: decisionDef.options,
    };
  };

  return (
    <Stack gap="lg">
      <UiTile
        title={classPathTitle || "Klasa - Ścieżka"}
        titleIcon={<Sword size={18} />}
        collapsible={false}
      >
        <Stack gap="md">
          <UiTile collapsible={false}>
            <Stack gap="sm">
              <PanelHeader
                icon={<ArrowBigRightDash size={14} />}
                title="Statystyki startowe"
              />
              <Grid gutter="sm">
                {startingBonusSections.map((section) => {
                  const mdSpan =
                    startingBonusSections.length === 3
                      ? 4
                      : startingBonusSections.length === 2
                        ? 6
                        : 12;

                  return (
                    <Grid.Col key={section.key} span={{ base: 12, md: mdSpan }}>
                      {section.content}
                    </Grid.Col>
                  );
                })}
              </Grid>
              <Text size="sm">
                Darmowe PU podstawowe: {classChoices.freePUBasic}
              </Text>
            </Stack>
          </UiTile>

          <UiTile collapsible={false}>
            <Stack gap="sm">
              <Group justify="space-between" align="center">
                <PanelHeader
                  icon={<GitBranchPlus size={14} />}
                  title="Decyzje ścieżki"
                />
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
                    <ResolvedDecisionCard
                      key={decisionId}
                      decision={decision}
                      record={record}
                      pending={pending}
                      pathName={characterPath}
                      onEdit={openDecisionModal}
                      onDelete={deleteDecision}
                      onMake={(p) => openDecisionModal(p, null)}
                    />
                  );
                })
              )}
            </Stack>
          </UiTile>
        </Stack>
      </UiTile>

      <UiTile
        title="Talenty"
        titleIcon={<Sparkles size={18} />}
        collapsible={false}
      >
        <TalentsTable />
      </UiTile>

      <PathDecisionModal
        opened={Boolean(modalState)}
        onClose={closeModal}
        activeDecision={activeDecision}
        pathName={characterPath}
        prompt={activeDecisionPrompt}
        selectedOptionIds={selectedOptionIds}
        setSelectedOptionIds={setSelectedOptionIds}
        selectedParametersByOption={selectedParametersByOption}
        updateSelectedParameter={updateSelectedParameter}
        selectedOptions={selectedOptions}
        canSubmitDecision={canSubmitDecision}
        submitDecision={submitDecision}
      />
    </Stack>
  );
}
