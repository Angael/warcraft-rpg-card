/**
 * Why: the privacy gate for engine/save analytics (#35). Values read from a
 * save may hold anything a player typed or an imported file carried, and an
 * id-shaped string ("Kowalski", "notes") is not proof that it is an id. So an
 * id goes out only when every part of it (split at ":", "/" and ",") is a
 * token of the app's own vocabulary: enum ids, rule-data and handbook ids,
 * or a small number. Anything else is dropped
 * whole (the owner wants only level, class, path and ids; no free text).
 * Use in migrationAnalytics.ts to screen report IDs from both the old and new save.
 * Keep out: the analytics client.
 */
import { handbookAbilityIds } from "@/domain/abilities/handbookAbilities";
import {
  ALCHEMY_INGREDIENTS,
  ALCHEMY_QUESTS,
  ALCHEMY_RECIPES,
} from "@/domain/alchemy/handbookAlchemy";
import { SKILL_REFERENCES } from "@/lib/skillReferenceData";
import {
  ABILITY_SCHOOL_ID,
  CHARACTERISTICS,
  CHARACTER_IDENTITIES,
} from "@/types/enums";
import type { AbilityTextIndex } from "@wrpg/handbook";
import TEXT_INDEX from "@wrpg/handbook/ability-text.json";
import GRANTS_FILE from "@wrpg/handbook/grants.json";
import ID_MAP from "./v1/idMap.generated.json";

const SEPARATOR = /([:/,])/;
/** Game values (ranks, chances, maxima, levels); longer digit runs may be anything. */
const SMALL_NUMBER = /^-?\d{1,4}(\.\d{1,2})?$/;

const idMapIds = (): string[] =>
  Object.entries(ID_MAP).flatMap(([category, entries]) =>
    category === "$comment" ||
    category === "recipes" ||
    category === "ingredients"
      ? []
      : Object.entries(entries as Record<string, string | string[]>).flatMap(
          ([v1Id, mapped]) => [v1Id, ...[mapped].flat()],
        ),
  );

const handbookGrantIds = (): string[] => {
  const ids: string[] = [];
  const walk = (value: unknown) => {
    if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === "object") {
      for (const [key, inner] of Object.entries(value)) {
        if (typeof inner === "string" && key !== "kind") ids.push(inner);
        else walk(inner);
      }
    }
  };
  ids.push(...Object.keys(GRANTS_FILE.grants));
  walk(GRANTS_FILE.grants);
  return ids;
};

// Level-up structure (class paths, path levels, talent tiers: the engine's
// path and talent sources) and alchemy quests. v1 path/talent option ids are
// in the id map.
const ruleDataOptionIds = (): string[] => {
  const index = TEXT_INDEX as unknown as AbilityTextIndex;
  return [
    ...Object.keys(index.classPaths),
    ...Object.keys(index.pathLevels),
    ...Object.keys(index.talentTiers),
    ...[...ALCHEMY_RECIPES, ...ALCHEMY_INGREDIENTS, ...ALCHEMY_QUESTS].map(
      ({ id }) => id,
    ),
  ];
};

let vocabulary: ReadonlySet<string> | undefined;

/** Every token the app itself defines; built once, on first use. */
const getVocabulary = (): ReadonlySet<string> => {
  if (vocabulary) return vocabulary;
  const ids = [
    ...Object.keys(CHARACTER_IDENTITIES),
    ...Object.values(ABILITY_SCHOOL_ID),
    ...CHARACTERISTICS,
    ...SKILL_REFERENCES.map((reference) => reference.id),
    ...handbookAbilityIds(),
    ...idMapIds(),
    ...handbookGrantIds(),
    ...ruleDataOptionIds(),
  ];
  vocabulary = new Set(ids.flatMap((id) => id.split(SEPARATOR)));
  return vocabulary;
};

/** Whether the app itself defines this exact token (tests and diagnostics). */
export const isVocabularyToken = (token: string): boolean =>
  getVocabulary().has(token);

/** The value when it is wholly an id the app defines; otherwise dropped. */
export const toKnownId = (value: unknown): string | undefined => {
  if (typeof value !== "string" || value === "") return undefined;
  const known = getVocabulary();
  const parts = value.split(SEPARATOR);
  return parts.every(
    (part, index) =>
      index % 2 === 1 ||
      part === "" ||
      known.has(part) ||
      SMALL_NUMBER.test(part),
  )
    ? value
    : undefined;
};

/** A mismatch value: a plain finite number or a known id; anything else dropped. */
export const toSafeValue = (value: unknown): number | string | undefined => {
  if (typeof value === "number")
    return Number.isFinite(value) ? value : undefined;
  if (typeof value === "string" && SMALL_NUMBER.test(value))
    return Number(value);
  return toKnownId(value);
};

/** A save number (schema version, level) when it is a small whole number; otherwise dropped. */
export const toSafeCount = (value: unknown): number | undefined =>
  typeof value === "number" &&
  Number.isInteger(value) &&
  value >= 0 &&
  value <= 9999
    ? value
    : undefined;
