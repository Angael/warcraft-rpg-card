/** Verifies save writing and the lazy save reader using the committed Dalinar migration fixture. */
import { describe, expect, it, vi } from "vitest";
import dalinarV1 from "./__fixtures__/v1-exports/dalinar.json";
import dalinarV2 from "./__fixtures__/v2-saves/export-dalinar.json";
import dalinarV4 from "./__fixtures__/v4-saves/export-dalinar.json";
import { migrateV4ToV5 } from "./migrations/v4ToV5";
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
  CHARACTER_STORAGE_KEY,
  loadCharacterFromStorage,
  needsRenewalIds,
  needsStoredCharacterMigration,
  parseStoredCharacter,
  parseStoredCharacterAsync,
  toPersistedCharacter,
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
const golden = migrateV20ToV21(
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
                        migrateV7ToV8(migrateV6ToV7(v6, now).save),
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

it("writes derived resource maxima to the envelope metadata", () => {
  const character = characterFromSave(golden);
  const { health, rage, stamina, maxPreparationPoints, maxDestinyPoints } =
    character.resources;
  const envelope = toPersistedCharacter(character, now);
  expect(envelope.meta.limits).toEqual({
    health: health.max,
    rage: rage?.max,
    stamina: stamina.max,
    preparationPoints: maxPreparationPoints,
    destinyPoints: maxDestinyPoints,
    triumph: character.resources.triumph?.max,
  });
  // The API has no handbook engine: the save names the owned rules that change renewal.
  expect(envelope.meta.renewalIds).toContain("ability:furia:gniew");
  expect(needsRenewalIds(envelope)).toBe(false);
  expect(needsRenewalIds({ character: golden })).toBe(true);
});

describe("save reader chunk boundary", () => {
  it("hydrates the current version synchronously without loading migration code", async () => {
    const envelope = { character: golden };
    const storage = {
      getItem: (key: string) =>
        key === CHARACTER_STORAGE_KEY ? JSON.stringify(envelope) : null,
    };
    const expected = characterFromSave(golden);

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
    ["a v8 preview", { ...migrateV6ToV7(v6, now).save, schemaVersion: 8 }],
    ["v7", migrateV6ToV7(v6, now).save],
  ])(
    "hydrates %s through the lazy reader with the golden sheet",
    async (_version, fixture) => {
      expect(needsStoredCharacterMigration(fixture)).toBe(true);
      expect(parseStoredCharacter(fixture)).toBeNull();

      const { migration: _expectedReport, ...expected } =
        characterFromSave(golden);
      const character = await parseStoredCharacterAsync(fixture, { now });
      expect(character).not.toBeNull();
      const { migration: _actualReport, ...sheet } = character ?? {};
      expect(sheet).toEqual(expected);
      expect(migrateLegacy).toHaveBeenCalledTimes(1);
    },
  );
});

it("upgrades v10 without resetting a custom counter", async () => {
  const custom = [{ id: "old", name: "Totemy", current: 2, max: 7 }];
  const loaded = await parseStoredCharacterAsync({
    character: {
      ...golden,
      schemaVersion: 10,
      resources: { ...golden.resources, custom },
    },
  });
  expect(loaded?.resources.custom).toContainEqual(custom[0]);
});
