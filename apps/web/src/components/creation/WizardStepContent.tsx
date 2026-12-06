/**
 * Why: the creation wizard's steps (race, origin, class, path, characteristics, summary), all read
 * from the handbook: lists from the identity index, effects and picks from HANDBOOK_GRANTS, prose and
 * fields from the lazily loaded entry data.
 * Use in: CharacterCreationWizard (which owns the state).
 */
import type { ClassStarterKit, StarterKitSelections } from "@/data/starterKits";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import {
  classOptions,
  originOptionsOf,
  pathOptionsOf,
  raceOptions,
} from "@/domain/character/creationOptions";
import { pathLevelsOf } from "@/domain/engine/progression";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import type { Character } from "@/types/character";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type Characteristic,
} from "@/types/enums";
import {
  Button,
  Card,
  Group,
  Select,
  SimpleGrid,
  Stack,
  Text,
  Tooltip,
} from "@/ui";
import { memo } from "react";
import { IdentityCardPicker } from "./IdentityCardPicker";
import { IdentityDetails, type IdentityProse } from "./IdentityDetails";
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

const RACES = raceOptions();
const CLASSES = classOptions();
export const LAST_STEP = 5;

const Placeholder = ({ children }: { children: React.ReactNode }) => (
  <Text color="muted" align="center" style={{ paddingBlock: "var(--sp-xl)" }}>
    {children}
  </Text>
);

/** Level 1 of the path: what it gives at once, or the pick made later on the class tab. */
const PathLevelOne = ({ pathId }: { pathId: string }) => {
  const level = pathLevelsOf(pathId).find((entry) => entry.level === 1);
  if (!level)
    return (
      <Text size="sm" color="muted">
        Ta ścieżka nie ma osobnych bonusów ani wyborów na poziomie 1.
      </Text>
    );
  return (
    <Stack gap="xs">
      <Text size="sm" weight="semibold">
        {level.choose
          ? `Poziom 1: wybierzesz ${level.choose} z ${level.options.length} (na karcie Klasa po utworzeniu postaci)`
          : "Poziom 1: ścieżka przyznaje automatycznie"}
      </Text>
      {level.options.map((optionId) => (
        <Text key={optionId} size="sm" color="muted">
          • {handbookAbility(optionId)?.name ?? optionId}
        </Text>
      ))}
    </Stack>
  );
};

export interface WizardStepContentProps {
  active: number;
  setActive: (index: number) => void;
  /** Handbook entry prose by id; undefined while the handbook loads. */
  prose: (entryId: string) => IdentityProse | undefined;
  raceId: string;
  onRaceChange: (raceId: string) => void;
  originId: string;
  setOriginId: (originId: string) => void;
  classId: string;
  onClassChange: (classId: string) => void;
  pathId: string;
  setPathId: (pathId: string) => void;
  /** Picks inside race/origin/class grants, by `choiceKey`. */
  picks: Readonly<Record<string, string>>;
  onPick: (key: string, optionId: string) => void;
  starterKit: ClassStarterKit | null;
  includeStarterKit: boolean;
  setIncludeStarterKit: (value: boolean) => void;
  starterKitSelections: StarterKitSelections;
  setStarterKitSelection: (choiceId: string, optionId: string) => void;
  baseCharacteristics: Record<Characteristic, number | null>;
  getBaseValueOptions: (
    characteristic: Characteristic,
  ) => Array<{ value: string; label: string }>;
  setBaseCharacteristicValue: (
    characteristic: Characteristic,
    value: string | null,
  ) => void;
  characterName: string;
  setCharacterName: (value: string) => void;
  /** The character "Utwórz" would create; null until the handbook has loaded. */
  preview: Character | null;
  canGoNext: (step: number) => boolean;
  prevStep: () => void;
  nextStep: () => void;
  handleCreate: () => void;
}

export const WizardStepContent = memo(function WizardStepContent(
  props: WizardStepContentProps,
) {
  const { active, prose, picks, onPick } = props;
  const origins = originOptionsOf(props.raceId);
  const paths = pathOptionsOf(props.classId);

  return (
    <Stack gap="lg">
      <WizardStepHeader active={active} setActive={props.setActive} />

      {active === 0 ? (
        <Stack gap="md">
          <Select
            label="Rasa"
            options={[
              { value: "", label: "Wybierz rasę…", disabled: true },
              ...RACES.map((race) => ({ value: race.id, label: race.name })),
            ]}
            value={props.raceId}
            onChange={props.onRaceChange}
          />
          {props.raceId ? (
            <IdentityDetails
              entryId={props.raceId}
              prose={prose(props.raceId)}
              picks={picks}
              onPick={onPick}
            />
          ) : null}
        </Stack>
      ) : null}

      {active === 1 ? (
        <Stack gap="md">
          {origins.length > 0 ? (
            <>
              <IdentityCardPicker
                label="Pochodzenie"
                options={origins}
                value={props.originId}
                onChange={props.setOriginId}
              />
              {props.originId ? (
                <IdentityDetails
                  entryId={props.originId}
                  prose={prose(props.originId)}
                  picks={picks}
                  onPick={onPick}
                />
              ) : (
                <Text size="sm" color="muted">
                  Pochodzenie jest opcjonalne: możesz przejść dalej bez wyboru.
                </Text>
              )}
            </>
          ) : (
            <Placeholder>
              Wybrana rasa nie ma wariantów pochodzenia. Przejdź dalej.
            </Placeholder>
          )}
        </Stack>
      ) : null}

      {active === 2 ? (
        <Stack gap="md">
          <IdentityCardPicker
            label="Klasa"
            options={CLASSES}
            value={props.classId}
            onChange={props.onClassChange}
          />
          {props.classId ? (
            <IdentityDetails
              entryId={props.classId}
              prose={prose(props.classId)}
              picks={picks}
              onPick={onPick}
            >
              {props.starterKit ? (
                <StarterKitChoice
                  kit={props.starterKit}
                  included={props.includeStarterKit}
                  setIncluded={props.setIncludeStarterKit}
                  selections={props.starterKitSelections}
                  setSelection={props.setStarterKitSelection}
                />
              ) : null}
            </IdentityDetails>
          ) : null}
        </Stack>
      ) : null}

      {active === 3 ? (
        <Stack gap="md">
          {paths.length > 0 ? (
            <>
              <IdentityCardPicker
                label="Ścieżka klasy"
                options={paths}
                value={props.pathId}
                onChange={props.setPathId}
              />
              {props.pathId ? (
                <Card surface="inset" padding="md">
                  <PathLevelOne pathId={props.pathId} />
                </Card>
              ) : (
                <Text size="sm" color="muted">
                  Wybór ścieżki jest wymagany. Wybierz ją, aby zobaczyć, co daje
                  na poziomie 1.
                </Text>
              )}
            </>
          ) : (
            <Placeholder>
              {props.classId
                ? "Brak ścieżek dla wybranej klasy."
                : "Najpierw wybierz klasę."}
            </Placeholder>
          )}
        </Stack>
      ) : null}

      {active === 4 ? (
        <Stack gap="md">
          <Text size="sm">
            Rozdziel poniższe wartości między Cechy (każdą wartość z puli
            przypisujesz raz):
          </Text>
          <Text weight="semibold">14, 16, 18, 18, 20, 20, 22, 22, 24</Text>
          <SimpleGrid minColWidth={240} spacing="sm">
            {CHARACTERISTICS.map((characteristic) => (
              <Group
                key={characteristic}
                justify="space-between"
                gap="sm"
                wrap="nowrap"
              >
                <Tooltip
                  label={CHARACTERISTIC_TOOLTIPS[characteristic]}
                  width={460}
                >
                  <Text size="sm" weight="medium" style={{ cursor: "help" }}>
                    {characteristic} ({CHARACTERISTIC_NAMES[characteristic]})
                  </Text>
                </Tooltip>
                <Select
                  aria-label={`${characteristic} (${CHARACTERISTIC_NAMES[characteristic]})`}
                  options={[
                    { value: "", label: "—" },
                    ...props.getBaseValueOptions(characteristic),
                  ]}
                  value={String(
                    props.baseCharacteristics[characteristic] ?? "",
                  )}
                  onChange={(value) =>
                    props.setBaseCharacteristicValue(
                      characteristic,
                      value === "" ? null : value,
                    )
                  }
                  style={{ width: 110, flexShrink: 0 }}
                />
              </Group>
            ))}
          </SimpleGrid>
        </Stack>
      ) : null}

      {active === LAST_STEP ? (
        <WizardSummaryStep
          characterName={props.characterName}
          setCharacterName={props.setCharacterName}
          preview={props.preview}
        />
      ) : null}

      <Group style={{ marginTop: "var(--sp-sm)" }} justify="space-between">
        <Button
          variant="default"
          onClick={props.prevStep}
          disabled={active === 0}
        >
          Wstecz
        </Button>
        {active < LAST_STEP ? (
          <Button onClick={props.nextStep} disabled={!props.canGoNext(active)}>
            Dalej
          </Button>
        ) : (
          <Button
            onClick={props.handleCreate}
            tone="success"
            size="md"
            disabled={!props.preview}
          >
            Utwórz postać
          </Button>
        )}
      </Group>
    </Stack>
  );
});
