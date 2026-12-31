/**
 * Why: the content of each creation wizard step (race, origin, class, path, characteristics, summary),
 * all read from the handbook: lists from the identity index, effects and picks from HANDBOOK_GRANTS,
 * prose and fields from the entry data.
 * Use in: CharacterCreationWizard, which owns the state, the step rail and the bottom bar.
 */
import { RACE_IDS } from "@/components/shared/handbookArt";
import type { ClassStarterKit, StarterKitSelections } from "@/data/starterKits";
import type { SupportedId } from "@/data/support/types";
import { classSchoolIds } from "@/domain/abilities/handbookAbilities";
import { characteristicUse } from "@/domain/character/characteristicUse";
import {
  type BaseCharacteristics,
  recommendedCharacteristics,
} from "@/domain/character/creation";
import {
  type IdentityOption,
  classOptions,
  identityName,
  originOptionsOf,
  pathOptionsOf,
} from "@/domain/character/creationOptions";
import { formulaValuesOf } from "@/domain/character/formulaValues";
import { startingNumbers } from "@/domain/character/startingNumbers";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import type { Character } from "@/types/character";
import { Card, EmptyState, MarkerList, ScrollShade, Title } from "@/ui";
import { handbook } from "@/wiki/lib/handbookIndex";
import { memo, useMemo } from "react";
import { CharacteristicAssigner } from "./CharacteristicAssigner";
import {
  DetailSection,
  IdentityDetails,
  type IdentityProse,
} from "./IdentityDetails";
import { OptionStep } from "./OptionStep";
import { PathLevels } from "./PathLevels";
import { StarterKitChoice } from "./StarterKitChoice";
import { StartingNumbers } from "./StartingNumbers";
import s from "./WizardStepContent.module.css";
import { WizardSummaryStep } from "./WizardSummaryStep";

const RACES = RACE_IDS.map((id) => ({ id, name: identityName(id) }));
const CLASSES = classOptions();

export const identityProse = (entryId: string) =>
  handbook.byId.get(entryId) as IdentityProse | undefined;

/** "taur" finds "Taureni", "krolestwo" finds "Królestwo". */
const searchable = (text: string) =>
  text
    .toLowerCase()
    .replaceAll("ł", "l")
    .normalize("NFD")
    .replace(/\p{M}/gu, "");

export interface WizardStepContentProps {
  active: number;
  /** Narrows the races by name. */
  search: string;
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
  baseCharacteristics: BaseCharacteristics;
  setBaseCharacteristics: (values: BaseCharacteristics) => void;
  characterName: string;
  setCharacterName: (value: string) => void;
  /** The character "Utwórz" would create with the current picks. */
  preview: Character;
  /** The same character with the class's recommended characteristics. */
  recommendedPreview: Character;
  /** What this step still needs before the next one. */
  missing: string | null;
  nextStep: () => void;
}

export const WizardStepContent = memo(function WizardStepContent(
  props: WizardStepContentProps,
) {
  const {
    active,
    picks,
    onPick,
    missing,
    nextStep,
    preview,
    recommendedPreview,
    classId,
  } = props;
  const values = useMemo(
    () => (classId ? formulaValuesOf(preview) : null),
    [classId, preview],
  );
  // Which abilities there are does not depend on the split.
  const use = useMemo(
    () => (active === 4 ? characteristicUse(recommendedPreview) : null),
    [active, recommendedPreview],
  );
  const step = { missing, onNext: nextStep };
  const details = <Id extends SupportedId>(
    options: readonly IdentityOption<Id>[],
    id: string,
    children?: React.ReactNode,
  ) => {
    const option = options.find((it) => it.id === id);
    return option ? (
      <IdentityDetails
        key={option.id}
        entryId={option.id}
        name={option.name}
        prose={identityProse(option.id)}
        picks={picks}
        identityIds={[props.raceId, props.originId, classId]}
        onPick={onPick}
        values={values}
      >
        {children}
      </IdentityDetails>
    ) : null;
  };

  switch (active) {
    case 0: {
      const query = searchable(props.search.trim());
      const found = RACES.filter(({ name }) =>
        searchable(name).includes(query),
      );
      return found.length ? (
        <OptionStep
          label="Rasa"
          shape="small"
          options={found}
          value={props.raceId}
          onChange={props.onRaceChange}
          details={details(RACES, props.raceId)}
          invitation="Wskaż portret, by poznać rasę"
          {...step}
        />
      ) : (
        <EmptyState>Żadna rasa nie pasuje do „{props.search}”.</EmptyState>
      );
    }
    case 1: {
      const origins = originOptionsOf(props.raceId);
      return (
        <OptionStep
          label="Pochodzenie"
          options={origins}
          value={props.originId}
          onChange={props.setOriginId}
          details={details(origins, props.originId)}
          invitation="Wskaż pochodzenie, by je poznać"
          {...step}
        />
      );
    }
    case 2:
      return (
        <OptionStep
          label="Klasa"
          shape="wide"
          options={CLASSES}
          value={classId}
          onChange={props.onClassChange}
          details={details(
            CLASSES,
            classId,
            <>
              <DetailSection title="Księgi zdolności">
                <MarkerList>
                  {classSchoolIds(classId).map((id) => (
                    <span key={id}>
                      {(handbook.byId.get(id) as { name?: string })?.name ?? id}
                    </span>
                  ))}
                </MarkerList>
              </DetailSection>
              {props.starterKit ? (
                <StarterKitChoice
                  kit={props.starterKit}
                  included={props.includeStarterKit}
                  setIncluded={props.setIncludeStarterKit}
                  selections={props.starterKitSelections}
                  setSelection={props.setStarterKitSelection}
                />
              ) : null}
            </>,
          )}
          invitation="Wskaż klasę, by zobaczyć, z czym zaczyna"
          {...step}
        />
      );
    case 3: {
      const paths = pathOptionsOf(classId);
      return (
        <OptionStep
          label="Ścieżka klasy"
          options={paths}
          value={props.pathId}
          onChange={props.setPathId}
          details={details(
            paths,
            props.pathId,
            <PathLevels pathId={props.pathId} values={values} />,
          )}
          invitation="Wskaż ścieżkę, by zobaczyć, dokąd prowadzi"
          {...step}
        />
      );
    }
    case 4: {
      const derived = deriveCharacter(preview);
      return (
        <ScrollShade
          onPage
          className={s.column}
          scrollerClassName={s.columnScroller}
        >
          <div className={s.split}>
            <CharacteristicAssigner
              use={use}
              values={props.baseCharacteristics}
              recommended={recommendedCharacteristics(classId)}
              className={identityName(classId)}
              derived={derived}
              um={formulaValuesOf(preview)?.UM}
              onChange={props.setBaseCharacteristics}
            />
            <Card padding="lg" className={s.numbers}>
              <Title order={3} className={s.heading}>
                Co z tego wychodzi
              </Title>
              <StartingNumbers
                numbers={startingNumbers(preview)}
                compared={startingNumbers(props.recommendedPreview)}
              />
            </Card>
          </div>
        </ScrollShade>
      );
    }
    default:
      return (
        <ScrollShade
          onPage
          className={s.column}
          scrollerClassName={s.columnScroller}
        >
          <WizardSummaryStep
            characterName={props.characterName}
            setCharacterName={props.setCharacterName}
            preview={preview}
          />
        </ScrollShade>
      );
  }
});
