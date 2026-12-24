/**
 * Why: turns one handbook path level (or talent level) into a `LevelTabs` step for the class tab: the
 * page title (the picked names, or what the level offers), the option cards on the page (the picks, or
 * every option while there is something to pick or the level is not reached yet) and the action that
 * opens the pick dialog.
 * Use in: the class tab's "Decyzje ścieżki" and "Talenty" level tabs.
 * Keep out: the dialog (./PathDecisionModal.tsx) and store writes (the caller's callbacks).
 */
import { type LevelStep, Stack, Text } from "@/ui";
import { PathOptionCard, pathOptionName } from "./PathOptionCard";

export interface PathLevelStepInput {
  key: string;
  level: number;
  /** Talent tree note ("Drzewko klasy lub ścieżki"), shown above the options. */
  subtitle?: string;
  /** Shown entries: the picks, or every option of a level without a choice. */
  entryIds: readonly string[];
  /** Every option of the level. */
  optionIds: readonly string[];
  reached: boolean;
  talentLevel?: boolean;
  picks?: Readonly<Record<string, string>>;
  /** How many options the level lets the player pick. */
  choose?: number;
  /** False when there is nothing to pick: no choice of options and no open pick inside them. */
  hasChoice: boolean;
  pending: boolean;
  testId: string;
  onPick: () => void;
}

const orList = (names: readonly string[]) =>
  names.length < 2
    ? (names[0] ?? "")
    : `${names.slice(0, -1).join(", ")} lub ${names.at(-1)}`;

/** What a level offers, in one line: "Tarcze lub Topory", "2 z 4 zdolności", "1 z 6 talentów". */
const teaser = (input: PathLevelStepInput) => {
  const names = input.optionIds.map(pathOptionName);
  if (input.talentLevel) return `1 z ${names.length} talentów`;
  if (!input.hasChoice || names.length < 2) return names.join(", ");
  const { choose = 1 } = input;
  return names.length > 3 || choose > 1
    ? `${choose} z ${names.length} zdolności`
    : orList(names);
};

export function pathLevelStep(input: PathLevelStepInput): LevelStep {
  const { level, entryIds, optionIds, hasChoice, pending, reached, picks } =
    input;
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
  const optionsPage = (lead: string) =>
    optionIds.length === 0 ? undefined : (
      <Stack gap="sm">
        <Text size="sm" color="muted">
          {lead}
          {input.subtitle ? ` (${input.subtitle.toLowerCase()})` : ""}:
        </Text>
        {cards(optionIds)}
      </Stack>
    );
  if (!reached)
    return {
      key: input.key,
      at: level,
      state: "locked",
      title: teaser(input),
      content: optionsPage(
        optionIds.length > 1 && hasChoice
          ? `Do wyboru na poziomie ${level}`
          : `Na poziomie ${level}`,
      ),
      testId: `${input.testId}-locked`,
    };
  const picked = entryIds.length > 0;
  return {
    key: input.key,
    at: level,
    state: !hasChoice ? "auto" : pending ? "pending" : "done",
    caption: hasChoice ? undefined : "ze ścieżki",
    title: picked
      ? entryIds.map(pathOptionName).join(" · ")
      : `Do wyboru: ${teaser(input)}`,
    content: cards(picked ? entryIds : optionIds),
    action: hasChoice
      ? {
          label: pending ? (picked ? "Uzupełnij" : "Wybierz") : "Zmień wybór",
          onClick: input.onPick,
          "aria-label": `${label}: ${pending ? (picked ? "uzupełnij" : "wybierz") : "zmień"}`,
        }
      : undefined,
    testId: input.testId,
  };
}
