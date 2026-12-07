/**
 * Why: the picks inside grant choices of a live character: which ones it has now, which still wait,
 * and the pure changes that save them with the path option or talent they belong to. Which choices
 * exist comes only from the engine's grant walk, so the sheet never asks for a pick derive() ignores.
 * Use in: the store actions, the class tab with its dialog (the draft is the character these
 * functions return) and the "class choice is open" counters.
 * Keep out: labels (components/tabs/classTab/grantSummary.ts) and the creation wizard's own lists
 * (./creationOptions.ts).
 */
import { walkInputs } from "@/domain/engine/derive";
import {
  type ActiveChoice,
  type WalkResult,
  handbookGrantsFor,
  talentAlternativeFor,
} from "@/domain/engine/handbookGrants";
import { inputsFromCharacter } from "@/domain/engine/inputs";
import {
  grantedPathOptionIds,
  pathLevelEntry,
  pathLevelsOf,
  progressionOf,
  talentLevelsOf,
} from "@/domain/engine/progression";
import type { Character } from "@/types/character";
import { GRANT_CHARACTERISTICS, choiceKey } from "@wrpg/handbook";
import { creationChoices } from "./creationOptions";

const MAX_LEVEL = 25;

/** The character's grant walk: its active choices and what `when` is judged against. */
export const walkCharacter = (character: Character): WalkResult =>
  walkInputs(inputsFromCharacter(character)).walked;

type ChoiceOwner = "path" | "talent" | "starting";

/** Where a choice is picked: at a path level, a talent level, or with the race, origin and class. */
const ownerOf = ({ root }: ActiveChoice): ChoiceOwner => {
  if (root.alternative || root.entryId.startsWith("talent:")) return "talent";
  return root.entryId.startsWith("pathOption:") ? "path" : "starting";
};

/** Open class decisions: levels without their picks and active choices without one, each once. */
export const openDecisions = (
  character: Character,
): Record<ChoiceOwner, number> => {
  const progression = progressionOf(character);
  const open = {
    path: progression.pendingPathLevelIds.length,
    talent: progression.pendingTalentLevels.length,
    starting: 0,
  };
  for (const choice of walkCharacter(character).choices)
    if (choice.pick === undefined) open[ownerOf(choice)] += 1;
  return open;
};

/**
 * Choices of the race, origin, class and other owned abilities that can be picked on the sheet:
 * waiting ones, and later-level ones already picked. Creation picks are final once made.
 */
export const editableStartingChoices = (
  character: Character,
  walked = walkCharacter(character),
): ActiveChoice[] => {
  const creationKeys = new Set(
    creationChoices(
      [character.raceId, character.originId, character.classId],
      walked.context.picks,
    ).map(({ key }) => key),
  );
  return walked.choices.filter(
    (choice) =>
      ownerOf(choice) === "starting" &&
      (choice.pick === undefined || !creationKeys.has(choice.key)),
  );
};

/** Entries whose choices the character has now or gets back by level alone. */
const reachableIds = (character: Character): Set<string> => {
  const inputs = inputsFromCharacter(character);
  return new Set(
    [inputs.level, MAX_LEVEL].flatMap((level) => [
      ...walkInputs({ ...inputs, level }).walked.reachedIds,
    ]),
  );
};

/** Drops the picks of entries `before` had and `after` lost; inactive picks of kept entries stay. */
const dropLostPicks = (
  before: Character,
  after: Character,
  removedIds: Iterable<string> = [],
): Character => {
  const kept = reachableIds(after);
  const lost = new Set([...reachableIds(before), ...removedIds]);
  return {
    ...after,
    grantChoices: Object.fromEntries(
      Object.entries(after.grantChoices).filter(([key]) => {
        const entryId = key.split("/")[0]!;
        return kept.has(entryId) || !lost.has(entryId);
      }),
    ),
  };
};

const withoutPicks = (
  picks: Readonly<Record<string, string>>,
  isRemoved: (key: string, entryId: string) => boolean,
) =>
  Object.fromEntries(
    Object.entries(picks).filter(
      ([key]) => !isRemoved(key, key.split("/")[0]!),
    ),
  );

/** Talent picks an option contributes, independent of when its path level is reached. */
const offeredTalentIds = (optionId: string): string[] =>
  handbookGrantsFor(optionId).flatMap((grant) => {
    if (grant.kind === "talentOption") return grant.talentIds;
    if (grant.kind === "talentAlternative") return [optionId];
    return [];
  });

const alternativeChoiceKeys = (entryId: string): string[] =>
  talentAlternativeFor(entryId)?.grants.flatMap((grant) =>
    grant.kind === "characteristicChoice" ? [choiceKey(entryId, grant.id)] : [],
  ) ?? [];

/**
 * Sets the options picked at a path level and the given grant picks. An empty list reopens the
 * level (on a level without a choice: clears the picks of its options).
 */
export const setPathLevelPicks = (
  character: Character,
  pathLevelId: string,
  optionIds: readonly string[],
  grantChoices: Readonly<Record<string, string>> = {},
): Character => {
  const level = pathLevelEntry(pathLevelId);
  if (!level) return character;
  const levelOptions = new Set(level.options);
  const nextPathIds =
    level.choose === undefined
      ? character.pathOptionIds
      : [
          ...character.pathOptionIds.filter((id) => !levelOptions.has(id)),
          ...optionIds,
        ];
  const automaticIds = pathLevelsOf(character.pathId)
    .filter(({ choose }) => choose === undefined)
    .flatMap(({ options }) => options);
  const remainingOptions = new Set([...automaticIds, ...nextPathIds]);
  const removedOffers = new Set(
    character.pathOptionIds
      .filter((id) => levelOptions.has(id) && !remainingOptions.has(id))
      .flatMap(offeredTalentIds),
  );
  const remainingOffers = new Set([
    ...talentLevelsOf(character.classId, character.pathId, []).flatMap(
      ({ talentIds }) => talentIds,
    ),
    ...[...remainingOptions].flatMap(offeredTalentIds),
  ]);
  const removedTalents = new Set(
    character.talentIds.filter(
      (id) => removedOffers.has(id) && !remainingOffers.has(id),
    ),
  );
  const retainedAlternativeChoices = new Set(
    level.options
      .filter((id) => remainingOptions.has(id))
      .flatMap(alternativeChoiceKeys),
  );
  const keptPicks = withoutPicks(
    character.grantChoices,
    (key, entryId) =>
      levelOptions.has(entryId) &&
      !optionIds.includes(entryId) &&
      !retainedAlternativeChoices.has(key),
  );
  return dropLostPicks(
    character,
    {
      ...character,
      pathOptionIds: nextPathIds,
      talentIds: character.talentIds.filter((id) => !removedTalents.has(id)),
      grantChoices: { ...keptPicks, ...grantChoices },
    },
    removedTalents,
  );
};

/** Sets the talent picked at a talent level (null reopens it) and the given grant picks. */
export const setTalentPick = (
  character: Character,
  level: number,
  talentId: string | null,
  grantChoices: Readonly<Record<string, string>> = {},
): Character => {
  const offering = talentLevelsOf(
    character.classId,
    character.pathId,
    grantedPathOptionIds(character),
  ).find((entry) => entry.level === level);
  if (!offering || (talentId && !offering.talentIds.includes(talentId)))
    return character;
  const removedIds = offering.talentIds.filter((id) => id !== talentId);
  const removedAlternatives = new Set(
    removedIds.flatMap(alternativeChoiceKeys),
  );
  const keptPicks = withoutPicks(character.grantChoices, (key) =>
    removedAlternatives.has(key),
  );
  return dropLostPicks(
    character,
    {
      ...character,
      talentIds: [
        ...character.talentIds.filter((id) => !offering.talentIds.includes(id)),
        ...(talentId ? [talentId] : []),
      ],
      grantChoices: { ...keptPicks, ...grantChoices },
    },
    removedIds,
  );
};

/** Saves a race, origin or class pick made on the sheet; ignores final and inactive ones. */
export const setStartingChoice = (
  character: Character,
  key: string,
  optionId: string,
): Character => {
  const choice = editableStartingChoices(character).find(
    (editable) => editable.key === key,
  );
  const options: readonly string[] =
    choice?.grant.kind === "choice"
      ? choice.grant.options.map(({ id }) => id)
      : GRANT_CHARACTERISTICS;
  if (!choice || !options.includes(optionId)) return character;
  return dropLostPicks(character, {
    ...character,
    grantChoices: { ...character.grantChoices, [key]: optionId },
  });
};
