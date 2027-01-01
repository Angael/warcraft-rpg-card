/** Strict player inputs for MCP edits. Keep derived fields and save bookkeeping out of this boundary. */
import { handbookAbilityIds } from "@/domain/abilities/handbookAbilities";
import { alchemyItem } from "@/domain/alchemy/alchemyItems";
import { ALCHEMY_RECIPES_BY_ID } from "@/domain/alchemy/handbookAlchemy";
import { MODIFIED_STATS } from "@/domain/companions/companionModifications";
import { BARDINGS } from "@/domain/companions/companionStats";
import { getCatalogCreature } from "@/domain/companions/creatureCatalog";
import { POINTS_BONUS_KEYS } from "@/domain/engine/derive";
import { isHerbalismQuest, isQuest } from "@/domain/quests/quests";
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import { COMPANION_STAT_KEYS } from "@/types/companions";
import { CHARACTERISTICS, SIZES } from "@/types/enums";
import { ARMOR_SLOTS, GEAR_TYPES } from "@/types/schemas";
import { MAX_EXTRA_PU } from "@wrpg/campaign";
import { GEAR_REWARDS } from "@wrpg/handbook";
import { z } from "zod";

const obj = z.strictObject;
const text = z.string();
const id = text
  .min(1)
  .max(300)
  .refine((k) => !Object.hasOwn(Object.prototype, k), "Reserved ID");
const int = z.int();
const count = int.nonnegative();
const flag = z.boolean();
const stat = z.enum(CHARACTERISTICS);
const unique = (ids: string[]) => new Set(ids).size === ids.length;
const ids = z.array(id).refine(unique, "Duplicate ID");
const skill = id.refine((k) => !!getSkillReferenceByKey(k), "Unknown skill ID");
const recipe = id.refine(
  (k) => Object.hasOwn(ALCHEMY_RECIPES_BY_ID, k),
  "Unknown recipe ID",
);
const creature = id.refine(
  (k) => !!getCatalogCreature(k),
  "Unknown creature ID",
);
const abilityIds = new Set(handbookAbilityIds());
const ability = z.union([
  obj({
    abilityId: id.refine((k) => abilityIds.has(k), "Unknown ability ID"),
    bought: flag,
    takenAtLevel: int.min(1).max(25).optional(),
    helperNote: text.optional(),
    favorite: flag.optional(),
  }),
  obj({
    name: text.min(1),
    description: text.optional(),
    isPassive: flag.optional(),
    puCost: count.optional(),
    bought: flag.optional(),
    helperNote: text.optional(),
    favorite: flag.optional(),
  }),
]);
const gear = obj({
  id,
  alchemyId: id
    .refine((k) => !!alchemyItem(k), "Unknown plant or potion ID")
    .optional()
    .describe(
      "Handbook plant (ingredient:…) or potion (recipe:…): name, type and weight come from it; set only count, notes and carriedBy",
    ),
  name: text,
  type: z.enum(GEAR_TYPES).optional(),
  typePicked: flag.optional(),
  count: int.positive().optional(),
  weight: z.number().nonnegative().optional(),
  notes: text.optional(),
  enabledBonuses: z.array(count).optional(),
  damage: text.optional(),
  slot: z.enum(ARMOR_SLOTS).optional(),
  armorValue: z.number().optional(),
  stowed: flag.optional(),
  inUse: flag.optional(),
  magical: flag.optional(),
  enchanted: flag.optional(),
  twoHanded: flag.optional(),
  rewardId: z.enum(GEAR_REWARDS).optional(),
  weaponKind: z.enum(["staff", "hammer", "other"]).optional(),
  armorKind: z.enum(["cloth", "leather", "light", "plate"]).optional(),
  blockChance: z.number().int().min(0).max(100).optional(),
  carriedBy: id.optional(),
});
const traits = z.array(obj({ name: text, text }));
const companion = obj({
  id,
  kind: z.enum(["mount", "summon"]),
  creatureId: creature.optional(),
  baseCreatureId: creature.optional(),
  name: text,
  health: int.nullable(),
  active: flag,
  armorId: id
    .refine((k) => BARDINGS.some((b) => b.id === k), "Unknown barding ID")
    .optional(),
  note: text,
  block: obj({
    type: text,
    size: text,
    stats: z.partialRecord(z.enum(COMPANION_STAT_KEYS), text),
    characteristics: z.partialRecord(stat, text),
    abilities: traits,
  }).optional(),
  modifications: obj({
    changes: z.partialRecord(z.enum(MODIFIED_STATS.map(([key]) => key)), text),
    abilities: traits.optional(),
  }).optional(),
}).refine(
  (c) => !!c.creatureId !== !!c.block,
  "Use either creatureId or block",
);
const pools = [
  "health",
  "energy",
  "rage",
  "stamina",
  "preparationPoints",
  "destinyPoints",
  "triumph",
  "runicPower",
] as const;
const modifier = obj({
  id,
  amount: z.number(),
  source: text,
  label: text,
  temporary: flag,
  freeFromGm: flag,
  target: z.union([
    obj({
      kind: z.literal("skill"),
      skillKey: skill,
      aspect: z.enum(["rank", "chance"]),
    }),
    obj({ kind: z.literal("characteristic"), stat }),
    obj({ kind: z.literal("resourceMax"), resource: z.enum(pools) }),
    obj({ kind: z.literal("points"), pool: z.enum(POINTS_BONUS_KEYS) }),
    obj({
      kind: z.enum([
        "movement",
        "charge",
        "run",
        "resistance",
        "speed",
        "criticalChance",
        "armor",
        "damage",
        "um",
      ]),
    }),
  ]),
});
const custom = obj({
  id,
  name: text,
  current: count,
  max: count,
  icon: z
    .enum([
      "gem",
      "flame",
      "moon",
      "skull",
      "leaf",
      "shield",
      "sword",
      "drop",
      "eye",
      "potion",
    ])
    .optional(),
  color: z.enum(["slate", "teal", "rose", "indigo", "umber"]).optional(),
}).refine((pool) => pool.current <= pool.max, "Current value exceeds maximum");
const note = obj({
  id,
  title: text,
  content: text,
  createdAt: text.refine((v) => Number.isFinite(Date.parse(v)), "Invalid date"),
}).refine((n) => !!(n.title.trim() || n.content.trim()), "Empty note");
const list = <T extends z.ZodType<{ id: string }>>(item: T) =>
  z.array(item).refine((rows) => unique(rows.map((r) => r.id)), "Duplicate ID");
export const editSchema = obj({
  name: text.min(1).refine((v) => !!v.trim()),
  raceId: id,
  originId: text,
  classId: id,
  pathId: text,
  characterImageUrl: text.refine(
    (v) =>
      !v ||
      (/^https?:\/\//i.test(v) && URL.canParse(v)) ||
      /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+=*$/.test(v),
    "Expected an image URL or data URI",
  ),
  background: text,
  faithOrPatron: text,
  affiliation: text,
  profession: text,
  madness: count,
  phobias: text,
  manias: text,
  scratchNotes: text,
  physicalAttributes: obj({
    age: count,
    height: text,
    weight: text,
    size: z.enum(SIZES),
    gender: text,
    appearance: text,
  }).partial(),
  experience: obj({
    level: int.min(1).max(25),
    currentXP: z.number().nonnegative(),
    sessionRawXP: z.number().nonnegative(),
  }).partial(),
  extraPu: list(
    obj({ id, pu: int.min(1).max(MAX_EXTRA_PU), reason: text }),
  ).describe("PU from play, added to the general pool"),
  characteristics: z.partialRecord(
    stat,
    obj({ base: int, development: count }).partial(),
  ),
  resources: obj({
    health: int,
    energy: count,
    rage: count,
    stamina: count,
    preparationPoints: count,
    destinyPoints: count,
    triumph: count,
    runicPower: count,
    custom: list(custom),
  }).partial(),
  combat: obj({ resistance: int, reactions: int, initiative: int }).partial(),
  gear: list(gear),
  equipment: obj({
    currency: obj({ gold: count, silver: count, copper: count }).partial(),
  }),
  companions: list(companion),
  riddenCompanionId: id.nullable(),
  notes: list(note),
  modifiers: list(modifier),
  permanentBonuses: z.array(
    obj({ name: text, description: text, effect: text }),
  ),
  pathOptionIds: ids,
  talentIds: ids,
  grantChoices: z.record(id, id),
  abilities: z.array(ability),
  abilityOrder: ids,
  skills: z.record(
    skill,
    obj({ boughtLevels: z.array(int.positive().max(100)) }),
  ),
  skillRanks: z
    .record(skill, count.max(100))
    .describe("Set individual ranks via the sheet, including decreases"),
  customSkillRanks: z.record(skill, count.max(100)),
  quests: z.record(
    id.refine(
      (k) => isQuest(k) && !isHerbalismQuest(k),
      "Unknown or automatic quest",
    ),
    obj({ counts: z.array(count).optional(), done: flag.optional() }),
  ),
  alchemy: obj({
    knownRecipeIds: z.array(recipe).refine(unique),
    herbalismPrepSpentTotal: count,
    alchemyPreparationPoints: count,
  }).partial(),
}).partial();
