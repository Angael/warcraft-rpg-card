/**
 * Why: turns one handbook path level (or talent level) into a `Stepper` step for the class tab: the
 * level, the chosen option names in one line, the full option cards in the step's tooltip, and the
 * actions to pick, change or clear. Levels not reached yet are locked steps previewing their options.
 * Use in: the class tab's "Decyzje ścieżki" and "Talenty" steppers.
 * Keep out: the dialog (./PathDecisionModal.tsx) and store writes (the caller's callbacks).
 */
import { Button, IconButton, Stack, type StepperStep, Text } from "@/ui";
import { Eraser, Pencil } from "lucide-react";
import { Fragment } from "react";
import { PathOptionCard, pathOptionName } from "./PathOptionCard";

export interface PathLevelStepInput {
  key: string;
  level: number;
  /** Talent tree note ("Drzewko klasy lub ścieżki"). */
  subtitle?: string;
  /** Shown entries: the picks, or every option of a level without a choice. */
  entryIds: readonly string[];
  /** Every option of the level, previewed while it is locked. */
  optionIds: readonly string[];
  reached: boolean;
  talentLevel?: boolean;
  picks?: Readonly<Record<string, string>>;
  /** False when there is nothing to pick: no choice of options and no open pick inside them. */
  hasChoice: boolean;
  pending: boolean;
  testId: string;
  onPick?: () => void;
  onClear?: () => void;
}

const optionCards = (
  ids: readonly string[],
  picks: PathLevelStepInput["picks"],
  talentLevel?: boolean,
) =>
  ids.length === 0 ? undefined : (
    <Stack gap="xs">
      {ids.map((id) => (
        <PathOptionCard
          key={id}
          entryId={id}
          picks={picks}
          alternative={talentLevel && id.startsWith("pathOption:")}
        />
      ))}
    </Stack>
  );

export function pathLevelStep(input: PathLevelStepInput): StepperStep {
  const { level, entryIds, hasChoice, pending, reached } = input;
  const label = `Poziom ${level}`;
  if (!reached) {
    return {
      key: input.key,
      label,
      state: "locked",
      status: input.subtitle,
      value: hasChoice
        ? `${input.optionIds.length} ${input.optionIds.length === 1 ? "opcja" : "opcje"} do wyboru`
        : input.optionIds.map(pathOptionName).join(" · "),
      details: (
        <Stack gap="xs">
          <Text size="sm" color="muted">
            Odblokujesz na poziomie {level}.
          </Text>
          {optionCards(input.optionIds, input.picks, input.talentLevel)}
        </Stack>
      ),
      testId: `${input.testId}-locked`,
    };
  }
  const value =
    entryIds.length === 0
      ? undefined
      : entryIds.map((id, index) => (
          <Fragment key={id}>
            {index > 0 ? " · " : null}
            <span>{pathOptionName(id)}</span>
          </Fragment>
        ));
  return {
    key: input.key,
    label,
    state: !hasChoice ? "auto" : pending ? "pending" : "done",
    status: !hasChoice
      ? "Automatycznie"
      : pending
        ? "Do wyboru"
        : input.subtitle,
    value,
    details: optionCards(entryIds, input.picks, input.talentLevel),
    testId: input.testId,
    actions: hasChoice ? (
      <>
        {!pending && input.onClear ? (
          <IconButton
            size="sm"
            variant="subtle"
            tone="danger"
            tooltip="Wyczyść wybór"
            onClick={input.onClear}
          >
            <Eraser size={15} />
          </IconButton>
        ) : null}
        {input.onPick ? (
          <Button
            size="xs"
            variant={pending ? "filled" : "subtle"}
            leftSection={pending ? undefined : <Pencil size={13} />}
            onClick={input.onPick}
          >
            {!pending
              ? "Zmień"
              : entryIds.length === 0
                ? "Wybierz"
                : "Uzupełnij"}
          </Button>
        ) : null}
      </>
    ) : undefined,
  };
}
