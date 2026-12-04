/**
 * Why: the privacy gate for shadow-mode analytics (#35). Values read from a
 * save may hold anything a player typed or an imported file carried, and an
 * id-shaped string ("Kowalski", "notes") is not proof that it is an id. So an
 * id goes out only when every part of it (split at ":", "/" and ",") is a
 * token of the app's own vocabulary: enum ids, rule-data and handbook ids, the
 * shadow comparison's literals, or a small number. Anything else is dropped
 * whole (the owner wants only level, class, path and ids; no free text).
 * Use in: ./shadowReporter.ts, for every string or number it sends.
 * Keep out: comparison logic (./shadow.ts) and the analytics client.
 */
import { ALCHEMY_QUESTS_BY_ID } from "@/data/alchemy/quests";
import { CLASS_PATH_DEFINITIONS } from "@/data/paths/classPathData";
import { CLASS_TALENT_DEFINITIONS } from "@/data/talents/classTalentData";
import { ABILITY_REGISTRY_BY_ID } from "@/lib/abilityCatalog";
import { buildPathDecisionSourceId } from "@/lib/classPathDecisions";
import { SKILL_REFERENCES } from "@/lib/skillReferenceData";
import {
  ABILITY_SCHOOL_ID,
  CHARACTERISTICS,
  CLASS_ID,
  CLASS_PATH_ID,
  ORIGIN_ID,
  RACE_ID,
} from "@/types/enums";
import GRANTS_FILE from "@wrpg/handbook/grants.json";
import ID_MAP from "./idMap/idMap.generated.json";
import { SHADOW_LITERALS } from "./shadow";

const SEPARATOR = /([:/,])/;
/** Game values (ranks, chances, maxima, levels); longer digit runs may be anything. */
const SMALL_NUMBER = /^-?\d{1,4}(\.\d{1,2})?$/;

const idMapIds = (): string[] =>
  Object.entries(ID_MAP).flatMap(([category, entries]) =>
    category === "$comment"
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

const ruleDataOptionIds = (): string[] => [
  ...Object.values(CLASS_PATH_DEFINITIONS).flatMap((path) =>
    (path?.decisions ?? []).flatMap((decision) => [
      // The grant source of a path level ("druid_druid_druid_kla_4").
      buildPathDecisionSourceId(
        path?.classId ?? "",
        path?.pathId ?? "",
        decision.level,
      ),
      ...decision.options.map((option) => option.optionId),
    ]),
  ),
  ...Object.values(CLASS_TALENT_DEFINITIONS).flatMap((tiers) =>
    (tiers ?? []).flatMap((tier) =>
      tier.options.map((option) => option.optionId),
    ),
  ),
  ...Object.keys(ALCHEMY_QUESTS_BY_ID),
];

let vocabulary: ReadonlySet<string> | undefined;

/** Every token the app itself defines; built once, on first use. */
const getVocabulary = (): ReadonlySet<string> => {
  if (vocabulary) return vocabulary;
  const ids = [
    ...Object.values(RACE_ID),
    ...Object.values(ORIGIN_ID),
    ...Object.values(CLASS_ID),
    ...Object.values(CLASS_PATH_ID),
    ...Object.values(ABILITY_SCHOOL_ID),
    ...CHARACTERISTICS,
    ...SKILL_REFERENCES.map((reference) => reference.key),
    ...Object.keys(ABILITY_REGISTRY_BY_ID),
    ...idMapIds(),
    ...handbookGrantIds(),
    ...ruleDataOptionIds(),
    ...SHADOW_LITERALS,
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
