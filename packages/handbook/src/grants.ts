/**
 * Why: engine rule data (#35 "Grants rebuilt from choices"): what a race, origin, class, path
 * option, talent or ability gives a character, as data instead of prose. Hand-curated in
 * ../grants.json (keyed by entry id, so the ~3 MB entry data stays lazy for the wiki) and checked
 * against each entry's text by scripts/grant-checks.ts.
 * Use in: the character engine (apps/web/src/domain/engine) and the handbook validator.
 * Keep out: grant kinds without an engine consumer. Only skill grants (rank, rank increase, chance)
 * and race/origin abilities exist so far; an entry's other effects stay in its text until their area (characteristics,
 * resources, unlocks, ability modifications) is done, so an empty or partial list is not a claim
 * that nothing else is given.
 *
 * Semantics (one rule per kind, so no source order or tie-breaking is ever needed):
 * - Grants are never applied or undone: the engine reads the grants of the choices the character
 *   has now. Losing a choice drops its grants; PU on levels they covered comes back via refunds.
 * - `skillRank` covers levels 1..rank. Several sources don't add up: the highest rank wins.
 * - `skillRankIncrease` adds free levels on top of everything else (grants and bought levels):
 *   each fills the lowest level that is neither granted nor bought, so it never covers (refunds) a
 *   bought level, and it may go past the PU purchase cap (only the skill's maximum stops it).
 *   Several increases add up.
 * - `skillChance` adds a flat bonus to the skill's success chance ("+5 do szansy na „Unik”"). Only
 *   standing, unconditional bonuses: a stance, an item, a companion's or a situational bonus is not
 *   one. Several sources add up.
 * - `choice` gives the grants of the one option the player picked; no pick, no grants (the
 *   engine reports it as pending).
 * - `ability` (races and origins only, for now): the entry gives that ability, so the ability's
 *   own grants reach the character through it. It mirrors the handbook's parentage exactly (every
 *   child ability of a race or origin, nothing else; the validator checks both ways). An ability
 *   given this way counts only through its race or origin, never through some other ownership.
 */
import type { EntryKind } from "./types.ts";

/** "Atletyka (1 i 2)" → rank 2. */
export interface SkillRankGrant {
  kind: "skillRank";
  /** Handbook skill id (`skill:<slug>`). */
  skillId: string;
  rank: number;
}

/** "+1 poziom umiejętności „Majsterkowanie”", "rośnie na poziom wyżej" → levels 1. */
export interface SkillRankIncreaseGrant {
  kind: "skillRankIncrease";
  skillId: string;
  levels: number;
}

/** "Zwiększa szansę na „Spostrzegawczość” o 5" → amount 5. Standing bonuses only. */
export interface SkillChanceGrant {
  kind: "skillChance";
  skillId: string;
  amount: number;
}

/** A race or origin trait ("Zdolności rasowe"): one of the entry's child abilities. */
export interface AbilityGrant {
  kind: "ability";
  /** Handbook ability id (`ability:<slug path>`). */
  abilityId: string;
}

/** "X lub Y": one option, picked by the player and stored under `choiceKey(entryId, id)`. */
export interface ChoiceGrant {
  kind: "choice";
  /** Slug, unique within the entry. */
  id: string;
  options: GrantChoiceOption[];
}

export interface GrantChoiceOption {
  /** Slug, unique within the choice; what the save stores. */
  id: string;
  /** No nested choices. */
  grants: SkillGrant[];
}

/** The grant kinds that change a skill (allowed inside a choice option). */
export type SkillGrant =
  | SkillRankGrant
  | SkillRankIncreaseGrant
  | SkillChanceGrant;

export type Grant =
  | SkillRankGrant
  | SkillRankIncreaseGrant
  | SkillChanceGrant
  | AbilityGrant
  | ChoiceGrant;

/** Entry kinds whose `ability` grants list their child abilities. */
export const ABILITY_GRANT_ENTRY_KINDS: readonly EntryKind[] = [
  "race",
  "origin",
];

/** One explained skill mention: "skill:wyczucie_aury (3)", or "skill:x (+)" for an increase. */
export const mentionKey = (skillId: string, rank?: number): string =>
  `${skillId} (${rank ?? "+"})`;

/** Shape of ../grants.json. */
export interface HandbookGrants {
  $comment?: string;
  /** Grants by entry id. */
  grants: Record<string, Grant[]>;
  /**
   * Skill rank mentions that were reviewed and are not grants (a requirement, a condition, another
   * creature's skill…): per entry, the reason and the exact mentions (`mentionKey()`). The
   * validator fails on any mention that is neither granted nor listed here, and on a listed one
   * the text no longer has.
   */
  notGrants: Record<string, { reason: string; mentions: string[] }>;
}

/** Entry kinds that can give a character something. */
export const GRANT_ENTRY_KINDS: readonly EntryKind[] = [
  "race",
  "origin",
  "class",
  "pathOption",
  "talent",
  "ability",
];

/** Where a choice pick is stored: "class:lowca/advanced_skill". */
export const choiceKey = (entryId: string, choiceId: string): string =>
  `${entryId}/${choiceId}`;
