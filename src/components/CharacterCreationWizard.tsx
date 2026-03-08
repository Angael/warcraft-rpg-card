import { UiTile } from "@/components/UiTile";
import { WizardImportPanel } from "@/components/creation/WizardImportPanel";
import { WizardStepContent } from "@/components/creation/WizardStepContent";
import { CLASS_PATH_NAME } from "@/data/paths/classPathCatalog";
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
} from "@/domain/character/creation";
import {
  getClassPathIdsForClass,
  getClassPathNameById,
} from "@/lib/classPathCatalog";
import {
  getClassPathDefinition,
  getPathDecisionForLevel,
} from "@/lib/classPathDecisions";
import {
  getClassStarterAbilities,
  getClassStartingData,
} from "@/lib/classStartingData";
import { toEntityId } from "@/lib/idUtils";
import {
  getOriginId,
  getRaceAbilityBook,
  getRaceOriginsById,
} from "@/lib/raceAbilityBook";
import {
  WOW_CLASS_NAMES_BY_ID,
  WOW_RACE_NAMES_BY_ID,
} from "@/lib/wowReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import type { Characteristic, ClassId, RaceId } from "@/types/enums";
import {
  CHARACTERISTICS,
  type ClassPathId,
  isClassId,
  isClassPathId,
  isRaceId,
} from "@/types/enums";
import { Stack } from "@mantine/core";
import { memo, useCallback, useMemo, useState } from "react";

interface CharacterCreationWizardProps {
  onComplete: () => void;
  importError?: string | null;
  onImportError?: (message: string | null) => void;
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

  return (
    <Stack gap="lg" maw={860} mx="auto">
      <WizardImportPanel
        onComplete={onComplete}
        importError={importError}
        onImportError={onImportError}
      />

      <UiTile collapsible={false}>
        <WizardStepContent
          active={active}
          setActive={setActive}
          selectedRace={selectedRace}
          selectedOrigin={selectedOrigin}
          selectedClass={selectedClass}
          selectedPath={selectedPath}
          selectedRaceName={selectedRaceName}
          selectedOriginName={selectedOriginName}
          selectedClassName={selectedClassName}
          selectedPathName={selectedPathName}
          characterName={characterName}
          setCharacterName={setCharacterName}
          chosenStat={chosenStat}
          setChosenStat={setChosenStat}
          chosenAbility={chosenAbility}
          setChosenAbility={setChosenAbility}
          advancedChoiceIdx={advancedChoiceIdx}
          setAdvancedChoiceIdx={setAdvancedChoiceIdx}
          handleRaceChange={handleRaceChange}
          handleClassChange={handleClassChange}
          setSelectedOrigin={setSelectedOrigin}
          setSelectedPath={setSelectedPath}
          raceData={raceData}
          raceAbilityBook={raceAbilityBook}
          originOptions={originOptions}
          originData={originData}
          originAbilities={originAbilities}
          classStartingData={classStartingData}
          classStarterAbilities={classStarterAbilities}
          pathOptions={pathOptions}
          level1PathDecision={level1PathDecision}
          hasChoiceAtLevel1={hasChoiceAtLevel1}
          baseCharacteristics={baseCharacteristics}
          getBaseValueOptions={getBaseValueOptions}
          setBaseCharacteristicValue={setBaseCharacteristicValue}
          showUntestedRaceAlert={showUntestedRaceAlert}
          showUntestedClassAlert={showUntestedClassAlert}
          showUntestedPathAlert={showUntestedPathAlert}
          canGoNext={canGoNext}
          prevStep={prevStep}
          nextStep={nextStep}
          handleCreate={handleCreate}
        />
      </UiTile>
    </Stack>
  );
});
