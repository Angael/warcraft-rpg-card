import { UiTile } from "@/components/UiTile";
import { WizardImportPanel } from "@/components/creation/WizardImportPanel";
import {
  type RaceAbilityBookEntry,
  getOriginId,
  getRaceAbilityBook,
  getRaceOriginsById,
} from "@/data/abilities/races/raceAbilityBook";
import {
  CLASS_PATH_NAME,
  getClassPathIdsForClass,
  getClassPathNameById,
} from "@/data/classPaths";
import { CLASS_NAME } from "@/data/classes";
import { RACE_NAME } from "@/data/races";
import {
  type ClassStarterAbilities,
  type ClassStartingData,
  type SkillGrant,
  getClassStarterAbilities,
  getClassStartingData,
} from "@/data/starting/classStartingData";
import {
  getOriginStartingData,
  getRaceStartingData,
} from "@/data/starting/raceStartingData";
import {
  BASE_CHARACTERISTIC_POOL,
  TESTED_CLASS_IDS,
  TESTED_CLASS_PATH_IDS,
  TESTED_RACE_IDS,
  buildValueCountMap,
  createCharacterFromWizardInput,
  createInitialBaseCharacteristics,
  getBaseValueOptions as getCreationBaseValueOptions,
  statLabel,
} from "@/domain/character/creation";
import {
  getClassPathDefinition,
  getPathDecisionForLevel,
} from "@/lib/classPathDecisions";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { toEntityId } from "@/lib/idUtils";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import {
  WOW_CLASS_NAMES_BY_ID,
  WOW_RACE_NAMES_BY_ID,
} from "@/lib/wowReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import type { Characteristic, ClassId, RaceId } from "@/types/enums";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type ClassPathId,
  isClassId,
  isClassPathId,
  isRaceId,
} from "@/types/enums";
import {
  Alert,
  Badge,
  Box,
  Button,
  Group,
  Paper,
  Radio,
  Select,
  Stack,
  Text,
  TextInput,
  Tooltip,
} from "@mantine/core";
import { memo, useCallback, useMemo, useState } from "react";
import classes from "./CharacterCreationWizard.module.css";

interface CharacterCreationWizardProps {
  onComplete: () => void;
  importError?: string | null;
  onImportError?: (message: string | null) => void;
}

const CHARACTERISTIC_TOOLTIPS: Record<Characteristic, string> = {
  WS: GAME_TOOLTIPS.ws,
  BS: GAME_TOOLTIPS.bs,
  STR: GAME_TOOLTIPS.str,
  AGY: GAME_TOOLTIPS.agy,
  STA: GAME_TOOLTIPS.sta,
  INT: GAME_TOOLTIPS.int,
  SPT: GAME_TOOLTIPS.spt,
  PER: GAME_TOOLTIPS.per,
  CHA: GAME_TOOLTIPS.cha,
};

/** Preview of stat and skill bonuses for a given selection */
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
    <Paper p="sm" withBorder>
      <Text size="sm" fw={600} mb={4}>
        {label}
      </Text>
      {Object.keys(stats).length > 0 && (
        <Group gap={6} mb={4}>
          {Object.entries(stats).map(([stat, bonus]) => {
            const val = bonus ?? 0;
            return (
              <Badge
                key={stat}
                color={val > 0 ? "blue" : "red"}
                variant="light"
                size="sm"
              >
                {statLabel(stat, val)}
              </Badge>
            );
          })}
        </Group>
      )}
      {skills.length > 0 && (
        <Group gap={6} mb={4}>
          {skills.map((sg) => (
            <Badge
              key={`${sg.skillKey}:${sg.rank}`}
              color="teal"
              variant="light"
              size="sm"
            >
              {getSkillNameByKey(sg.skillKey)} ({sg.rank})
            </Badge>
          ))}
        </Group>
      )}
      {abilities.length > 0 && (
        <Group gap={6}>
          {abilities.map((a) => (
            <Badge key={a.name} color="grape" variant="light" size="sm">
              {a.name} ({a.isPassive ? "pasywna" : "aktywna"})
            </Badge>
          ))}
        </Group>
      )}
    </Paper>
  );
}

/** Choice UI for class stat picks */
function ClassStatChoice({
  choiceStats,
  chosenStat,
  setChosenStat,
}: {
  choiceStats: NonNullable<ClassStartingData["choiceStats"]>;
  chosenStat: string;
  setChosenStat: (v: string) => void;
}) {
  return (
    <Box>
      <Text size="sm" fw={500} mb={4}>
        Wybierz cechę (+{choiceStats.bonus}):
      </Text>
      <Radio.Group value={chosenStat} onChange={setChosenStat}>
        <Stack gap={4}>
          {choiceStats.options.map((opt) => (
            <Radio
              key={opt}
              value={opt}
              label={statLabel(opt, choiceStats.bonus)}
            />
          ))}
        </Stack>
      </Radio.Group>
    </Box>
  );
}

/** Choice UI for class ability picks */
function ClassAbilityChoice({
  choiceGroup,
  chosenAbility,
  setChosenAbility,
}: {
  choiceGroup: ClassStarterAbilities["choiceGroup"];
  chosenAbility: string;
  setChosenAbility: (v: string) => void;
}) {
  if (choiceGroup.length === 0) return null;
  return (
    <Box>
      <Text size="sm" fw={500} mb={4}>
        Wybierz zdolność:
      </Text>
      <Radio.Group value={chosenAbility} onChange={setChosenAbility}>
        <Stack gap={4}>
          {choiceGroup.map((a) => (
            <Radio
              key={a.name}
              value={a.name}
              label={`${a.name} (${a.isPassive ? "pasywna" : "aktywna"})`}
            />
          ))}
        </Stack>
      </Radio.Group>
    </Box>
  );
}

/** Choice UI for class advanced skill picks */
function ClassAdvancedSkillChoice({
  advancedSkillChoice,
  advancedChoiceIdx,
  setAdvancedChoiceIdx,
}: {
  advancedSkillChoice: NonNullable<ClassStartingData["advancedSkillChoice"]>;
  advancedChoiceIdx: number;
  setAdvancedChoiceIdx: (v: number) => void;
}) {
  return (
    <Box>
      <Text size="sm" fw={500} mb={4}>
        Wybierz zestaw umiejętności zaawansowanych:
      </Text>
      <Radio.Group
        value={String(advancedChoiceIdx)}
        onChange={(v) => setAdvancedChoiceIdx(Number(v))}
      >
        <Stack gap={4}>
          {advancedSkillChoice.options.map((group, idx) => (
            <Radio
              key={idx}
              value={String(idx)}
              label={group
                .map((sg) => `${getSkillNameByKey(sg.skillKey)} (${sg.rank})`)
                .join(", ")}
            />
          ))}
        </Stack>
      </Radio.Group>
    </Box>
  );
}

export const CharacterCreationWizard = memo(function CharacterCreationWizard({
  onComplete,
  importError,
  onImportError,
}: CharacterCreationWizardProps) {
  const [active, setActive] = useState(0);
  const isDevMode = import.meta.env.DEV;

  // Step 5: Base characteristics (before summary)
  const [baseCharacteristics, setBaseCharacteristics] = useState<
    Record<Characteristic, number | null>
  >(() => createInitialBaseCharacteristics(isDevMode));

  // Step 1: Race
  const [selectedRace, setSelectedRace] = useState<RaceId | "">("");
  // Step 2: Origin
  const [selectedOrigin, setSelectedOrigin] = useState("");
  // Step 3: Class
  const [selectedClass, setSelectedClass] = useState<ClassId | "">("");
  const [characterName, setCharacterName] = useState("");
  const [chosenStat, setChosenStat] = useState("");
  const [chosenAbility, setChosenAbility] = useState("");
  const [advancedChoiceIdx, setAdvancedChoiceIdx] = useState(0);
  // Step 4: Path
  const [selectedPath, setSelectedPath] = useState("");

  const basePoolCounts = useMemo(() => {
    return buildValueCountMap(BASE_CHARACTERISTIC_POOL);
  }, []);

  const baseAssignedCounts = useMemo(() => {
    return buildValueCountMap(Object.values(baseCharacteristics));
  }, [baseCharacteristics]);

  const allBaseCharacteristicsAssigned = useMemo(
    () => CHARACTERISTICS.every((c) => baseCharacteristics[c] !== null),
    [baseCharacteristics],
  );

  // Derived data
  const raceData = useMemo(
    () => getRaceStartingData(selectedRace),
    [selectedRace],
  );
  const selectedRaceName = useMemo(
    () => (isRaceId(selectedRace) ? WOW_RACE_NAMES_BY_ID[selectedRace] : ""),
    [selectedRace],
  );
  const raceAbilityBook = useMemo(
    () => getRaceAbilityBook(selectedRace),
    [selectedRace],
  );
  const originOptions = useMemo(
    () => getRaceOriginsById(selectedRace),
    [selectedRace],
  );
  const selectedOriginName = useMemo(
    () =>
      originOptions.find((origin) => origin.id === selectedOrigin)?.name ??
      selectedOrigin,
    [originOptions, selectedOrigin],
  );
  const originData = useMemo(
    () =>
      selectedRace && selectedOrigin
        ? getOriginStartingData(selectedRace, selectedOrigin)
        : null,
    [selectedRace, selectedOrigin],
  );
  const originAbilities = useMemo(() => {
    if (!raceAbilityBook || !selectedOrigin) return [];
    const originEntry = raceAbilityBook.origins.find(
      (o) => o.originId === selectedOrigin,
    );
    return originEntry?.abilities ?? [];
  }, [raceAbilityBook, selectedOrigin]);

  const selectedClassName = useMemo(
    () =>
      isClassId(selectedClass) ? WOW_CLASS_NAMES_BY_ID[selectedClass] : "",
    [selectedClass],
  );
  const classStartingData = useMemo(
    () => getClassStartingData(selectedClass),
    [selectedClass],
  );
  const classStarterAbilities = useMemo(
    () => getClassStarterAbilities(selectedClass),
    [selectedClass],
  );
  const pathOptions = useMemo(
    () =>
      getClassPathIdsForClass(selectedClass).map((classPathId) => ({
        value: classPathId,
        label: CLASS_PATH_NAME[classPathId],
      })),
    [selectedClass],
  );
  const selectedPathName = useMemo(
    () =>
      (selectedPath && getClassPathNameById(selectedPath)) ||
      pathOptions.find((option) => option.value === selectedPath)?.label ||
      "",
    [pathOptions, selectedPath],
  );
  const showUntestedRaceAlert =
    isRaceId(selectedRace) && !TESTED_RACE_IDS.has(selectedRace);
  const showUntestedClassAlert =
    isClassId(selectedClass) && !TESTED_CLASS_IDS.has(selectedClass);
  const showUntestedPathAlert =
    selectedPath.trim() !== "" &&
    (!isClassPathId(selectedPath) || !TESTED_CLASS_PATH_IDS.has(selectedPath));
  const level1PathDecision = useMemo(
    () => getPathDecisionForLevel(selectedClass, selectedPath, 1),
    [selectedClass, selectedPath],
  );
  const selectedPathDefinition = useMemo(
    () => getClassPathDefinition(selectedClass, selectedPath),
    [selectedClass, selectedPath],
  );
  const hasChoiceAtLevel1 = useMemo(
    () =>
      Boolean(
        level1PathDecision &&
          level1PathDecision.options.length > level1PathDecision.chooseCount,
      ),
    [level1PathDecision],
  );

  // Initialize class choices when class changes
  const handleClassChange = useCallback((value: string) => {
    setSelectedClass(isClassId(value) ? value : "");
    const data = getClassStartingData(value);
    setChosenStat(data?.choiceStats?.options[0] ?? "");
    const abilities = getClassStarterAbilities(value);
    setChosenAbility(abilities.choiceGroup[0]?.name ?? "");
    setAdvancedChoiceIdx(0);
    setSelectedPath("");
  }, []);

  // Reset origin when race changes
  const handleRaceChange = useCallback((value: string) => {
    setSelectedRace(isRaceId(value) ? value : "");
    setSelectedOrigin("");
  }, []);

  const setBaseCharacteristicValue = useCallback(
    (characteristic: Characteristic, value: string | null) => {
      setBaseCharacteristics((current) => ({
        ...current,
        [characteristic]: value === null ? null : Number(value),
      }));
    },
    [],
  );

  const getBaseValueOptions = useCallback(
    (characteristic: Characteristic) => {
      return getCreationBaseValueOptions(
        characteristic,
        baseCharacteristics,
        basePoolCounts,
        baseAssignedCounts,
      );
    },
    [baseAssignedCounts, baseCharacteristics, basePoolCounts],
  );

  const canGoNext = (step: number): boolean => {
    switch (step) {
      case 0:
        return selectedRace.trim() !== "";
      case 1:
        return true; // Origin is optional
      case 2:
        return selectedClass.trim() !== "";
      case 3:
        if (pathOptions.length > 0 && !selectedPath.trim()) return false;
        return true;
      case 4:
        return allBaseCharacteristicsAssigned;
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (active < 5 && canGoNext(active)) {
      setActive(active + 1);
    }
  };
  const prevStep = () => {
    if (active > 0) setActive(active - 1);
  };

  const handleCreate = () => {
    const originId =
      getOriginId(selectedRace, selectedOriginName) ??
      (selectedOriginName
        ? `${selectedRace}__${toEntityId(selectedOriginName)}`
        : "");
    const character = createCharacterFromWizardInput({
      characterName,
      selectedRace,
      originId,
      selectedClass,
      selectedPath: selectedPath as ClassPathId | "",
      selectedPathDefinitionPathId: selectedPathDefinition?.pathId ?? "",
      baseCharacteristics,
      chosenStat,
      chosenAbility,
      advancedChoiceIdx,
      raceData,
      raceAbilityBook,
      originData,
      originAbilities,
      classStartingData,
      classStarterAbilities,
      level1PathDecision,
    });

    // Commit to store
    const store = useCharacterStore.getState();
    store.setCharacterFromCreation(character);
    onComplete();
  };

  const stepMeta = [
    { title: "Rasa", description: "Wybierz rasę" },
    { title: "Pochodzenie", description: "Wybierz pochodzenie" },
    { title: "Klasa", description: "Wybierz klasę" },
    { title: "Ścieżka", description: "Wybierz ścieżkę" },
    { title: "Cechy", description: "Rozdziel wartości bazowe" },
    { title: "Podsumowanie", description: "Sprawdź wybory i utwórz postać" },
  ] as const;

  return (
    <Stack gap="lg" maw={860} mx="auto">
      <WizardImportPanel
        onComplete={onComplete}
        importError={importError}
        onImportError={onImportError}
      />

      <UiTile collapsible={false}>
        <Stack gap="lg">
          <Group justify="space-between" align="flex-start" gap="md">
            <Box>
              <Text className={classes.stepLabel}>
                Krok {active + 1} z {stepMeta.length}
              </Text>
              <Text fw={700} size="lg">
                {stepMeta[active].title}
              </Text>
              <Text size="sm" c="dimmed">
                {stepMeta[active].description}
              </Text>
            </Box>
            <Group gap={6} className={classes.stepDots}>
              {stepMeta.map((step, index) => (
                <button
                  type="button"
                  key={step.title}
                  className={[
                    classes.stepDot,
                    index === active ? classes.stepDotActive : "",
                    index < active ? classes.stepDotComplete : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => {
                    if (index <= active) setActive(index);
                  }}
                  aria-label={`Przejdź do kroku: ${step.title}`}
                />
              ))}
            </Group>
          </Group>

          {active === 0 && (
            <Stack gap="md">
              <Select
                key="creator-race-select"
                label="Rasa"
                placeholder="Wybierz rasę"
                data={Object.entries(RACE_NAME).map(([id, name]) => ({
                  value: id,
                  label: name,
                }))}
                value={selectedRace}
                onChange={(value) => handleRaceChange(value ?? "")}
                searchable
                clearable={false}
              />
              {showUntestedRaceAlert && (
                <Alert
                  variant="light"
                  color="red"
                  title="Uwaga: rasa w trakcie testów"
                >
                  Ta rasa nie jest jeszcze w pełni przetestowana. Przetestowane
                  rasy: Sethrakowie, Ludzie, Draenei.
                </Alert>
              )}
              {raceData && raceAbilityBook && (
                <BonusPreview
                  label="Bonusy rasowe"
                  stats={raceData.base.stats}
                  skills={raceData.base.skills}
                  abilities={raceAbilityBook.baseAbilities.map((a) => ({
                    name: a.name,
                    isPassive: a.isPassive,
                  }))}
                />
              )}
            </Stack>
          )}

          {active === 1 && (
            <Stack gap="md">
              {originOptions.length > 0 ? (
                <>
                  <Select
                    key={`creator-origin-select-${selectedRace}`}
                    label="Pochodzenie"
                    placeholder="Wybierz pochodzenie"
                    data={originOptions.map((origin) => ({
                      value: origin.id,
                      label: origin.name,
                    }))}
                    value={selectedOrigin}
                    onChange={(value) => setSelectedOrigin(value ?? "")}
                    searchable
                    clearable
                  />
                  {originData && (
                    <BonusPreview
                      label="Bonusy z pochodzenia"
                      stats={originData.stats}
                      skills={originData.skills}
                      abilities={originAbilities.map(
                        (a: RaceAbilityBookEntry) => ({
                          name: a.name,
                          isPassive: a.isPassive,
                        }),
                      )}
                    />
                  )}
                </>
              ) : (
                <Text c="dimmed" ta="center" py="xl">
                  Wybrana rasa nie posiada wariantów pochodzenia. Przejdź dalej.
                </Text>
              )}
            </Stack>
          )}

          {active === 2 && (
            <Stack gap="md">
              <Select
                key="creator-class-select"
                label="Klasa"
                placeholder="Wybierz klasę"
                data={Object.entries(CLASS_NAME).map(([id, name]) => ({
                  value: id,
                  label: name,
                }))}
                value={selectedClass}
                onChange={(value) => handleClassChange(value ?? "")}
                searchable
                clearable={false}
              />
              {showUntestedClassAlert && (
                <Alert
                  variant="light"
                  color="red"
                  title="Uwaga: klasa w trakcie testów"
                >
                  Ta klasa nie jest jeszcze w pełni przetestowana. Przetestowane
                  klasy: Druid, Wojownik, Łotr.
                </Alert>
              )}
              {classStartingData && (
                <>
                  <BonusPreview
                    label="Bonusy klasowe"
                    stats={classStartingData.stats}
                    skills={[
                      ...classStartingData.basicSkills,
                      ...classStartingData.combatSkills,
                      ...classStartingData.advancedSkills,
                    ]}
                    abilities={classStarterAbilities.alwaysGranted.map((a) => ({
                      name: a.name,
                      isPassive: a.isPassive,
                    }))}
                  />
                  {classStartingData.choiceStats && (
                    <Paper p="sm" withBorder>
                      <ClassStatChoice
                        choiceStats={classStartingData.choiceStats}
                        chosenStat={chosenStat}
                        setChosenStat={setChosenStat}
                      />
                    </Paper>
                  )}
                  {classStarterAbilities.choiceGroup.length > 0 && (
                    <Paper p="sm" withBorder>
                      <ClassAbilityChoice
                        choiceGroup={classStarterAbilities.choiceGroup}
                        chosenAbility={chosenAbility}
                        setChosenAbility={setChosenAbility}
                      />
                    </Paper>
                  )}
                  {classStartingData.advancedSkillChoice && (
                    <Paper p="sm" withBorder>
                      <ClassAdvancedSkillChoice
                        advancedSkillChoice={
                          classStartingData.advancedSkillChoice
                        }
                        advancedChoiceIdx={advancedChoiceIdx}
                        setAdvancedChoiceIdx={setAdvancedChoiceIdx}
                      />
                    </Paper>
                  )}
                  {classStartingData.freePUBasic > 0 && (
                    <Paper p="sm" withBorder>
                      <Group gap="xs">
                        <Text size="sm" fw={500}>
                          Darmowe PU na umiejętności podstawowe:
                        </Text>
                        <Badge color="blue" size="lg">
                          +{classStartingData.freePUBasic} PU
                        </Badge>
                      </Group>
                      <Text size="xs" c="dimmed" mt={4}>
                        Wydaj je ręcznie w zakładce Umiejętności po utworzeniu
                        postaci.
                      </Text>
                    </Paper>
                  )}
                </>
              )}
            </Stack>
          )}

          {active === 3 && (
            <Stack gap="md">
              {pathOptions.length > 0 ? (
                <>
                  <Select
                    key={`creator-path-select-${selectedClass}`}
                    label="Ścieżka klasy"
                    placeholder="Wybierz ścieżkę"
                    data={pathOptions}
                    value={selectedPath}
                    onChange={(value) => setSelectedPath(value ?? "")}
                    searchable
                    clearable={false}
                  />
                  {showUntestedPathAlert && (
                    <Alert
                      variant="light"
                      color="red"
                      title="Ta ścieżka nie jest jeszcze wspierana"
                    >
                      Ta ścieżka nie jest jeszcze w pełni przetestowana.
                      Przetestowane ścieżki: Druid Kła, Gladiator, Truciciel.
                    </Alert>
                  )}
                  {!selectedPath.trim() ? (
                    <Text size="xs" c="dimmed">
                      Wybierz ścieżkę, aby zobaczyć informacje o bonusach na
                      poziomie 1.
                    </Text>
                  ) : level1PathDecision ? (
                    <Paper p="sm" withBorder>
                      <Stack gap="xs">
                        <Text size="sm" fw={600}>
                          {hasChoiceAtLevel1
                            ? "Startowa decyzja ścieżki"
                            : "Startowe bonusy ścieżki"}
                        </Text>
                        <Text size="sm">
                          {hasChoiceAtLevel1
                            ? level1PathDecision.prompt
                            : "Ta ścieżka przyznaje automatycznie na poziomie 1:"}
                        </Text>
                        <Stack gap={6}>
                          {level1PathDecision.options.map((option) => (
                            <Text key={option.optionId} size="xs" c="dimmed">
                              • {option.title}
                            </Text>
                          ))}
                        </Stack>
                      </Stack>
                    </Paper>
                  ) : (
                    <Text size="xs" c="dimmed">
                      Ta ścieżka nie ma osobnych bonusów lub wyborów na poziomie
                      1. Zapiszemy sam wybór ścieżki.
                    </Text>
                  )}
                </>
              ) : (
                <Text c="dimmed" ta="center" py="xl">
                  {selectedClass
                    ? "Brak ścieżek dla wybranej klasy."
                    : "Najpierw wybierz klasę."}
                </Text>
              )}
              <Text size="xs" c="dimmed">
                Wybór ścieżki jest wymagany podczas tworzenia postaci.
              </Text>
            </Stack>
          )}

          {active === 4 && (
            <Stack gap="md">
              <Text size="sm">
                Na początku tworzenia postaci musisz określić wartości swoich
                Cech. Wybieraj spośród podanych poniżej wartości i rozdysponowuj
                je dla poszczególnych Cech.
              </Text>
              <Text fw={600}>14, 16, 18, 18, 20, 20, 22, 22, 24</Text>

              <Paper p="sm" withBorder>
                <Stack gap="xs">
                  {CHARACTERISTICS.map((characteristic) => (
                    <Group key={characteristic} justify="space-between" grow>
                      <Tooltip
                        label={CHARACTERISTIC_TOOLTIPS[characteristic]}
                        multiline
                        maw={460}
                        withArrow
                      >
                        <Text size="sm" fw={500} style={{ cursor: "help" }}>
                          {characteristic} (
                          {CHARACTERISTIC_NAMES[characteristic]})
                        </Text>
                      </Tooltip>
                      <Select
                        placeholder="Wybierz"
                        data={getBaseValueOptions(characteristic)}
                        value={
                          baseCharacteristics[characteristic] === null
                            ? null
                            : String(baseCharacteristics[characteristic])
                        }
                        onChange={(value) =>
                          setBaseCharacteristicValue(characteristic, value)
                        }
                        clearable
                        searchable={false}
                        w={170}
                      />
                    </Group>
                  ))}
                </Stack>
              </Paper>
            </Stack>
          )}

          {active === 5 && (
            <Stack gap="md">
              <Text fw={700} size="lg" ta="center">
                Podsumowanie
              </Text>
              <TextInput
                label="Imię postaci"
                placeholder="Wprowadź imię postaci"
                value={characterName}
                onChange={(e) => setCharacterName(e.currentTarget.value)}
              />
              <Paper p="md" withBorder>
                <Stack gap="xs">
                  <Group>
                    <Text size="sm" fw={600} w={100}>
                      Imię:
                    </Text>
                    <Text size="sm">
                      {characterName.trim() || "Nowy Bohater"}
                    </Text>
                  </Group>
                  <Group>
                    <Text size="sm" fw={600} w={100}>
                      Rasa:
                    </Text>
                    <Text size="sm">{selectedRaceName || "—"}</Text>
                  </Group>
                  {selectedOrigin && (
                    <Group>
                      <Text size="sm" fw={600} w={100}>
                        Pochodzenie:
                      </Text>
                      <Text size="sm">{selectedOriginName}</Text>
                    </Group>
                  )}
                  <Group>
                    <Text size="sm" fw={600} w={100}>
                      Klasa:
                    </Text>
                    <Text size="sm">{selectedClassName || "—"}</Text>
                  </Group>
                  {selectedPath && (
                    <Group>
                      <Text size="sm" fw={600} w={100}>
                        Ścieżka:
                      </Text>
                      <Text size="sm">{selectedPathName}</Text>
                    </Group>
                  )}
                  <Text size="sm" fw={600} mt={6}>
                    Bazowe Cechy:
                  </Text>
                  {CHARACTERISTICS.map((characteristic) => (
                    <Group key={`summary-${characteristic}`}>
                      <Text size="sm" fw={600} w={100}>
                        {characteristic}:
                      </Text>
                      <Text size="sm">
                        {baseCharacteristics[characteristic] ?? "—"}
                      </Text>
                    </Group>
                  ))}
                </Stack>
              </Paper>

              {raceData && (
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
              )}
              {originData && (
                <BonusPreview
                  label={`Bonusy z pochodzenia (${selectedOriginName})`}
                  stats={originData.stats}
                  skills={originData.skills}
                  abilities={originAbilities.map((a: RaceAbilityBookEntry) => ({
                    name: a.name,
                    isPassive: a.isPassive,
                  }))}
                />
              )}
              {classStartingData && (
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
                    ...(chosenAbility
                      ? classStarterAbilities.choiceGroup
                          .filter((a) => a.name === chosenAbility)
                          .map((a) => ({
                            name: a.name,
                            isPassive: a.isPassive,
                          }))
                      : []),
                  ]}
                />
              )}
            </Stack>
          )}

          <Group justify="space-between" mt="sm">
            <Button
              variant="default"
              onClick={prevStep}
              disabled={active === 0}
            >
              Wstecz
            </Button>
            {active < 5 ? (
              <Button onClick={nextStep} disabled={!canGoNext(active)}>
                Dalej
              </Button>
            ) : (
              <Button onClick={handleCreate} color="green" size="md">
                Utwórz postać
              </Button>
            )}
          </Group>
        </Stack>
      </UiTile>
    </Stack>
  );
});
