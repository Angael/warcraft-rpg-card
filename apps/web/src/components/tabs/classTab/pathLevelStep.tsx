/**
 * Why: turns one handbook path level (or talent level) into a `Stepper` step for the class tab: the
 * chosen option names on the medallion, the full option cards in its tooltip, and a click that opens the
 * pick dialog. Levels not reached yet show only their level; a click on them previews what they offer.
 * Use in: the class tab's "Decyzje ścieżki" and "Talenty" steppers.
 * Keep out: the dialog (./PathDecisionModal.tsx) and store writes (the caller's callbacks).
 */
import { Stack, type StepperStep, Text } from "@/ui";
import { PathOptionCard, pathOptionName } from "./PathOptionCard";

export interface PathLevelStepInput {
  key: string;
  level: number;
  /** Talent tree note ("Drzewko klasy lub ścieżki"), shown above the preview of a later level. */
  subtitle?: string;
  /** Shown entries: the picks, or every option of a level without a choice. */
  entryIds: readonly string[];
  /** Every option of the level, previewed while it is not reached. */
  optionIds: readonly string[];
  reached: boolean;
  talentLevel?: boolean;
  picks?: Readonly<Record<string, string>>;
  /** False when there is nothing to pick: no choice of options and no open pick inside them. */
  hasChoice: boolean;
  pending: boolean;
  testId: string;
  onPick: () => void;
}

/** Up to two names, one per line, then "+N". */
const medalValue = (entryIds: readonly string[]) => {
  const shown = entryIds.slice(0, 2);
  const more = entryIds.length - shown.length;
  return (
    <>
      {shown.map((id, index) => (
        <span key={id}>
          {index > 0 ? <br /> : null}
          {pathOptionName(id)}
        </span>
      ))}
      {more > 0 ? (
        <>
          <br />+{more}
        </>
      ) : null}
    </>
  );
};

export function pathLevelStep(input: PathLevelStepInput): StepperStep {
  const { level, entryIds, hasChoice, pending, reached, picks } = input;
  const label = `Poziom ${level}`;
  const cards = (ids: readonly string[]) => (
    <Stack gap="xs">
      {ids.map((id) => (
        <PathOptionCard
          key={id}
          entryId={id}
          picks={picks}
          alternative={input.talentLevel && id.startsWith("pathOption:")}
        />
      ))}
    </Stack>
  );
  if (!reached)
    return {
      key: input.key,
      at: level,
      state: "locked",
      detailsTitle: `${label} · później`,
      details:
        input.optionIds.length === 0 ? undefined : (
          <Stack gap="sm">
            <Text size="sm" color="muted">
              {input.optionIds.length > 1 && hasChoice
                ? `Do wyboru na poziomie ${level}${input.subtitle ? ` (${input.subtitle.toLowerCase()})` : ""}:`
                : `Na poziomie ${level}:`}
            </Text>
            {cards(input.optionIds)}
          </Stack>
        ),
      actionLabel: `${label}: podgląd`,
      testId: `${input.testId}-locked`,
    };
  return {
    key: input.key,
    at: level,
    state: !hasChoice ? "auto" : pending ? "pending" : "done",
    value: entryIds.length === 0 ? "Wybierz" : medalValue(entryIds),
    detailsTitle: label,
    details: entryIds.length === 0 ? undefined : cards(entryIds),
    onClick: hasChoice ? input.onPick : undefined,
    actionLabel: hasChoice
      ? `${label}: ${pending ? (entryIds.length === 0 ? "wybierz" : "uzupełnij") : "zmień"}`
      : `${label}: szczegóły`,
    testId: input.testId,
  };
}
