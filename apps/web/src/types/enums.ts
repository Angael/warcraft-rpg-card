/** Shared sheet enums and guards for handbook character identities. */
import { ruleText } from "@/lib/handbookRules";
import { ABILITY_TEXT_INDEX, type AbilityTextIndex } from "@wrpg/handbook";

export const CHARACTER_IDENTITIES: AbilityTextIndex["identities"] =
  ABILITY_TEXT_INDEX.identities;

export type RaceId = `race:${string}`;

export type ClassId = `class:${string}`;

export type ClassPathId = `classPath:${string}`;

export type OriginId = `origin:${string}`;

export const isRaceId = (value: string): value is RaceId =>
  value.startsWith("race:") && CHARACTER_IDENTITIES[value]?.kind === "race";

export const isClassId = (value: string): value is ClassId =>
  value.startsWith("class:") && CHARACTER_IDENTITIES[value]?.kind === "class";

export const isClassPathId = (value: string): value is ClassPathId =>
  value.startsWith("classPath:") &&
  CHARACTER_IDENTITIES[value]?.kind === "classPath";

export const isOriginId = (value: string): value is OriginId =>
  value.startsWith("origin:") && CHARACTER_IDENTITIES[value]?.kind === "origin";

// Size categories
export const SIZES = [
  "Mały", // Small
  "Średni", // Medium
  "Duży", // Large
] as const;

export type Size = (typeof SIZES)[number];

// Characteristics (9 core stats)
export const CHARACTERISTICS = [
  "WS",
  "BS",
  "STR",
  "AGY",
  "STA",
  "INT",
  "SPT",
  "PER",
  "CHA",
] as const;

export type Characteristic = (typeof CHARACTERISTICS)[number];

/** Full names as the handbook prints them: "**Strzelectwo (BS)** określa…". */
export const CHARACTERISTIC_NAMES = Object.fromEntries(
  CHARACTERISTICS.map((token) => {
    const name = new RegExp(`\\*\\*([^*(]+) \\(${token}\\)\\*\\*`, "u").exec(
      ruleText("rule:cechy_i_statystyki"),
    )?.[1];
    if (!name) throw new Error(`No handbook name for ${token}`);
    return [token, name];
  }),
) as Record<Characteristic, string>;
