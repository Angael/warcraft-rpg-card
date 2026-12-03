/**
 * Why: engine rule data (#35 "Grants rebuilt from choices"): what a race, origin, class, path
 * option, talent or ability gives a character, as data instead of prose. Hand-curated in
 * ../grants.json (keyed by entry id, so the ~3 MB entry data stays lazy for the wiki) and checked
 * against each entry's text by scripts/grant-checks.ts.
 * Use in: the character engine (apps/web/src/domain/engine) and the handbook validator.
 * Keep out: grant kinds without an engine consumer. Only skill grants exist so far; an entry's
 * other effects stay in its text until their area (characteristics, resources, unlocks, ability
 * modifications) is done, so an empty or partial list is not a claim that nothing else is given.
 *
 * Semantics (one rule per kind, so no source order or tie-breaking is ever needed):
 * - Grants are never applied or undone: the engine reads the grants of the choices the character
 *   has now. Losing a choice drops its grants; PU on levels they covered comes back via refunds.
 * - `skillRank` covers levels 1..rank. Several sources don't add up: the highest rank wins.
 * - `skillRankIncrease` adds free levels on top of everything else (grants and bought levels):
 *   each fills the lowest level that is neither granted nor bought, so it never covers (refunds) a
 *   bought level, and it may go past the PU purchase cap (only the skill's maximum stops it).
 *   Several increases add up.
 * - `choice` gives the grants of the one option the player picked; no pick, no grants (the
 *   engine reports it as pending).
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
  grants: Array<SkillRankGrant | SkillRankIncreaseGrant>;
}

export type Grant = SkillRankGrant | SkillRankIncreaseGrant | ChoiceGrant;

/** Shape of ../grants.json. */
export interface HandbookGrants {
  $comment?: string;
  /** Grants by entry id. */
  grants: Record<string, Grant[]>;
  /**
   * Entries whose skill rank mentions were reviewed and are not (all) grants, with the reason
   * (a requirement, a condition, another creature's skill…). The validator lists every mention
   * that is neither granted nor explained here.
   */
  notGrants: Record<string, string>;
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
