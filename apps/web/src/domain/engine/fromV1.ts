/**
 * Why: one cached derive() per v1 character object for #35, so the sheet,
 * battle view and PU spending all read the same engine result and derive runs
 * once per character change, not per row or per caller.
 * Use in: lib code (deriveFromV1) and components (useDerivedCharacter in
 * @/store/useDerivedCharacter). Also turns breakdown source ids into labels.
 * Keep out: writes to the character (writes stay v1 until the migrator).
 */
import {
  WOW_CLASS_NAMES_BY_ID,
  WOW_RACE_NAMES_BY_ID,
} from "@/lib/wowReferenceData";
import type { Character } from "@/types/character";
import type { ClassId, RaceId } from "@/types/enums";
import { type DerivedCharacter, derive } from "./derive";
import { inputsFromV1Character } from "./inputs";
import type { SkillContribution } from "./skills";

export interface V1Derived extends DerivedCharacter {
  /** Labels of the modifiers by breakdown source id ("modifier:<id>"). */
  modifierLabels: Record<string, string>;
}

const cache = new WeakMap<Character, V1Derived>();

/** derive() for a v1 character; cached per character object (the store replaces it on change). */
export const deriveFromV1 = (character: Character): V1Derived => {
  const cached = cache.get(character);
  if (cached) return cached;
  const { inputs } = inputsFromV1Character(character);
  const result: V1Derived = {
    ...derive(inputs),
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
  modifier: "Ręczna zmiana",
};

/** Human label for a breakdown source id ("class:wojownik" → "Klasa: Wojownik"). */
export const sourceLabel = (
  sourceId: string,
  modifierLabels: Record<string, string> = {},
): string => {
  if (modifierLabels[sourceId]) return modifierLabels[sourceId];
  const [kind, ...rest] = sourceId.split(":");
  const tail = rest.join(":");
  const name =
    kind === "race"
      ? WOW_RACE_NAMES_BY_ID[tail as RaceId]
      : kind === "class"
        ? WOW_CLASS_NAMES_BY_ID[tail as ClassId]
        : undefined;
  const kindLabel = KIND_LABELS[kind ?? ""];
  if (!kindLabel) return sourceId;
  return `${kindLabel}: ${name ?? (tail.split(":").pop() || tail).replaceAll("_", " ")}`;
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
