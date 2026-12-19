/** Verifies the lazy save reader against the committed Dalinar migration fixture. */
import { describe, expect, it, vi } from "vitest";
import dalinarV1 from "./__fixtures__/v1-exports/dalinar.json";
import dalinarV2 from "./__fixtures__/v2-saves/export-dalinar.json";
import dalinarV4 from "./__fixtures__/v4-saves/export-dalinar.json";
import { migrateV4ToV5 } from "./migrations/v4ToV5";
import { migrateV5ToV6 } from "./migrations/v5ToV6";
import { migrateV6ToV7 } from "./migrations/v6ToV7";
import { migrateV7ToV8 } from "./migrations/v7ToV8";
import {
  CHARACTER_STORAGE_KEY,
  loadCharacterFromStorage,
  needsStoredCharacterMigration,
  parseStoredCharacter,
  parseStoredCharacterAsync,
} from "./persist";
import { characterFromSave, isSaveV4 } from "./saveV2";

const { legacyModuleLoaded, migrateLegacy } = vi.hoisted(() => ({
  legacyModuleLoaded: vi.fn(),
  migrateLegacy: vi.fn(),
}));

vi.mock("./migrateLegacySave", async (importOriginal) => {
  legacyModuleLoaded();
  const original = await importOriginal<typeof import("./migrateLegacySave")>();
  return {
    migrateLegacySave: (
      ...args: Parameters<typeof original.migrateLegacySave>
    ) => {
      migrateLegacy();
      return original.migrateLegacySave(...args);
    },
  };
});

const now = "2026-01-01T00:00:00.000Z";
if (!isSaveV4(dalinarV4)) throw new Error("Expected a v4 Dalinar fixture");
const v5 = migrateV4ToV5(dalinarV4, now).save;
const v6 = migrateV5ToV6(v5, now).save;
const goldenV8 = migrateV7ToV8(migrateV6ToV7(v6, now).save);

describe("save reader chunk boundary", () => {
  it("hydrates v8 synchronously without loading migration code", async () => {
    const envelope = { character: goldenV8 };
    const storage = {
      getItem: (key: string) =>
        key === CHARACTER_STORAGE_KEY ? JSON.stringify(envelope) : null,
    };
    const expected = characterFromSave(goldenV8);

    expect(needsStoredCharacterMigration(envelope)).toBe(false);
    expect(parseStoredCharacter(envelope)).toEqual(expected);
    expect(loadCharacterFromStorage(storage)).toEqual(expected);
    await expect(parseStoredCharacterAsync(envelope)).resolves.toEqual(
      expected,
    );
    expect(legacyModuleLoaded).not.toHaveBeenCalled();
  });

  it.each([
    ["v1", dalinarV1],
    ["v2", dalinarV2],
    ["v7", migrateV6ToV7(v6, now).save],
  ])(
    "hydrates %s through the lazy reader with the golden sheet",
    async (_version, fixture) => {
      expect(needsStoredCharacterMigration(fixture)).toBe(true);
      expect(parseStoredCharacter(fixture)).toBeNull();

      const { migration: _expectedReport, ...expected } =
        characterFromSave(goldenV8);
      const character = await parseStoredCharacterAsync(fixture, { now });
      expect(character).not.toBeNull();
      const { migration: _actualReport, ...sheet } = character ?? {};
      expect(sheet).toEqual(expected);
      expect(migrateLegacy).toHaveBeenCalledTimes(1);
    },
  );
});

it("upgrades preview backpack switches without duplicating their modifiers", async () => {
  const v7 = migrateV6ToV7(v6, now).save;
  v7.equipment.inventoryNotes = "Pas +2 INT";
  v7.modifiers.push({
    id: "backpack:4",
    target: { kind: "characteristic", stat: "INT" },
    source: "equipment",
    amount: 2,
    temporary: false,
    freeFromGm: false,
    label: "Plecak",
  });
  const loaded = await parseStoredCharacterAsync(v7);
  expect(loaded?.equipment.enabledBonuses).toEqual([4]);
  expect(loaded?.modifiers?.some((m) => m.id === "backpack:4")).toBe(false);
  expect(loaded?.characteristics.INT.equipment).toBe(2);
});
