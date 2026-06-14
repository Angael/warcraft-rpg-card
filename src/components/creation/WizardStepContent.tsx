import { BetterTooltip } from "@/components/ui/BetterTooltip";
import {
  type RaceAbilityBook,
  type RaceAbilityBookEntry,
} from "@/data/abilities/races/types";
import { CLASS_NAME } from "@/data/classes";
import type { ClassPathDecisionDefinition } from "@/data/paths/types";
import { RACE_NAME } from "@/data/races";
import type {
  ClassStarterAbilities,
  ClassStartingData,
  SkillGrant,
} from "@/data/starting/classStartingData";
import type { RaceEntry } from "@/data/starting/raceStartingData";
import {
  TESTED_CLASS_IDS,
  TESTED_RACE_IDS,
  statLabel,
} from "@/domain/character/creation";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import type { Characteristic, ClassId, RaceId } from "@/types/enums";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type ClassPathId,
  isClassId,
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
} from "@mantine/core";
import { memo } from "react";
import { WizardStepHeader } from "./WizardStepHeader";
import { WizardSummaryStep } from "./WizardSummaryStep";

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

const notReadyLabel = (label: string): string => `${label} (niegotowe)`;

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
  chosenAbilityId,
  setChosenAbilityId,
}: {
  choiceGroup: ClassStarterAbilities["choiceGroup"];
  chosenAbilityId: string;
  setChosenAbilityId: (v: string) => void;
}) {
  if (choiceGroup.length === 0) return null;
  return (
    <Box>
      <Text size="sm" fw={500} mb={4}>
        Wybierz zdolność:
      </Text>
      <Radio.Group value={chosenAbilityId} onChange={setChosenAbilityId}>
        <Stack gap={4}>
          {choiceGroup.map((a) => (
            <Radio
              key={a.id}
              value={a.id}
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
  chosenAbilityId: string;
  setChosenAbilityId: (value: string) => void;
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
  chosenAbilityId,
  setChosenAbilityId,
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
      <WizardStepHeader active={active} setActive={setActive} />

      {active === 0 ? (
        <Stack gap="md">
          <Select
            key="creator-race-select"
            label="Rasa"
            placeholder="Wybierz rasę"
            data={Object.entries(RACE_NAME).map(([id, name]) => ({
              value: id,
              label:
                isRaceId(id) && TESTED_RACE_IDS.has(id)
                  ? name
                  : notReadyLabel(name),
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
              label:
                isClassId(id) && TESTED_CLASS_IDS.has(id)
                  ? name
                  : notReadyLabel(name),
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
                    chosenAbilityId={chosenAbilityId}
                    setChosenAbilityId={setChosenAbilityId}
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
                  <BetterTooltip
                    label={CHARACTERISTIC_TOOLTIPS[characteristic]}
                    multiline
                    maw={460}
                  >
                    <Text size="sm" fw={500} style={{ cursor: "help" }}>
                      {characteristic} ({CHARACTERISTIC_NAMES[characteristic]})
                    </Text>
                  </BetterTooltip>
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
        <WizardSummaryStep
          characterName={characterName}
          setCharacterName={setCharacterName}
          selectedRaceName={selectedRaceName}
          selectedOrigin={selectedOrigin}
          selectedOriginName={selectedOriginName}
          selectedClassName={selectedClassName}
          selectedPath={selectedPath}
          selectedPathName={selectedPathName}
          baseCharacteristics={baseCharacteristics}
          raceData={raceData}
          raceAbilityBook={raceAbilityBook}
          originData={originData}
          originAbilities={originAbilities}
          classStartingData={classStartingData}
          classStarterAbilities={classStarterAbilities}
          chosenStat={chosenStat}
          chosenAbilityId={chosenAbilityId}
          advancedChoiceIdx={advancedChoiceIdx}
        />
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
