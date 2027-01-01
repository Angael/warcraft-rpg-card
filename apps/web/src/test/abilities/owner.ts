/**
 * Why: a character that really has a given entry of the handbook, for the tests of every ability: the right race, class,
 * path and level, high characteristics and full pools, and its grants switched off for comparison.
 * Use in: src/test/abilities/*.every.ts (`pnpm test:abilities`).
 * Keep out: what is expected (the test files) and anything a normal test needs.
 */
import { withResourceValues } from "@/campaign/resourceValues";
import { applyUse } from "@/domain/abilities/use/applyUse";
import type { Moment } from "@/domain/abilities/use/useStatus";
import { chargeOf, usesOf } from "@/domain/abilities/use/uses";
import { createGear } from "@/domain/character/gear";
import {
  type CharacterDerived,
  deriveCharacter,
} from "@/domain/engine/characterDerived";
import { talentLevelsOf } from "@/domain/engine/progression";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { type Character, createDefaultCharacter } from "@/types/character";
import {
  CHARACTERISTICS,
  type ClassId,
  type ClassPathId,
  type OriginId,
  type RaceId,
  isClassId,
  isClassPathId,
} from "@/types/enums";
import type { GearItem } from "@/types/schemas";
import { customField } from "@wrpg/campaign";
import {
  ABILITY_TEXT_INDEX,
  CHARGE_RULES,
  type Grant,
  type GrantCondition,
  type GrantScale,
  HANDBOOK_GRANTS,
  MAGICAL_REWARDS,
  PERMANENT_FORMS,
  type SituationId,
  THING_RULES,
  type ThingId,
} from "@wrpg/handbook";

const { abilities, schools, pathLevels, classPaths, identities, talentTiers } =
  ABILITY_TEXT_INDEX;

/** Every ability, path option and talent a character can have. Those of creatures and recipes are not theirs. */
export const ENTRY_IDS = Object.keys(abilities).filter(
  (id) => !/^(?:creature|recipe):/.test(abilities[id]?.parentId ?? ""),
);

export const nameOf = (id: string) => `${abilities[id]?.name} (${id})`;

/** The third turn of a fight. */
export const NOW: Moment = { fight: 1, turn: 3, clock: 600, day: 2 };
export const later = (turns: number): Moment => ({
  ...NOW,
  turn: (NOW.turn ?? 0) + turns,
});

const pathWithTalent = (id: string, tierId: string) => {
  const { parentId = "" } = talentTiers[tierId] ?? {};
  if (isClassPathId(parentId))
    return {
      classId: classPaths[parentId]?.classId as ClassId,
      pathId: parentId,
    };
  if (isClassId(parentId)) return { classId: parentId };
  // A tree of its own („Rycerz Śmierci”) is opened by an ability.
  const opener = Object.keys(abilities).find((ability) =>
    HANDBOOK_GRANTS.grants[ability]?.some(
      (grant) => grant.kind === "talentTree" && grant.tree === parentId,
    ),
  );
  if (opener) return { classId: "class:mag" as ClassId, bought: [opener] };
  for (const [pathId, path] of Object.entries(classPaths)) {
    if (!isClassPathId(pathId) || !isClassId(path.classId)) continue;
    const { classId } = path;
    const has = (options: string[]) =>
      talentLevelsOf(classId, pathId, options).some(({ talentIds }) =>
        talentIds.includes(id),
      );
    if (has([])) return { classId, pathId };
    const option = path.levels
      .flatMap((level) => pathLevels[level]?.options ?? [])
      .find((it) => has([it]));
    if (option) return { classId, pathId, pathOptionIds: [option] };
  }
  return undefined;
};

const kindOf = (id: string) => abilities[id]?.parentId?.split(":")[0];

interface Identity {
  raceId?: RaceId;
  originId?: OriginId;
  classId?: ClassId;
  pathId?: ClassPathId;
  pathOptionIds?: string[];
  talentIds?: string[];
  bought?: string[];
}

/** What has to be chosen for the character to have this entry. */
const identityOf = (id: string): Identity => {
  const parentId = abilities[id]?.parentId ?? "";
  const [kind] = parentId.split(":");
  if (kind === "race") return { raceId: parentId as RaceId };
  if (kind === "origin")
    return {
      raceId: identities[parentId]?.parentId as RaceId,
      originId: parentId as OriginId,
    };
  if (kind === "pathLevel") {
    const level = pathLevels[parentId];
    const pathId = level?.classPathId;
    if (!level || !isClassPathId(pathId)) throw new Error(id);
    return {
      classId: classPaths[pathId]?.classId as ClassId,
      pathId,
      pathOptionIds: level.choose ? [id] : [],
    };
  }
  if (kind === "talentTier")
    return { ...pathWithTalent(id, parentId), talentIds: [id] };
  const classId = schools[parentId]?.classId;
  // A mage has Energia; a book of no class goes to one.
  return {
    classId: classId && isClassId(classId) ? classId : "class:mag",
    bought: [id],
  };
};

/** A character with this entry and `also` other ones. Every number is above zero, so a bonus can be seen on each. */
export const ownerOf = (id: string, also: readonly string[] = []) => {
  const { bought = [], ...own } = identityOf(id);
  // A race from one entry and a class from another, when the condition needs both.
  const isBook = kindOf(id) === "abilitySchool";
  const identity: Identity = Object.assign(
    { classId: "class:mag" },
    isBook ? own : {},
    ...also.map((it) => {
      const { bought: more = [], ...rest } = identityOf(it);
      if (it.startsWith("talent:")) bought.push(...more);
      return kindOf(it) === "abilitySchool" ? {} : rest;
    }),
    isBook ? {} : own,
  );
  const character: Character = {
    ...createDefaultCharacter(),
    isCreated: true,
    ...identity,
  };
  character.experience.level = 25;
  character.classPathId = character.pathId;
  for (const stat of CHARACTERISTICS)
    character.characteristics[stat] = {
      ...character.characteristics[stat],
      base: 42,
    };
  const extra = also.filter((it) => it !== id);
  character.alchemy.herbalismPrepSpentTotal = 9999;
  // Rewards of quests: every one of them is done.
  character.quests = Object.fromEntries(
    Object.entries(abilities)
      .filter(([, { quest }]) => quest)
      .map(([quest]) => [quest, { done: true, counts: [999, 999, 999, 999] }]),
  );
  character.pathOptionIds = [
    ...(identity.pathOptionIds ?? []),
    ...extra.filter(
      (it) =>
        it.startsWith("pathOption:") &&
        pathLevels[abilities[it]?.parentId ?? ""]?.choose,
    ),
  ];
  character.talentIds = [
    ...(identity.talentIds ?? []),
    ...extra.filter((it) => it.startsWith("talent:")),
  ];
  character.abilities.abilities = [
    ...bought,
    ...extra.filter((it) => it.startsWith("ability:")),
    // Long ago, so every "Awans" is earned.
  ].map((abilityId) => ({ abilityId, bought: true, takenAtLevel: 1 }));
  return character;
};

/** The character as the sheet has it after loading, with more in every pool than anything costs. */
export const loaded = (character: Character): Character => {
  const next = characterFromSave(toSave(character));
  const { resources } = next;
  return {
    ...next,
    resources: {
      ...resources,
      health: { max: FULL, current: FULL },
      stamina: { max: FULL, current: FULL },
      preparationPoints: FULL,
      destinyPoints: FULL,
      ...(resources.energy ? { energy: { max: FULL, current: FULL } } : {}),
      ...(resources.rage ? { rage: { max: FULL, current: FULL } } : {}),
      ...(resources.triumph ? { triumph: { max: FULL, current: FULL } } : {}),
      ...(resources.runicPower
        ? { runicPower: { max: FULL, current: FULL } }
        : {}),
    },
  };
};

/** Runs with one grant of the entry taken out of the handbook; the rest stays. */
export const withoutGrant = <T>(
  id: string,
  grant: unknown,
  run: () => T,
): T => {
  const all = HANDBOOK_GRANTS.grants as Record<string, readonly Grant[]>;
  const own = all[id] ?? [];
  all[id] = own.flatMap((it): Grant[] =>
    it === grant
      ? []
      : it.kind === "choice"
        ? [
            {
              ...it,
              options: it.options.map((option) => ({
                ...option,
                grants: option.grants.filter((inner) => inner !== grant),
              })),
            },
          ]
        : [it],
  );
  try {
    return run();
  } finally {
    all[id] = own;
  }
};

const item = (id: string, change: Partial<GearItem>): GearItem =>
  ({
    id,
    name: id,
    count: 1,
    weight: 0,
    notes: "",
    slot: null,
    placement: "equipped",
    type: "melee",
    inUse: true,
    ...change,
  }) as GearItem;

const worn = (armorKind: "light" | "plate" | "cloth" | "leather" | "medium") =>
  item(armorKind, { type: "armor", slot: "Tułów", armorKind } as never);
const shield = (id: string) => item(id, { type: "shield", blockChance: 15 });

/** Things that make the condition hold. */
export const gearFor = (gear: NonNullable<GrantCondition["gear"]>) => {
  switch (gear) {
    case "shield":
      return [shield("a")];
    case "twoShields":
      return [shield("a"), shield("b")];
    case "staff":
    case "hammer":
      return [item(gear, { weaponKind: gear } as never)];
    case "twoHandedMelee":
      return [item("two", { twoHanded: true })];
    case "lightOrPlate":
      return [worn("plate")];
    case "noLightArmor":
      return [worn("plate")];
    case "allCloth":
      return [worn("cloth")];
    case "allLeather":
      return [worn("leather")];
    case "allMagical":
      return [item("magic", { magical: true } as never)];
    case "bareChest":
    case "noShield":
      return [];
    default:
      return [
        item("reward", {
          rewardId: gear,
          ...(MAGICAL_REWARDS.has(gear) ? { magical: true } : {}),
        } as never),
      ];
  }
};

/** Presses the "use" button of the ability, as the player does. */
export const switchedOn = (character: Character, id: string): Character => {
  const use = usesOf(character, id).find(
    ({ stays, isStance }) => stays || isStance,
  );
  if (!use) throw new Error(`${id} has nothing to switch on`);
  return applyUse(character, use, "success", [], NOW).character;
};

/** Gives the character some of what the scale counts, when that is not a number of its own. */
export const withCounted = (
  character: Character,
  per: GrantScale | undefined,
): Character => {
  switch (per?.of) {
    case "clothPieces":
      return { ...character, gear: [worn("cloth")] };
    case "leatherPieces":
      return { ...character, gear: [worn("leather")] };
    case "magicalItems":
      return { ...character, gear: gearFor("allMagical") };
    case "boughtRecipes":
      return {
        ...character,
        alchemy: {
          ...character.alchemy,
          knownRecipeIds: Object.entries(ABILITY_TEXT_INDEX.alchemy.recipes)
            .filter(([, { puCost }]) => puCost)
            .map(([id]) => id) as never,
        },
      };
    case "basicSkillsAt3":
    case "basicSkillsAt5":
      return {
        ...character,
        skills: Object.fromEntries(
          Object.entries(ABILITY_TEXT_INDEX.skills)
            .filter(([, { category }]) => category === "basic")
            .map(([id]) => [id, { boughtLevels: [1, 2, 3, 4, 5] }]),
        ) as never,
      };
    case "boughtAbilities":
    case "knownAbilities": {
      const { schoolIds, formsOnly } = per.abilities ?? {};
      const more = ENTRY_IDS.filter((id) =>
        formsOnly
          ? /^ability:dzikosc:forma_/.test(id)
          : (schoolIds ?? ["abilitySchool:furia"]).includes(
              abilities[id]?.parentId ?? "",
            ) && abilities[id]?.activation === "aktywna",
      );
      return {
        ...character,
        abilities: {
          ...character.abilities,
          abilities: [
            ...character.abilities.abilities,
            ...more.map((abilityId) => ({ abilityId, bought: true })),
          ],
        },
      };
    }
    default:
      return character;
  }
};

/** Entries the character needs too: those of the condition, and one that gives the resource the bonus raises. */
export const neededBy = (
  when: GrantCondition | undefined,
  resource?: string,
): string[] =>
  [
    when?.active,
    when?.activeStance,
    when?.has,
    resource === "runicPower" || resource === "triumph" || resource === "rage"
      ? ENTRY_IDS.find((id) =>
          HANDBOOK_GRANTS.grants[id]?.some(
            (grant) =>
              grant.kind === "pool" &&
              grant.resource === resource &&
              !grant.replacesEnergyOf,
          ),
        )
      : undefined,
  ].filter((it) => it !== undefined);

/** The character with the condition holding. */
export const withCondition = (
  character: Character,
  when: GrantCondition | undefined,
): Character => {
  if (!when) return character;
  let next = character;
  const { gear, pick, notPick, share, minRage, mounted } = when;
  if (gear) next = { ...next, gear: gearFor(gear) };
  if (pick)
    next = {
      ...next,
      grantChoices: { ...next.grantChoices, [pick.key]: pick.option },
    };
  if (notPick)
    next = {
      ...next,
      grantChoices: { ...next.grantChoices, [notPick.key]: "inne" },
    };
  if (mounted)
    next = {
      ...next,
      riddenCompanionId: "mount",
      companions: [{ id: "mount", name: "Koń" } as never],
    };
  if (minRage)
    next = {
      ...next,
      resources: { ...next.resources, rage: { max: 100, current: minRage } },
    };
  if (share) {
    const [part, of] = share.below ?? share.upTo ?? share.from ?? [1, 1];
    // One point on the right side of the border.
    const current = Math.round((600 * part) / of) + (share.below ? -1 : 0);
    next = {
      ...next,
      resources: { ...next.resources, [share.of]: { max: 600, current } },
    };
  }
  for (const id of [when.active, when.activeStance])
    if (
      id &&
      !PERMANENT_FORMS.some(({ one, by }) => id === one && by === when.has)
    )
      next = switchedOn(next, id);
  return next;
};

const FULL = 1000;
const PACK = (Object.keys(THING_RULES) as ThingId[]).map((thing) =>
  createGear({ name: THING_RULES[thing].name, count: FULL, weight: 0 }),
);
const FIELDS = [
  "health",
  "energy",
  "rage",
  "stamina",
  "triumph",
  "runicPower",
  "preparationPoints",
  "destinyPoints",
] as const;

/** Entries that give what this ability costs: its book has them, but they are bought apart. */
const sourcesOf = (character: Character, id: string) =>
  usesOf(character, id)
    .flatMap(({ prices, once = [], options = [] }) => [
      ...prices,
      ...once,
      ...options.flatMap((it) => [...it.prices, ...(it.once ?? [])]),
    ])
    .flatMap(({ resource, pool }) => {
      const charge = pool ? undefined : chargeOf(resource);
      return charge
        ? (CHARGE_RULES[charge].from[0] ?? [])
        : neededBy(undefined, resource);
    });

/** An owner with every pool and charge at its own maximum, a full purse and a pack of every material. */
export const rich = (id: string): Character => {
  const first = loaded(ownerOf(id));
  const owner = loaded(ownerOf(id, sourcesOf(first, id)));
  const { custom } = owner.resources;
  const full = withResourceValues(owner, {
    ...Object.fromEntries(FIELDS.map((field) => [field, FULL])),
    ...Object.fromEntries(custom.map((it) => [customField(it.id), FULL])),
  });
  return {
    ...full,
    gear: PACK,
    equipment: {
      ...full.equipment,
      currency: { ...full.equipment.currency, silver: FULL, gold: FULL },
    },
  };
};

/** The numbers a grant of each kind changes, by a name; only its bonus part, so other numbers do not feed it. */
export const numbersOf = (
  character: Character,
  situation?: SituationId,
): Record<string, number> => {
  const derived: CharacterDerived = deriveCharacter(character, situation);
  const numbers: Record<string, number> = {
    armor: derived.armorBonus.total,
    speed: derived.speed.total,
    destinyPoints: derived.resources.destinyPoints.bonus.total,
    movement: derived.movement.movement,
    charge: derived.movement.charge,
    run: derived.movement.run,
  };
  for (const [stat, { total }] of Object.entries(derived.characteristics))
    numbers[stat] = total;
  for (const [key, pool] of Object.entries(derived.resources))
    if (pool) numbers[`max:${key}`] = pool.bonus.total;
  for (const [stat, value] of Object.entries(derived.derivedStats)) {
    numbers[stat] =
      value.bonus.total +
      (value.own ?? []).reduce((sum, { amount }) => sum + amount, 0);
    for (const { characteristic, points } of value.terms)
      numbers[`${stat}:1/${characteristic}`] =
        (numbers[`${stat}:1/${characteristic}`] ?? 0) + points;
  }
  for (const [skill, { rank, chanceBonus }] of Object.entries(derived.skills)) {
    numbers[`rank:${skill}`] = rank;
    numbers[`chance:${skill}`] = chanceBonus.total;
  }
  for (const [pool, { total }] of Object.entries(derived.points))
    numbers[`points:${pool}`] = total;
  return numbers;
};
