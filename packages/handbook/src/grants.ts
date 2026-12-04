/**
 * Why: engine rule data (#35 "Grants rebuilt from choices"): what a race, origin, class, path
 * option, talent or ability gives a character, as data instead of prose. Hand-curated in
 * ../grants.json (keyed by entry id, so the ~3 MB entry data stays lazy for the wiki) and checked
 * against each entry's text by scripts/grant-checks.ts.
 * Use in: the character engine (apps/web/src/domain/engine) and the handbook validator.
 * Keep out: grant kinds without an engine consumer. Skill grants, abilities, unlocks (school
 * access, circles, losses, free alchemy recipes) and ability modifications exist; an entry's other
 * effects stay in its text until their area is done, so an empty or partial list is not a claim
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
 * - `ability`: the entry gives that ability, so the ability's own grants reach the character
 *   through it. On a race or origin it mirrors the handbook's parentage exactly (every child
 *   ability, nothing else; the validator checks both ways), and such an ability counts only through
 *   its race or origin, never through some other ownership. On a class, path option or talent the
 *   text must name the ability ("Otrzymujesz zdolność „Pocisk Błyskawic”").
 * - Unlocks and ability modifications: see the section below `Grant`.
 */
import type {
  AbilityMechanics,
  CastTime,
  Cooldown,
  EntryKind,
  ResourceId,
} from "./types.ts";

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
  grants: ChoiceOptionGrant[];
}

/** The grant kinds allowed inside a choice option. */
export type ChoiceOptionGrant = SkillGrant | AbilityGrant | UnlockGrant;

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
  | ChoiceGrant
  | UnlockGrant
  | ModifyAbilityGrant;

// ---------------------------------------------------------------------------------------------
// Unlocks and ability modifications (#35 "Grants rebuilt from choices", unlocks area).
//
// - `schoolAccess`: the character may buy abilities of a book ("zyskujesz dostęp do Księgi X").
//   `maxCircle` 1 or 2 when the text limits it ("dostęp do 1-wszego Kręgu"); omitted = circles I
//   and II, the normal reach of a book. Circle III always needs a `schoolCircle` grant.
//   TODO(rules): the handbook never says how far a bare "dostęp do Księgi X" reaches; read as I–II
//   like a class's own books.
// - `schoolCircle`: circle III of a book becomes buyable ("pozwala na wykupienie zdolności Kręgu
//   III"); it does not give access to a book the character can't use.
// - `schoolLoss`: the character loses a book ("traci dostęp do Księgi X"), including a class book.
//   Access and loss apply in source order (creation, then path levels and talent tiers by level):
//   a later source that gives the book back wins ("Cień Mgły" restores "Mistrzostwo Cieni").
//   Exceptions inside a lost book ("z wyjątkiem „Zabójczej Kombinacji”") stay in the text.
// - `alchemyFreeRecipes`: recipes of one alchemy circle learned for free ("2 wybrane mikstury
//   1-wszego Kręgu"). Several sources add up. Cooking recipes are not alchemy and stay text.
// - `modifyAbility`: a standing change to one ability the character may own: mechanics `ops`, a
//   display `rename` ("„Forma Kota” zmienia się w Formę Kobry") and a verbatim `note` from the
//   source text that the sheet shows under the ability (decision 6 of #35). Only standing,
//   unconditional changes are data; "jeśli…", "po użyciu…", "w tej turze…" stay text. Changes to
//   every ability of a book or of a type are not modelled (TODO(rules)) and stay text.
//   Op order: all `set*` ops first, in source order, so on a conflict (two sets of one field) the
//   later source wins (creation < path level / talent tier by level, then pick order;
//   TODO(rules): the handbook has no precedence rule, this is the literal "now it is X" reading);
//   then all `add*` ops, in source order, on top. A cost op on an ability whose base cost the
//   parser couldn't read (no `mechanics.cost`) is not applied and is reported, never guessed.
//   Setting a cost resource to 0 removes it. Removal: modifications are rebuilt from the current
//   choices, so dropping the choice drops its modification; nothing is ever written back.
// ---------------------------------------------------------------------------------------------

/** "zyskujesz dostęp do Księgi Harpunnika", "dostęp do 1-wszego Kręgu Księgi X" → maxCircle 1. */
export interface SchoolAccessGrant {
  kind: "schoolAccess";
  /** Handbook book id (`abilitySchool:<slug>`). */
  schoolId: string;
  maxCircle?: 1 | 2;
}

/** "pozwala na wykupienie zdolności Kręgu III księgi Furii". */
export interface SchoolCircleGrant {
  kind: "schoolCircle";
  schoolId: string;
  circle: 3;
}

/** "traci dostęp do Księgi Protekcji". */
export interface SchoolLossGrant {
  kind: "schoolLoss";
  schoolId: string;
}

/** "2 wybrane mikstury 1-wszego Kręgu" → circle 1, count 2. */
export interface AlchemyFreeRecipesGrant {
  kind: "alchemyFreeRecipes";
  circle: 0 | 1 | 2 | 3;
  count: number;
}

export type UnlockGrant =
  | SchoolAccessGrant
  | SchoolCircleGrant
  | SchoolLossGrant
  | AlchemyFreeRecipesGrant;

/** One change to an ability's `AbilityMechanics` (cost per resource, cooldown, range, cast time). */
export type AbilityMechanicsOp =
  /** "Usuwa koszt Energii" → amount 0 (removes the resource from the cost). */
  | { op: "setCost"; resource: ResourceId; amount: number }
  /** "koszt rośnie o 1 Mocy Runicznej" → +1; "spada o 1 Energii" → -1. Never below 0. */
  | { op: "addCost"; resource: ResourceId; amount: number }
  /** "Orzeźwienia można teraz użyć raz na 5 tur"; null removes the cooldown. */
  | { op: "setCooldown"; cooldown: Cooldown | null }
  /** "czas odnowienia skraca się o 1 turę" → -1, in the cooldown's own unit. */
  | { op: "addCooldown"; every: number }
  /** "Zasięg zdolności to 100 j." (base only; a characteristic scale is dropped). */
  | { op: "setRange"; base: number }
  /** "zwiększa zasięg zdolności „Defibrylacja” o 5 j." → base + 5 (scale kept). */
  | { op: "addRange"; amount: number }
  /** "czas rzucania zostaje skrócony do 0,5 tury". */
  | { op: "setCastTime"; castTime: CastTime };

export interface ModifyAbilityGrant {
  kind: "modifyAbility";
  /** Handbook ability id (`ability:<school>:<slug>`). */
  abilityId: string;
  ops?: AbilityMechanicsOp[];
  /** Display name while the modification applies; the id (and the save) stay the ability's. */
  rename?: string;
  /** Verbatim excerpt of the source text, shown under the ability. */
  note?: string;
}

/**
 * Shape of ../abilities.json (generated by scripts/fill-mechanics.ts): what the engine needs of
 * abilities without loading the entry data.
 */
export interface EngineAbilityIndex {
  $comment: string;
  /** `effectiveMechanics()` of every ability, talent and path option that has any. */
  mechanics: Record<string, AbilityMechanics>;
  /** Names of the entries grants give or modify. */
  names: Record<string, string>;
}

/** Entry kinds whose texts are scanned for book access/loss wording (completeness check). */
export const UNLOCK_ENTRY_KINDS: readonly EntryKind[] = [
  "race",
  "origin",
  "class",
  "pathOption",
  "talent",
];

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
  /**
   * Entries whose text speaks of book access ("dostęp do Księgi…", "wykupienie zdolności Kręgu…",
   * "traci dostęp") but that have no `schoolAccess`/`schoolCircle`/`schoolLoss` grant on purpose
   * (conditional, a choice too open to model, a book the handbook doesn't define…): per entry,
   * the reason. The validator fails on any such entry that is neither granted nor listed.
   */
  unlockNotGrants?: Record<string, string>;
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
