/**
 * Why: build the v1 → handbook id map by matching every v1 persisted id to a
 * handbook entry by name/slug inside the right parent (ported from the v2
 * prototype's scripts/build-id-map.ts, adapted to main's handbook data).
 * Matching never leaves the parent: an id whose parent (race, origin, school,
 * path) is unmapped, or whose name is not in that parent, is reported as
 * unmatched and must be curated or explained in ./curated.ts. A wrong match
 * would silently move a player's ability to another book in the migrator.
 * Use in: idMap.test.ts only. It regenerates `idMap.generated.json` and fails
 * when the checked-in file is stale (`pnpm vitest -u` rewrites it).
 * Keep out: runtime code. The app reads the generated file through ./idMap.
 */
import { ABILITY_SCHOOLS_BY_ID } from "@/data/abilities/classes/schools";
import { ALCHEMY_INGREDIENTS, ALCHEMY_RECIPES } from "@/data/alchemy";
import { CLASS_NAME } from "@/data/classes";
import {
  CLASS_PATH_IDS_BY_CLASS,
  CLASS_PATH_NAME,
} from "@/data/paths/classPathCatalog";
import { CLASS_PATH_DEFINITIONS } from "@/data/paths/classPathData";
import { RACE_NAME } from "@/data/races";
import { CLASS_TALENT_DEFINITIONS } from "@/data/talents/classTalentData";
import { ABILITY_REGISTRY_BY_ID } from "@/lib/abilityCatalog";
import { RACE_ABILITY_BOOK_BY_ID } from "@/lib/raceAbilityBook";
import { SKILL_REFERENCES } from "@/lib/skillReferenceData";
import { CLASS_ID, ORIGIN_ID, RACE_ID } from "@/types/enums";
import { slugify } from "@wrpg/handbook";
import {
  CURATED,
  CURATED_PATH_OPTIONS,
  FALLBACK_ABILITY_PARENTS,
} from "./curated";

/** The handbook entry fields the matcher reads. */
export interface IdMapHandbookEntry {
  id: string;
  kind: string;
  name: string;
  parentId?: string;
  classId?: string;
  classPathId?: string;
  choose?: number;
  category?: string;
}

export const ID_MAP_CATEGORIES = [
  "races",
  "origins",
  "classes",
  "classPaths",
  "schools",
  "abilities",
  "skills",
  "pathLevels",
  "talentTiers",
  "talents",
  "recipes",
  "ingredients",
] as const;
export type IdMapCategory = (typeof ID_MAP_CATEGORIES)[number];

export interface BuiltIdMap {
  map: Record<IdMapCategory, Record<string, string>>;
  /** v1 "<pathId>/<optionId>" → handbook pathOption ids (a v1 option can bundle several). */
  pathOptions: Record<string, string[]>;
  /** "<category>:<v1Id>" the matcher could not resolve. */
  unmatched: string[];
}

const nameKey = (value: string) =>
  slugify(
    value
      .replace(/\(.*?\)/g, " ")
      .replace(/[„”"]/g, " ")
      .trim(),
  );

export const buildIdMap = (handbook: IdMapHandbookEntry[]): BuiltIdMap => {
  const byId = new Map(handbook.map((entry) => [entry.id, entry]));
  const kind = (entryKind: string) =>
    handbook.filter((entry) => entry.kind === entryKind);
  const childrenOf = (parentId: string) =>
    handbook.filter((entry) => entry.parentId === parentId);

  // Curated ids win and seed dependent matching (abilities of a curated race).
  const map = Object.fromEntries(
    ID_MAP_CATEGORIES.map((category) => [category, { ...CURATED[category] }]),
  ) as BuiltIdMap["map"];
  const pathOptions: Record<string, string[]> = { ...CURATED_PATH_OPTIONS };
  const unmatched: string[] = [];

  // One unique hit by name, then by id slug, then by name prefix; else undefined.
  const match = (
    candidates: IdMapHandbookEntry[],
    name: string,
    fallbackSlug?: string,
  ): string | undefined => {
    const key = nameKey(name);
    let hit = candidates.filter((entry) => nameKey(entry.name) === key);
    if (hit.length !== 1 && fallbackSlug) {
      hit = candidates.filter((entry) => entry.id.endsWith(`:${fallbackSlug}`));
    }
    if (hit.length !== 1) {
      hit = candidates.filter(
        (entry) =>
          nameKey(entry.name).startsWith(key) ||
          key.startsWith(nameKey(entry.name)),
      );
    }
    return hit.length === 1 ? hit[0].id : undefined;
  };

  // Tiers are tried in order; a later tier is only used when an earlier one has no unique hit.
  const pick = (
    category: IdMapCategory,
    v1Id: string,
    candidates: IdMapHandbookEntry[] | IdMapHandbookEntry[][],
    name: string,
    fallbackSlug?: string,
  ): string | undefined => {
    if (map[category][v1Id]) return map[category][v1Id];
    const tiers = Array.isArray(candidates[0])
      ? (candidates as IdMapHandbookEntry[][])
      : [candidates as IdMapHandbookEntry[]];
    for (const tier of tiers) {
      const id = match(tier, name, fallbackSlug);
      if (id) {
        map[category][v1Id] = id;
        return id;
      }
    }
    unmatched.push(`${category}:${v1Id}`);
    return undefined;
  };

  // --- races / origins / classes / paths ---
  for (const raceId of Object.values(RACE_ID)) {
    pick("races", raceId, kind("race"), RACE_NAME[raceId], raceId);
  }
  for (const [raceId, book] of Object.entries(RACE_ABILITY_BOOK_BY_ID)) {
    const raceHb = map.races[raceId];
    const candidates = kind("origin").filter(
      (origin) => !raceHb || origin.parentId === raceHb,
    );
    for (const origin of book.origins) {
      if (!origin.originId) continue;
      pick("origins", origin.originId, candidates, origin.originName);
    }
  }
  for (const originId of Object.values(ORIGIN_ID)) {
    if (map.origins[originId]) continue;
    const [raceId, slug = ""] = originId.split("__");
    const raceHb = map.races[raceId];
    pick(
      "origins",
      originId,
      kind("origin").filter((origin) => !raceHb || origin.parentId === raceHb),
      slug.replace(/_/g, " "),
      slug,
    );
  }
  for (const classId of Object.values(CLASS_ID)) {
    pick("classes", classId, kind("class"), CLASS_NAME[classId], classId);
  }
  for (const [classId, pathIds] of Object.entries(CLASS_PATH_IDS_BY_CLASS)) {
    const classHb = map.classes[classId];
    for (const pathId of pathIds) {
      pick(
        "classPaths",
        pathId,
        kind("classPath").filter((entry) => entry.classId === classHb),
        CLASS_PATH_NAME[pathId],
      );
    }
  }

  // --- schools ---
  for (const [schoolId, school] of Object.entries(ABILITY_SCHOOLS_BY_ID)) {
    pick(
      "schools",
      schoolId,
      kind("abilitySchool"),
      school.name ?? schoolId,
      schoolId,
    );
  }

  // --- skills ---
  for (const reference of SKILL_REFERENCES) {
    pick(
      "skills",
      reference.key,
      kind("skill"),
      reference.name,
      slugify(reference.key),
    );
  }

  // --- abilities ---
  const allAbilities = kind("ability");
  const abilitiesOf = (parentId: string | undefined): IdMapHandbookEntry[] =>
    parentId
      ? allAbilities.filter((ability) => ability.parentId === parentId)
      : [];
  // Abilities of every origin of a race: v1 race books file some origin
  // abilities under the race, a pseudo origin, or a sibling origin.
  const raceOriginAbilities = (raceHb: string | undefined) => {
    if (!raceHb) return [];
    const origins = new Set(
      kind("origin")
        .filter((origin) => origin.parentId === raceHb)
        .map((origin) => origin.id),
    );
    return allAbilities.filter(
      (ability) => ability.parentId && origins.has(ability.parentId),
    );
  };
  for (const [abilityId, entry] of Object.entries(ABILITY_REGISTRY_BY_ID)) {
    const parts = abilityId.split(":");
    const tail = parts[parts.length - 1];
    const v1Parent = parts.slice(0, -1).join(":");
    const tiers: IdMapHandbookEntry[][] = [];
    if (parts[0] === "school") {
      tiers.push(abilitiesOf(map.schools[parts[1]]));
    } else if (parts[0] === "race") {
      const raceHb = map.races[parts[1]];
      tiers.push(abilitiesOf(raceHb), raceOriginAbilities(raceHb));
    } else if (parts[0] === "origin") {
      const raceHb = map.races[parts[1]];
      // Pseudo origins (race-wide extras) map to the race itself.
      tiers.push(
        abilitiesOf(map.origins[`${parts[1]}__${parts[2]}`] ?? raceHb),
        [...abilitiesOf(raceHb), ...raceOriginAbilities(raceHb)],
      );
    } else if (parts[0] === "path") {
      const pathHb = map.classPaths[`${parts[1]}_${parts[2]}`];
      tiers.push(
        pathHb
          ? kind("pathOption").filter((option) => option.classPathId === pathHb)
          : [],
      );
    } else if (parts[0] === "class" && parts[1] === "talent") {
      tiers.push(
        kind("talent").filter(
          (talent) => talent.classId === `class:${parts[2]}`,
        ),
      );
    }
    tiers.push(...(FALLBACK_ABILITY_PARENTS[v1Parent] ?? []).map(abilitiesOf));
    pick("abilities", abilityId, tiers, entry.name, tail);
  }

  // --- path levels & options ---
  for (const definition of Object.values(CLASS_PATH_DEFINITIONS)) {
    if (!definition) continue;
    const pathHb = map.classPaths[definition.pathId];
    if (!pathHb) continue;
    for (const decision of definition.decisions) {
      const v1LevelId = `${definition.pathId}::${decision.level}`;
      const levelId = `pathLevel:${pathHb.slice("classPath:".length)}:${decision.level}`;
      const level = byId.get(levelId);
      if (!level) {
        unmatched.push(`pathLevels:${v1LevelId}`);
        continue;
      }
      map.pathLevels[v1LevelId] = levelId;
      const options = childrenOf(levelId);
      for (const option of decision.options) {
        const key = `${definition.pathId}/${option.optionId}`;
        if (pathOptions[key]) continue;
        if (level.choose === undefined) {
          // The handbook level grants everything listed; v1 bundled it into one option.
          pathOptions[key] = options.map((entry) => entry.id);
          continue;
        }
        const byTitle = options.filter(
          (entry) => nameKey(entry.name) === nameKey(option.title),
        );
        if (byTitle.length === 1) {
          pathOptions[key] = [byTitle[0].id];
          continue;
        }
        // Match through the granted v1 path abilities (they map to pathOption ids).
        const viaAbilities = (option.grants?.abilities ?? [])
          .map((ability) => map.abilities[ability.id])
          .filter((id): id is string => Boolean(id?.startsWith(`pathOption:`)));
        if (viaAbilities.length) {
          pathOptions[key] = viaAbilities;
          continue;
        }
        const loose = options.filter(
          (entry) =>
            nameKey(entry.name).includes(nameKey(option.title)) ||
            nameKey(option.title).includes(nameKey(entry.name)),
        );
        if (loose.length === 1) pathOptions[key] = [loose[0].id];
        else unmatched.push(`pathOptions:${key}`);
      }
    }
  }

  // --- talents ---
  for (const [classId, tiers] of Object.entries(CLASS_TALENT_DEFINITIONS)) {
    for (const tier of tiers ?? []) {
      const v1TierId = `${classId}::talent::${tier.tier}`;
      const tierId = `talentTier:${classId}:${tier.tier}`;
      if (!byId.has(tierId)) {
        unmatched.push(`talentTiers:${v1TierId}`);
        continue;
      }
      map.talentTiers[v1TierId] = tierId;
      const candidates = childrenOf(tierId);
      for (const option of tier.options) {
        pick(
          "talents",
          `${classId}/${option.optionId}`,
          candidates,
          option.title,
          option.optionId,
        );
      }
    }
  }

  // --- alchemy ---
  const potions = kind("recipe").filter(
    (recipe) => recipe.category === "mikstura",
  );
  for (const recipe of Object.values(ALCHEMY_RECIPES)) {
    pick(
      "recipes",
      recipe.id,
      potions,
      recipe.name,
      recipe.id.split(":").pop(),
    );
  }
  for (const ingredient of Object.values(ALCHEMY_INGREDIENTS)) {
    pick(
      "ingredients",
      ingredient.id,
      kind("ingredient"),
      ingredient.name,
      ingredient.id.split(":").pop(),
    );
  }

  return { map, pathOptions, unmatched: unmatched.sort() };
};

const sortKeys = <T>(record: Record<string, T>): Record<string, T> =>
  Object.fromEntries(
    Object.entries(record).sort(([a], [b]) => a.localeCompare(b)),
  );

/** Contents of `idMap.generated.json` (stable key order, trailing newline). */
export const renderGeneratedIdMap = ({
  map,
  pathOptions,
  unmatched,
}: BuiltIdMap): string =>
  `${JSON.stringify(
    {
      $comment:
        "GENERATED by idMap.test.ts from buildIdMap.ts. Do not edit; curate in curated.ts. Regenerate: pnpm --filter @wrpg/web exec vitest run src/domain/engine/idMap -u",
      ...Object.fromEntries(
        ID_MAP_CATEGORIES.map((category) => [
          category,
          sortKeys(map[category]),
        ]),
      ),
      pathOptions: sortKeys(pathOptions),
      unmatched,
    },
    null,
    2,
  )}\n`;
