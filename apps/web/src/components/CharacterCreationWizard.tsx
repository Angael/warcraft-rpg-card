/** Coordinates the creation wizard and adapts handbook selections to the v1 starter catalogs. */
import { analytics } from "@/analytics";
import { WizardStepContent } from "@/components/creation/WizardStepContent";
import {
  CLASS_STARTER_KITS,
  type StarterKitSelections,
  getInitialStarterKitSelections,
} from "@/data/starting/classStarterKits";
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
  toV1ClassId,
  toV1OriginId,
  toV1PathId,
  toV1RaceId,
} from "@/domain/character/v1IdBridge";
import type { ZandalariLoaId } from "@/domain/character/zandalariLoa";
import {
  classPathIdsForClass,
  classPathName,
  pathLevelsOf,
} from "@/domain/engine/progression";
import {
  getClassStarterAbilities,
  getClassStartingData,
} from "@/lib/classStartingData";
import { getRaceAbilityBook, getRaceOriginsById } from "@/lib/raceAbilityBook";
import {
  WOW_CLASS_NAMES_BY_ID,
  WOW_RACE_NAMES_BY_ID,
  originOptionsForRace,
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
import { Stack, UiTile } from "@/ui";
import { memo, useCallback, useMemo, useState } from "react";

interface CharacterCreationWizardProps {
  onComplete: () => void;
}

export const CharacterCreationWizard = memo(function CharacterCreationWizard({
  onComplete,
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
  const [chosenAbilityId, setChosenAbilityId] = useState("");
  const [advancedChoiceIdx, setAdvancedChoiceIdx] = useState(0);
  const [zandalariLoa, setZandalariLoa] = useState<ZandalariLoaId | null>(null);
  const [includeStarterKit, setIncludeStarterKit] = useState(true);
  const [starterKitSelections, setStarterKitSelections] =
    useState<StarterKitSelections>({});
  const setStarterKitSelection = useCallback(
    (choiceId: string, optionId: string) =>
      setStarterKitSelections((prev) => ({ ...prev, [choiceId]: optionId })),
    [],
  );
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
    () => getRaceStartingData(toV1RaceId(selectedRace)),
    [selectedRace],
  );
  const selectedRaceName = useMemo(
    () => (isRaceId(selectedRace) ? WOW_RACE_NAMES_BY_ID[selectedRace] : ""),
    [selectedRace],
  );
  const raceAbilityBook = useMemo(
    () => getRaceAbilityBook(toV1RaceId(selectedRace)),
    [selectedRace],
  );
  const originOptions = useMemo(() => {
    const handbookOrigins = originOptionsForRace(selectedRace);
    // Keep the legacy wizard's selectable origins and their order.
    return getRaceOriginsById(toV1RaceId(selectedRace)).flatMap(({ id }) => {
      const match = handbookOrigins.find(
        (origin) => toV1OriginId(origin.id) === id,
      );
      return match ? [match] : [];
    });
  }, [selectedRace]);
  const selectedOriginName = useMemo(
    () =>
      originOptions.find((origin) => origin.id === selectedOrigin)?.name ??
      selectedOrigin,
    [originOptions, selectedOrigin],
  );
  const originData = useMemo(
    () =>
      selectedRace && selectedOrigin
        ? getOriginStartingData(
            toV1RaceId(selectedRace),
            toV1OriginId(selectedOrigin),
          )
        : null,
    [selectedRace, selectedOrigin],
  );
  const originAbilities = useMemo(() => {
    if (!raceAbilityBook || !selectedOrigin) return [];
    const originEntry = raceAbilityBook.origins.find(
      (o) => o.originId === toV1OriginId(selectedOrigin),
    );
    return originEntry?.abilities ?? [];
  }, [raceAbilityBook, selectedOrigin]);

  const selectedClassName = useMemo(
    () =>
      isClassId(selectedClass) ? WOW_CLASS_NAMES_BY_ID[selectedClass] : "",
    [selectedClass],
  );
  const classStartingData = useMemo(
    () => getClassStartingData(toV1ClassId(selectedClass)),
    [selectedClass],
  );
  const classStarterAbilities = useMemo(
    () => getClassStarterAbilities(toV1ClassId(selectedClass)),
    [selectedClass],
  );
  const pathOptions = useMemo(
    () =>
      classPathIdsForClass(selectedClass)
        .filter(toV1PathId)
        .map((classPathId) => ({
          value: classPathId,
          label: classPathName(classPathId) ?? classPathId,
        })),
    [selectedClass],
  );
  const selectedPathName = useMemo(
    () =>
      (selectedPath && classPathName(selectedPath)) ||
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
  // Level 1 of the path from the handbook (#35 PR B); its picks are made on the class tab.
  const level1PathLevel = useMemo(
    () => pathLevelsOf(selectedPath).find((level) => level.level === 1) ?? null,
    [selectedPath],
  );
  const isSelectedPathManual =
    selectedPath.trim() !== "" && !isClassPathId(selectedPath);
  const hasChoiceAtLevel1 = level1PathLevel?.choose !== undefined;

  // Initialize class choices when class changes
  const handleClassChange = useCallback((value: string) => {
    setSelectedClass(isClassId(value) ? value : "");
    const legacyClassId = toV1ClassId(value);
    const data = getClassStartingData(legacyClassId);
    setChosenStat(data?.choiceStats?.options[0] ?? "");
    const abilities = getClassStarterAbilities(legacyClassId);
    setChosenAbilityId(abilities.choiceGroup[0]?.id ?? "");
    setAdvancedChoiceIdx(0);
    setStarterKitSelections(
      getInitialStarterKitSelections(
        legacyClassId ? CLASS_STARTER_KITS[legacyClassId] : null,
      ),
    );
    setSelectedPath("");
  }, []);

  // Reset origin when race changes
  const handleRaceChange = useCallback((value: string) => {
    setSelectedRace(isRaceId(value) ? value : "");
    setSelectedOrigin("");
    setZandalariLoa(null);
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
        if (selectedRace === "race:trolle_zandalari" && !zandalariLoa) {
          return false;
        }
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

  const legacyClassId = toV1ClassId(selectedClass);
  const starterKit = legacyClassId ? CLASS_STARTER_KITS[legacyClassId] : null;

  const handleCreate = () => {
    const character = createCharacterFromWizardInput({
      characterName,
      selectedRace,
      originId: selectedOrigin,
      selectedClass,
      selectedPath: selectedPath as ClassPathId | "",
      selectedPathDefinitionPathId:
        !isSelectedPathManual && isClassPathId(selectedPath)
          ? selectedPath
          : "",
      baseCharacteristics,
      chosenStat,
      chosenAbilityId,
      advancedChoiceIdx,
      zandalariLoa,
      raceData,
      raceAbilityBook,
      originData,
      originAbilities,
      classStartingData,
      classStarterAbilities,
      starterKit: includeStarterKit ? starterKit : null,
      starterKitSelections,
    });

    // Commit to store
    const store = useCharacterStore.getState();
    store.setCharacterFromCreation(character);
    analytics.track("character_created", {
      race: character.raceId,
      class: character.classId,
    });
    onComplete();
  };

  return (
    <Stack gap="lg" style={{ maxWidth: 860, marginInline: "auto" }}>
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
          chosenAbilityId={chosenAbilityId}
          setChosenAbilityId={setChosenAbilityId}
          advancedChoiceIdx={advancedChoiceIdx}
          setAdvancedChoiceIdx={setAdvancedChoiceIdx}
          zandalariLoa={zandalariLoa}
          setZandalariLoa={setZandalariLoa}
          includeStarterKit={includeStarterKit}
          setIncludeStarterKit={setIncludeStarterKit}
          starterKit={starterKit}
          starterKitSelections={starterKitSelections}
          setStarterKitSelection={setStarterKitSelection}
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
          level1PathLevel={level1PathLevel}
          hasChoiceAtLevel1={hasChoiceAtLevel1}
          baseCharacteristics={baseCharacteristics}
          getBaseValueOptions={getBaseValueOptions}
          setBaseCharacteristicValue={setBaseCharacteristicValue}
          showUntestedRaceAlert={showUntestedRaceAlert}
          showUntestedClassAlert={showUntestedClassAlert}
          showUntestedPathAlert={showUntestedPathAlert}
          isSelectedPathManual={isSelectedPathManual}
          canGoNext={canGoNext}
          prevStep={prevStep}
          nextStep={nextStep}
          handleCreate={handleCreate}
        />
      </UiTile>
    </Stack>
  );
});
