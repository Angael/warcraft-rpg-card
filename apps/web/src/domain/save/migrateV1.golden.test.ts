/**
 * Every real v1 save migrated to v2 (#35 "New save format and migrator"): the
 * 3 PR1 fixtures plus the full cloud export of 2026-12-04 (every character
 * of every user, `__fixtures__/v1-exports`). If these migrate, every save
 * does; the migrator can go once they are all v2.
 * compared with what the v1 load path gives (the PR1 golden reference,
 * pinned by domain/character/v1Saves.golden.test.ts): characteristic totals,
 * skill ranks, bonuses and chances, resource maxima, current resources, PU
 * pools and spending, and the ability list. Every difference must be on the
 * commented allowlist below. The migrated saves and reports are committed
 * (__fixtures__/v2-saves) and must not change unnoticed. No v1 ability
 * school or circle may be lost.
 */
import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import zhaara from "@/domain/character/__fixtures__/v1-saves/zhaara.json";
import {
  getMinGrantedSkillRank,
  parseV1Character,
} from "@/domain/character/persistence";
import { deriveFromV1 } from "@/domain/engine/fromV1";
import {
  getAbilityCatalogEntryById,
  resolveAbility,
} from "@/lib/abilityCatalog";
import {
  calculateSkillChance,
  getCharacteristicTotal,
} from "@/lib/calculations";
import { getClassSchoolIds } from "@/lib/classAbilityBook";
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
import { parseStoredCharacter, toPersistedCharacter } from "./persist";
import { characterFromSave, toSaveV2 } from "./saveV2";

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
// Her own "Forma Kobry" and "Orzeźwienie" texts: catalog abilities show the
// rule text now, and these edits (reviewed in ./knownV1AbilityEdits.json) are
// what her rules show by themselves (Forma Kobry's own text, Symbioza's cost
// and cooldown), so they are dropped, not moved to the note.
const FORMA_KOBRY_TEXT = {
  "abilities.school:dzikosc:forma_kota.name":
    "the stored name equalled the engine's rename (Forma Kobry, her path) and is derived; the sheet shows the rename, this catalog view does not",
  "abilities.school:dzikosc:forma_kota.description":
    "her hand-written Forma Kobry text: dropped: her rules show it (checked below)",
};
const ORZEZWIENIE_TEXT = {
  "abilities.school:odnowienie:orzezwienie.description":
    "her Symbioza text (ORAZ SOBIE, no cost): dropped: her rules show it (checked below)",
};

const ALLOWLIST: Record<keyof typeof SAVES, Record<string, string>> = {
  dalinar: {},
  // Her hat: v1 `INT.temporary: 7` becomes an equipment modifier; the INT
  // total is unchanged.
  sali: { ...FORMA_KOBRY_TEXT, ...ORZEZWIENIE_TEXT },
  zhaara: {},
  "export-dalinar": {},
  "export-sali": { ...FORMA_KOBRY_TEXT, ...ORZEZWIENIE_TEXT },
  "export-sali-copy": FORMA_KOBRY_TEXT,
  "export-zhaara": {},
  "export-zhaara-copy": {},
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

const common = (character: Character) => ({
  characteristics: Object.fromEntries(
    CHARACTERISTICS.map((stat) => [
      stat,
      getCharacteristicTotal(character.characteristics, stat),
    ]),
  ),
  current: {
    health: character.resources.health.current,
    energy: character.resources.energy.current,
    stamina: character.resources.stamina.current,
    preparationPoints: character.resources.preparationPoints,
    destinyPoints: character.resources.destinyPoints,
  },
  puPools: calculatePuPools(character),
  puSpending: calculateComputedPUSpending(character).breakdown,
  abilities: Object.fromEntries(
    character.abilities.abilities
      .filter((ability) => ability.abilityId)
      .map((ability) => {
        const resolved = resolveAbility(ability);
        return [
          ability.abilityId,
          {
            bought: Boolean(ability.bought),
            name: resolved.name,
            description: resolved.description,
            puCost: resolved.puCost,
          },
        ];
      }),
  ),
});

/** The v1 reference: stored values, as the PR1 golden reads them. */
const v1View = (character: Character): View => {
  const view: View = {};
  flatten(
    {
      ...common(character),
      maxima: {
        health: character.resources.health.max,
        energy: character.resources.energy.max,
        stamina: character.resources.stamina.max,
        preparationPoints: character.resources.maxPreparationPoints,
        destinyPoints: character.resources.maxDestinyPoints,
      },
      skills: Object.fromEntries(
        SKILL_REFERENCES.map((reference) => {
          const rank = Math.max(
            getSkillRankByKey(character.skills, reference.key),
            getMinGrantedSkillRank(character.grantLedger, reference.key),
          );
          const bonus =
            getSkillBonusForRank(reference, rank) +
            (character.skillChanceBonusesByKey[reference.key] ?? 0);
          const chances = reference.characteristics.map((stat) =>
            calculateSkillChance(
              getCharacteristicTotal(character.characteristics, stat),
              reference.category === "battle",
              bonus,
            ),
          );
          return [reference.key, { rank, bonus, chances }];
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
  const derived = deriveFromV1(character);
  const view: View = {};
  flatten(
    {
      ...common(character),
      maxima: {
        health: derived.resources.health.max,
        energy: derived.resources.energy.max,
        stamina: derived.resources.stamina.max,
        preparationPoints: derived.resources.preparationPoints.max,
        destinyPoints: derived.resources.destinyPoints.max,
      },
      skills: Object.fromEntries(
        SKILL_REFERENCES.map((reference) => {
          const skill = derived.skills[reference.key];
          return [
            reference.key,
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

const migrate = (save: unknown) => {
  const character = parseStoredCharacter(structuredClone(save), {
    now: MIGRATED_AT,
  });
  if (!character) throw new Error("save did not migrate");
  return character;
};

describe("v1 → v2 migration of the real saves (#35)", () => {
  for (const [name, save] of Object.entries(SAVES) as [
    keyof typeof SAVES,
    unknown,
  ][]) {
    it(`migrates ${name} with only allowlisted differences`, () => {
      const v1 = parseV1Character(structuredClone(save));
      if (!v1) throw new Error("v1 save did not load");
      const before = v1View(v1);
      const after = v2View(migrate(save));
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
      const character = migrate(save);
      const saveV2 = toSaveV2(character);
      const { v1Backup, ...migration } = saveV2.migration ?? {};
      expect(v1Backup).toEqual(
        (save as { character?: unknown }).character ?? save,
      );
      await expect(
        `${JSON.stringify({ ...saveV2, migration }, null, 2)}\n`,
      ).toMatchFileSnapshot(`./__fixtures__/v2-saves/${name}.json`);
      await expect(
        `${JSON.stringify(saveV2.migration?.report, null, 2)}\n`,
      ).toMatchFileSnapshot(`./__fixtures__/v2-saves/${name}.report.json`);
    });

    it(`moves ${name}'s hand-edited ability texts into their notes verbatim, unless the rules show them`, () => {
      const v1 = parseV1Character(structuredClone(save));
      if (!v1) throw new Error("save did not parse");
      const character = migrate(save);
      const migrated = character.abilities.abilities;
      const covered = new Set(
        (character.migration?.report ?? [])
          .filter((item) => item.detail?.coveredBy)
          .map((item) => item.id),
      );
      for (const ability of v1.abilities.abilities) {
        const catalog = getAbilityCatalogEntryById(ability.abilityId);
        if (!catalog) continue;
        const entry = migrated.find((a) => a.abilityId === ability.abilityId);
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

    it(`keeps every v1 ability school and circle of ${name}`, () => {
      const v1 = parseV1Character(structuredClone(save));
      if (!v1) throw new Error("save did not parse");
      const derived = deriveFromV1(migrate(save));
      const lost = [
        // v1 also listed the class's own schools (always open) once circle
        // III was unlocked; only foreign books need an unlock.
        ...v1.abilities.unlockedClassAbilitySchools
          .filter(
            (school) =>
              !getClassSchoolIds(v1.classId).includes(school) &&
              !(school in derived.unlockedSchools),
          )
          .map((school) => `school:${school}`),
        ...Object.entries(v1.abilities.unlockedClassAbilityCircles)
          .filter(
            ([school, circle]) =>
              (derived.schoolCircles[
                school as keyof typeof derived.schoolCircles
              ]?.total ?? 0) < (circle ?? 0),
          )
          .map(([school, circle]) => `circle:${school}:${circle}`),
      ];
      expect(lost).toEqual([]);
    });

    it(`lists ${name}'s abilities in the v1 order after migration`, () => {
      const v1 = parseV1Character(structuredClone(save));
      if (!v1) throw new Error("save did not parse");
      const ids = (character: Character) =>
        character.abilities.abilities.map((ability) => ability.abilityId);
      const v1Ids = ids(v1);
      const migrated = ids(migrate(save));
      // v1 entries first, in v1 order; abilities the v1 list lacked after.
      expect(migrated.slice(0, v1Ids.length)).toEqual(v1Ids);
      // And again after a save → hydrate round trip.
      const reloaded = ids(characterFromSave(toSaveV2(migrate(save))));
      expect(reloaded).toEqual(migrated);
    });

    it(`round-trips ${name}: save → hydrate → save is identical`, () => {
      const saveV2 = toSaveV2(migrate(save));
      const again = toSaveV2(characterFromSave(structuredClone(saveV2)));
      expect(again).toEqual(saveV2);
      // Through the stored envelope (JSON) as well.
      const reloaded = parseStoredCharacter(
        JSON.parse(
          JSON.stringify(toPersistedCharacter(characterFromSave(saveV2))),
        ),
      );
      expect(reloaded && toSaveV2(reloaded)).toEqual(saveV2);
    });

    it(`keeps no derived field in ${name}'s v2 save`, () => {
      const saveV2 = toSaveV2(migrate(save)) as unknown as Record<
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
