/** Renders the wizard steps using handbook identity labels and the selected class's starter kit. */
import { ZandalariLoaPicker } from "@/components/shared/ZandalariLoaPicker/ZandalariLoaPicker";
import {
  type RaceAbilityBook,
  type RaceAbilityBookEntry,
} from "@/data/abilities/races/types";
import {
  type ClassStarterKit,
  type StarterKitSelections,
} from "@/data/starting/classStarterKits";
import type {
  ClassStarterAbilities,
  ClassStartingData,
  SkillGrant,
} from "@/data/starting/classStartingData";
import type { RaceEntry } from "@/data/starting/raceStartingData";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { statLabel } from "@/domain/character/creation";
import type { ZandalariLoaId } from "@/domain/character/zandalariLoa";
import { fuzzyComboboxFilter } from "@/lib/fuzzy";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import {
  WOW_CLASS_NAMES_BY_ID,
  WOW_RACE_NAMES_BY_ID,
} from "@/lib/wowReferenceData";
import type { Characteristic, ClassId, RaceId } from "@/types/enums";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type ClassPathId,
} from "@/types/enums";
import { Badge, Box, Button, Card, Group, Stack, Text, Tooltip } from "@/ui";
import { Alert, Radio, Select } from "@mantine/core";
import { memo } from "react";
import { StarterKitChoice } from "./StarterKitChoice";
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
    <Card surface="inset" padding="sm">
      <Text size="sm" weight="semibold" style={{ marginBottom: 4 }}>
        {label}
      </Text>
      {Object.keys(stats).length > 0 ? (
        <Group style={{ marginBottom: 4 }} gap={6}>
          {Object.entries(stats).map(([stat, bonus]) => {
            const val = bonus ?? 0;
            return (
              <Badge
                key={stat}
                tone={val > 0 ? "info" : "danger"}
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
        <Group style={{ marginBottom: 4 }} gap={6}>
          {skills.map((sg) => (
            <Badge
              key={`${sg.skillKey}:${sg.rank}`}
              tone="success"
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
            <Badge key={a.name} tone="magic" variant="light" size="sm">
              {a.name} ({a.isPassive ? "pasywna" : "aktywna"})
            </Badge>
          ))}
        </Group>
      ) : null}
    </Card>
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
      <Text size="sm" weight="medium" style={{ marginBottom: 4 }}>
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
      <Text size="sm" weight="medium" style={{ marginBottom: 4 }}>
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
      <Text size="sm" weight="medium" style={{ marginBottom: 4 }}>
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
  zandalariLoa: ZandalariLoaId | null;
  setZandalariLoa: (value: ZandalariLoaId) => void;
  includeStarterKit: boolean;
  setIncludeStarterKit: (value: boolean) => void;
  starterKit: ClassStarterKit | null;
  starterKitSelections: StarterKitSelections;
  setStarterKitSelection: (choiceId: string, optionId: string) => void;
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
  /** Handbook path level 1 (`choose` unset: it gives all its options). */
  level1PathLevel: { choose?: number; options: readonly string[] } | null;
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
  isSelectedPathManual: boolean;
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
  zandalariLoa,
  setZandalariLoa,
  includeStarterKit,
  setIncludeStarterKit,
  starterKit,
  starterKitSelections,
  setStarterKitSelection,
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
  level1PathLevel,
  hasChoiceAtLevel1,
  baseCharacteristics,
  getBaseValueOptions,
  setBaseCharacteristicValue,
  showUntestedRaceAlert,
  showUntestedClassAlert,
  showUntestedPathAlert,
  isSelectedPathManual,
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
            data={Object.entries(WOW_RACE_NAMES_BY_ID).map(([id, name]) => ({
              value: id,
              label: name,
            }))}
            value={selectedRace}
            onChange={(value) => handleRaceChange(value ?? "")}
            searchable
            filter={fuzzyComboboxFilter}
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
          {selectedRace === "race:trolle_zandalari" ? (
            <ZandalariLoaPicker
              value={zandalariLoa}
              onChange={setZandalariLoa}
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
                filter={fuzzyComboboxFilter}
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
            <Text
              color="muted"
              align="center"
              style={{ paddingBlock: "var(--sp-xl)" }}
            >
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
            data={Object.entries(WOW_CLASS_NAMES_BY_ID).map(([id, name]) => ({
              value: id,
              label: name,
            }))}
            value={selectedClass}
            onChange={(value) => handleClassChange(value ?? "")}
            searchable
            filter={fuzzyComboboxFilter}
            clearable={false}
          />
          {showUntestedClassAlert ? (
            <Card surface="inset" padding="md" role="alert">
              <Stack gap="xs">
                <Text size="sm" weight="semibold" color="danger">
                  Uwaga: klasa w trakcie testów
                </Text>
                <Text size="sm" color="muted">
                  Ta klasa nie jest jeszcze w pełni przetestowana. Przetestowane
                  klasy: Druid, Wojownik, Łotr.
                </Text>
              </Stack>
            </Card>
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
                <Card surface="inset" padding="sm">
                  <ClassStatChoice
                    choiceStats={classStartingData.choiceStats}
                    chosenStat={chosenStat}
                    setChosenStat={setChosenStat}
                  />
                </Card>
              ) : null}
              {classStarterAbilities.choiceGroup.length > 0 ? (
                <Card surface="inset" padding="sm">
                  <ClassAbilityChoice
                    choiceGroup={classStarterAbilities.choiceGroup}
                    chosenAbilityId={chosenAbilityId}
                    setChosenAbilityId={setChosenAbilityId}
                  />
                </Card>
              ) : null}
              {classStartingData.advancedSkillChoice ? (
                <Card surface="inset" padding="sm">
                  <ClassAdvancedSkillChoice
                    advancedSkillChoice={classStartingData.advancedSkillChoice}
                    advancedChoiceIdx={advancedChoiceIdx}
                    setAdvancedChoiceIdx={setAdvancedChoiceIdx}
                  />
                </Card>
              ) : null}
              {starterKit ? (
                <Card surface="inset" padding="sm">
                  <StarterKitChoice
                    kit={starterKit}
                    included={includeStarterKit}
                    setIncluded={setIncludeStarterKit}
                    selections={starterKitSelections}
                    setSelection={setStarterKitSelection}
                  />
                </Card>
              ) : null}
              {classStartingData.freePUBasic > 0 ? (
                <Card surface="inset" padding="sm">
                  <Group gap="xs">
                    <Text size="sm" weight="medium">
                      Darmowe PU na umiejętności podstawowe:
                    </Text>
                    <Badge tone="info" variant="filled" size="lg">
                      +{classStartingData.freePUBasic} PU
                    </Badge>
                  </Group>
                  <Text size="xs" color="muted" style={{ marginTop: 4 }}>
                    Wydaj je ręcznie w zakładce Umiejętności po utworzeniu
                    postaci.
                  </Text>
                </Card>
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
                filter={fuzzyComboboxFilter}
                clearable={false}
              />
              {isSelectedPathManual ? (
                <Card surface="inset" padding="md">
                  <Stack gap="xs">
                    <Text size="sm" weight="semibold">
                      Ścieżka prowadzona ręcznie
                    </Text>
                    <Text size="sm" color="muted">
                      Po utworzeniu postaci dodawaj bonusy i zdolności tej
                      ścieżki ręcznie według podręcznika.
                    </Text>
                  </Stack>
                </Card>
              ) : showUntestedPathAlert ? (
                <Alert
                  variant="light"
                  color="red"
                  title="Ta ścieżka nie jest jeszcze wspierana"
                >
                  Ta ścieżka nie jest jeszcze w pełni przetestowana.
                  Przetestowane ścieżki: Druid Kła, Gladiator, Truciciel.
                </Alert>
              ) : null}
              {isSelectedPathManual ? null : !selectedPath.trim() ? (
                <Text size="xs" color="muted">
                  Wybierz ścieżkę, aby zobaczyć informacje o bonusach na
                  poziomie 1.
                </Text>
              ) : level1PathLevel ? (
                <Card surface="inset" padding="sm">
                  <Stack gap="xs">
                    <Text size="sm" weight="semibold">
                      {hasChoiceAtLevel1
                        ? "Startowa decyzja ścieżki"
                        : "Startowe bonusy ścieżki"}
                    </Text>
                    <Text size="sm">
                      {hasChoiceAtLevel1
                        ? `Na poziomie 1 wybierzesz ${level1PathLevel.choose} z ${level1PathLevel.options.length} (na karcie Klasa po utworzeniu postaci):`
                        : "Ta ścieżka przyznaje automatycznie na poziomie 1:"}
                    </Text>
                    <Stack gap={6}>
                      {level1PathLevel.options.map((optionId) => (
                        <Text key={optionId} size="xs" color="muted">
                          • {handbookAbility(optionId)?.name ?? optionId}
                        </Text>
                      ))}
                    </Stack>
                  </Stack>
                </Card>
              ) : (
                <Text size="xs" color="muted">
                  Ta ścieżka nie ma osobnych bonusów lub wyborów na poziomie 1.
                  Zapiszemy sam wybór ścieżki.
                </Text>
              )}
            </>
          ) : (
            <Text
              color="muted"
              align="center"
              style={{ paddingBlock: "var(--sp-xl)" }}
            >
              {selectedClass
                ? "Brak ścieżek dla wybranej klasy."
                : "Najpierw wybierz klasę."}
            </Text>
          )}
          <Text size="xs" color="muted">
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
          <Text weight="semibold">14, 16, 18, 18, 20, 20, 22, 22, 24</Text>

          <Card surface="inset" padding="sm">
            <Stack gap="xs">
              {CHARACTERISTICS.map((characteristic) => (
                <Group key={characteristic} justify="space-between" grow>
                  <Tooltip
                    label={CHARACTERISTIC_TOOLTIPS[characteristic]}
                    width={460}
                  >
                    <Text size="sm" weight="medium" style={{ cursor: "help" }}>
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
          </Card>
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

      <Group style={{ marginTop: "var(--sp-sm)" }} justify="space-between">
        <Button variant="default" onClick={prevStep} disabled={active === 0}>
          Wstecz
        </Button>
        {active < 5 ? (
          <Button onClick={nextStep} disabled={!canGoNext(active)}>
            Dalej
          </Button>
        ) : (
          <Button onClick={handleCreate} tone="success" size="md">
            Utwórz postać
          </Button>
        )}
      </Group>
    </Stack>
  );
});
