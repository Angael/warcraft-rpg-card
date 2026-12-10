/**
 * Why: real handbook steps (Gladiator path and Warrior talents) for the level-track design stories, built
 * with the class tab's own `pathLevelStep`, with fixed picks so some levels are done and some wait.
 * Use in: Storybook only.
 */
import { pathLevelsOf, talentLevelsOf } from "@/domain/engine/progression";
import type { StepperStep } from "@/ui";
import { pathLevelStep } from "../pathLevelStep";

const PATH = "classPath:wojownik:gladiator";
const CLASS = "class:wojownik";
/** Option index picked per level; levels left out wait for a pick. */
const PATH_PICKS: Record<number, number> = { 1: 0, 4: 2, 11: 1, 16: 0 };
const TALENT_PICKS: Record<number, number> = { 5: 0, 15: 1, 20: 0 };

export function gladiatorTracks(
  level: number,
  onPick: (what: string) => void,
): { path: StepperStep[]; talents: StepperStep[] } {
  const levels = pathLevelsOf(PATH).sort((a, b) => a.level - b.level);
  const pathOptionIds: string[] = [];
  const path = levels.map((entry) => {
    const hasChoice = entry.choose !== undefined;
    const pickIndex = PATH_PICKS[entry.level];
    const reached = entry.level <= level;
    const picked =
      reached && pickIndex !== undefined ? [entry.options[pickIndex]!] : [];
    if (reached) pathOptionIds.push(...(hasChoice ? picked : entry.options));
    return pathLevelStep({
      key: entry.id,
      level: entry.level,
      entryIds: hasChoice ? picked : entry.options,
      optionIds: entry.options,
      reached,
      hasChoice,
      pending: hasChoice && picked.length === 0,
      testId: "path",
      onPick: () => onPick(`path ${entry.level}`),
    });
  });
  const talents = talentLevelsOf(CLASS, PATH, pathOptionIds).map((entry) => {
    const pickIndex = TALENT_PICKS[entry.level];
    const reached = entry.level <= level;
    const chosen =
      reached && pickIndex !== undefined
        ? entry.talentIds[pickIndex]
        : undefined;
    return pathLevelStep({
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
    });
  });
  return { path, talents };
}
