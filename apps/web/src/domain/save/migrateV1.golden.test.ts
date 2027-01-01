import { readFile } from "node:fs/promises";
import { resolveAbility } from "@/domain/abilities/handbookAbilities";
/**
 * Every real v1 save migrated to v5 (#35 "New save format and migrator"): the
 * 3 PR1 fixtures plus the full cloud export of 2026-12-04 (every character
 * of every user, `__fixtures__/v1-exports`). If these migrate, every save
 * does.
 * compared with what the v1 load path gives (the PR1 golden reference,
 * pinned by domain/character/v1Saves.golden.test.ts): characteristic totals,
 * skill ranks, bonuses and chances, resource maxima, current resources, PU
 * pools and spending, and the ability list. Every difference must be on the
 * commented allowlist below. The migrated saves and reports are committed
 * (__fixtures__/v4-saves) pin every field except the schema version and four
 * identity IDs, checked separately for v5. No v1 ability
 * school or circle may be lost.
 */
import { ALCHEMY_RECIPES } from "@/domain/alchemy/handbookAlchemy";
import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import zhaara from "@/domain/character/__fixtures__/v1-saves/zhaara.json";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { type DerivedCharacter, derive } from "@/domain/engine/derive";
import { mapV1Id } from "@/domain/engine/idMap/idMap";
import { legacySaveOf } from "@/domain/save/__fixtures__/legacySave";
import { getV1CatalogAbility } from "@/domain/save/v1/frozenRules";
import { getMinGrantedSkillRank } from "@/domain/save/v1/grantLedgerRanks";
import { parseV1Character } from "@/domain/save/v1/persistence";
import { v1SkillKeyFromHandbook } from "@/domain/save/v1/skillKeys";
import type { V1CharacterRecord } from "@/domain/save/v1/types";
import {
  calculateSkillChance,
  getCharacteristicTotal,
} from "@/lib/calculations";
import {
  calculateComputedPUSpending,
  calculatePuPools,
} from "@/lib/puSpending";
import {
  SKILL_REFERENCES,
  getSkillBonusForRank,
  getSkillRankByKey,
} from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import { CHARACTERISTICS } from "@/types/enums";
import { describe, expect, it } from "vitest";
import exportDalinar from "./__fixtures__/v1-exports/dalinar.json";
import exportSaliCopy from "./__fixtures__/v1-exports/sali-copy.json";
import exportSali from "./__fixtures__/v1-exports/sali.json";
import exportZhaaraCopy from "./__fixtures__/v1-exports/zhaara-copy.json";
import exportZhaara from "./__fixtures__/v1-exports/zhaara.json";
import V1_CLASS_SCHOOLS from "./__fixtures__/v1ClassSchools.json";
import { migratedV1Inputs } from "./migrateV1";
import { migrateV5ToV6 } from "./migrations/v5ToV6";
import { migrateV6ToV7 } from "./migrations/v6ToV7";
import { migrateV7ToV8 } from "./migrations/v7ToV8";
import { migrateV8ToV10 } from "./migrations/v8ToV10";
import { migrateV10ToV11 } from "./migrations/v10ToV11";
import { migrateV11ToV12 } from "./migrations/v11ToV12";
import { migrateV12ToV13 } from "./migrations/v12ToV13";
import { migrateV13ToV14 } from "./migrations/v13ToV14";
import { migrateV14ToV15 } from "./migrations/v14ToV15";
import { migrateV15ToV16 } from "./migrations/v15ToV16";
import { migrateV16ToV17 } from "./migrations/v16ToV17";
import { migrateV17ToV18 } from "./migrations/v17ToV18";
import { migrateV18ToV19 } from "./migrations/v18ToV19";
import { migrateV19ToV20 } from "./migrations/v19ToV20";
import { migrateV20ToV21 } from "./migrations/v20ToV21";
import {
  parseStoredCharacter,
  parseStoredCharacterAsync,
  toPersistedCharacter,
} from "./persist";
import {
  SAVE_V5_VERSION,
  SAVE_V6_VERSION,
  type SaveV4,
  type SaveV21,
  characterFromSave,
  toSave,
} from "./saveV2";

// `*-copy`: the same character saved again under a second account.
const SAVES = {
  dalinar,
  sali,
  zhaara,
  "export-dalinar": exportDalinar,
  "export-sali": exportSali,
  "export-sali-copy": exportSaliCopy,
  "export-zhaara": exportZhaara,
  "export-zhaara-copy": exportZhaaraCopy,
} as const;
const MIGRATED_AT = "2026-12-04T00:00:00.000Z";

/**
 * Intended differences between the v1 reference and the migrated save,
 * "<path>": why. Paths are the flattened view keys below.
 */
// Ability texts are not compared: since save v3 both sides read the
// handbook text by handbook id (the v1 reference has its ids mapped, see
// v1View), so a v1 text edit no longer shows here. Sali's dropped "Forma
// Kobry" / "Orzeźwienie" edits are checked by the "moves … into their
// notes" test below and the committed report snapshot.
// Save v4 (#35 PR B): Truciciel's level-1 "Podstawy Alchemii" is a handbook
// path option with its own text (book access, Herbalizm, 2 recipes), so the
// sheet lists it as an ability card like every other named path feature
// (domain/engine/progression.ts › listsAsAbility). v1 bundled it into the
// cardless "Podstawy Truciciela" decision. Nothing it grants changed.
const PODSTAWY_ALCHEMII = {
  "abilities.pathOption:lotr:truciciel:1:podstawy_alchemii.bought":
    "listed as a path ability card since save v4 (granted, not bought)",
  "abilities.pathOption:lotr:truciciel:1:podstawy_alchemii.puCost":
    "listed as a path ability card since save v4 (no PU cost)",
};
const ALLOWLIST: Record<keyof typeof SAVES, Record<string, string>> = {
  dalinar: {},
  // Her hat: v1 `INT.temporary: 7` becomes an equipment modifier; the INT
  // total is unchanged.
  sali: {},
  zhaara: PODSTAWY_ALCHEMII,
  "export-dalinar": {},
  "export-sali": {},
  "export-sali-copy": {},
  "export-zhaara": PODSTAWY_ALCHEMII,
  "export-zhaara-copy": PODSTAWY_ALCHEMII,
};

type View = Record<string, number | string | boolean>;

const flatten = (value: unknown, prefix: string, out: View) => {
  if (value && typeof value === "object") {
    for (const [key, entry] of Object.entries(value)) {
      flatten(entry, prefix ? `${prefix}.${key}` : key, out);
    }
  } else if (value !== undefined) {
    out[prefix] = value as number | string | boolean;
  }
};

/** v1 has one class pool, whichever it is. */
const classPool = <Pool>({ energy, rage }: { energy?: Pool; rage?: Pool }) =>
  energy ?? rage;

const common = (character: Character, derived?: DerivedCharacter) => ({
  characteristics: Object.fromEntries(
    CHARACTERISTICS.map((stat) => [
      stat,
      getCharacteristicTotal(character.characteristics, stat),
    ]),
  ),
  current: {
    health: character.resources.health.current,
    energy: classPool(character.resources)?.current,
    stamina: character.resources.stamina.current,
    preparationPoints: character.resources.preparationPoints,
    destinyPoints: character.resources.destinyPoints,
  },
  puPools: calculatePuPools(character, derived),
  puSpending: calculateComputedPUSpending(character, derived).breakdown,
  abilities: Object.fromEntries(
    character.abilities.abilities
      .filter((ability) => ability.abilityId)
      .map((ability) => {
        const resolved = resolveAbility(ability);
        return [
          ability.abilityId,
          { bought: Boolean(ability.bought), puCost: resolved.puCost },
        ];
      }),
  ),
});

/**
 * Translate catalog references so the v1 and hydrated views use the same PU rules.
 */
const withHandbookAbilityIds = (
  character: V1CharacterRecord,
): V1CharacterRecord => ({
  ...character,
  abilities: {
    ...character.abilities,
    abilities: character.abilities.abilities.map((ability) =>
      ability.abilityId
        ? {
            ...ability,
            abilityId:
              mapV1Id("abilities", ability.abilityId) ?? ability.abilityId,
          }
        : ability,
    ),
  },
});

/** The v1 reference: stored values, as the PR1 golden reads them. */
const v1View = (v1: V1CharacterRecord): View => {
  const { alchemy } = migrateV6ToV7({
    ...legacySaveOf(v1),
    schemaVersion: SAVE_V6_VERSION,
  }).save;
  const character = {
    ...withHandbookAbilityIds(v1),
    alchemy,
    extraPu: [],
  };
  const view: View = {};
  flatten(
    {
      ...common(character, derive(migratedV1Inputs(character).inputs)),
      maxima: {
        health: character.resources.health.max,
        energy: character.resources.energy.max,
        stamina: character.resources.stamina.max,
        preparationPoints: character.resources.maxPreparationPoints,
        destinyPoints: character.resources.maxDestinyPoints,
      },
      skills: Object.fromEntries(
        SKILL_REFERENCES.map((reference) => {
          const v1Key = v1SkillKeyFromHandbook(reference.id);
          const rank = Math.max(
            getSkillRankByKey(character.skills, v1Key),
            getMinGrantedSkillRank(character.grantLedger, v1Key),
          );
          const bonus =
            getSkillBonusForRank(reference, rank) +
            (character.skillChanceBonusesByKey[v1Key] ?? 0);
          const chances = reference.characteristics.map((stat) =>
            calculateSkillChance(
              getCharacteristicTotal(character.characteristics, stat),
              reference.category === "battle",
              bonus,
            ),
          );
          return [reference.id, { rank, bonus, chances }];
        }),
      ),
    },
    "",
    view,
  );
  return view;
};

/** The migrated character: everything read from the engine. */
const v2View = (character: Character): View => {
  const derived = deriveCharacter(character);
  const view: View = {};
  flatten(
    {
      ...common(character),
      maxima: {
        health: derived.resources.health.max,
        energy: classPool(derived.resources)?.max,
        stamina: derived.resources.stamina.max,
        preparationPoints: derived.resources.preparationPoints.max,
        destinyPoints: derived.resources.destinyPoints.max,
      },
      skills: Object.fromEntries(
        SKILL_REFERENCES.map((reference) => {
          const skill = derived.skills[reference.id];
          return [
            reference.id,
            {
              rank: skill?.rank ?? 0,
              bonus: skill?.bonus ?? 0,
              chances: skill?.chances ?? [],
            },
          ];
        }),
      ),
    },
    "",
    view,
  );
  return view;
};

const migrate = async (save: unknown) => {
  const character = await parseStoredCharacterAsync(structuredClone(save), {
    now: MIGRATED_AT,
  });
  if (!character) throw new Error("save did not migrate");
  return character;
};

// Save v5 turns the class picks v1 stored as labels (classCreationChoices) into
// grantChoices, so the engine no longer reads v1 starting data. The v4 fixtures
// predate that step; these are the picks it adds (same derived sheet).
const V5_LABEL_CHOICES: Partial<Record<string, Record<string, string>>> = {
  dalinar: { "class:wojownik/characteristic": "sta" },
  "export-dalinar": { "class:wojownik/characteristic": "sta" },
  zhaara: { "class:lotr/advanced_skill": "mistrzostwo_broni_strzeleckiej" },
  "export-zhaara": {
    "class:lotr/advanced_skill": "mistrzostwo_broni_strzeleckiej",
  },
  "export-zhaara-copy": {
    "class:lotr/advanced_skill": "mistrzostwo_broni_strzeleckiej",
  },
};

/** What toSave leaves out and older saves still hold: free recipes, the perk marker. */
const withoutDerived = (save: SaveV21) => {
  const { unlockedPerkIds: _perks, ...alchemy } =
    save.alchemy as SaveV21["alchemy"] & { unlockedPerkIds?: string[] };
  return {
    ...save,
    alchemy: {
      ...alchemy,
      knownRecipeIds: alchemy.knownRecipeIds.filter(
        (id) =>
          ALCHEMY_RECIPES.find((recipe) => recipe.id === id)?.puCost !== 0,
      ),
    },
  };
};

describe("v1 migration of the real saves (#35)", () => {
  it("replaces Expert's v1 ledger STA bonus with maximum Kondycja", async () => {
    const baseline = await migrate(zhaara);
    const original = parseV1Character(structuredClone(zhaara));
    if (!original) throw new Error("v1 save did not load");
    const expert = "alchemy:quest:zielarz_ekspert";
    original.alchemy.completedQuestIds.push(expert);
    original.characteristics.STA.bonus += 1;
    original.grantLedger.statBonuses.STA = {
      ...original.grantLedger.statBonuses.STA,
      [expert]: 1,
    };

    const character = await migrate(original);
    expect(character.characteristics.STA).toEqual(baseline.characteristics.STA);
    expect(character.resources.stamina.max).toBe(
      baseline.resources.stamina.max + 1,
    );
  });

  for (const [name, save] of Object.entries(SAVES) as [
    keyof typeof SAVES,
    unknown,
  ][]) {
    it(`migrates ${name} with only allowlisted differences`, async () => {
      const v1 = parseV1Character(structuredClone(save));
      if (!v1) throw new Error("v1 save did not load");
      const before = v1View(v1);
      const after = v2View(await migrate(save));
      const differences = [
        ...new Set([...Object.keys(before), ...Object.keys(after)]),
      ]
        .filter((key) => before[key] !== after[key])
        .sort();
      expect(
        differences.filter((key) => !(key in ALLOWLIST[name])),
        JSON.stringify(
          Object.fromEntries(
            differences.map((key) => [key, [before[key], after[key]]]),
          ),
        ),
      ).toEqual([]);
      // An allowlist entry that no longer differs must be removed.
      expect(
        Object.keys(ALLOWLIST[name]).filter(
          (key) => !differences.includes(key),
        ),
      ).toEqual([]);
    });

    it(`writes ${name}'s migrated save and report (committed snapshot)`, async () => {
      const character = await migrate(save);
      const latest = toSave(character);
      const { v1Backup, ...migration } = latest.migration ?? {};
      expect(v1Backup).toEqual(
        (save as { character?: unknown }).character ?? save,
      );
      const v4: SaveV4 = JSON.parse(
        await readFile(
          new URL(`./__fixtures__/v4-saves/${name}.json`, import.meta.url),
          "utf8",
        ),
      );
      const v6 = migrateV5ToV6(
        {
          ...v4,
          schemaVersion: SAVE_V5_VERSION,
          raceId: mapV1Id("races", v4.raceId) ?? v4.raceId,
          originId: mapV1Id("origins", v4.originId) ?? v4.originId,
          classId: mapV1Id("classes", v4.classId) ?? v4.classId,
          pathId: mapV1Id("classPaths", v4.pathId) ?? v4.pathId,
          grantChoices: { ...v4.grantChoices, ...V5_LABEL_CHOICES[name] },
        },
        MIGRATED_AT,
      ).save;
      const expected = withoutDerived(
        migrateV20ToV21(
          migrateV19ToV20(
            migrateV18ToV19(
              migrateV17ToV18(
                migrateV16ToV17(
                  migrateV15ToV16(
                    migrateV14ToV15(
                      migrateV13ToV14(
                        migrateV12ToV13(
                          migrateV11ToV12(
                            migrateV10ToV11(
                              migrateV8ToV10(
                                migrateV7ToV8(
                                  migrateV6ToV7(v6, MIGRATED_AT).save,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      );
      // Charges of the handbook come with what the character owns, not from the old save.
      const { custom } = expected.resources;
      expect(latest.resources.custom).toEqual(
        expect.arrayContaining(
          custom.filter(({ name }) => !/napięcie/i.test(name)),
        ),
      );
      expect(
        JSON.parse(
          JSON.stringify({
            ...latest,
            migration,
            resources: { ...latest.resources, custom },
          }),
        ),
      ).toEqual(expected);
      await expect(
        `${JSON.stringify(latest.migration?.report, null, 2)}\n`,
      ).toMatchFileSnapshot(`./__fixtures__/v4-saves/${name}.report.json`);
    });

    it(`moves ${name}'s hand-edited ability texts into their notes verbatim, unless the rules show them`, async () => {
      const v1 = parseV1Character(structuredClone(save));
      if (!v1) throw new Error("save did not parse");
      const character = await migrate(save);
      const migrated = character.abilities.abilities;
      const covered = new Set(
        (character.migration?.report ?? [])
          .filter((item) => item.detail?.coveredBy)
          .map((item) => item.id),
      );
      for (const ability of v1.abilities.abilities) {
        const catalog = getV1CatalogAbility(ability.abilityId);
        if (!catalog) continue;
        // Save v3: the same ability under its handbook id.
        const handbookId = mapV1Id("abilities", ability.abilityId ?? "");
        const entry = migrated.find((a) => a.abilityId === handbookId);
        // Never an override on a catalog ability after migration.
        expect(entry).not.toHaveProperty("description");
        expect(entry).not.toHaveProperty("name");
        const edited =
          ability.description !== undefined &&
          ability.description !== catalog.description;
        if (edited && covered.has(`${ability.abilityId}:description`))
          expect(entry?.helperNote ?? "").not.toContain(ability.description);
        else if (edited)
          expect(entry?.helperNote).toContain(ability.description);
        if (ability.helperNote)
          expect(entry?.helperNote).toContain(ability.helperNote);
      }
    });

    it(`keeps every v1 ability school and circle of ${name}`, async () => {
      const v1 = parseV1Character(structuredClone(save));
      if (!v1) throw new Error("save did not parse");
      const derived = deriveCharacter(await migrate(save));
      const classId = mapV1Id("classes", v1.classId) ?? v1.classId;
      const ownSchools =
        V1_CLASS_SCHOOLS[classId as keyof typeof V1_CLASS_SCHOOLS] ?? [];
      const lost = [
        // v1 also listed the class's own schools (always open) once circle
        // III was unlocked; only foreign books need an unlock.
        // v1 records hold v1 book ids; the engine keys books by handbook id.
        ...(v1.abilities.unlockedClassAbilitySchools as string[])
          .filter(
            (school) =>
              !ownSchools.includes(school) &&
              !(
                (mapV1Id("schools", school) ?? school) in
                derived.unlockedSchools
              ),
          )
          .map((school) => `school:${school}`),
        ...Object.entries(v1.abilities.unlockedClassAbilityCircles)
          .filter(
            ([school, circle]) =>
              (derived.schoolCircles[
                (mapV1Id("schools", school) ??
                  school) as keyof typeof derived.schoolCircles
              ]?.total ?? 0) < (circle ?? 0),
          )
          .map(([school, circle]) => `circle:${school}:${circle}`),
      ];
      expect(lost).toEqual([]);
    });

    it(`lists ${name}'s abilities in the v1 order after migration`, async () => {
      const v1 = parseV1Character(structuredClone(save));
      if (!v1) throw new Error("save did not parse");
      const ids = (character: Character) =>
        character.abilities.abilities.map((ability) => ability.abilityId);
      // Save v3: v1 ids switched to handbook ids, order unchanged.
      const v1Ids = ids(withHandbookAbilityIds(v1));
      const migrated = ids(await migrate(save));
      // v1 entries first, in v1 order; abilities the v1 list lacked after.
      expect(migrated.slice(0, v1Ids.length)).toEqual(v1Ids);
      // And again after a save → hydrate round trip.
      const reloaded = ids(characterFromSave(toSave(await migrate(save))));
      expect(reloaded).toEqual(migrated);
    });

    it(`round-trips ${name}: save → hydrate → save is identical`, async () => {
      const saveV2 = toSave(await migrate(save));
      const again = toSave(characterFromSave(structuredClone(saveV2)));
      expect(again).toEqual(saveV2);
      // Through the stored envelope (JSON) as well.
      const reloaded = parseStoredCharacter(
        JSON.parse(
          JSON.stringify(toPersistedCharacter(characterFromSave(saveV2))),
        ),
      );
      expect(reloaded && toSave(reloaded)).toEqual(saveV2);
    });

    it(`keeps no derived field in ${name}'s v2 save`, async () => {
      const saveV2 = toSave(await migrate(save)) as unknown as Record<
        string,
        unknown
      >;
      for (const field of [
        "grantLedger",
        "skillChanceBonusesByKey",
        "talentPointBonuses",
        "combatStats",
      ]) {
        expect(saveV2).not.toHaveProperty(field);
      }
      const json = JSON.stringify({ ...saveV2, migration: undefined });
      for (const derived of [
        '"bonus"',
        '"maxHealthBonus"',
        '"maxDestinyPoints"',
        '"unlockedClassAbilitySchools"',
        '"grantedBySourceIds":["path',
        '"maxPreparationPoints"',
      ]) {
        expect(json).not.toContain(derived);
      }
    });
  }
});
