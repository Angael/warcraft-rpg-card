import { CharacterRow } from "@/components/CharacterSelectTile";
import { UiTile } from "@/components/UiTile";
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
  buildPathDecisionId,
  getClassPathDefinition,
  getPathDecisionForLevel,
} from "@/lib/classPathDecisions";
import { isFirebaseConfigured } from "@/lib/firebase";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { applyUnifiedGrantEffectsToCharacter } from "@/lib/grants/applyUnifiedEffects";
import { applyGrantBundle } from "@/lib/grants/engine";
import { toEntityId } from "@/lib/idUtils";
import {
  clampSkillRank,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import { getMissingTalentDecisionsUpToLevel } from "@/lib/talentDecisions";
import {
  WOW_CLASS_NAMES_BY_ID,
  WOW_RACE_NAMES_BY_ID,
  getDefaultEnergyResourceNameForClass,
} from "@/lib/wowReferenceData";
import {
  setFirestoreLoadInProgress,
  useCharacterStore,
} from "@/store/characterStore";
import {
  type CharacterMeta,
  loadCharacter,
  nameToSlug,
  useFirestoreCharacterListStore,
} from "@/store/firestoreCharacterRepository";
import { useAuthStore } from "@/store/useAuthStore";
import { createDefaultCharacter } from "@/types/character";
import type {
  Characteristic,
  ClassId,
  ClassPathId,
  RaceId,
} from "@/types/enums";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  CLASS_ID,
  CLASS_PATH_ID,
  RACE_ID,
  isClassId,
  isClassPathId,
  isRaceId,
} from "@/types/enums";
import type { UnifiedGrantEffects } from "@/types/grants/unified";
import {
  Alert,
  Badge,
  Box,
  Button,
  Group,
  Modal,
  Paper,
  Radio,
  Select,
  Stack,
  Text,
  TextInput,
  Tooltip,
} from "@mantine/core";
import { BookOpen } from "lucide-react";
import {
  type ChangeEvent,
  memo,
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";
import { AuthButton } from "./AuthButton";
import classes from "./CharacterCreationWizard.module.css";

interface CharacterCreationWizardProps {
  onComplete: () => void;
  importError?: string | null;
  onImportError?: (message: string | null) => void;
}

const BASE_CHARACTERISTIC_POOL = [14, 16, 18, 18, 20, 20, 22, 22, 24] as const;
const TESTED_RACE_IDS = new Set<RaceId>([
  RACE_ID.sethrakowie,
  RACE_ID.ludzie,
  RACE_ID.draenei,
]);
const TESTED_CLASS_IDS = new Set<ClassId>([
  CLASS_ID.druid,
  CLASS_ID.wojownik,
  CLASS_ID.lotr,
]);
const TESTED_CLASS_PATH_IDS = new Set<ClassPathId>([
  CLASS_PATH_ID.druid_druid_kla,
  CLASS_PATH_ID.wojownik_gladiator,
  CLASS_PATH_ID.lotr_truciciel,
]);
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

function statLabel(stat: string, bonus: number): string {
  const name = CHARACTERISTIC_NAMES[stat as Characteristic] ?? stat;
  const sign = bonus >= 0 ? "+" : "";
  return `${stat} (${name}) ${sign}${bonus}`;
}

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
              key={`${sg.name}:${sg.rank}`}
              color="teal"
              variant="light"
              size="sm"
            >
              {sg.name} ({sg.rank})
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
              label={group.map((sg) => `${sg.name} (${sg.rank})`).join(", ")}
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
  const importInputRef = useRef<HTMLInputElement>(null);
  const importJSON = useCharacterStore((state) => state.importJSON);
  const user = useAuthStore((state) => state.user);
  const cloudChars = useFirestoreCharacterListStore(
    (state) => state.characters,
  );
  const isCloudListLoading = useFirestoreCharacterListStore(
    (state) => state.isFetching,
  );
  const [active, setActive] = useState(0);
  const isDevMode = import.meta.env.DEV;
  const [loadingCloudSlug, setLoadingCloudSlug] = useState<string | null>(null);
  const [importConfirmJson, setImportConfirmJson] = useState<string | null>(
    null,
  );
  const [importConfirmName, setImportConfirmName] = useState<string>("");

  // Step 5: Base characteristics (before summary)
  const [baseCharacteristics, setBaseCharacteristics] = useState<
    Record<Characteristic, number | null>
  >(
    () =>
      Object.fromEntries(
        CHARACTERISTICS.map((c, index) => [
          c,
          isDevMode ? BASE_CHARACTERISTIC_POOL[index] : null,
        ]),
      ) as Record<Characteristic, number | null>,
  );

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
    const counts = new Map<number, number>();
    for (const value of BASE_CHARACTERISTIC_POOL) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    return counts;
  }, []);

  const baseAssignedCounts = useMemo(() => {
    const counts = new Map<number, number>();
    for (const value of Object.values(baseCharacteristics)) {
      if (value === null) continue;
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    return counts;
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
      const currentValue = baseCharacteristics[characteristic];
      return [...basePoolCounts.entries()]
        .map(([value, totalCount]) => {
          const assignedCount = baseAssignedCounts.get(value) ?? 0;
          const reservedByCurrent = currentValue === value ? 1 : 0;
          const available = totalCount - (assignedCount - reservedByCurrent);
          return { value, available };
        })
        .filter((entry) => entry.available > 0)
        .sort((a, b) => a.value - b.value)
        .map((entry) => ({
          value: String(entry.value),
          label:
            entry.available > 1
              ? `${entry.value} (${entry.available}x)`
              : String(entry.value),
        }));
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

  const mapSkillRanks = (
    characterSkills: Record<string, { rank: number }>,
    skills: SkillGrant[],
  ): NonNullable<UnifiedGrantEffects["skillRanks"]> =>
    skills
      .map((entry) => {
        const reference = getSkillReferenceByName(entry.name);
        if (!reference) return null;
        const rank = clampSkillRank(reference, entry.rank);
        const previousRank = characterSkills[reference.key]?.rank ?? 0;
        if (rank <= previousRank) return null;
        return { skillKey: reference.key, rank, previousRank };
      })
      .filter(
        (
          entry,
        ): entry is { skillKey: string; rank: number; previousRank: number } =>
          Boolean(entry?.skillKey),
      );

  const handleCreate = () => {
    let character = createDefaultCharacter();
    const updatedCharacteristics = { ...character.characteristics };
    for (const characteristic of CHARACTERISTICS) {
      const assignedValue = baseCharacteristics[characteristic];
      if (assignedValue === null) continue;
      updatedCharacteristics[characteristic] = {
        ...updatedCharacteristics[characteristic],
        base: assignedValue,
      };
    }

    // Set basic info
    character = {
      ...character,
      name: characterName.trim() || "Nowy Bohater",
      raceId: selectedRace,
      originId:
        getOriginId(selectedRace, selectedOriginName) ??
        (selectedOriginName
          ? `${selectedRace}__${toEntityId(selectedOriginName)}`
          : ""),
      classId: selectedClass,
      classPathId: selectedPathDefinition?.pathId ?? "",
      pathId: selectedPath,
      resources: {
        ...character.resources,
        energyName: getDefaultEnergyResourceNameForClass(selectedClass),
      },
      characteristics: updatedCharacteristics,
      classCreationChoices: {
        chosenStat,
        chosenAbility,
        advancedSkillPackage: classStartingData?.advancedSkillChoice
          ? (
              classStartingData.advancedSkillChoice.options[
                advancedChoiceIdx
              ] ?? []
            )
              .map((entry) => `${entry.name} (${entry.rank})`)
              .join(", ")
          : "",
        freePUBasic: classStartingData?.freePUBasic ?? 0,
      },
    };

    // Apply all grants
    if (raceData) {
      const effects: UnifiedGrantEffects = {
        statBonuses: raceData.base.stats as Partial<
          Record<Characteristic, number>
        >,
        skillRanks: mapSkillRanks(character.skills, raceData.base.skills),
        abilities: (raceAbilityBook?.baseAbilities ?? [])
          .map((ability) => ability.id)
          .filter((abilityId): abilityId is string => Boolean(abilityId))
          .map((abilityId) => ({ abilityId })),
      };
      const sourceId = `race:${selectedRace}`;
      character = applyUnifiedGrantEffectsToCharacter(
        character,
        effects,
        sourceId,
      );
      character = {
        ...character,
        grantLedger: applyGrantBundle(character.grantLedger, {
          sourceId,
          effects,
        }),
      };
    }

    if (originData && selectedOrigin) {
      const effects: UnifiedGrantEffects = {
        statBonuses: originData.stats as Partial<
          Record<Characteristic, number>
        >,
        skillRanks: mapSkillRanks(character.skills, originData.skills),
        abilities: originAbilities
          .map((ability) => ability.id)
          .filter((abilityId): abilityId is string => Boolean(abilityId))
          .map((abilityId) => ({ abilityId })),
      };
      const sourceId = `origin:${character.originId}`;
      character = applyUnifiedGrantEffectsToCharacter(
        character,
        effects,
        sourceId,
      );
      character = {
        ...character,
        grantLedger: applyGrantBundle(character.grantLedger, {
          sourceId,
          effects,
        }),
      };
    }

    if (classStartingData) {
      const classStats = { ...classStartingData.stats };
      if (chosenStat && classStartingData.choiceStats) {
        classStats[chosenStat] =
          (classStats[chosenStat] ?? 0) + classStartingData.choiceStats.bonus;
      }

      const allSkills = [
        ...classStartingData.basicSkills,
        ...classStartingData.combatSkills,
        ...classStartingData.advancedSkills,
      ];
      if (classStartingData.advancedSkillChoice) {
        const group =
          classStartingData.advancedSkillChoice.options[advancedChoiceIdx];
        if (group) allSkills.push(...group);
      }

      const classAbilityIds = classStarterAbilities.alwaysGranted.map(
        (ability) => ability.id,
      );
      if (chosenAbility) {
        const chosen = classStarterAbilities.choiceGroup.find(
          (ability) => ability.name === chosenAbility,
        );
        if (chosen) classAbilityIds.push(chosen.id);
      }

      const effects: UnifiedGrantEffects = {
        statBonuses: classStats as Partial<Record<Characteristic, number>>,
        skillRanks: mapSkillRanks(character.skills, allSkills),
        abilities: classAbilityIds.map((abilityId) => ({ abilityId })),
      };
      const sourceId = `class:${selectedClass}`;
      character = applyUnifiedGrantEffectsToCharacter(
        character,
        effects,
        sourceId,
      );
      character = {
        ...character,
        grantLedger: applyGrantBundle(character.grantLedger, {
          sourceId,
          effects,
        }),
      };
    }

    if (level1PathDecision) {
      character = {
        ...character,
        pendingPathDecisions: [
          {
            decisionId: buildPathDecisionId(
              selectedPathDefinition?.pathId ?? "",
              1,
            ),
            pathId: selectedPathDefinition?.pathId ?? "",
            classId: selectedClass,
            level: 1,
            chooseCount: level1PathDecision.chooseCount,
            options: level1PathDecision.options,
          },
        ],
      };
    }

    character = {
      ...character,
      pendingTalentDecisions: getMissingTalentDecisionsUpToLevel(character),
    };

    character.isCreated = true;

    // Commit to store
    const store = useCharacterStore.getState();
    store.setCharacterFromCreation(character);
    onComplete();
  };

  const handleImportCharacter = (file: File | null) => {
    if (!file) return;
    onImportError?.(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      const json = event.target?.result as string;
      const applyImport = (payload: string) => {
        const result = importJSON(payload);
        if (!result.success) {
          onImportError?.(result.error || "Nieprawidłowy plik postaci");
        } else {
          onComplete();
        }
      };
      const getImportedCharacterName = (payload: string): string | null => {
        try {
          const parsed = JSON.parse(payload) as Record<string, unknown>;
          const record =
            parsed.character && typeof parsed.character === "object"
              ? (parsed.character as Record<string, unknown>)
              : parsed;
          const name = record.name;
          if (typeof name !== "string") return null;
          const trimmed = name.trim();
          return trimmed.length > 0 ? trimmed : null;
        } catch {
          return null;
        }
      };

      const importedName = getImportedCharacterName(json);
      const duplicateExists =
        Boolean(importedName) &&
        cloudChars.some(
          (meta) => meta.slug === nameToSlug(importedName ?? "unnamed"),
        );
      if (duplicateExists) {
        setImportConfirmName(importedName ?? "tej nazwie");
        setImportConfirmJson(json);
      } else {
        applyImport(json);
      }

      if (importInputRef.current) {
        importInputRef.current.value = "";
      }
    };
    reader.onerror = () => {
      onImportError?.("Nie udało się odczytać pliku postaci");
      if (importInputRef.current) {
        importInputRef.current.value = "";
      }
    };

    reader.readAsText(file);
  };

  const handleImportInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0] ?? null;
    handleImportCharacter(file);
  };

  const handleLoadCloudCharacter = useCallback(
    async (meta: CharacterMeta) => {
      if (!user) return;
      onImportError?.(null);
      setLoadingCloudSlug(meta.slug);
      setFirestoreLoadInProgress(true);
      try {
        const raw = await loadCharacter(user.uid, meta.slug);
        if (!raw) {
          onImportError?.("Nie udało się pobrać postaci z chmury");
          return;
        }

        const result = importJSON(JSON.stringify(raw));
        if (!result.success) {
          onImportError?.(result.error || "Nieprawidłowy zapis postaci");
          return;
        }

        onComplete();
      } finally {
        setFirestoreLoadInProgress(false);
        setLoadingCloudSlug(null);
      }
    },
    [importJSON, onComplete, onImportError, user],
  );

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
      <UiTile collapsible={false}>
        <input
          ref={importInputRef}
          type="file"
          accept="application/json,.json"
          className={classes.hiddenFileInput}
          onChange={handleImportInputChange}
        />

        <Group justify="space-between" align="center" gap="md">
          <Box>
            <Text className={classes.overline}>Warcraft RPG 9.2.0</Text>
            <Text fw={800} size="xl">
              Kreator postaci
            </Text>
          </Box>
          <Group gap="xs">
            <AuthButton />
            <Button
              variant="default"
              onClick={() => importInputRef.current?.click()}
            >
              Importuj postać
            </Button>
            <Button
              component="a"
              href="/Warcraft-RPG-9.2.0.pdf"
              download="Warcraft-RPG-9.2.0.pdf"
              variant="light"
              leftSection={<BookOpen size={16} />}
            >
              Pobierz podręcznik RPG
            </Button>
          </Group>
        </Group>
      </UiTile>

      {isFirebaseConfigured && (
        <UiTile collapsible={false}>
          <Stack gap="sm">
            <Text fw={700} size="sm">
              Wczytaj postać z chmury
            </Text>
            {!user ? (
              <Text c="dimmed" size="sm">
                Zaloguj się przez Google, aby zobaczyć zapisane postacie.
              </Text>
            ) : isCloudListLoading ? (
              <Text c="dimmed" size="sm">
                Ładowanie postaci...
              </Text>
            ) : cloudChars.length === 0 ? (
              <Text c="dimmed" size="sm">
                Brak zapisanych postaci w chmurze.
              </Text>
            ) : (
              <Stack gap={6}>
                {cloudChars.map((meta) => (
                  <CharacterRow
                    key={meta.slug}
                    name={meta.name}
                    raceId={meta.raceId}
                    classId={meta.classId}
                    imageUrl={meta.characterImageUrl}
                    savedAt={meta.savedAt}
                    isLoading={loadingCloudSlug === meta.slug}
                    onSelect={() => void handleLoadCloudCharacter(meta)}
                  />
                ))}
              </Stack>
            )}
          </Stack>
        </UiTile>
      )}

      {importError && (
        <Text c="red" size="sm">
          {importError}
        </Text>
      )}

      <Modal
        opened={importConfirmJson !== null}
        onClose={() => {
          setImportConfirmJson(null);
          setImportConfirmName("");
        }}
        title="Nadpisać postać w chmurze?"
        size="sm"
        centered
      >
        <Stack gap="md">
          <Text size="sm">
            W chmurze istnieje już postać o nazwie{" "}
            <Text component="span" fw={700}>
              {importConfirmName}
            </Text>
            . Import może ją nadpisać po automatycznym zapisie. Kontynuować?
          </Text>
          <Group justify="flex-end" gap="sm">
            <Button
              variant="subtle"
              onClick={() => {
                setImportConfirmJson(null);
                setImportConfirmName("");
              }}
            >
              Anuluj
            </Button>
            <Button
              color="red"
              onClick={() => {
                if (!importConfirmJson) return;
                const result = importJSON(importConfirmJson);
                if (!result.success) {
                  onImportError?.(result.error || "Nieprawidłowy plik postaci");
                } else {
                  onComplete();
                }
                setImportConfirmJson(null);
                setImportConfirmName("");
              }}
            >
              Importuj mimo to
            </Button>
          </Group>
        </Stack>
      </Modal>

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
