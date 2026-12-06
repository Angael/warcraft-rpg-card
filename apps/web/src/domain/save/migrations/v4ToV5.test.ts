/** Verifies identity and class-choice migration across old saves. */
import { isClassId, isClassPathId, isOriginId, isRaceId } from "@/types/enums";
import { describe, expect, it } from "vitest";
import { parseStoredCharacterAsync, toPersistedCharacter } from "../persist";
import { SAVE_VERSION, type SaveV4 } from "../saveV2";
import { migrateV4ToV5 } from "./v4ToV5";

const fixtures = import.meta.glob(
  [
    "../__fixtures__/{v1-exports,v2-saves,v3-saves,v4-saves}/*.json",
    "!../__fixtures__/**/*.report.json",
  ],
  { eager: true, import: "default" },
);
const dalinar = fixtures["../__fixtures__/v4-saves/dalinar.json"] as SaveV4;
const now = "2026-12-06T00:00:00.000Z";

describe("v4 → v5 save migration", () => {
  it.each(Object.entries(fixtures))(
    "loads %s and writes handbook identities",
    async (_name, fixture) => {
      const character = await parseStoredCharacterAsync(fixture, { now });
      expect(character).not.toBeNull();
      if (!character) return;
      const { character: save, meta } = toPersistedCharacter(character, now);
      expect(meta.schemaVersion).toBe(SAVE_VERSION);
      expect(save.schemaVersion).toBe(SAVE_VERSION);
      expect(isRaceId(save.raceId)).toBe(true);
      expect(isClassId(save.classId)).toBe(true);
      expect(save.originId === "" || isOriginId(save.originId)).toBe(true);
      expect(save.pathId === "" || isClassPathId(save.pathId)).toBe(true);
      expect(await parseStoredCharacterAsync(save, { now })).toMatchObject({
        raceId: save.raceId,
        originId: save.originId,
        classId: save.classId,
        classPathId: save.pathId,
        pathId: save.pathId,
      });
    },
  );

  it("maps Dalinar's four identities and leaves pre-mapped IDs alone", () => {
    const result = migrateV4ToV5({ ...dalinar, raceId: "race:ludzie" }, now);
    expect(result.save).toEqual({
      ...dalinar,
      schemaVersion: 5,
      raceId: "race:ludzie",
      originId: "origin:ludzie:upadle_krolestwa",
      classId: "class:wojownik",
      pathId: "classPath:wojownik:gladiator",
      grantChoices: { "class:wojownik/characteristic": "sta" },
    });
    expect(result.report).toEqual([]);
    expect(migrateV4ToV5(result.save, now)).toEqual(result);
  });

  it("keeps an unknown ID verbatim, reports it once and leaves blank IDs alone", async () => {
    const { migration: _previous, ...base } = dalinar;
    const v4 = { ...base, raceId: "constructor", originId: "", pathId: "" };
    const result = migrateV4ToV5(v4, now);
    expect(result.report).toEqual([
      {
        kind: "unmappedIdentity",
        id: "raceId",
        oldValue: "constructor",
        newValue: "constructor",
        action: "flagged",
      },
    ]);
    expect(result.save).toMatchObject({
      raceId: "constructor",
      originId: "",
      pathId: "",
      migration: { from: 4, at: now, report: result.report, v1Backup: null },
    });
    expect(v4).not.toHaveProperty("migration");
    expect(migrateV4ToV5(result.save, now)).toEqual({
      save: result.save,
      report: [],
    });
    const parsed = await parseStoredCharacterAsync(v4, { now });
    expect(parsed).not.toBeNull();
    if (parsed)
      expect(toPersistedCharacter(parsed, now).character.raceId).toBe(
        "constructor",
      );
  });
});

it("appends unknown IDs to the existing report and preserves prefixed IDs", () => {
  const result = migrateV4ToV5(
    {
      ...dalinar,
      originId: "origin:unlisted",
      classId: "unlisted",
      classCreationChoices: { ...dalinar.classCreationChoices, chosenStat: "" },
    },
    now,
  );
  expect(isOriginId(result.save.originId)).toBe(false);
  expect(result.save.originId).toBe("origin:unlisted");
  expect(result.report.map(({ id }) => id)).toEqual(["classId"]);
  expect(result.save.migration).toEqual({
    ...dalinar.migration,
    report: [...(dalinar.migration?.report ?? []), ...result.report],
  });
});

describe("class creation labels", () => {
  const hunter: SaveV4 = {
    ...dalinar,
    classId: "lowca",
    classCreationChoices: {
      ...dalinar.classCreationChoices,
      chosenStat: "",
      chosenAbility: "Cios Mangusty",
      advancedSkillPackage: "Mistrzostwo Broni Strzeleckiej (MBS) (2)",
    },
  };

  it("translates a starter name and an advanced package label and keeps both labels", () => {
    const { save, report } = migrateV4ToV5(hunter, now);
    expect(save.grantChoices).toEqual({
      "class:lowca/starter_ability": "cios_mangusty",
      "class:lowca/advanced_skill": "mistrzostwo_broni_strzeleckiej",
    });
    expect(save.classCreationChoices).toEqual(hunter.classCreationChoices);
    expect(report).toEqual([]);
  });

  it("preserves existing grant choices", () => {
    const stored = { "class:lowca/starter_ability": "duchowy_strzal" };
    const { save, report } = migrateV4ToV5(
      { ...hunter, grantChoices: stored },
      now,
    );
    expect(save.grantChoices).toEqual({
      ...stored,
      "class:lowca/advanced_skill": "mistrzostwo_broni_strzeleckiej",
    });
    expect(stored).toEqual({ "class:lowca/starter_ability": "duchowy_strzal" });
    expect(report).toEqual([]);
  });

  it("keeps an unknown label and flags it in the report", () => {
    const labels = {
      ...hunter.classCreationChoices,
      chosenAbility: "constructor",
    };
    const { save, report } = migrateV4ToV5(
      { ...hunter, classCreationChoices: labels },
      now,
    );
    expect(save.grantChoices).not.toHaveProperty("class:lowca/starter_ability");
    expect(save.classCreationChoices).toEqual(labels);
    expect(report).toEqual([
      {
        kind: "unresolvedChoice",
        id: "chosenAbility",
        oldValue: "constructor",
        newValue: null,
        action: "flagged",
      },
    ]);
    expect(save.migration?.report).toContainEqual(report[0]);
  });
});
