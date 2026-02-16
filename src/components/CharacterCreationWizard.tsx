import {
  type RaceAbilityBookEntry,
  getRaceAbilityBook,
  getRaceOrigins,
} from "@/data/abilities/races/raceAbilityBook";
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
import { applyGrants } from "@/lib/grants";
import {
  WOW_CLASSES,
  WOW_RACES,
  getDefaultEnergyResourceNameForClass,
  getWowSpecializationsForClass,
} from "@/lib/wowReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { createDefaultCharacter } from "@/types/character";
import type { Characteristic } from "@/types/enums";
import { CHARACTERISTIC_NAMES } from "@/types/enums";
import type { GrantManifest } from "@/types/grants";
import {
  Autocomplete,
  Badge,
  Box,
  Button,
  Group,
  Paper,
  Radio,
  Stack,
  Stepper,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { memo, useCallback, useMemo, useState } from "react";

interface CharacterCreationWizardProps {
  onComplete: () => void;
}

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
}: CharacterCreationWizardProps) {
  const [active, setActive] = useState(0);

  // Step 1: Race
  const [selectedRace, setSelectedRace] = useState("");
  // Step 2: Origin
  const [selectedOrigin, setSelectedOrigin] = useState("");
  // Step 3: Class
  const [selectedClass, setSelectedClass] = useState("");
  const [characterName, setCharacterName] = useState("");
  const [chosenStat, setChosenStat] = useState("");
  const [chosenAbility, setChosenAbility] = useState("");
  const [advancedChoiceIdx, setAdvancedChoiceIdx] = useState(0);
  // Step 4: Path
  const [selectedPath, setSelectedPath] = useState("");

  // Derived data
  const raceData = useMemo(
    () => getRaceStartingData(selectedRace),
    [selectedRace],
  );
  const raceAbilityBook = useMemo(
    () => getRaceAbilityBook(selectedRace),
    [selectedRace],
  );
  const originOptions = useMemo(
    () => getRaceOrigins(selectedRace),
    [selectedRace],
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
      (o) =>
        o.originName.toLocaleLowerCase("pl-PL") ===
        selectedOrigin.toLocaleLowerCase("pl-PL"),
    );
    return originEntry?.abilities ?? [];
  }, [raceAbilityBook, selectedOrigin]);

  const classStartingData = useMemo(
    () => getClassStartingData(selectedClass),
    [selectedClass],
  );
  const classStarterAbilities = useMemo(
    () => getClassStarterAbilities(selectedClass),
    [selectedClass],
  );
  const pathOptions = useMemo(
    () => getWowSpecializationsForClass(selectedClass),
    [selectedClass],
  );

  // Initialize class choices when class changes
  const handleClassChange = useCallback((value: string) => {
    setSelectedClass(value);
    const data = getClassStartingData(value);
    setChosenStat(data?.choiceStats?.options[0] ?? "");
    const abilities = getClassStarterAbilities(value);
    setChosenAbility(abilities.choiceGroup[0]?.name ?? "");
    setAdvancedChoiceIdx(0);
    setSelectedPath("");
  }, []);

  // Reset origin when race changes
  const handleRaceChange = useCallback((value: string) => {
    setSelectedRace(value);
    setSelectedOrigin("");
  }, []);

  const canGoNext = (step: number): boolean => {
    switch (step) {
      case 0:
        return selectedRace.trim() !== "";
      case 1:
        return true; // Origin is optional
      case 2:
        return selectedClass.trim() !== "";
      case 3:
        return true; // Path is optional
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (active < 4 && canGoNext(active)) {
      setActive(active + 1);
    }
  };
  const prevStep = () => {
    if (active > 0) setActive(active - 1);
  };

  // Build grant manifests from selections
  const buildManifests = (): GrantManifest[] => {
    const manifests: GrantManifest[] = [];

    // Race grants
    if (raceData) {
      const raceAbilities: GrantManifest["abilities"] = [];
      if (raceAbilityBook) {
        for (const a of raceAbilityBook.baseAbilities) {
          raceAbilities.push({
            name: a.name,
            description: a.description,
            isPassive: a.isPassive,
          });
        }
      }
      manifests.push({
        source: "race",
        sourceValue: selectedRace,
        statBonuses: raceData.base.stats as Partial<
          Record<Characteristic, number>
        >,
        skills: raceData.base.skills,
        abilities: raceAbilities,
      });
    }

    // Origin grants
    if (originData && selectedOrigin) {
      const originAbilityGrants: GrantManifest["abilities"] = [];
      for (const a of originAbilities) {
        originAbilityGrants.push({
          name: a.name,
          description: a.description,
          isPassive: a.isPassive,
        });
      }
      manifests.push({
        source: "origin",
        sourceValue: selectedOrigin,
        statBonuses: originData.stats as Partial<
          Record<Characteristic, number>
        >,
        skills: originData.skills,
        abilities: originAbilityGrants,
      });
    }

    // Class grants
    if (classStartingData) {
      const classAbilities: GrantManifest["abilities"] = [];
      for (const a of classStarterAbilities.alwaysGranted) {
        classAbilities.push({
          name: a.name,
          description: a.description,
          isPassive: a.isPassive,
        });
      }
      if (chosenAbility) {
        const chosen = classStarterAbilities.choiceGroup.find(
          (a) => a.name === chosenAbility,
        );
        if (chosen) {
          classAbilities.push({
            name: chosen.name,
            description: chosen.description,
            isPassive: chosen.isPassive,
          });
        }
      }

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

      manifests.push({
        source: "class",
        sourceValue: selectedClass,
        statBonuses: classStats as Partial<Record<Characteristic, number>>,
        skills: allSkills,
        abilities: classAbilities,
      });
    }

    return manifests;
  };

  const handleCreate = () => {
    const manifests = buildManifests();
    let character = createDefaultCharacter();

    // Set basic info
    character = {
      ...character,
      name: characterName.trim() || "Nowy Bohater",
      race: selectedRace,
      origin: selectedOrigin,
      class: selectedClass,
      path: selectedPath,
      resources: {
        ...character.resources,
        energyName: getDefaultEnergyResourceNameForClass(selectedClass),
      },
    };

    // Apply all grants
    for (const manifest of manifests) {
      character = applyGrants(character, manifest);
    }

    character.isCreated = true;

    // Commit to store
    const store = useCharacterStore.getState();
    store.importJSON(JSON.stringify(character));
    onComplete();
  };

  return (
    <Stack gap="lg" maw={720} mx="auto">
      <Title order={2} ta="center">
        Tworzenie postaci
      </Title>

      <Stepper
        active={active}
        onStepClick={setActive}
        size="sm"
        allowNextStepsSelect={false}
      >
        {/* Step 1: Race */}
        <Stepper.Step label="Rasa" description="Wybierz rasę">
          <Stack gap="md" mt="md">
            <Autocomplete
              label="Rasa"
              placeholder="Wpisz rasę"
              data={[...WOW_RACES]}
              value={selectedRace}
              onChange={handleRaceChange}
            />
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
        </Stepper.Step>

        {/* Step 2: Origin */}
        <Stepper.Step label="Pochodzenie" description="Wybierz pochodzenie">
          <Stack gap="md" mt="md">
            {originOptions.length > 0 ? (
              <>
                <Autocomplete
                  label="Pochodzenie"
                  placeholder="Wpisz pochodzenie"
                  data={originOptions}
                  value={selectedOrigin}
                  onChange={setSelectedOrigin}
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
        </Stepper.Step>

        {/* Step 3: Class */}
        <Stepper.Step label="Klasa" description="Wybierz klasę">
          <Stack gap="md" mt="md">
            <TextInput
              label="Imię postaci"
              placeholder="Wprowadź imię postaci"
              value={characterName}
              onChange={(e) => setCharacterName(e.currentTarget.value)}
            />
            <Autocomplete
              label="Klasa"
              placeholder="Wpisz klasę"
              data={[...WOW_CLASSES]}
              value={selectedClass}
              onChange={handleClassChange}
            />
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
        </Stepper.Step>

        {/* Step 4: Path */}
        <Stepper.Step label="Ścieżka" description="Wybierz ścieżkę">
          <Stack gap="md" mt="md">
            {pathOptions.length > 0 ? (
              <Autocomplete
                label="Ścieżka klasy"
                placeholder="Wpisz ścieżkę"
                data={pathOptions}
                value={selectedPath}
                onChange={setSelectedPath}
              />
            ) : (
              <Text c="dimmed" ta="center" py="xl">
                {selectedClass
                  ? "Brak ścieżek dla wybranej klasy."
                  : "Najpierw wybierz klasę."}
              </Text>
            )}
            <Text size="xs" c="dimmed">
              Ścieżka jest opcjonalna. Bonusy ze ścieżek będą dostępne w
              przyszłej aktualizacji.
            </Text>
          </Stack>
        </Stepper.Step>

        {/* Step 5: Summary */}
        <Stepper.Completed>
          <Stack gap="md" mt="md">
            <Title order={4} ta="center">
              Podsumowanie
            </Title>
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
                  <Text size="sm">{selectedRace || "—"}</Text>
                </Group>
                {selectedOrigin && (
                  <Group>
                    <Text size="sm" fw={600} w={100}>
                      Pochodzenie:
                    </Text>
                    <Text size="sm">{selectedOrigin}</Text>
                  </Group>
                )}
                <Group>
                  <Text size="sm" fw={600} w={100}>
                    Klasa:
                  </Text>
                  <Text size="sm">{selectedClass || "—"}</Text>
                </Group>
                {selectedPath && (
                  <Group>
                    <Text size="sm" fw={600} w={100}>
                      Ścieżka:
                    </Text>
                    <Text size="sm">{selectedPath}</Text>
                  </Group>
                )}
              </Stack>
            </Paper>

            {/* Combined bonus preview */}
            {raceData && (
              <BonusPreview
                label={`Bonusy rasowe (${selectedRace})`}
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
                label={`Bonusy z pochodzenia (${selectedOrigin})`}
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
                label={`Bonusy klasowe (${selectedClass})`}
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
        </Stepper.Completed>
      </Stepper>

      <Group justify="center" mt="md">
        {active > 0 && (
          <Button variant="default" onClick={prevStep}>
            Wstecz
          </Button>
        )}
        {active < 4 ? (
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
  );
});
