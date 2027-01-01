/**
 * Why: unlocks and ability modifications rebuilt from choices (#35 "Grants rebuilt from choices",
 * unlocks area). From the grants the character's choices reach (./handbookGrants.ts
 * `walkGrants`), works out the abilities they give, book access, losses and circle III, free
 * alchemy recipe slots, restricted ability PU pools, standing chance bonuses, and each owned
 * ability's effective mechanics (handbook mechanics plus ability and school modifications), with
 * the source of every part. Semantics: packages/handbook/FORMAT.md › Grants.
 * Use in: derive.ts. Keep out: v1 ids and v1 rule data (derive.ts maps ids for the sheet), UI.
 */
import {
  ABILITY_TEXT_INDEX,
  ABILITY_VALUES,
  ABILITY_VALUE_LABELS,
  type AbilityMechanics,
  type AbilityMechanicsOp,
  type AbilityPointsGrant,
  ENGINE_ABILITY_INDEX,
  type ModifyAbilityGrant,
  type ModifySchoolGrant,
  type ResourceId,
  stripLinks,
} from "@wrpg/handbook";
import { changedFormula } from "./abilityFormula";
import type { ReachedGrant } from "./handbookGrants";

const ABILITY_INDEX = ENGINE_ABILITY_INDEX;

/** Base (unmodified) mechanics of a handbook ability, talent or path option. */
export const baseMechanicsOf = (
  handbookId: string,
): AbilityMechanics | undefined => ABILITY_INDEX.mechanics[handbookId];

/** Handbook name of an entry a grant gives or modifies (undefined for other entries). */
export const handbookNameOf = (handbookId: string): string | undefined =>
  ABILITY_INDEX.names[handbookId];

/** A handbook ability book id (`abilitySchool:<slug>`). */
export type HandbookSchoolId = `abilitySchool:${string}`;

export interface AbilityPointPool
  extends Omit<AbilityPointsGrant, "kind" | "per"> {
  sourceId: string;
}

interface ReachedModification {
  sourceId: string;
  ruleId: string;
  grant: ModifyAbilityGrant | ModifySchoolGrant;
}

export interface SourcePart {
  sourceId: string;
  amount: number;
}

export interface SchoolAccess {
  /** Sources that give access (after the latest loss). */
  sources: string[];
  /** Highest circle reachable through access: 1, 2, or 3 where a level opens circle III (`circleThreeLevel`). */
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
  /** Printed words it changes, and whom the ability calls instead (domain/abilities/changedText.ts). */
  words?: ModifyAbilityGrant["words"];
  summons?: ModifyAbilityGrant["summons"];
  /** Ops that could not apply (no base value to change); reported, never guessed. */
  unapplied: AbilityMechanicsOp[];
}

export interface HandbookUnlocks {
  /** Abilities given by `ability` grants: handbook id → sources, in reach order. */
  abilities: Map<string, string[]>;
  lostAbilities: Record<string, string[]>;
  abilityPointPools: AbilityPointPool[];
  strikeChances: SourcePart[];
  abilityChances: SourcePart[];
  /** Chance bonuses of one ability: its id → parts. */
  ownChances: Record<string, SourcePart[]>;
  /** Books the character can use beyond losses: handbook book id → access. */
  schoolAccess: Record<string, SchoolAccess>;
  /** Books lost and not given back: handbook book id → the losing sources. */
  schoolLosses: Record<string, string[]>;
  refundedSchools: Partial<Record<HandbookSchoolId, string[]>>;
  /** Circle III grants: handbook book id → sources (amount 3). */
  schoolCircles: Record<string, SourcePart[]>;
  /** Book-wide ability chance bonuses (`schoolChance`): handbook book id → parts (they add up). */
  schoolChances: Record<string, SourcePart[]>;
  /** Free alchemy recipes per circle ("0".."3"). */
  alchemyFreeRecipes: Record<string, SourcePart[]>;
  /** Ability and book modifications in source order. */
  modifications: ReachedModification[];
}

/**
 * The level that opens Krąg III of a book whose note says it needs no talent ("są one dostępne po osiągnięciu poziomu
 * 15-tego"); undefined for the other books, where a `schoolCircle` grant opens it (handbook p. 248).
 */
export const circleThreeLevel = (schoolId: string): number | undefined => {
  const note = ABILITY_TEXT_INDEX.schools[schoolId]?.circleNotes?.["3"];
  const [, level] =
    [...(note ?? "").matchAll(/poziom\p{L}* (\d+)/gu)].at(-1) ?? [];
  return level ? Number(level) : undefined;
};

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
const listAt = <K extends string, T>(
  record: Partial<Record<K, T[]>>,
  key: K,
): T[] => {
  const existing = record[key];
  if (existing) return existing;
  const created: T[] = [];
  record[key] = created;
  return created;
};

export const collectUnlocks = (
  reached: readonly ReachedGrant[],
): HandbookUnlocks => {
  const increases = new Map<string, number>();
  const result: HandbookUnlocks = {
    abilities: new Map(),
    lostAbilities: {},
    abilityPointPools: [],
    strikeChances: [],
    abilityChances: [],
    ownChances: {},
    schoolAccess: {},
    schoolLosses: {},
    refundedSchools: {},
    schoolCircles: {},
    schoolChances: {},
    alchemyFreeRecipes: {},
    modifications: [],
  };
  for (const { sourceId, entryId, grant } of inOrder(reached)) {
    switch (grant.kind) {
      case "abilityPoints": {
        const { kind, per, when, ...pool } = grant;
        if (pool.addTo) {
          increases.set(
            pool.addTo,
            (increases.get(pool.addTo) ?? 0) + pool.amount,
          );
          break;
        }
        if (pool.amount) result.abilityPointPools.push({ sourceId, ...pool });
        break;
      }
      case "abilityLoss":
        result.abilities.delete(grant.abilityId);
        pushUnique(listAt(result.lostAbilities, grant.abilityId), sourceId);
        break;
      case "abilityChance":
        (grant.strikeOnly
          ? result.strikeChances
          : grant.abilityId
            ? listAt(result.ownChances, grant.abilityId)
            : result.abilityChances
        ).push({ sourceId, amount: grant.amount });
        break;
      case "ability": {
        delete result.lostAbilities[grant.abilityId];
        const sources = result.abilities.get(grant.abilityId) ?? [];
        pushUnique(sources, sourceId);
        result.abilities.set(grant.abilityId, sources);
        break;
      }
      case "schoolAccess": {
        // A later access gives back a lost book ("Cień Mgły").
        const schoolId = grant.schoolId as HandbookSchoolId;
        delete result.schoolLosses[schoolId];
        delete result.refundedSchools[schoolId];
        const access = result.schoolAccess[grant.schoolId] ?? {
          sources: [],
          maxCircle: 0,
        };
        result.schoolAccess[grant.schoolId] = access;
        pushUnique(access.sources, sourceId);
        access.maxCircle = Math.max(
          access.maxCircle,
          grant.maxCircle ?? (circleThreeLevel(grant.schoolId) ? 3 : 2),
        );
        break;
      }
      case "schoolLoss": {
        delete result.schoolAccess[grant.schoolId];
        pushUnique(listAt(result.schoolLosses, grant.schoolId), sourceId);
        if (grant.refund)
          pushUnique(
            listAt(result.refundedSchools, grant.schoolId as HandbookSchoolId),
            sourceId,
          );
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
      case "modifySchool":
        result.modifications.push({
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
  for (const pool of result.abilityPointPools)
    pool.amount += increases.get(pool.sourceId) ?? 0;
  return result;
};

const isSet = (op: AbilityMechanicsOp) => op.op.startsWith("set");

/** Applies one op; false when the ability has no base value for it (the op is then reported). */
const applyOp = (
  mechanics: AbilityMechanics,
  op: AbilityMechanicsOp,
): boolean => {
  switch (op.op) {
    case "convertCost": {
      if (!mechanics.cost) return false;
      const from = mechanics.cost.find(({ resource }) => resource === op.from);
      if (!from || op.from === op.to) return true;
      const to = mechanics.cost.find(({ resource }) => resource === op.to);
      mechanics.cost = [
        ...mechanics.cost.filter(
          ({ resource }) => resource !== op.from && resource !== op.to,
        ),
        { resource: op.to, amount: from.amount + (to?.amount ?? 0) },
      ];
      return true;
    }
    case "setCost":
    case "addCost": {
      if (!mechanics.cost) return false;
      const existing = mechanics.cost.find((c) => c.resource === op.resource);
      const amount = Math.max(
        op.op === "addCost" && existing ? (op.minimum ?? 0) : 0,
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
    case "addValue":
    case "setValue":
      return true; // changedValues()
  }
};

/**
 * The changes of an ability's price on a price read elsewhere: one the engine cannot parse, or one of several to pick
 * from. Same order as below: set, convert, add.
 */
export const applyCostOps = <R extends string>(
  cost: readonly { resource: R; amount: number }[],
  ops: readonly AbilityMechanicsOp[],
): { resource: R | ResourceId; amount: number }[] => {
  const mechanics = { cost: [...cost] } as AbilityMechanics;
  for (const kind of ["setCost", "convertCost", "addCost"])
    for (const op of ops) if (op.op === kind) applyOp(mechanics, op);
  return mechanics.cost ?? [];
};

/** By the printed "Typ"; a totem has no such word there, only in its name ("Totem Życiodajny"). */
export const isOfType = (
  handbookId: string,
  type: NonNullable<ModifySchoolGrant["ofType"]>,
) => {
  const { name = "", fields } = ABILITY_TEXT_INDEX.abilities[handbookId] ?? {};
  return type === "totem"
    ? name.startsWith("Totem ") && Boolean(fields?.Koszt)
    : new RegExp(`(^|[^\\p{L}])${type}([^\\p{L}]|$)`, "iu").test(
        stripLinks(fields?.Typ ?? ""),
      );
};

/** Handbook book of an ability. Some ids use a shared slug across several books. */
export const handbookSchoolOf = (
  handbookId: string,
): HandbookSchoolId | undefined => {
  const [kind, school] = handbookId.split(":");
  if (kind !== "ability" || !school) return undefined;
  const id = `abilitySchool:${school}` as const;
  if (Object.hasOwn(ABILITY_TEXT_INDEX.schools, id)) return id;
  const parent = ABILITY_TEXT_INDEX.abilities[handbookId]?.parentId;
  if (
    parent?.startsWith("abilitySchool:") &&
    Object.hasOwn(ABILITY_TEXT_INDEX.schools, parent)
  )
    return parent as HandbookSchoolId;
  return undefined;
};

/** A formula of an ability after the modifications, under the label the handbook prints it with. */
export interface ChangedValue {
  label: string;
  value: string;
  was: string;
  sourceIds: string[];
}

/** Applies the damage, healing and shield ops; one that finds no formula it can read is reported. */
const changedValues = (
  handbookId: string,
  parts: readonly AbilityModification[],
): ChangedValue[] => {
  const fields = ABILITY_TEXT_INDEX.abilities[handbookId]?.fields ?? {};
  return ABILITY_VALUES.flatMap((name): ChangedValue[] => {
    const label = ABILITY_VALUE_LABELS[name].find((key) => fields[key]);
    const was = label ? fields[label] : undefined;
    let value = was;
    const sourceIds: string[] = [];
    for (const kind of ["setValue", "addValue"] as const)
      for (const part of parts)
        for (const op of part.ops) {
          if (op.op !== kind || op.value !== name) continue;
          const next = value && changedFormula(value, op.op, op.formula);
          if (!next) {
            part.unapplied.push(op);
            continue;
          }
          value = next;
          pushUnique(sourceIds, part.sourceId);
        }
    return label && was && value && sourceIds.length
      ? [{ label, value, was, sourceIds }]
      : [];
  });
};

/** What a book-wide op needs the ability to print; "dotyk" and "na siebie" have no distance to change. */
const OP_FIELD: Partial<Record<AbilityMechanicsOp["op"], string>> = {
  setCost: "Koszt",
  addCost: "Koszt",
  convertCost: "Koszt",
  addRange: "Zasięg",
};

/** Whether an op meant for many abilities means this one. */
const concerns = (
  op: AbilityMechanicsOp,
  handbookId: string,
  base: AbilityMechanics | undefined,
  /** Resources other changes bring into the cost. */
  brought: ReadonlySet<string>,
): boolean => {
  const fields = ABILITY_TEXT_INDEX.abilities[handbookId]?.fields ?? {};
  // An unread cost is still reported.
  if (OP_FIELD[op.op] === "Koszt" && !base?.cost) return Boolean(fields.Koszt);
  // Cheaper Energia is nothing to an ability that costs none.
  if (op.op === "addCost")
    return (
      brought.has(op.resource) ||
      base!.cost!.some(({ resource }) => resource === op.resource)
    );
  if (OP_FIELD[op.op] === "Koszt") return true;
  if (op.op === "addValue" || op.op === "setValue")
    return ABILITY_VALUE_LABELS[op.value].some((label) => fields[label]);
  const field = OP_FIELD[op.op];
  if (!field) return true;
  const text = fields[field];
  return Boolean(text && (field !== "Zasięg" || /\d/.test(text)));
};

export interface EffectiveAbility {
  /** Damage, healing or shield formulas a modification changed. */
  values?: ChangedValue[];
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
 * source wins a conflict), then cost conversions, then every `add*` op in source order.
 */
export const effectiveAbility = (
  handbookId: string,
  modifications: readonly ReachedModification[] = [],
  book = handbookSchoolOf(handbookId),
  classId?: string,
): EffectiveAbility => {
  const base = baseMechanicsOf(handbookId);
  const mechanics: AbilityMechanics = structuredClone(base ?? {});
  const reaching = modifications.filter(({ grant }) => {
    if (grant.kind === "modifyAbility") return grant.abilityId === handbookId;
    if (grant.ofType && !isOfType(handbookId, grant.ofType)) return false;
    // "Zdolności typu Strzał" are also those a path or a talent gives, in no book.
    if (grant.ofType && grant.books === "all") return true;
    if (!book) return false;
    if (grant.books === "all") return true;
    return grant.books === "class"
      ? classId !== undefined &&
          ABILITY_TEXT_INDEX.schools[book]?.classId === classId
      : grant.schoolId === book;
  });
  const brought = new Set(
    reaching.flatMap(({ grant }) =>
      (grant.ops ?? []).flatMap((op) =>
        op.op === "convertCost"
          ? [op.to]
          : op.op === "setCost"
            ? [op.resource]
            : [],
      ),
    ),
  );
  const parts: AbilityModification[] = reaching
    .flatMap((part) => {
      const { grant } = part;
      if (grant.kind === "modifyAbility" || !grant.ops) return [part];
      const ops = grant.ops.filter((op) =>
        concerns(op, handbookId, base, brought),
      );
      return ops.length ? [{ ...part, grant: { ...grant, ops } }] : [];
    })
    .map(({ sourceId, ruleId, grant }) => ({
      sourceId,
      ruleId,
      ops: grant.ops ?? [],
      ...(grant.kind === "modifyAbility" && grant.rename
        ? { rename: grant.rename }
        : {}),
      ...(grant.kind === "modifyAbility" && grant.text
        ? { text: grant.text }
        : {}),
      ...(grant.kind === "modifyAbility" && grant.words
        ? { words: grant.words }
        : {}),
      ...(grant.kind === "modifyAbility" && grant.summons
        ? { summons: grant.summons }
        : {}),
      ...(grant.note ? { note: grant.note } : {}),
      unapplied: [],
    }));
  for (const pass of [
    isSet,
    (op: AbilityMechanicsOp) => op.op === "convertCost",
    (op: AbilityMechanicsOp) => op.op.startsWith("add"),
  ]) {
    for (const part of parts) {
      for (const op of part.ops.filter(pass)) {
        if (!applyOp(mechanics, op)) part.unapplied.push(op);
      }
    }
  }
  const values = changedValues(handbookId, parts);
  const name = [...parts].reverse().find((part) => part.rename)?.rename;
  const text = [...parts].reverse().find((part) => part.text)?.text;
  return {
    mechanics: Object.keys(mechanics).length ? mechanics : undefined,
    ...(base ? { baseMechanics: base } : {}),
    ...(name ? { name } : {}),
    ...(text ? { text } : {}),
    ...(values.length ? { values } : {}),
    modifications: parts,
  };
};
