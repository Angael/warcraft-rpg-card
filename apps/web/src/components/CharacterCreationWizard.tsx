/**
 * Why: owns the creation wizard's state (identity picks, grant choice picks, characteristics, starter
 * kit) and turns it into a new character through creation.ts. Everything offered comes from the
 * handbook (./creation/WizardStepContent.tsx); the entry prose and the "Rozmiar" field are loaded
 * lazily (./creation/useCreationHandbook.ts).
 * Use in: the /create route.
 */
import { analytics } from "@/analytics";
import {
  LAST_STEP,
  WizardStepContent,
} from "@/components/creation/WizardStepContent";
import { useCreationHandbook } from "@/components/creation/useCreationHandbook";
import {
  CLASS_STARTER_KITS,
  type StarterKitSelections,
  getInitialStarterKitSelections,
} from "@/data/starterKits";
import {
  BASE_CHARACTERISTIC_POOL,
  buildValueCountMap,
  createCharacterFromWizardInput,
  createInitialBaseCharacteristics,
  getBaseValueOptions as getCreationBaseValueOptions,
} from "@/domain/character/creation";
import {
  creationChoicesOf,
  defaultClassChoices,
  pathOptionsOf,
  startingSize,
} from "@/domain/character/creationOptions";
import { useCharacterStore } from "@/store/characterStore";
import {
  CHARACTERISTICS,
  type Characteristic,
  isClassId,
  isClassPathId,
  isOriginId,
  isRaceId,
} from "@/types/enums";
import { Stack, UiTile } from "@/ui";
import { memo, useCallback, useMemo, useState } from "react";
import type { IdentityProse } from "./creation/IdentityDetails";

interface CharacterCreationWizardProps {
  onComplete: () => void;
}

const hasOpenPick = (
  entryId: string,
  picks: Readonly<Record<string, string>>,
) => creationChoicesOf(entryId).some((choice) => !picks[choice.key]);

export const CharacterCreationWizard = memo(function CharacterCreationWizard({
  onComplete,
}: CharacterCreationWizardProps) {
  const handbook = useCreationHandbook();
  const [active, setActive] = useState(0);
  const [baseCharacteristics, setBaseCharacteristics] = useState<
    Record<Characteristic, number | null>
  >(() => createInitialBaseCharacteristics(import.meta.env.DEV));
  const [raceId, setRaceId] = useState("");
  const [originId, setOriginId] = useState("");
  const [classId, setClassId] = useState("");
  const [pathId, setPathId] = useState("");
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [characterName, setCharacterName] = useState("");
  const [includeStarterKit, setIncludeStarterKit] = useState(true);
  const [starterKitSelections, setStarterKitSelections] =
    useState<StarterKitSelections>({});

  const onPick = useCallback(
    (key: string, optionId: string) =>
      setPicks((prev) => ({ ...prev, [key]: optionId })),
    [],
  );
  const setStarterKitSelection = useCallback(
    (choiceId: string, optionId: string) =>
      setStarterKitSelections((prev) => ({ ...prev, [choiceId]: optionId })),
    [],
  );
  const onRaceChange = useCallback((value: string) => {
    setRaceId(value);
    setOriginId("");
  }, []);
  const onClassChange = useCallback((value: string) => {
    setClassId(value);
    setPicks((prev) => ({ ...prev, ...defaultClassChoices(value) }));
    setStarterKitSelections(
      getInitialStarterKitSelections(
        (isClassId(value) && CLASS_STARTER_KITS[value]) || null,
      ),
    );
    setPathId("");
  }, []);

  const prose = useCallback(
    (entryId: string): IdentityProse | undefined =>
      handbook?.byId.get(entryId) as IdentityProse | undefined,
    [handbook],
  );
  const starterKit =
    (isClassId(classId) && CLASS_STARTER_KITS[classId]) || null;

  // Only picks of the current race, origin and class are saved.
  const grantChoices = useMemo(() => {
    const keys = [raceId, originId, classId].flatMap((id) =>
      creationChoicesOf(id).map((choice) => choice.key),
    );
    return Object.fromEntries(
      keys.flatMap((key) => (picks[key] ? [[key, picks[key]]] : [])),
    );
  }, [raceId, originId, classId, picks]);

  const allBaseCharacteristicsAssigned = CHARACTERISTICS.every(
    (c) => baseCharacteristics[c] !== null,
  );

  const canGoNext = (step: number): boolean => {
    switch (step) {
      case 0:
        return raceId !== "" && !hasOpenPick(raceId, picks);
      case 1:
        return !originId || !hasOpenPick(originId, picks);
      case 2:
        return classId !== "" && !hasOpenPick(classId, picks);
      case 3:
        return pathOptionsOf(classId).length === 0 || pathId !== "";
      case 4:
        return allBaseCharacteristicsAssigned;
      default:
        return false;
    }
  };

  // The character "Utwórz" creates; it needs the handbook for the size field.
  const preview = useMemo(() => {
    if (!handbook || active !== LAST_STEP) return null;
    const fields = (id: string) =>
      (handbook.byId.get(id) as IdentityProse | undefined)?.fields;
    return createCharacterFromWizardInput({
      characterName,
      raceId: isRaceId(raceId) ? raceId : "",
      originId: isOriginId(originId) ? originId : "",
      classId: isClassId(classId) ? classId : "",
      pathId: isClassPathId(pathId) ? pathId : "",
      baseCharacteristics,
      grantChoices,
      size: startingSize(fields(raceId), fields(originId)),
      starterKit: includeStarterKit ? starterKit : null,
      starterKitSelections,
    });
  }, [
    handbook,
    active,
    characterName,
    raceId,
    originId,
    classId,
    pathId,
    baseCharacteristics,
    grantChoices,
    includeStarterKit,
    starterKit,
    starterKitSelections,
  ]);

  const basePoolCounts = useMemo(
    () => buildValueCountMap(BASE_CHARACTERISTIC_POOL),
    [],
  );
  const getBaseValueOptions = useCallback(
    (characteristic: Characteristic) =>
      getCreationBaseValueOptions(
        characteristic,
        baseCharacteristics,
        basePoolCounts,
        buildValueCountMap(Object.values(baseCharacteristics)),
      ),
    [baseCharacteristics, basePoolCounts],
  );
  const setBaseCharacteristicValue = useCallback(
    (characteristic: Characteristic, value: string | null) =>
      setBaseCharacteristics((current) => ({
        ...current,
        [characteristic]: value === null ? null : Number(value),
      })),
    [],
  );

  const handleCreate = () => {
    if (!preview) return;
    useCharacterStore.getState().setCharacterFromCreation(preview);
    analytics.track("character_created", {
      race: preview.raceId,
      class: preview.classId,
    });
    onComplete();
  };

  return (
    <Stack gap="lg" style={{ maxWidth: 960, marginInline: "auto" }}>
      <UiTile collapsible={false}>
        <WizardStepContent
          active={active}
          setActive={setActive}
          prose={prose}
          raceId={raceId}
          onRaceChange={onRaceChange}
          originId={originId}
          setOriginId={setOriginId}
          classId={classId}
          onClassChange={onClassChange}
          pathId={pathId}
          setPathId={setPathId}
          picks={picks}
          onPick={onPick}
          starterKit={starterKit}
          includeStarterKit={includeStarterKit}
          setIncludeStarterKit={setIncludeStarterKit}
          starterKitSelections={starterKitSelections}
          setStarterKitSelection={setStarterKitSelection}
          baseCharacteristics={baseCharacteristics}
          getBaseValueOptions={getBaseValueOptions}
          setBaseCharacteristicValue={setBaseCharacteristicValue}
          characterName={characterName}
          setCharacterName={setCharacterName}
          preview={preview}
          canGoNext={canGoNext}
          prevStep={() => setActive(Math.max(0, active - 1))}
          nextStep={() => {
            if (active < LAST_STEP && canGoNext(active)) setActive(active + 1);
          }}
          handleCreate={handleCreate}
        />
      </UiTile>
    </Stack>
  );
});
