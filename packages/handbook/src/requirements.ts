/**
 * Parses handbook purchase notes for content generation and validation.
 * Each note is atomic: unsupported or ambiguous prose yields null.
 */
import { GRANT_CHARACTERISTICS, type GrantCharacteristic } from "./grants.ts";
import { LINK_MARKUP } from "./links.ts";
import type { HandbookEntry } from "./types.ts";

export type RequirementRule =
  | { kind: "stat"; stats: GrantCharacteristic[]; min: number }
  | { kind: "level"; min: number }
  | { kind: "skill"; skillId: string; rank: number }
  | { kind: "owns"; entryIds: string[] }
  | { kind: "excludes"; entryIds: string[] }
  | { kind: "schoolAccess"; schoolId: string }
  | { kind: "puInSchool"; schoolId: string; amount: number };

export interface RequirementContext {
  entry?: HandbookEntry;
  entriesById: ReadonlyMap<string, HandbookEntry>;
}

const nameKey = (name: string) => name.trim().toLocaleLowerCase("pl");
const wholeLink = new RegExp(`^${LINK_MARKUP.source}$`);
const unquote = (text: string) =>
  (
    text
      .match(/^„([^”]*)”$|^“([^”]*)”$|^"([^"]*)"$/u)
      ?.slice(1)
      .find((part) => part !== undefined) ?? text
  ).trim();

function ancestry(
  source: HandbookEntry | undefined,
  context: RequirementContext,
) {
  let entry = source;
  let schoolId: string | undefined;
  let classId: string | undefined;
  const seen = new Set<string>();
  while (entry && !seen.has(entry.id)) {
    seen.add(entry.id);
    if (entry.kind === "abilitySchool") schoolId ??= entry.id;
    if (entry.kind === "class") classId ??= entry.id;
    if ("classId" in entry) classId ??= entry.classId;
    entry = entry.parentId
      ? context.entriesById.get(entry.parentId)
      : undefined;
  }
  return { schoolId, classId };
}

function resolve(
  reference: string,
  context: RequirementContext,
  kinds: readonly HandbookEntry["kind"][],
): string | undefined {
  const name = unquote(reference);
  const link = name.match(wholeLink);
  if (link) {
    const target = context.entriesById.get(link[2]!);
    return target && kinds.includes(target.kind) ? target.id : undefined;
  }
  const key = nameKey(name);
  let matches = [...context.entriesById.values()].filter((entry) => {
    if (!kinds.includes(entry.kind)) return false;
    const heading = nameKey(unquote(entry.name));
    return (
      heading === key ||
      ("activation" in entry &&
        entry.activation !== undefined &&
        `${heading} (${nameKey(entry.activation)})` === key)
    );
  });
  if (matches.length > 1) {
    const source = ancestry(context.entry, context);
    for (const key of ["schoolId", "classId"] as const) {
      if (!source[key] || matches.length === 1) continue;
      const preferred = matches.filter(
        (entry) => ancestry(entry, context)[key] === source[key],
      );
      if (preferred.length) matches = preferred;
    }
  }
  return matches.length === 1 ? matches[0]?.id : undefined;
}

const ownedKinds = [
  "ability",
  "talent",
  "pathOption",
  "item",
  "recipe",
] as const;
// Derived characteristic totals can be fractional, so a strict > cannot be
// represented by raising an inclusive minimum to the next integer.
const comparator = "(?:>=|>/=|≥)";
const statNames = GRANT_CHARACTERISTICS.join("|");
const statSum = `(?:${statNames})(?:\\s*\\+\\s*(?:${statNames}))*`;
const statFirst = new RegExp(`^(${statSum})\\s*${comparator}\\s*(\\d+)$`, "i");
const numberFirst = new RegExp(
  `^${comparator}\\s*(\\d+)\\s+(${statSum})$`,
  "i",
);
const level = new RegExp(`^poziom\\s*(?::|${comparator})?\\s*(\\d+)$`, "i");
const skillPrefix =
  /^umiejętnoś(?:ć|ci)(?:\s+(?:podstawow[ae]|zaawansowan[ae]|bitewn[ae]))?\s*:?\s+/iu;
const ownershipPrefix = /^(zdolnoś(?:ć|ci)|talent|podścieżka)\s+/iu;
const exclusionPrefix = /^nie można wykupić,\s*jeśli wykupiono\s+/iu;

// Separate clauses only outside quoted names and manual links.
function clauses(text: string, exclusions: boolean): string[] | null {
  const tokens =
    /\[\[[^\]\n]+\]\]|„[^”]*”|“[^”]*”|"[^"]*"|[;,]|(?<!\p{L})(?:lub|i)(?!\p{L})/giu;
  const result: string[] = [];
  let start = 0;
  for (const match of text.matchAll(tokens)) {
    const token = nameKey(match[0]);
    if (token === "lub") return null;
    if (token !== "," && token !== ";" && !(exclusions && token === "i"))
      continue;
    result.push(text.slice(start, match.index).trim());
    start = match.index + match[0].length;
  }
  result.push(text.slice(start).trim());
  return result.every(Boolean) ? result : null;
}

function schoolReference(reference: string): string {
  const name = unquote(reference);
  // These notes use the genitive after „z księgi” and „dostęp do”.
  if (nameKey(name) === "cienia") return "Cień";
  return name.replace(/^księgi\s+/iu, "Księga ");
}

function parseClause(
  text: string,
  context: RequirementContext,
  previous: RequirementRule | undefined,
): RequirementRule | null {
  const stat = text.match(statFirst);
  const reversed = text.match(numberFirst);
  if (stat || reversed) {
    const [stats, min] = stat
      ? [stat[1]!, stat[2]]
      : [reversed![2]!, reversed![1]];
    return {
      kind: "stat",
      stats: stats.toUpperCase().split(/\s*\+\s*/) as GrantCharacteristic[],
      min: Number(min),
    };
  }
  const levelMatch = text.match(level);
  if (levelMatch) return { kind: "level", min: Number(levelMatch[1]) };

  const pu = text.match(/^(\d+) PU wydane na zdolności z księgi\s+(.+)$/iu);
  const access = text.match(/^dostęp do\s+(.+)$/iu);
  if (pu || access) {
    const name = pu ? pu[2]! : access![1]!;
    const schoolId = resolve(schoolReference(name), context, ["abilitySchool"]);
    if (!schoolId) return null;
    return pu
      ? { kind: "puInSchool", schoolId, amount: Number(pu[1]) }
      : { kind: "schoolAccess", schoolId };
  }

  const skill = text.match(skillPrefix);
  if (skill || previous?.kind === "skill") {
    const value = unquote(text.slice(skill?.[0].length ?? 0));
    const ranked = value.match(/^(.+?)\s*\((\d+)\)$/u);
    if (ranked) {
      const skillId = resolve(ranked[1]!, context, ["skill"]);
      if (skillId) return { kind: "skill", skillId, rank: Number(ranked[2]) };
    }
    if (skill) return null;
  }

  const prefix = text.match(ownershipPrefix);
  const kind = prefix?.[1]?.toLocaleLowerCase("pl");
  const kinds =
    kind === "talent"
      ? (["talent"] as const)
      : kind === "podścieżka"
        ? (["pathOption"] as const)
        : ownedKinds;
  const reference = text.slice(prefix?.[0].length ?? 0);
  const id = resolve(reference, context, kinds);
  return id ? { kind: "owns", entryIds: [id] } : null;
}

export function parseRequirement(
  text: string,
  context: RequirementContext,
): RequirementRule[] | null {
  const note = text.trim();
  const exclusion = note.match(exclusionPrefix);
  const parts = clauses(
    note.slice(exclusion?.[0].length ?? 0),
    Boolean(exclusion),
  );
  if (!parts) return null;

  if (exclusion) {
    const entryIds = parts.map((part) => resolve(part, context, ownedKinds));
    return entryIds.every((id) => id !== undefined)
      ? [{ kind: "excludes", entryIds }]
      : null;
  }

  const rules: RequirementRule[] = [];
  for (const part of parts) {
    const previous = rules.at(-1);
    const rule = parseClause(part, context, previous);
    if (!rule) return null;
    if (rule.kind === "owns" && previous?.kind === "owns")
      previous.entryIds.push(...rule.entryIds);
    else rules.push(rule);
  }
  return rules;
}
