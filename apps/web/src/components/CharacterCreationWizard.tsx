/**
 * Why: owns the creation wizard's state (identity picks, grant choice picks, characteristics, starter
 * kit) and turns it into a new character through creation.ts. Everything offered comes from the
 * handbook (./creation/WizardStepContent.tsx).
 * Use in: the /create route.
 */
import { analytics } from "@/analytics";
import { grantChoiceLabel } from "@/components/creation/GrantChoicePicker";
import { type RailStep, WizardRail } from "@/components/creation/WizardRail";
import {
  WizardStepContent,
  identityProse,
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
  identityName,
  originOptionsOf,
  pathOptionsOf,
  startingSize,
} from "@/domain/character/creationOptions";
import { classPathName } from "@/domain/engine/progression";
import { useCharacterStore } from "@/store/characterStore";
import { isClassId, isClassPathId, isOriginId, isRaceId } from "@/types/enums";
import { Button, Text } from "@/ui";
import { ArrowLeft, ArrowRight, Upload } from "lucide-react";
import { memo, useCallback, useMemo, useRef, useState } from "react";
import s from "./CharacterCreationWizard.module.css";
import { useCharacterImport } from "./characters/useCharacterImport";

const TITLES = [
  "Wybierz rasę",
  "Skąd pochodzi?",
  "Wybierz klasę",
  "Wybierz ścieżkę",
  "Rozdziel cechy",
  "Twój bohater",
];
const ORIGIN_STEP = 1;
const LAST_STEP = TITLES.length - 1;

const named = (id: string) =>
  id ? { id, name: classPathName(id) ?? identityName(id) } : undefined;

interface CharacterCreationWizardProps {
  onComplete: () => void;
}

export const CharacterCreationWizard = memo(function CharacterCreationWizard({
  onComplete,
}: CharacterCreationWizardProps) {
  const [active, setActive] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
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

  const openPick = (entryId: string) =>
    creationChoicesOf(entryId, picks, [raceId, originId, classId]).find(
      (choice) => !picks[choice.key],
    );

  const hasOrigins = originOptionsOf(raceId).length > 0;
  const missing = (step: number): string | null => {
    const [empty, entryId] = [
      [!raceId && "Wybierz rasę", raceId] as const,
      [null, originId] as const,
      [!classId && "Wybierz klasę", classId] as const,
      [
        !pathId && pathOptionsOf(classId).length > 0 && "Wybierz ścieżkę",
        "",
      ] as const,
    ][step] ?? [null, ""];
    if (empty) return empty;
    const pick = entryId ? openPick(entryId) : undefined;
    return pick ? grantChoiceLabel(pick) : null;
  };
  const canOpen = (step: number) =>
    Array.from({ length: step }, (_, index) => index).every(
      (index) => !missing(index),
    );

  const input = useMemo(
    () => ({
      characterName,
      raceId: isRaceId(raceId) ? raceId : ("" as const),
      originId: isOriginId(originId) ? originId : ("" as const),
      classId: isClassId(classId) ? classId : ("" as const),
      pathId: isClassPathId(pathId) ? pathId : ("" as const),
      grantChoices,
      // The size comes from the handbook fields.
      size: startingSize(
        identityProse(raceId)?.fields,
        identityProse(originId)?.fields,
      ),
      starterKit: includeStarterKit ? starterKit : null,
      starterKitSelections,
    }),
    [
      characterName,
      raceId,
      originId,
      classId,
      pathId,
      grantChoices,
      includeStarterKit,
      starterKit,
      starterKitSelections,
    ],
  );
  /** The character "Utwórz" creates. */
  const preview = useMemo(
    () => createCharacterFromWizardInput({ ...input, baseCharacteristics }),
    [input, baseCharacteristics],
  );
  const recommendedPreview = useMemo(
    () =>
      createCharacterFromWizardInput({
        ...input,
        baseCharacteristics: recommendedCharacteristics(classId),
      }),
    [input, classId],
  );

  const goTo = (step: number) => {
    setActive(step);
    window.scrollTo({ top: 0 });
    // Keyboard and screen reader users start the new step at its title.
    requestAnimationFrame(() => title.current?.focus({ preventScroll: true }));
  };
  // A race without origins has nothing on that step.
  const move = (direction: 1 | -1) => {
    const step = active + direction;
    goTo(step === ORIGIN_STEP && !hasOrigins ? step + direction : step);
  };

  const handleCreate = () => {
    useCharacterStore.getState().setCharacterFromCreation(preview);
    analytics.track("character_created", {
      race: preview.raceId,
      class: preview.classId,
    });
    onComplete();
  };

  const steps: RailStep[] = [
    { title: "Rasa", pick: named(raceId) },
    {
      title: "Pochodzenie",
      pick: named(originId),
      skipped: raceId !== "" && !hasOrigins,
    },
    { title: "Klasa", pick: named(classId) },
    { title: "Ścieżka", pick: named(pathId) },
    { title: "Cechy" },
    { title: "Podsumowanie" },
  ];
  const blocked = missing(active);

  return (
    <div className={s.wizard}>
      <WizardRail
        steps={steps}
        active={active}
        canOpen={canOpen}
        onOpen={goTo}
      />
      <header className={s.head}>
        <h1 ref={title} tabIndex={-1} className={s.title}>
          {TITLES[active]}
        </h1>
        {active === 0 ? <ImportInstead /> : null}
      </header>
      <WizardStepContent
        key={active}
        active={active}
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
        recommendedPreview={recommendedPreview}
        missing={blocked}
        nextStep={() => move(1)}
      />
      <div className={s.bar}>
        {active > 0 ? (
          <Button
            variant="default"
            size="md"
            leftSection={<ArrowLeft size={16} />}
            onClick={() => move(-1)}
          >
            Wstecz
          </Button>
        ) : null}
        <Text size="sm" color="muted" className={s.status}>
          {blocked ??
            (active === ORIGIN_STEP && !originId
              ? "Możesz pominąć ten krok"
              : "")}
        </Text>
        {active < LAST_STEP ? (
          <Button
            size="md"
            disabled={Boolean(blocked)}
            rightSection={<ArrowRight size={16} />}
            onClick={() => move(1)}
          >
            Dalej
          </Button>
        ) : (
          <Button size="md" tone="success" onClick={handleCreate}>
            Utwórz postać
          </Button>
        )}
      </div>
    </div>
  );
});

/** At the start of the wizard: bring an existing character from a file instead (the home page's import flow). */
function ImportInstead() {
  const characterImport = useCharacterImport();
  return (
    <div>
      <Button
        variant="subtle"
        size="sm"
        leftSection={<Upload size={14} />}
        onClick={characterImport.pick}
      >
        Importuj postać z pliku
      </Button>
      {characterImport.error ? (
        <Text color="danger" size="sm">
          {characterImport.error}
        </Text>
      ) : null}
      {characterImport.element}
    </div>
  );
}
