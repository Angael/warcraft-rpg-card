/**
 * Why: the wizard's last step: the finished character as derive() will build it. Its portrait and name,
 * numbers, skills, what still waits for the player, how well the app supports the picks, and the
 * abilities and books to look through before creating it.
 * Use in: the creation wizard.
 */
import { SupportMark } from "@/components/support/SupportMark";
import { PLAYTESTS } from "@/data/support";
import {
  creationChoices,
  identityName,
} from "@/domain/character/creationOptions";
import { startingNumbers } from "@/domain/character/startingNumbers";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { classPathName, pathLevelsOf } from "@/domain/engine/progression";
import { formatPu } from "@/lib/formatPu";
import { calculatePuPools } from "@/lib/puSpending";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  isClassId,
  isClassPathId,
  isOriginId,
  isRaceId,
} from "@/types/enums";
import { Card, MarkerList, Text, Title, Tooltip } from "@/ui";
import { memo } from "react";
import { BookBrowser } from "./BookBrowser";
import { OptionPicture } from "./OptionPicture";
import { StartingNumbers } from "./StartingNumbers";
import s from "./WizardSummaryStep.module.css";
import { optionArt } from "./wizardArt";

interface WizardSummaryStepProps {
  characterName: string;
  setCharacterName: (value: string) => void;
  /** The character creation would make now. */
  preview: Character;
}

export const WizardSummaryStep = memo(function WizardSummaryStep({
  characterName,
  setCharacterName,
  preview,
}: WizardSummaryStepProps) {
  const derived = deriveCharacter(preview);
  const { general, basic } = calculatePuPools(preview, derived);
  const { raceId, originId, classId } = preview;
  const pathId = preview.pathId ?? "";
  const people = originId || raceId;
  // An origin without its own picture shows its race here, not a softened stand-in.
  const portrait = optionArt(people).borrowed ? raceId : people;
  const skills = Object.entries(derived.skills)
    .filter(([, skill]) => skill.rank > 0)
    .map(([key, skill]) => `${getSkillNameByKey(key)} (${skill.rank})`)
    .sort((a, b) => a.localeCompare(b, "pl"));
  const firstLevel = pathLevelsOf(pathId).find(({ level }) => level === 1);
  const waiting = [
    general.remaining > 0
      ? `Rozdaj ${formatPu(general.remaining)} PU na zdolności, umiejętności i cechy.`
      : "",
    basic.remaining > 0
      ? `Rozdaj ${formatPu(basic.remaining)} PU na umiejętności podstawowe.`
      : "",
    firstLevel?.choose
      ? `Wybierz bonus ścieżki na karcie Klasa (${firstLevel.choose} z ${firstLevel.options.length}).`
      : "",
    creationChoices([raceId, originId, classId], preview.grantChoices).some(
      ({ key }) => !preview.grantChoices[key],
    )
      ? "Dokończ wybory rasy lub klasy na karcie Klasa."
      : "",
  ].filter(Boolean);
  const picks = [
    ...(isRaceId(raceId) ? [{ id: raceId, name: identityName(raceId) }] : []),
    ...(isOriginId(originId)
      ? [{ id: originId, name: identityName(originId) }]
      : []),
    ...(isClassId(classId)
      ? [{ id: classId, name: identityName(classId) }]
      : []),
    ...(isClassPathId(pathId)
      ? [{ id: pathId, name: classPathName(pathId) ?? "" }]
      : []),
  ];
  const played = PLAYTESTS.some(
    ({ status, race, path }) =>
      status === "done" && race === people && path === pathId,
  );

  return (
    <div className={s.page}>
      <header className={s.hero}>
        <OptionPicture
          id={classId}
          name={identityName(classId)}
          className={s.backdrop}
        />
        <OptionPicture
          id={portrait}
          name={identityName(portrait)}
          className={s.portrait}
        />
        <div className={s.identity}>
          <label className={s.nameLabel} htmlFor="wizard-name">
            Imię postaci
          </label>
          <input
            id="wizard-name"
            className={s.nameInput}
            placeholder="Nowy Bohater"
            autoComplete="off"
            value={characterName}
            onChange={(event) => setCharacterName(event.currentTarget.value)}
          />
          <p className={s.line}>
            {picks.map(({ id, name }) => (
              <span key={id}>{name}</span>
            ))}
            <span>
              Rozmiar: {preview.physicalAttributes.size.toLowerCase()}
            </span>
          </p>
        </div>
      </header>

      <ul className={s.stats} aria-label="Cechy startowe">
        {CHARACTERISTICS.map((c) => {
          const { base, total } = derived.characteristics[c];
          return (
            <li key={c}>
              <Tooltip
                label={`${CHARACTERISTIC_NAMES[c]}: bazowa ${base}, z bonusami ${total}`}
              >
                <span className={s.statLabel}>{c}</span>
              </Tooltip>
              <span className={s.statValue}>{total}</span>
            </li>
          );
        })}
      </ul>

      <div className={s.columns}>
        <Card padding="lg">
          <Title order={3} className={s.heading}>
            W liczbach
          </Title>
          <StartingNumbers numbers={startingNumbers(preview)} />
        </Card>
        <Card padding="lg">
          <Title order={3} className={s.heading}>
            Umiejętności
          </Title>
          <MarkerList tone="success">
            {skills.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </MarkerList>
        </Card>
        <div className={s.stack}>
          <Card padding="lg">
            <Title order={3} className={s.heading}>
              Po utworzeniu
            </Title>
            <MarkerList>
              {waiting.map((text) => (
                <span key={text}>{text}</span>
              ))}
            </MarkerList>
          </Card>
          <Card padding="lg">
            <Title order={3} className={s.heading}>
              Wsparcie w aplikacji
            </Title>
            <Text size="sm" color="muted">
              {played
                ? "Dokładnie to połączenie zostało rozegrane."
                : "Dokładnie tego połączenia nikt jeszcze nie rozegrał."}
            </Text>
            <ul className={s.support}>
              {picks.map(({ id, name }) => (
                <li key={id}>
                  <span>{name}</span>
                  <SupportMark id={id} />
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <Card padding="lg">
        <Title order={3} className={s.heading}>
          Zdolności i księgi
        </Title>
        <Text size="sm" color="muted" className={s.lead}>
          Zdolności kupisz za PU na gotowej karcie. Tu możesz przejrzeć, co Cię
          czeka.
        </Text>
        <BookBrowser character={preview} />
      </Card>
    </div>
  );
});
