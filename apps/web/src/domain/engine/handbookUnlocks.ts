/**
 * Why: unlocks and ability modifications rebuilt from choices (#35 "Grants rebuilt from choices",
 * unlocks area). From the grants the character's choices reach (./handbookGrants.ts
 * `walkGrants`), works out the abilities they give, book access, losses and circle III, free
 * alchemy recipe slots, book-wide ability chance bonuses (`schoolChance`), and each owned
 * ability's effective mechanics (handbook
 * `effectiveMechanics()` via @wrpg/handbook/abilities.json, plus `modifyAbility` ops), all with
 * the source of every part. Semantics: packages/handbook/FORMAT.md › Grants.
 * Use in: derive.ts. Keep out: v1 ids and v1 rule data (derive.ts maps ids for the sheet), UI.
 */
import type {
  AbilityMechanics,
  AbilityMechanicsOp,
  EngineAbilityIndex,
  ModifyAbilityGrant,
} from "@wrpg/handbook";
import ABILITY_INDEX_FILE from "@wrpg/handbook/abilities.json";
import type { ReachedGrant } from "./handbookGrants";

const ABILITY_INDEX = ABILITY_INDEX_FILE as unknown as EngineAbilityIndex;

/** Base (unmodified) mechanics of a handbook ability, talent or path option. */
export const baseMechanicsOf = (
  handbookId: string,
): AbilityMechanics | undefined => ABILITY_INDEX.mechanics[handbookId];

/** Handbook name of an entry a grant gives or modifies (undefined for other entries). */
export const handbookNameOf = (handbookId: string): string | undefined =>
  ABILITY_INDEX.names[handbookId];

export interface SourcePart {
  sourceId: string;
  amount: number;
}

export interface SchoolAccess {
  /** Sources that give access (after the latest loss). */
  sources: string[];
  /** Highest circle reachable through access (1 or 2); circle III comes from `circles`. */
  maxCircle: number;
}

/** One source's change to an ability, kept for the per-source breakdown. */
export interface AbilityModification {
  sourceId: string;
  /** Handbook entry whose grants hold the change ("talent:druid:5:symbioza"). */
  ruleId: string;
  ops: AbilityMechanicsOp[];
  rename?: string;
  /** The new ability's whole prose (a transformation: "Forma Kota" → "Forma Kobry"). */
  text?: string;
  note?: string;
  /** Ops that could not apply (no base value to change); reported, never guessed. */
  unapplied: AbilityMechanicsOp[];
}

export interface HandbookUnlocks {
  /** Abilities given by `ability` grants: handbook id → sources, in reach order. */
  abilities: Map<string, string[]>;
  /** Books the character can use beyond losses: handbook book id → access. */
  schoolAccess: Record<string, SchoolAccess>;
  /** Books lost and not given back: handbook book id → the losing sources. */
  schoolLosses: Record<string, string[]>;
  /** Circle III grants: handbook book id → sources (amount 3). */
  schoolCircles: Record<string, SourcePart[]>;
  /** Book-wide ability chance bonuses (`schoolChance`): handbook book id → parts (they add up). */
  schoolChances: Record<string, SourcePart[]>;
  /** Free alchemy recipes per circle ("0".."3"). */
  alchemyFreeRecipes: Record<string, SourcePart[]>;
  /** `modifyAbility` grants per target handbook ability id, in apply order. */
  modifications: Record<
    string,
    { sourceId: string; ruleId: string; grant: ModifyAbilityGrant }[]
  >;
}

// Stable: grants of one order keep reach order (pick order within a level).
const inOrder = (grants: readonly ReachedGrant[]): ReachedGrant[] =>
  grants
    .map((grant, index) => ({ grant, index }))
    .sort((a, b) => a.grant.order - b.grant.order || a.index - b.index)
    .map(({ grant }) => grant);

const pushUnique = (list: string[], value: string) => {
  if (!list.includes(value)) list.push(value);
};

/** The list under `key`, created empty on first use. */
const listAt = <T>(record: Record<string, T[]>, key: string): T[] => {
  const existing = record[key];
  if (existing) return existing;
  const created: T[] = [];
  record[key] = created;
  return created;
};

export const collectUnlocks = (
  reached: readonly ReachedGrant[],
): HandbookUnlocks => {
  const result: HandbookUnlocks = {
    abilities: new Map(),
    schoolAccess: {},
    schoolLosses: {},
    schoolCircles: {},
    schoolChances: {},
    alchemyFreeRecipes: {},
    modifications: {},
  };
  for (const { sourceId, entryId, grant } of inOrder(reached)) {
    switch (grant.kind) {
      case "ability": {
        const sources = result.abilities.get(grant.abilityId) ?? [];
        pushUnique(sources, sourceId);
        result.abilities.set(grant.abilityId, sources);
        break;
      }
      case "schoolAccess": {
        // A later access gives back a lost book ("Cień Mgły").
        delete result.schoolLosses[grant.schoolId];
        const access = result.schoolAccess[grant.schoolId] ?? {
          sources: [],
          maxCircle: 0,
        };
        result.schoolAccess[grant.schoolId] = access;
        pushUnique(access.sources, sourceId);
        access.maxCircle = Math.max(access.maxCircle, grant.maxCircle ?? 2);
        break;
      }
      case "schoolLoss": {
        delete result.schoolAccess[grant.schoolId];
        pushUnique(listAt(result.schoolLosses, grant.schoolId), sourceId);
        break;
      }
      case "schoolCircle":
        listAt(result.schoolCircles, grant.schoolId).push({
          sourceId,
          amount: grant.circle,
        });
        break;
      case "schoolChance":
        listAt(result.schoolChances, grant.schoolId).push({
          sourceId,
          amount: grant.amount,
        });
        break;
      case "alchemyFreeRecipes":
        listAt(result.alchemyFreeRecipes, String(grant.circle)).push({
          sourceId,
          amount: grant.count,
        });
        break;
      case "modifyAbility":
        listAt(result.modifications, grant.abilityId).push({
          sourceId,
          ruleId: entryId,
          grant,
        });
        break;
      default:
        // Skill grants: ./handbookGrants.ts collectSkillGrants.
        break;
    }
  }
  return result;
};

const isSet = (op: AbilityMechanicsOp) => op.op.startsWith("set");

/** Applies one op; false when the ability has no base value for it (the op is then reported). */
const applyOp = (
  mechanics: AbilityMechanics,
  op: AbilityMechanicsOp,
): boolean => {
  switch (op.op) {
    case "setCost":
    case "addCost": {
      if (!mechanics.cost) return false;
      const existing = mechanics.cost.find((c) => c.resource === op.resource);
      const amount = Math.max(
        0,
        op.op === "setCost" ? op.amount : (existing?.amount ?? 0) + op.amount,
      );
      const rest = mechanics.cost.filter((c) => c.resource !== op.resource);
      mechanics.cost =
        amount > 0 ? [...rest, { resource: op.resource, amount }] : rest;
      return true;
    }
    case "setCooldown":
      if (op.cooldown) mechanics.cooldown = { ...op.cooldown };
      else mechanics.cooldown = undefined;
      return true;
    case "addCooldown":
      if (!mechanics.cooldown) return false;
      mechanics.cooldown = {
        ...mechanics.cooldown,
        every: Math.max(0, mechanics.cooldown.every + op.every),
      };
      return true;
    case "setRange":
      mechanics.range = { base: op.base };
      return true;
    case "addRange":
      if (!mechanics.range) return false;
      mechanics.range = {
        ...mechanics.range,
        base: mechanics.range.base + op.amount,
      };
      return true;
    case "setCastTime":
      mechanics.castTime = { ...op.castTime };
      return true;
  }
};

/**
 * Handbook book of a handbook ability id ("ability:orez:heroiczny_cios" → "abilitySchool:orez").
 * Undefined for non-ability ids (talents, path options).
 */
export const handbookSchoolOf = (handbookId: string): string | undefined => {
  const [kind, school] = handbookId.split(":");
  return kind === "ability" && school ? `abilitySchool:${school}` : undefined;
};

export interface EffectiveAbility {
  /** Effective mechanics, or undefined when neither the handbook nor a modification gives any. */
  mechanics?: AbilityMechanics;
  /** Handbook mechanics before any modification (to show what changed). */
  baseMechanics?: AbilityMechanics;
  /** Display name from the latest rename, if any. */
  name?: string;
  /** Replacement prose from the latest transformation, if any. */
  text?: string;
  /** Per-source changes (the breakdown), in apply order of their sources. */
  modifications: AbilityModification[];
}

/**
 * Effective mechanics of one ability: base, then every `set*` op in source order (the later
 * source wins a conflict), then every `add*` op in source order. Renames: the later one wins.
 */
export const effectiveAbility = (
  handbookId: string,
  modifications: HandbookUnlocks["modifications"][string] = [],
): EffectiveAbility => {
  const base = baseMechanicsOf(handbookId);
  const mechanics: AbilityMechanics = structuredClone(base ?? {});
  const parts: AbilityModification[] = modifications.map(
    ({ sourceId, ruleId, grant }) => ({
      sourceId,
      ruleId,
      ops: grant.ops ?? [],
      ...(grant.rename ? { rename: grant.rename } : {}),
      ...(grant.text ? { text: grant.text } : {}),
      ...(grant.note ? { note: grant.note } : {}),
      unapplied: [],
    }),
  );
  for (const pass of [isSet, (op: AbilityMechanicsOp) => !isSet(op)]) {
    for (const part of parts) {
      for (const op of part.ops.filter(pass)) {
        if (!applyOp(mechanics, op)) part.unapplied.push(op);
      }
    }
  }
  const name = [...parts].reverse().find((part) => part.rename)?.rename;
  const text = [...parts].reverse().find((part) => part.text)?.text;
  return {
    mechanics: Object.keys(mechanics).length ? mechanics : undefined,
    ...(base ? { baseMechanics: base } : {}),
    ...(name ? { name } : {}),
    ...(text ? { text } : {}),
    modifications: parts,
  };
};
