import {
  type RaceAbilityBook,
  type RaceAbilityBookEntry,
} from "@/data/abilities/races/raceAbilityBook";
import { CLASS_NAME } from "@/data/classes";
import type { ClassPathDecisionDefinition } from "@/data/paths/types";
import { RACE_NAME } from "@/data/races";
import type {
  ClassStarterAbilities,
  ClassStartingData,
  SkillGrant,
} from "@/data/starting/classStartingData";
import type { RaceEntry } from "@/data/starting/raceStartingData";
import { statLabel } from "@/domain/character/creation";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import type { Characteristic, ClassId, RaceId } from "@/types/enums";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type ClassPathId,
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
import { memo } from "react";
import classes from "../CharacterCreationWizard.module.css";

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

export const WIZARD_STEP_META = [
  { title: "Rasa", description: "Wybierz rasę" },
  { title: "Pochodzenie", description: "Wybierz pochodzenie" },
  { title: "Klasa", description: "Wybierz klasę" },
  { title: "Ścieżka", description: "Wybierz ścieżkę" },
  { title: "Cechy", description: "Rozdziel wartości bazowe" },
  { title: "Podsumowanie", description: "Sprawdź wybory i utwórz postać" },
] as const;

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
      {Object.keys(stats).length > 0 ? (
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
      ) : null}
      {skills.length > 0 ? (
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
      ) : null}
      {abilities.length > 0 ? (
        <Group gap={6}>
          {abilities.map((a) => (
            <Badge key={a.name} color="grape" variant="light" size="sm">
              {a.name} ({a.isPassive ? "pasywna" : "aktywna"})
            </Badge>
          ))}
        </Group>
      ) : null}
    </Paper>
  );
}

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

interface WizardStepContentProps {
  active: number;
  setActive: (index: number) => void;
  selectedRace: RaceId | "";
  selectedOrigin: string;
  selectedClass: ClassId | "";
  selectedPath: string;
  selectedRaceName: string;
  selectedOriginName: string;
  selectedClassName: string;
  selectedPathName: string;
  characterName: string;
  setCharacterName: (value: string) => void;
  chosenStat: string;
  setChosenStat: (value: string) => void;
  chosenAbility: string;
  setChosenAbility: (value: string) => void;
  advancedChoiceIdx: number;
  setAdvancedChoiceIdx: (value: number) => void;
  handleRaceChange: (value: string) => void;
  handleClassChange: (value: string) => void;
  setSelectedOrigin: (value: string) => void;
  setSelectedPath: (value: string) => void;
  raceData: RaceEntry | null;
  raceAbilityBook: RaceAbilityBook | null;
  originOptions: Array<{ id: string; name: string }>;
  originData: {
    stats: Partial<Record<string, number>>;
    skills: SkillGrant[];
  } | null;
  originAbilities: readonly RaceAbilityBookEntry[];
  classStartingData: ClassStartingData | null;
  classStarterAbilities: ClassStarterAbilities;
  pathOptions: Array<{ value: ClassPathId; label: string }>;
  level1PathDecision: ClassPathDecisionDefinition | null;
  hasChoiceAtLevel1: boolean;
  baseCharacteristics: Record<Characteristic, number | null>;
  getBaseValueOptions: (
    characteristic: Characteristic,
  ) => Array<{ value: string; label: string }>;
  setBaseCharacteristicValue: (
    characteristic: Characteristic,
    value: string | null,
  ) => void;
  showUntestedRaceAlert: boolean;
  showUntestedClassAlert: boolean;
  showUntestedPathAlert: boolean;
  canGoNext: (step: number) => boolean;
  prevStep: () => void;
  nextStep: () => void;
  handleCreate: () => void;
}

export const WizardStepContent = memo(function WizardStepContent({
  active,
  setActive,
  selectedRace,
  selectedOrigin,
  selectedClass,
  selectedPath,
  selectedRaceName,
  selectedOriginName,
  selectedClassName,
  selectedPathName,
  characterName,
  setCharacterName,
  chosenStat,
  setChosenStat,
  chosenAbility,
  setChosenAbility,
  advancedChoiceIdx,
  setAdvancedChoiceIdx,
  handleRaceChange,
  handleClassChange,
  setSelectedOrigin,
  setSelectedPath,
  raceData,
  raceAbilityBook,
  originOptions,
  originData,
  originAbilities,
  classStartingData,
  classStarterAbilities,
  pathOptions,
  level1PathDecision,
  hasChoiceAtLevel1,
  baseCharacteristics,
  getBaseValueOptions,
  setBaseCharacteristicValue,
  showUntestedRaceAlert,
  showUntestedClassAlert,
  showUntestedPathAlert,
  canGoNext,
  prevStep,
  nextStep,
  handleCreate,
}: WizardStepContentProps) {
  return (
    <Stack gap="lg">
      <Group justify="space-between" align="flex-start" gap="md">
        <Box>
          <Text className={classes.stepLabel}>
            Krok {active + 1} z {WIZARD_STEP_META.length}
          </Text>
          <Text fw={700} size="lg">
            {WIZARD_STEP_META[active].title}
          </Text>
          <Text size="sm" c="dimmed">
            {WIZARD_STEP_META[active].description}
          </Text>
        </Box>
        <Group gap={6} className={classes.stepDots}>
          {WIZARD_STEP_META.map((step, index) => (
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

      {active === 0 ? (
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
          {showUntestedRaceAlert ? (
            <Alert
              variant="light"
              color="red"
              title="Uwaga: rasa w trakcie testów"
            >
              Ta rasa nie jest jeszcze w pełni przetestowana. Przetestowane
              rasy: Sethrakowie, Ludzie, Draenei.
            </Alert>
          ) : null}
          {raceData && raceAbilityBook ? (
            <BonusPreview
              label="Bonusy rasowe"
              stats={raceData.base.stats}
              skills={raceData.base.skills}
              abilities={raceAbilityBook.baseAbilities.map((a) => ({
                name: a.name,
                isPassive: a.isPassive,
              }))}
            />
          ) : null}
        </Stack>
      ) : null}

      {active === 1 ? (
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
              {originData ? (
                <BonusPreview
                  label="Bonusy z pochodzenia"
                  stats={originData.stats}
                  skills={originData.skills}
                  abilities={originAbilities.map((a) => ({
                    name: a.name,
                    isPassive: a.isPassive,
                  }))}
                />
              ) : null}
            </>
          ) : (
            <Text c="dimmed" ta="center" py="xl">
              Wybrana rasa nie posiada wariantów pochodzenia. Przejdź dalej.
            </Text>
          )}
        </Stack>
      ) : null}

      {active === 2 ? (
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
          {showUntestedClassAlert ? (
            <Alert
              variant="light"
              color="red"
              title="Uwaga: klasa w trakcie testów"
            >
              Ta klasa nie jest jeszcze w pełni przetestowana. Przetestowane
              klasy: Druid, Wojownik, Łotr.
            </Alert>
          ) : null}
          {classStartingData ? (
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
              {classStartingData.choiceStats ? (
                <Paper p="sm" withBorder>
                  <ClassStatChoice
                    choiceStats={classStartingData.choiceStats}
                    chosenStat={chosenStat}
                    setChosenStat={setChosenStat}
                  />
                </Paper>
              ) : null}
              {classStarterAbilities.choiceGroup.length > 0 ? (
                <Paper p="sm" withBorder>
                  <ClassAbilityChoice
                    choiceGroup={classStarterAbilities.choiceGroup}
                    chosenAbility={chosenAbility}
                    setChosenAbility={setChosenAbility}
                  />
                </Paper>
              ) : null}
              {classStartingData.advancedSkillChoice ? (
                <Paper p="sm" withBorder>
                  <ClassAdvancedSkillChoice
                    advancedSkillChoice={classStartingData.advancedSkillChoice}
                    advancedChoiceIdx={advancedChoiceIdx}
                    setAdvancedChoiceIdx={setAdvancedChoiceIdx}
                  />
                </Paper>
              ) : null}
              {classStartingData.freePUBasic > 0 ? (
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
              ) : null}
            </>
          ) : null}
        </Stack>
      ) : null}

      {active === 3 ? (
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
              {showUntestedPathAlert ? (
                <Alert
                  variant="light"
                  color="red"
                  title="Ta ścieżka nie jest jeszcze wspierana"
                >
                  Ta ścieżka nie jest jeszcze w pełni przetestowana.
                  Przetestowane ścieżki: Druid Kła, Gladiator, Truciciel.
                </Alert>
              ) : null}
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
                  Ta ścieżka nie ma osobnych bonusów lub wyborów na poziomie 1.
                  Zapiszemy sam wybór ścieżki.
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
      ) : null}

      {active === 4 ? (
        <Stack gap="md">
          <Text size="sm">
            Na początku tworzenia postaci musisz określić wartości swoich Cech.
            Wybieraj spośród podanych poniżej wartości i rozdysponowuj je dla
            poszczególnych Cech.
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
                      {characteristic} ({CHARACTERISTIC_NAMES[characteristic]})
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
      ) : null}

      {active === 5 ? (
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
                <Text size="sm">{characterName.trim() || "Nowy Bohater"}</Text>
              </Group>
              <Group>
                <Text size="sm" fw={600} w={100}>
                  Rasa:
                </Text>
                <Text size="sm">{selectedRaceName || "—"}</Text>
              </Group>
              {selectedOrigin ? (
                <Group>
                  <Text size="sm" fw={600} w={100}>
                    Pochodzenie:
                  </Text>
                  <Text size="sm">{selectedOriginName}</Text>
                </Group>
              ) : null}
              <Group>
                <Text size="sm" fw={600} w={100}>
                  Klasa:
                </Text>
                <Text size="sm">{selectedClassName || "—"}</Text>
              </Group>
              {selectedPath ? (
                <Group>
                  <Text size="sm" fw={600} w={100}>
                    Ścieżka:
                  </Text>
                  <Text size="sm">{selectedPathName}</Text>
                </Group>
              ) : null}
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

          {raceData ? (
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
          ) : null}
          {originData ? (
            <BonusPreview
              label={`Bonusy z pochodzenia (${selectedOriginName})`}
              stats={originData.stats}
              skills={originData.skills}
              abilities={originAbilities.map((a) => ({
                name: a.name,
                isPassive: a.isPassive,
              }))}
            />
          ) : null}
          {classStartingData ? (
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
          ) : null}
        </Stack>
      ) : null}

      <Group justify="space-between" mt="sm">
        <Button variant="default" onClick={prevStep} disabled={active === 0}>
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
  );
});
