/**
 * Converts a live Character to EngineInputs and caches derive() per character snapshot.
 * Use in sheet logic and store mutations, or via useDerivedCharacter in components.
 */
import { abilitiesOn } from "@/domain/abilities/use/useStatus";
import { calculateClassBUM, calculateUM } from "@/lib/calculations";
import type { Character } from "@/types/character";
import { CHARACTER_IDENTITIES } from "@/types/enums";
import type { EngineModifier } from "@/types/modifiers";
import type { SkillsByKey } from "@/types/schemas/skills";
import { ABILITY_TEXT_INDEX, type SituationId } from "@wrpg/handbook";
import { current, isDraft } from "immer";
import {
  type DerivedCharacter,
  LEGACY_ABILITY_SOURCE,
  LEGACY_SKILL_GRANT_SOURCE,
  derive,
} from "./derive";
import { inputsFromCharacter } from "./inputs";
import { classPathEntry, pathLevelEntry, talentTierEntry } from "./progression";

export interface CharacterDerived extends DerivedCharacter {
  equipmentEffects: EngineModifier[];
  /** `total` also counts what grants add (`derivedStats.magicSkills`). */
  magicSkill: { base: number; rank: number; equipment: number; total: number };
  /** Labels of modifiers by breakdown source id. */
  modifierLabels: Record<string, string>;
  /** Final skill ranks for callers that read a SkillsByKey record. */
  skillRanks: SkillsByKey;
}

const cache = new WeakMap<Character, CharacterDerived>();

/** Whose sheet it is, for asking about its situations. */
const owners = new WeakMap<CharacterDerived, Character>();
const situations = new WeakMap<
  CharacterDerived,
  { situation: SituationId; derived: CharacterDerived }[]
>();

/** The sheet once more for each situation the character has a rule for ("w locie"), worked out when first asked. */
export const situationSheets = (derived: CharacterDerived) => {
  const cached = situations.get(derived);
  if (cached) return cached;
  const character = owners.get(derived);
  const sheets = character
    ? derived.situations.map((situation) => ({
        situation,
        derived: deriveCharacter(character, situation),
      }))
    : [];
  situations.set(derived, sheets);
  return sheets;
};

/**
 * derive() for a live character, cached per snapshot.
 * Store mutations run on Immer drafts: those are read as a plain snapshot and not cached.
 */
export const deriveCharacter = (
  character: Character,
  /** "W locie", "w ukryciu"…: the sheet as it is then (./situational.ts keeps these). */
  situation?: SituationId,
): CharacterDerived => {
  if (isDraft(character)) return deriveCharacter(current(character), situation);
  const cached = situation ? undefined : cache.get(character);
  if (cached) return cached;
  const inputs = inputsFromCharacter(character);
  if (situation) inputs.situation = situation;
  const derived = derive(inputs);
  const equipmentEffects = inputs.modifiers.slice(
    character.modifiers?.length ?? 0,
  );
  const { SPT, CHA, STA, INT } = derived.characteristics;
  const base = inputs.classId
    ? calculateClassBUM(
        inputs.classId,
        SPT.total,
        CHA.total,
        STA.total,
        INT.total,
      )
    : 0;
  const rank = derived.skills["skill:sztuka_magiczna"]?.rank ?? 0;
  const equipment = equipmentEffects.reduce(
    (n, m) => (m.target.kind === "um" ? n + m.amount : n),
    0,
  );
  const result: CharacterDerived = {
    ...derived,
    equipmentEffects,
    magicSkill: {
      base,
      rank,
      equipment,
      total:
        calculateUM(base, rank, equipment) +
        derived.derivedStats.magicSkills.bonus.total,
    },
    skillRanks: Object.fromEntries(
      Object.entries(derived.skills).map(([key, skill]) => [
        key,
        { rank: skill.rank },
      ]),
    ),
    modifierLabels: {
      ...derived.ridingLabels,
      ...Object.fromEntries(
        inputs.modifiers.map((modifier) => [
          `modifier:${modifier.id}`,
          modifier.label,
        ]),
      ),
    },
  };
  if (!situation) {
    cache.set(character, result);
    owners.set(result, character);
  }
  return result;
};

const lastingCache = new WeakMap<Character, CharacterDerived>();

/**
 * The same sheet without what will end: the stance, the form, what was cast and the bonuses marked as temporary. A number that differs
 * from it is shown in blue; what a talent, a path or an item gives for good is not.
 */
export const deriveLasting = (character: Character): CharacterDerived => {
  if (
    !character.activeStanceId &&
    !abilitiesOn(character.uses).length &&
    !character.modifiers?.some((modifier) => modifier.temporary)
  )
    return deriveCharacter(character);
  const cached = lastingCache.get(character);
  if (cached) return cached;
  const result = deriveCharacter({
    ...character,
    activeStanceId: undefined,
    uses: undefined,
    modifiers: character.modifiers?.filter((modifier) => !modifier.temporary),
  });
  lastingCache.set(character, result);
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
    CHARACTER_IDENTITIES[sourceId]?.name ??
    ABILITY_TEXT_INDEX.abilities[sourceId]?.name;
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
