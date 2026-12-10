/**
 * Why: real handbook steps (Gladiator path and Warrior talents) for the level-track design stories, built
 * with the class tab's own `pathLevelStep`, with fixed picks so some levels are done and some wait. Each
 * step also carries what the designs need beyond `StepperStep`: a one-line teaser of what the level offers
 * ("Topory, Miecze lub Młoty") and every option as a card, for designs that show them inline.
 * Use in: Storybook only.
 */
import { pathLevelsOf, talentLevelsOf } from "@/domain/engine/progression";
import { Stack, type StepperProps, type StepperStep } from "@/ui";
import type { ReactNode } from "react";
import { PathOptionCard, pathOptionName } from "../PathOptionCard";
import { pathLevelStep } from "../pathLevelStep";

export interface TrackStep extends StepperStep {
  /** What the level offers, in one line: "Topory, Miecze lub Młoty", "1 z 6 talentów". */
  teaser: string;
  /** Every option of the level as a card. */
  options: ReactNode;
  optionCount: number;
}

export interface TrackProps extends Omit<StepperProps, "steps"> {
  steps: readonly TrackStep[];
}

const PATH = "classPath:wojownik:gladiator";
const CLASS = "class:wojownik";
/** Option index picked per level; levels left out wait for a pick. */
const PATH_PICKS: Record<number, number> = { 1: 0, 4: 2, 11: 1, 16: 0 };
const TALENT_PICKS: Record<number, number> = { 5: 0, 15: 1, 20: 0 };

const orList = (names: readonly string[]) =>
  names.length < 2
    ? (names[0] ?? "")
    : `${names.slice(0, -1).join(", ")} lub ${names.at(-1)}`;

const optionCards = (ids: readonly string[], talent: boolean) => (
  <Stack gap="xs">
    {ids.map((id) => (
      <PathOptionCard
        key={id}
        entryId={id}
        alternative={talent && id.startsWith("pathOption:")}
      />
    ))}
  </Stack>
);

export function gladiatorTracks(
  level: number,
  onPick: (what: string) => void,
): { path: TrackStep[]; talents: TrackStep[] } {
  const levels = pathLevelsOf(PATH).sort((a, b) => a.level - b.level);
  const pathOptionIds: string[] = [];
  const path = levels.map((entry): TrackStep => {
    const hasChoice = entry.choose !== undefined;
    const pickIndex = PATH_PICKS[entry.level];
    const reached = entry.level <= level;
    const picked =
      reached && pickIndex !== undefined ? [entry.options[pickIndex]!] : [];
    if (reached) pathOptionIds.push(...(hasChoice ? picked : entry.options));
    const names = entry.options.map(pathOptionName);
    return {
      ...pathLevelStep({
        key: entry.id,
        level: entry.level,
        entryIds: hasChoice ? picked : entry.options,
        optionIds: entry.options,
        reached,
        hasChoice,
        pending: hasChoice && picked.length === 0,
        testId: "path",
        onPick: () => onPick(`path ${entry.level}`),
      }),
      teaser:
        hasChoice && names.length > 3
          ? `1 z ${names.length} zdolności`
          : hasChoice
            ? orList(names)
            : names.join(", "),
      options: optionCards(entry.options, false),
      optionCount: entry.options.length,
    };
  });
  const talents = talentLevelsOf(CLASS, PATH, pathOptionIds).map(
    (entry): TrackStep => {
      const pickIndex = TALENT_PICKS[entry.level];
      const reached = entry.level <= level;
      const chosen =
        reached && pickIndex !== undefined
          ? entry.talentIds[pickIndex]
          : undefined;
      return {
        ...pathLevelStep({
          key: String(entry.level),
          level: entry.level,
          entryIds: chosen ? [chosen] : [],
          optionIds: entry.talentIds,
          reached,
          talentLevel: true,
          hasChoice: true,
          pending: !chosen,
          testId: "talent",
          onPick: () => onPick(`talent ${entry.level}`),
        }),
        teaser: `1 z ${entry.talentIds.length} talentów`,
        options: optionCards(entry.talentIds, true),
        optionCount: entry.talentIds.length,
      };
    },
  );
  return { path, talents };
}
