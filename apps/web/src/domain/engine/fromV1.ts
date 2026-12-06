/**
 * Why: one cached derive() per in-memory character object for #35, so the sheet,
 * battle view and PU spending all read the same engine result and derive runs
 * once per character change, not per row or per caller.
 * Use in: lib code (deriveFromV1) and components (useDerivedCharacter in
 * @/store/useDerivedCharacter). Also turns breakdown source ids into labels.
 * The in-memory character keeps the v1 shape but is hydrated from the current save
 * (domain/save): inputs come from `inputsFromCharacter` (explicit modifiers and
 * purchases), never from stored totals. The name is historical.
 * Keep out: writes to the character.
 */
import { migratedV1Inputs } from "@/domain/save/migrateV1";
import {
  getWowClassNameById,
  getWowRaceNameById,
} from "@/lib/wowReferenceData";
import type { Character } from "@/types/character";
import { CHARACTER_SCHEMA_VERSION } from "@/types/character";
import { CHARACTER_IDENTITIES } from "@/types/enums";
import type { SkillsByKey } from "@/types/schemas/skills";
import { current, isDraft } from "immer";
import {
  type DerivedCharacter,
  LEGACY_ABILITY_SOURCE,
  LEGACY_SKILL_GRANT_SOURCE,
  derive,
} from "./derive";
import { handbookNameOf } from "./handbookUnlocks";
import { inputsFromCharacter } from "./inputs";
import { classPathEntry, pathLevelEntry, talentTierEntry } from "./progression";
import type { SkillContribution } from "./skills";

export interface V1Derived extends DerivedCharacter {
  /** Labels of the modifiers by breakdown source id ("modifier:<id>"). */
  modifierLabels: Record<string, string>;
  /**
   * The engine's final skill ranks in the v1 skills shape, for code that
   * reads ranks through the v1 helpers (getSkillRankByKey/ByName).
   */
  skillRanks: SkillsByKey;
}

const cache = new WeakMap<Character, V1Derived>();

/**
 * derive() for a v1 character; cached per character object (the store replaces it on change).
 * Store mutations run on Immer drafts: those are read as a plain snapshot and not cached.
 */
export const deriveFromV1 = (character: Character): V1Derived => {
  if (isDraft(character)) return deriveFromV1(current(character));
  const cached = cache.get(character);
  if (cached) return cached;
  // A character still in the v1 shape (v1 load path: golden and shadow
  // tests) derives from what the migrator would make of it.
  const inputs =
    character.schemaVersion >= CHARACTER_SCHEMA_VERSION
      ? inputsFromCharacter(character).inputs
      : migratedV1Inputs(character).inputs;
  const derived = derive(inputs);
  const result: V1Derived = {
    ...derived,
    skillRanks: Object.fromEntries(
      Object.entries(derived.skills).map(([key, skill]) => [
        key,
        { rank: skill.rank },
      ]),
    ),
    modifierLabels: Object.fromEntries(
      inputs.modifiers.map((modifier) => [
        `modifier:${modifier.id}`,
        modifier.label,
      ]),
    ),
  };
  cache.set(character, result);
  return result;
};

const KIND_LABELS: Record<string, string> = {
  race: "Rasa",
  origin: "Pochodzenie",
  class: "Klasa",
  path: "Ścieżka",
  talent: "Talent",
  quest: "Zadanie",
  ability: "Zdolność",
  pathOption: "Ścieżka",
  modifier: "Ręczna zmiana",
};

// Path options and talents count under their path level
// ("pathLevel:wojownik:gladiator:4") or talent tier ("talentTier:wojownik:5").
const pathSourceLabel = (sourceId: string): string | undefined => {
  const level = pathLevelEntry(sourceId);
  if (!level) return undefined;
  const name = classPathEntry(level.classPathId)?.name;
  return `Ścieżka: ${name ?? level.classPathId} (poziom ${level.level})`;
};

/** Human label for a breakdown source id ("class:wojownik" → "Klasa: Wojownik"). */
export const sourceLabel = (
  sourceId: string,
  modifierLabels: Record<string, string> = {},
): string => {
  if (modifierLabels[sourceId]) return modifierLabels[sourceId];
  if (sourceId === LEGACY_SKILL_GRANT_SOURCE) {
    return "Dawna ranga (zapisana przy tworzeniu postaci)";
  }
  if (sourceId === LEGACY_ABILITY_SOURCE) {
    return "Dawna zdolność (podręcznik jej nie daje)";
  }
  const handbookName =
    CHARACTER_IDENTITIES[sourceId]?.name ?? handbookNameOf(sourceId);
  const talentTier = talentTierEntry(sourceId)?.level;
  if (talentTier) return `Talent (poziom ${talentTier})`;
  const path = pathSourceLabel(sourceId);
  if (path) return path;
  const [kind, ...rest] = sourceId.split(":");
  const tail = rest.join(":");
  const name =
    kind === "race"
      ? getWowRaceNameById(tail)
      : kind === "class"
        ? getWowClassNameById(tail)
        : undefined;
  const kindLabel = KIND_LABELS[kind ?? ""];
  if (!kindLabel) return sourceId;
  return `${kindLabel}: ${handbookName ?? name ?? (tail.split(":").pop() || tail).replaceAll("_", " ")}`;
};

const signed = (value: number) => (value >= 0 ? `+${value}` : String(value));

/** "+2 Klasa: Wojownik, +1 Ręczna zmiana" style lines for tooltips. */
export const formatParts = (
  parts: SkillContribution[],
  modifierLabels: Record<string, string>,
): string[] =>
  parts.map(
    (part) =>
      `${signed(part.amount)} ${sourceLabel(part.sourceId, modifierLabels)}`,
  );
