/**
 * The v3 → v4 step on the committed v3 saves (__fixtures__/v3-saves, frozen) must give exactly the
 * saves the v1 migrator now writes (__fixtures__/v4-saves): path and talent decisions as handbook
 * ids, open decisions dropped, nothing else changed. Plus the edge cases: "+N do wybranej Cechy"
 * picks become grant choice picks, unmapped decisions are kept and reported.
 */
import { describe, expect, it } from "vitest";
import { parseStoredCharacterAsync } from "../persist";
import { SAVE_VERSION, type SaveV3, toSave } from "../saveV2";
import { migrateV3ToV4 } from "./v3ToV4";

const v3 = import.meta.glob<{ default: SaveV3 }>(
  "../__fixtures__/v3-saves/*[!t].json",
  { eager: true },
);
const v4 = import.meta.glob<{ default: unknown }>(
  "../__fixtures__/v4-saves/*[!t].json",
  { eager: true },
);

const base = (Object.values(v3)[0] as { default: SaveV3 }).default;
const withDecisions = (
  pathDecisionHistory: SaveV3["pathDecisionHistory"],
  talentDecisionHistory: SaveV3["talentDecisionHistory"] = [],
): SaveV3 => {
  const { migration: _m, ...rest } = structuredClone(base);
  return { ...rest, pathDecisionHistory, talentDecisionHistory };
};
const decision = (
  pathId: string,
  level: number,
  optionId: string,
  selectedParameters: Record<string, string> = {},
) => ({
  decisionId: `${pathId}::${level}`,
  pathId,
  classId: pathId.split("_")[0] as string,
  level,
  selectedOptions: [{ optionId, manualOnly: false, selectedParameters }],
  notes: [],
});

describe("v3 → v4 save migration", () => {
  const names = Object.keys(v3);
  it("has the real fixtures", () => expect(names.length).toBe(8));
  for (const path of names) {
    const name = path.split("/").pop();
    it(`maps ${name} to the committed v4 save`, () => {
      const save = structuredClone((v3[path] as { default: SaveV3 }).default);
      const expected = structuredClone(
        (v4[path.replace("v3-saves", "v4-saves")] as { default: unknown })
          .default,
      ) as Record<string, unknown>;
      // The v4 order list also holds abilities the v4 engine lists that v3
      // did not (Podstawy Alchemii); this step does not re-derive.
      const migrated = migrateV3ToV4(save).save as unknown as Record<
        string,
        unknown
      >;
      const { abilityOrder: a, ...restMigrated } = migrated;
      const { abilityOrder: b, ...restExpected } = expected;
      expect(restMigrated).toEqual(restExpected);
      expect((b as string[]).slice(0, (a as string[]).length)).toEqual(a);
    });
    it(`loads ${name} through persist and writes the latest save`, async () => {
      const save = structuredClone((v3[path] as { default: SaveV3 }).default);
      const character = await parseStoredCharacterAsync({ character: save });
      expect(character).not.toBeNull();
      const written = toSave(character!) as unknown as Record<string, unknown>;
      expect(written.schemaVersion).toBe(SAVE_VERSION);
      expect(written).not.toHaveProperty("pathDecisionHistory");
      expect(written).not.toHaveProperty("pendingTalentDecisions");
      for (const id of written.pathOptionIds as string[])
        expect(id).toMatch(/^pathOption:/);
      for (const id of written.talentIds as string[])
        expect(id).toMatch(/^talent:/);
    });
  }

  it("turns '+2 do trzech wybranych Cech' picks into grant choice picks", () => {
    const { save, report } = migrateV3ToV4(
      withDecisions([
        decision("lotr_truciciel", 16, "truciciel-zatruta-precyzja-i-premie", {
          selectedCharacteristicB: "STA",
          selectedCharacteristicA: "AGY",
          selectedCharacteristicC: "PER",
        }),
      ]),
    );
    const key = "pathOption:lotr:truciciel:16:2_do_trzech_wybranych_cech";
    expect(save.grantChoices).toEqual({
      [`${key}/a`]: "AGY",
      [`${key}/b`]: "STA",
      [`${key}/c`]: "PER",
    });
    // Level 16 has no choice: its options are given by the level, not stored.
    expect(save.pathOptionIds).toEqual([]);
    expect(report).toEqual([]);
  });

  it("stores the picks of a level with a choice", () => {
    const { save } = migrateV3ToV4(
      withDecisions(
        [decision("wojownik_gladiator", 4, "spec-topory")],
        [
          {
            decisionId: "wojownik::talent::5",
            classId: "wojownik",
            tier: 5,
            selectedOption: { optionId: "krzykacz" },
            notes: [],
          },
        ],
      ),
    );
    expect(save.pathOptionIds).toEqual([
      "pathOption:wojownik:gladiator:4:specjalizacja_topory",
    ]);
    expect(save.talentIds).toEqual(["talent:wojownik:5:krzykacz"]);
  });

  it("keeps and reports a decision with no handbook counterpart", async () => {
    const { save, report } = migrateV3ToV4(
      withDecisions(
        [decision("wojownik_gladiator", 4, "no-such-option")],
        [
          {
            decisionId: "wojownik::talent::5",
            classId: "wojownik",
            tier: 5,
            selectedOption: { optionId: "no_such_talent" },
            notes: [],
          },
        ],
      ),
      "2026-12-06T00:00:00.000Z",
    );
    expect(save.legacyDecisions).toEqual([
      {
        kind: "pathOption",
        v1Id: "wojownik_gladiator/no-such-option",
        level: 4,
      },
      { kind: "talent", v1Id: "wojownik/no_such_talent", level: 5 },
    ]);
    expect(report.map((item) => [item.kind, item.id, item.action])).toEqual([
      [
        "unmappedDecision",
        "wojownik_gladiator/no-such-option",
        "keptAsLegacyDecision",
      ],
      ["unmappedDecision", "wojownik/no_such_talent", "keptAsLegacyDecision"],
    ]);
    expect(save.migration).toMatchObject({ from: 3, v1Backup: null });
    // Kept through a load → save round trip.
    const character = await parseStoredCharacterAsync({ character: save });
    expect(character && toSave(character).legacyDecisions).toEqual(
      save.legacyDecisions,
    );
  });
});
