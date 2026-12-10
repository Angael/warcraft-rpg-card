/**
 * Why: turns one handbook path level (or talent level) into a `Stepper` step for the class tab: the
 * level, the chosen option names on the plate, the full option cards in its tooltip, and a click that
 * opens the pick dialog. Levels not reached yet show only their level.
 * Use in: the class tab's "Decyzje ścieżki" and "Talenty" steppers.
 * Keep out: the dialog (./PathDecisionModal.tsx) and store writes (the caller's callbacks).
 */
import { Stack, type StepperStep } from "@/ui";
import { Fragment } from "react";
import { PathOptionCard, pathOptionName } from "./PathOptionCard";

export interface PathLevelStepInput {
  key: string;
  level: number;
  /** Talent tree note ("Drzewko klasy lub ścieżki"). */
  subtitle?: string;
  /** Shown entries: the picks, or every option of a level without a choice. */
  entryIds: readonly string[];
  reached: boolean;
  talentLevel?: boolean;
  picks?: Readonly<Record<string, string>>;
  /** False when there is nothing to pick: no choice of options and no open pick inside them. */
  hasChoice: boolean;
  pending: boolean;
  testId: string;
  onPick: () => void;
}

export function pathLevelStep(input: PathLevelStepInput): StepperStep {
  const { level, entryIds, hasChoice, pending, reached, picks } = input;
  const label = `Poziom ${level}`;
  if (!reached)
    return {
      key: input.key,
      at: level,
      label,
      state: "locked",
      testId: `${input.testId}-locked`,
    };
  const value =
    entryIds.length === 0
      ? "Wybierz"
      : entryIds.map((id, index) => (
          <Fragment key={id}>
            {index > 0 ? " · " : null}
            <span>{pathOptionName(id)}</span>
          </Fragment>
        ));
  return {
    key: input.key,
    at: level,
    label,
    state: !hasChoice ? "auto" : pending ? "pending" : "done",
    status: !hasChoice
      ? "Automatycznie"
      : pending
        ? "Do wyboru"
        : input.subtitle,
    value,
    details:
      entryIds.length === 0 ? undefined : (
        <Stack gap="xs">
          {entryIds.map((id) => (
            <PathOptionCard
              key={id}
              entryId={id}
              picks={picks}
              alternative={input.talentLevel && id.startsWith("pathOption:")}
            />
          ))}
        </Stack>
      ),
    onClick: hasChoice ? input.onPick : undefined,
    actionLabel: hasChoice
      ? `${label}: ${pending ? (entryIds.length === 0 ? "wybierz" : "uzupełnij") : "zmień"}`
      : undefined,
    testId: input.testId,
  };
}
