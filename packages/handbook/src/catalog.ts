/**
 * Why: the sheet and engine's view of the handbook, computed once at import from the typed content
 * modules (content/index.ts): the grants and combat maps, each ability's effective mechanics plus the names of
 * granted abilities, and the ability/talent/path option text projections (skills, alchemy, schools,
 * class path tree). Replaces the old generated grants/abilities/ability-text JSON indexes.
 * Use in: apps/web sheet and engine code (`import { HANDBOOK_GRANTS, … } from "@wrpg/handbook"`),
 * the wiki and creation wizard (`HANDBOOK_ENTRIES`), validate.ts (buildGrantsIndex).
 * Keep out: file IO and wiki display/search logic.
 */
import { CONTENT_FILES } from "../content/index.ts";
import type {
  AbilityParentEntry,
  AbilitySchoolTextEntry,
  AbilityTextEntry,
  AbilityTextIndex,
  CharacterIdentityEntry,
  ClassPathIndexEntry,
  PathLevelIndexEntry,
  SkillTextEntry,
  TalentTierIndexEntry,
} from "./abilityText.ts";
import type { HandbookCombat } from "./combat.ts";
import { flattenContent, sourceEntries } from "./content.ts";
import type { EngineAbilityIndex, Grant, HandbookGrants } from "./grants.ts";
import { effectiveMechanics } from "./mechanics.ts";
import type { AbilityMechanics, HandbookEntry } from "./types.ts";

/** Grants by entry id (grantOrder first, then sorted), with the reviewed non-grants. */
export function buildGrantsIndex({
  grants,
  meta,
}: ReturnType<typeof flattenContent>): HandbookGrants {
  const ids = new Set([
    ...(meta?.grantOrder ?? []),
    ...Object.keys(grants).sort(),
  ]);
  return {
    grants: Object.fromEntries(
      [...ids].flatMap((id) =>
        Object.hasOwn(grants, id) ? [[id, grants[id]]] : [],
      ),
    ),
    notGrants: meta?.notGrants ?? {},
    unlockNotGrants: meta?.unlockNotGrants ?? {},
  };
}

const referencedIds = (grants: readonly Grant[]): string[] =>
  grants.flatMap((grant) => {
    const ids = grant.when?.has ? [grant.when.has] : [];
    if (grant.kind === "choice")
      ids.push(
        ...referencedIds(grant.options.flatMap((option) => option.grants)),
      );
    if (grant.kind === "talentAlternative")
      ids.push(...referencedIds(grant.grants));
    if (grant.kind === "talentOption") {
      ids.push(...grant.talentIds);
      if (grant.replaces) ids.push(grant.replaces);
    }
    if (
      grant.kind === "ability" ||
      grant.kind === "abilityOrPoints" ||
      grant.kind === "abilityLoss" ||
      grant.kind === "modifyAbility"
    )
      ids.push(grant.abilityId);
    return ids;
  });

export const buildEngineAbilityIndex = (
  entries: Iterable<HandbookEntry>,
  grantsFile: HandbookGrants,
): EngineAbilityIndex => {
  const byId = new Map<string, HandbookEntry>();
  for (const entry of entries) byId.set(entry.id, entry);
  const mechanics: Record<string, AbilityMechanics> = {};
  for (const entry of [...byId.values()].sort((a, b) =>
    a.id.localeCompare(b.id),
  )) {
    if (
      entry.kind !== "ability" &&
      entry.kind !== "talent" &&
      entry.kind !== "pathOption"
    )
      continue;
    const value = effectiveMechanics(entry);
    if (value) mechanics[entry.id] = value;
  }
  const names: Record<string, string> = {};
  const ids = new Set(
    Object.values(grantsFile.grants).flatMap((grants) => referencedIds(grants)),
  );
  for (const id of [...ids].sort()) {
    const entry = byId.get(id);
    if (entry) names[id] = entry.name;
  }
  return { mechanics, names };
};

const ABILITY_KEYS = [
  "activation",
  "fields",
  "requirements",
  "requirementRules",
  "puCost",
  "circle",
  "parentId",
  "quest",
  "minLevel",
] as const;

export const buildAbilityTextIndex = (
  entries: Iterable<HandbookEntry>,
): AbilityTextIndex => {
  // Source reading order: the buy book lists a circle's
  // abilities in this order.
  const sorted = [...entries];
  const abilities: Record<string, AbilityTextEntry> = {};
  const schools: Record<string, AbilitySchoolTextEntry> = {};
  const skills: AbilityTextIndex["skills"] = {};
  const alchemy: AbilityTextIndex["alchemy"] = {
    recipes: {},
    ingredients: {},
    quests: {},
  };
  for (const entry of sorted) {
    if (
      entry.kind === "recipe" &&
      entry.alchemy &&
      entry.puCost !== undefined
    ) {
      alchemy.recipes[entry.id as `recipe:${string}`] = {
        name: entry.name,
        puCost: entry.puCost,
        text: entry.text,
        ...entry.alchemy,
        weight: entry.alchemy.weight ?? 0.25,
      };
      continue;
    }
    if (entry.kind === "ingredient" && entry.alchemy) {
      alchemy.ingredients[entry.id as `ingredient:${string}`] = {
        name: entry.name,
        text: entry.text,
        ...entry.alchemy,
      };
      continue;
    }
    if (entry.kind === "ability" && entry.quest && entry.alchemyPerkId) {
      alchemy.quests[entry.id as `ability:${string}`] = {
        name: entry.name,
        ...entry.quest,
        perkId: entry.alchemyPerkId,
        ...(entry.minLevel === undefined ? {} : { minLevel: entry.minLevel }),
      };
    }
    if (entry.kind === "skill") {
      const { name, category, characteristics, text, ranks = [] } = entry;
      const skill: SkillTextEntry = {
        name,
        category,
        characteristics,
        text,
        ranks,
      };
      skills[entry.id as `skill:${string}`] = skill;
      continue;
    }
    if (entry.kind === "abilitySchool") {
      const school: AbilitySchoolTextEntry = { name: entry.name };
      if (entry.classId) school.classId = entry.classId;
      if (entry.circleNotes) school.circleNotes = entry.circleNotes;
      schools[entry.id] = school;
      continue;
    }
    if (
      entry.kind !== "ability" &&
      entry.kind !== "talent" &&
      entry.kind !== "pathOption"
    )
      continue;
    const out: AbilityTextEntry = {
      kind: entry.kind,
      name: entry.name,
      text: entry.text,
    };
    const source = entry as unknown as Record<string, unknown>;
    const target = out as unknown as Record<string, unknown>;
    for (const key of ABILITY_KEYS)
      if (source[key] !== undefined) target[key] = source[key];
    abilities[entry.id] = out;
  }
  for (const entry of sorted) {
    const owner =
      entry.kind === "table" && entry.parentId
        ? abilities[entry.parentId]
        : undefined;
    if (entry.kind !== "table" || !owner) continue;
    const { name, columns, rows } = entry;
    owner.tables = [...(owner.tables ?? []), { name, columns, rows }];
  }
  const byId = new Map(sorted.map((entry) => [entry.id, entry]));
  const parents: Record<string, AbilityParentEntry> = {};
  const parentIds = new Set(
    Object.values(abilities).flatMap((entry) => entry.parentId ?? []),
  );
  for (const id of parentIds) {
    const parent = byId.get(id);
    if (!parent || parent.kind === "abilitySchool") continue;
    const path =
      parent.kind === "pathLevel" && parent.parentId
        ? byId.get(parent.parentId)
        : undefined;
    parents[id] = { kind: parent.kind, name: (path ?? parent).name };
  }
  const identities: Record<string, CharacterIdentityEntry> = {};
  const classPaths: Record<string, ClassPathIndexEntry> = {};
  const pathLevels: Record<string, PathLevelIndexEntry> = {};
  const talentTiers: Record<string, TalentTierIndexEntry> = {};
  for (const entry of sorted) {
    if (
      entry.kind === "race" ||
      entry.kind === "origin" ||
      entry.kind === "class" ||
      entry.kind === "classPath"
    ) {
      identities[entry.id] = {
        kind: entry.kind,
        name: entry.name,
        ...(entry.parentId ? { parentId: entry.parentId } : {}),
      };
    }
    if (entry.kind === "classPath")
      classPaths[entry.id] = {
        name: entry.name,
        classId: entry.classId,
        levels: [],
      };
  }
  for (const entry of sorted) {
    if (entry.kind === "pathLevel") {
      const level: PathLevelIndexEntry = {
        classPathId: entry.classPathId,
        level: entry.level,
        options: [],
      };
      if (entry.choose !== undefined) level.choose = entry.choose;
      pathLevels[entry.id] = level;
      classPaths[entry.classPathId]?.levels.push(entry.id);
    } else if (entry.kind === "talentTier") {
      // Advanced trees with their own classId retain the existing sheet index
      // owner. In the wiki they sit under the path that unlocks them.
      const owner =
        entry.parentId?.startsWith("classPath:") && !byId.has(entry.classId)
          ? entry.classId
          : (entry.parentId ?? entry.classId);
      talentTiers[entry.id] = {
        classId: entry.classId,
        parentId: owner,
        level: entry.level,
        talents: [],
      };
    }
  }
  for (const entry of sorted) {
    if (entry.kind === "pathOption" && entry.parentId)
      pathLevels[entry.parentId]?.options.push(entry.id);
    else if (entry.kind === "talent" && entry.parentId)
      talentTiers[entry.parentId]?.talents.push(entry.id);
  }
  for (const classPath of Object.values(classPaths))
    classPath.levels.sort(
      (a, b) => (pathLevels[a]?.level ?? 0) - (pathLevels[b]?.level ?? 0),
    );
  return {
    abilities,
    schools,
    skills,
    parents,
    identities,
    classPaths,
    pathLevels,
    talentTiers,
    alchemy,
  };
};

const content = flattenContent(CONTENT_FILES);
const entries = sourceEntries(content.entries, content.meta);

/** Every handbook entry in source order (with retired-entry fixes), for the wiki and the wizard. */
export const HANDBOOK_ENTRIES: readonly HandbookEntry[] = entries;

/** Engine rule data: grants by entry id plus reviewed non-grants. */
export const HANDBOOK_GRANTS: HandbookGrants = buildGrantsIndex(content);
/** Hand-curated fight mechanics by entry id. */
export const HANDBOOK_COMBAT: HandbookCombat = content.combat;
/** Effective mechanics and granted-ability names. */
export const ENGINE_ABILITY_INDEX: EngineAbilityIndex = buildEngineAbilityIndex(
  entries,
  HANDBOOK_GRANTS,
);
/** Ability/talent/path option text, skills, alchemy, schools and the class path tree. */
export const ABILITY_TEXT_INDEX: AbilityTextIndex =
  buildAbilityTextIndex(entries);
