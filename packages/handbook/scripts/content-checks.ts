/**
 * Checks the source file layout before flattening, while the entry slots and
 * the location of each implied parent are still available.
 */
import type { ContentFile } from "../src/content.ts";

const RECORD = "record";
type Shape =
  | { kind: string; id?: string }
  | typeof RECORD
  | "string"
  | [Shape]
  | { fields: Record<string, Shape>; optional?: Record<string, Shape> }
  | { ruleOrSupplement: true };

const object = (fields: Record<string, Shape>): Shape => ({ fields });
const entry = (kind: string, id?: string): Shape => ({ kind, id });
const abilities: Shape = [entry("ability")];
const talentTiers: Shape = [
  object({ tier: entry("talentTier"), talents: [entry("talent")] }),
];
const supplement = object({ supplement: entry("supplement"), abilities });

const rootFiles: Record<string, Shape> = {
  "skills.ts": object({ entries: [entry("skill")] }),
  "keywords.ts": object({ entries: [entry("keyword")] }),
  "rules.ts": object({ entries: [{ ruleOrSupplement: true }] }),
  "items.ts": object({ entries: [entry("item")] }),
  "tables.ts": object({ entries: [entry("table")] }),
  "creatures.ts": object({
    creatures: [object({ creature: entry("creature"), abilities })],
  }),
  "crafting.ts": object({
    recipes: [object({ recipe: entry("recipe"), abilities })],
    ingredients: [entry("ingredient")],
  }),
  "leftovers.ts": object({ entries: [entry("any")], reasons: RECORD }),
  "meta.ts": {
    fields: { chunks: RECORD },
    optional: {
      grantOrder: ["string"],
      notGrants: RECORD,
      unlockNotGrants: RECORD,
      abilityNotGrants: RECORD,
    },
  },
};

function fileShape(path: string): Shape | undefined {
  const race = /^races\/([a-z0-9_]+)\.ts$/.exec(path);
  if (race)
    return object({
      race: entry("race", `race:${race[1]}`),
      abilities,
      origins: [object({ origin: entry("origin"), abilities })],
    });
  const cls = /^classes\/([a-z0-9_]+)\.ts$/.exec(path);
  if (cls)
    return object({ class: entry("class", `class:${cls[1]}`), talentTiers });
  const classPath = /^classes\/([a-z0-9_]+)\/paths\/([a-z0-9_]+)\.ts$/.exec(
    path,
  );
  if (classPath)
    return object({
      path: entry("classPath", `classPath:${classPath[1]}:${classPath[2]}`),
      levels: [
        object({ level: entry("pathLevel"), options: [entry("pathOption")] }),
      ],
      talentTiers,
    });
  const school = /^schools\/([a-z0-9_]+)\.ts$/.exec(path);
  if (school)
    return object({
      school: entry("abilitySchool", `abilitySchool:${school[1]}`),
      abilities,
    });
  return Object.hasOwn(rootFiles, path) ? rootFiles[path] : undefined;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === "object" && !Array.isArray(value);

export function contentIssues(files: readonly ContentFile[]): string[] {
  const issues: string[] = [];
  const pathsById = new Map<string, string>();

  function check(shape: Shape, value: unknown, at: string) {
    if (Array.isArray(shape)) {
      if (!Array.isArray(value)) issues.push(`${at}: expected an array`);
      else
        value.forEach((item, index) =>
          check(shape[0], item, `${at}[${index}]`),
        );
      return;
    }
    if (shape === "string") {
      if (typeof value !== "string") issues.push(`${at}: expected a string`);
      return;
    }
    if (!isRecord(value)) {
      issues.push(`${at}: expected an object`);
      return;
    }
    if (shape === RECORD) return;
    if ("ruleOrSupplement" in shape) {
      check("supplement" in value ? supplement : entry("rule"), value, at);
    } else if ("kind" in shape) {
      if (shape.kind !== "any" && value.kind !== shape.kind)
        issues.push(
          `${at}: expected kind "${shape.kind}", found ${value.kind}`,
        );
      if (shape.id && value.id !== shape.id)
        issues.push(
          `${at}: file name requires id "${shape.id}", found ${value.id}`,
        );
      if (typeof value.id !== "string") {
        issues.push(`${at}: expected an entry id`);
      } else {
        const previous = pathsById.get(value.id);
        if (previous)
          issues.push(`${at}: duplicate id ${value.id} (also in ${previous})`);
        else pathsById.set(value.id, at);
      }
    } else if ("fields" in shape) {
      for (const [key, child] of Object.entries(shape.fields))
        check(child, value[key], `${at}.${key}`);
      for (const [key, child] of Object.entries(shape.optional ?? {}))
        if (key in value) check(child, value[key], `${at}.${key}`);
      for (const key of Object.keys(value))
        if (
          !Object.hasOwn(shape.fields, key) &&
          !Object.hasOwn(shape.optional ?? {}, key)
        )
          issues.push(`${at}: unexpected field "${key}"`);
    }
  }

  for (const { path, data } of files) {
    const shape = fileShape(path);
    if (shape) check(shape, data, path);
    else issues.push(`${path}: unknown content file layout`);
  }
  return issues;
}
