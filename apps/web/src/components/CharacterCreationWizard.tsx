/**
 * Why: owns the creation wizard's state (identity picks, grant choice picks, characteristics, starter
 * kit) and turns it into a new character through creation.ts. Everything offered comes from the
 * handbook (./creation/WizardStepContent.tsx); the entry prose and the "Rozmiar" field come from the
 * handbook index (@/wiki/lib/handbookIndex).
 * Use in: the /create route.
 */
import { analytics } from "@/analytics";
import {
  LAST_STEP,
  WizardStepContent,
} from "@/components/creation/WizardStepContent";
import {
  CLASS_STARTER_KITS,
  type StarterKitSelections,
  getInitialStarterKitSelections,
} from "@/data/starterKits";
import {
  createCharacterFromWizardInput,
  recommendedCharacteristics,
} from "@/domain/character/creation";
import {
  creationChoices,
  creationChoicesOf,
  defaultClassChoices,
  pathOptionsOf,
  startingSize,
} from "@/domain/character/creationOptions";
import { useCharacterStore } from "@/store/characterStore";
import { isClassId, isClassPathId, isOriginId, isRaceId } from "@/types/enums";
import { Button, Group, Stack, Text, UiTile } from "@/ui";
import { handbook } from "@/wiki/lib/handbookIndex";
import { Upload } from "lucide-react";
import { memo, useCallback, useMemo, useState } from "react";
import { useCharacterImport } from "./characters/useCharacterImport";
import type { IdentityProse } from "./creation/IdentityDetails";

interface CharacterCreationWizardProps {
  onComplete: () => void;
}

export const CharacterCreationWizard = memo(function CharacterCreationWizard({
  onComplete,
}: CharacterCreationWizardProps) {
  const [active, setActive] = useState(0);
  const [baseCharacteristics, setBaseCharacteristics] = useState(() =>
    recommendedCharacteristics(""),
  );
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
  const onClassChange = useCallback(
    (value: string) => {
      setClassId(value);
      setPicks((prev) => ({ ...prev, ...defaultClassChoices(value) }));
      setStarterKitSelections(
        getInitialStarterKitSelections(
          (isClassId(value) && CLASS_STARTER_KITS[value]) || null,
        ),
      );
      setPathId("");
      if (value !== classId)
        setBaseCharacteristics(recommendedCharacteristics(value));
    },
    [classId],
  );

  const prose = useCallback(
    (entryId: string): IdentityProse | undefined =>
      handbook.byId.get(entryId) as IdentityProse | undefined,
    [],
  );
  const starterKit =
    (isClassId(classId) && CLASS_STARTER_KITS[classId]) || null;

  // Only picks of the current race, origin and class are saved.
  const grantChoices = useMemo(() => {
    const keys = creationChoices([raceId, originId, classId], picks).map(
      (choice) => choice.key,
    );
    return Object.fromEntries(
      keys.flatMap((key) => (picks[key] ? [[key, picks[key]]] : [])),
    );
  }, [raceId, originId, classId, picks]);

  const hasOpenPick = (entryId: string) =>
    creationChoicesOf(entryId, picks, [raceId, originId, classId]).some(
      (choice) => !picks[choice.key],
    );

  const canGoNext = (step: number): boolean => {
    switch (step) {
      case 0:
        return raceId !== "" && !hasOpenPick(raceId);
      case 1:
        return !originId || !hasOpenPick(originId);
      case 2:
        return classId !== "" && !hasOpenPick(classId);
      case 3:
        return pathOptionsOf(classId).length === 0 || pathId !== "";
      case 4:
        return true;
      default:
        return false;
    }
  };

  // The character "Utwórz" creates (the size comes from the handbook fields).
  const preview = useMemo(() => {
    if (active !== LAST_STEP) return null;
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
      {active === 0 ? <ImportInstead /> : null}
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
          setBaseCharacteristics={setBaseCharacteristics}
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

/** At the start of the wizard: bring an existing character from a file instead (the home page's import flow). */
function ImportInstead() {
  const characterImport = useCharacterImport();
  return (
    <Stack gap="xs">
      <Group justify="space-between" align="center" gap="sm">
        <Text size="sm" color="muted">
          Masz już postać zapisaną w pliku?
        </Text>
        <Button
          variant="default"
          size="compact-md"
          leftSection={<Upload size={14} />}
          onClick={characterImport.pick}
        >
          Importuj postać
        </Button>
      </Group>
      {characterImport.error ? (
        <Text color="danger" size="sm">
          {characterImport.error}
        </Text>
      ) : null}
      {characterImport.element}
    </Stack>
  );
}
