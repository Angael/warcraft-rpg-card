/**
 * Why: the character of a playtest without a browser: the same picks, level by level, and what the sheet and the
 * ability cards then show. It fails loudly on a pick or purchase the app does not offer, so a build can't rot silently.
 * Use in: src/test/playtests/*.test.ts, one file per playtest (see .claude/skills/agent-playtest).
 * Keep out: expected numbers (the test files) and anything that needs React.
 */
import { buildAbilityItems } from "@/components/abilities/abilityItems";
import { splitSpellStats } from "@/components/abilities/abilitySpellStats";
import { abilityTextView } from "@/components/abilities/abilityText";
import { pickedItems } from "@/components/abilities/pickedItems";
import {
  CLASS_STARTER_KITS,
  type StarterKitSelections,
} from "@/data/starterKits";
import {
  abilityBookInputOf,
  buildAbilityBook,
} from "@/domain/abilities/abilityBook";
import { catalogAbility } from "@/domain/abilities/editor";
import { applyUse } from "@/domain/abilities/use/applyUse";
import { usesOf } from "@/domain/abilities/use/uses";
import {
  createCharacterFromWizardInput,
  recommendedCharacteristics,
} from "@/domain/character/creation";
import {
  creationChoices,
  startingSize,
} from "@/domain/character/creationOptions";
import { classResourcePools, customPools } from "@/domain/character/extraPools";
import { formulaValuesOf } from "@/domain/character/formulaValues";
import {
  openDecisions,
  setPathLevelPicks,
  setTalentPick,
  walkCharacter,
} from "@/domain/character/grantPicks";
import {
  addAbility,
  setSkillRank,
  updateGear,
} from "@/domain/character/mutations";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { refreshDerivedFields } from "@/domain/save/saveV2";
import { resolveChance, resolveFormulas } from "@/lib/formula";
import { calculatePuPools } from "@/lib/puSpending";
import { statBreakdowns } from "@/lib/statBreakdowns";
import type { Character } from "@/types/character";
import {
  CHARACTERISTICS,
  CHARACTER_IDENTITIES,
  type Characteristic,
  type ClassId,
  type ClassPathId,
  type OriginId,
  type RaceId,
} from "@/types/enums";
import { GRANT_CHARACTERISTICS, HANDBOOK_ENTRIES } from "@wrpg/handbook";

/** What the player does at one level, in the order the app needs it. */
export interface LevelPlay {
  /** Path options (`pathOption:…`); only on a level that asks for a pick. */
  options?: readonly string[];
  /** The talent (`talent:…`). */
  talent?: string;
  /** Picks inside the options and the talent, by `choiceKey`. */
  choices?: Readonly<Record<string, string>>;
  /** Points of development bought at this level, in fives ({ INT: 15 }); added to earlier ones. */
  develop?: Partial<Record<Characteristic, number>>;
  /** Skill ranks reached (`skill:…`). */
  skills?: Readonly<Record<string, number>>;
  /** Bought abilities (`ability:…`), in this order. */
  buy?: readonly string[];
}

export interface PlayedBuild {
  /** As in the playtest: the origin where the race has origins, else the race. */
  race: RaceId | OriginId;
  path: ClassPathId;
  /** Picks of the wizard, by `choiceKey`. Every one it asks for. */
  creation: Readonly<Record<string, string>>;
  /** Starter kit picks (`choiceId` to `optionId`); none: the character starts without the kit. */
  kit?: StarterKitSelections;
  levels: Readonly<Record<number, LevelPlay>>;
}

const entry = new Map(HANDBOOK_ENTRIES.map((it) => [it.id, it]));
const fieldsOf = (id: string) => {
  const found = entry.get(id);
  return found && "fields" in found ? found.fields : undefined;
};

const create = ({ race, path, creation, kit }: PlayedBuild): Character => {
  const isOrigin = race.startsWith("origin:");
  const raceId = (
    isOrigin ? CHARACTER_IDENTITIES[race]?.parentId : race
  ) as RaceId;
  const originId = (isOrigin ? race : "") as OriginId | "";
  const classId = `class:${path.split(":")[1]}` as ClassId;
  const asked = creationChoices([raceId, originId, classId], creation).map(
    ({ key }) => key,
  );
  const picked = Object.keys(creation);
  if ([...asked].sort().join() !== [...picked].sort().join())
    throw new Error(`The wizard asks for ${asked}; the build picks ${picked}`);
  return createCharacterFromWizardInput({
    characterName: "Playtest",
    raceId,
    originId,
    classId,
    pathId: path,
    baseCharacteristics: recommendedCharacteristics(classId),
    grantChoices: creation,
    size: startingSize(fieldsOf(raceId), fieldsOf(originId)),
    starterKit: kit ? CLASS_STARTER_KITS[classId] : null,
    starterKitSelections: kit,
  });
};

/** How the buy book shows an ability: undefined when its book is not open. */
export const offerOf = (character: Character, abilityId: string) =>
  buildAbilityBook(abilityBookInputOf(character))
    .flatMap(({ circles }) => circles.flatMap(({ offers }) => offers))
    .find(({ ability }) => ability.id === abilityId);

const buy = (character: Character, abilityId: string): Character => {
  const offer = offerOf(character, abilityId);
  if (offer?.state.kind !== "open" || offer.unmet.length)
    throw new Error(
      `${abilityId} can't be bought at level ${character.experience.level}: ${JSON.stringify(offer?.state ?? "book closed")} ${offer?.unmet.map(({ text }) => text)}`,
    );
  return refreshDerivedFields(
    addAbility(
      character,
      catalogAbility(abilityId, character.experience.level),
    ),
  );
};

const playLevel = (character: Character, play: LevelPlay): Character => {
  const { level } = character.experience;
  const { options, talent, choices = {}, develop, skills, buy: bought } = play;
  let next = character;
  const done = (after: Character, what: string) => {
    if (after === next)
      throw new Error(`Level ${level} does not offer ${what}`);
    next = refreshDerivedFields(after);
  };
  const choicesOf = (ids: readonly string[]) =>
    Object.fromEntries(
      Object.entries(choices).filter(([key]) =>
        ids.some((id) => key.startsWith(id)),
      ),
    );
  if (options) {
    const pathLevel = character.pathId.replace("classPath:", "pathLevel:");
    done(
      setPathLevelPicks(
        next,
        `${pathLevel}:${level}`,
        options,
        choicesOf(options),
      ),
      options.join(),
    );
  }
  if (talent)
    done(setTalentPick(next, level, talent, choicesOf([talent])), talent);
  if (develop) {
    const characteristics = { ...next.characteristics };
    for (const stat of CHARACTERISTICS) {
      const value = characteristics[stat];
      characteristics[stat] = {
        ...value,
        development: value.development + (develop[stat] ?? 0),
      };
    }
    done({ ...next, characteristics }, "development");
  }
  for (const [id, rank] of Object.entries(skills ?? {}))
    done(setSkillRank(next, id, rank), id);
  for (const id of bought ?? []) next = buy(next, id);
  return next;
};

/**
 * The build as played, at any level: everything up to it is picked and bought, nothing later. Throws when a pick is not
 * offered or a level still waits for one, so `at(25)` alone already checks every decision of the path.
 */
export const played = (build: PlayedBuild) => (level: number) => {
  let character = create(build);
  for (let now = 1; now <= level; now++) {
    character = refreshDerivedFields({
      ...character,
      experience: { ...character.experience, level: now },
    });
    character = playLevel(character, build.levels[now] ?? {});
    const open = openDecisions(character);
    if (open.path || open.talent || open.starting)
      throw new Error(`Level ${now} still asks: ${JSON.stringify(open)}`);
    // The engine skips a pick it does not know, and the level would still count as decided.
    for (const { key, pick, grant } of walkCharacter(character).choices) {
      const offered: readonly string[] =
        grant.kind === "choice"
          ? grant.options.map(({ id }) => id)
          : GRANT_CHARACTERISTICS;
      if (!pick || !offered.includes(pick))
        throw new Error(
          `${key}: "${pick}" is not one of ${offered.join(", ")}`,
        );
    }
  }
  return character;
};

/** The character with the item "W użyciu", by its name in the backpack. */
export const holding = (character: Character, itemName: string): Character => {
  const item = character.gear.find(({ name }) => name === itemName);
  if (!item) throw new Error(`No ${itemName} in the backpack`);
  return refreshDerivedFields(updateGear(character, item.id, { inUse: true }));
};

/** The character after a successful use of the ability in the first turn of a fight, with the pools it pays from full. */
export const using = (character: Character, abilityId: string): Character => {
  const [use] = usesOf(character, abilityId);
  if (!use) throw new Error(`${abilityId} has no "use" button`);
  const { energy, rage, triumph } = character.resources;
  const full = {
    ...character,
    resources: {
      ...character.resources,
      ...(energy ? { energy: { ...energy, current: energy.max } } : {}),
      ...(rage ? { rage: { ...rage, current: rage.max } } : {}),
      ...(triumph ? { triumph: { ...triumph, current: triumph.max } } : {}),
    },
  };
  const now = { fight: 1, turn: 1, clock: 0, day: 1 };
  return refreshDerivedFields(
    applyUse(full, use, "success", [], now).character,
  );
};

/** The numbers of the sheet under short names, for `toMatchObject`; fractions are shown as the sheet shows them. */
export const sheetOf = (character: Character) => {
  const derived = deriveCharacter(character);
  const { health, energy, rage, stamina, preparationPoints } =
    character.resources;
  const { blocks, ...stats } = statBreakdowns(character, derived);
  const { general, basic } = calculatePuPools(character, derived);
  return {
    ...Object.fromEntries(
      CHARACTERISTICS.map((stat) => [
        stat,
        derived.characteristics[stat].total,
      ]),
    ),
    health: health.max,
    energy: energy?.max,
    rage: rage?.max,
    stamina: stamina.max,
    preparationPoints,
    ...Object.fromEntries(
      classResourcePools(character).map(({ field, max }) => [field, max]),
    ),
    magic: derived.magicSkill.total,
    ...Object.fromEntries(
      Object.entries(stats).map(([name, { result }]) => [
        name,
        Number.isNaN(Number(result)) ? result : Number(result),
      ]),
    ),
    blocks: blocks.map(({ breakdown }) => Number(breakdown.result)),
    /** Charges the sheet counts, by name ("Determinacja"). */
    charges: Object.fromEntries(
      customPools(character).map(({ label, max }) => [label, max]),
    ),
    /** PU left to spend. */
    pu: general.remaining,
    basicPu: basic.remaining,
  } as Record<string, unknown>;
};

/** What the ability's card says, with the character's numbers in place; undefined when the character does not have it. */
export const cardOf = (character: Character, abilityId: string) => {
  const derived = deriveCharacter(character);
  const item = [
    ...buildAbilityItems(character.abilities.abilities, derived),
    ...pickedItems(character, []),
  ].find(({ ability }) => ability.abilityId === abilityId);
  if (!item) return undefined;
  const values = formulaValuesOf(character) ?? {};
  const shown = (text: string) =>
    resolveFormulas(text, values, true)
      .map((part) => (part.type === "text" ? part.text : part.result))
      .join("");
  const { prose, stats } = abilityTextView(
    item.ability.description,
    item.derived,
  );
  const { chance, side, rest } = splitSpellStats(stats);
  const text = (value?: string) => (value ? shown(value) : undefined);
  return {
    name: item.ability.name,
    isPassive: item.ability.isPassive,
    prose: text(prose),
    /** "84", "pewne"; undefined when nothing is rolled. */
    chance:
      chance &&
      resolveChance(chance.value, values, item.derived?.chanceBonuses)
        .map((part) => (part.type === "text" ? part.text : part.result))
        .join(""),
    /** The header of the card. */
    cost: text(side.cost?.value),
    castTime: text(side.castTime?.value),
    cooldown: text(side.cooldown?.value),
    range: text(side.range?.value),
    /** The rows under the text, by label ("Obrażenia"). */
    rows: Object.fromEntries(
      rest.map(({ label, value }) => [label, shown(value)]),
    ),
    /** Lines added by talents, path options and other abilities. */
    notes: (item.derived?.modifications ?? []).map(
      ({ source, note }) => `${source}: ${note ?? ""}`,
    ),
  };
};
