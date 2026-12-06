/**
 * Converts a live Character to EngineInputs and caches derive() per character snapshot.
 * Use in sheet logic and store mutations, or via useDerivedCharacter in components.
 */
import type { Character } from "@/types/character";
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

export interface CharacterDerived extends DerivedCharacter {
  /** Labels of the modifiers by breakdown source id ("modifier:<id>"). */
  modifierLabels: Record<string, string>;
  /** Final skill ranks for callers that read a SkillsByKey record. */
  skillRanks: SkillsByKey;
}

const cache = new WeakMap<Character, CharacterDerived>();

/**
 * derive() for a live character, cached per snapshot.
 * Store mutations run on Immer drafts: those are read as a plain snapshot and not cached.
 */
export const deriveCharacter = (character: Character): CharacterDerived => {
  if (isDraft(character)) return deriveCharacter(current(character));
  const cached = cache.get(character);
  if (cached) return cached;
  const inputs = inputsFromCharacter(character);
  const derived = derive(inputs);
  const result: CharacterDerived = {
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
  const kindLabel = KIND_LABELS[kind ?? ""];
  if (!kindLabel) return sourceId;
  return `${kindLabel}: ${handbookName ?? (tail.split(":").pop() || tail).replaceAll("_", " ")}`;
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
