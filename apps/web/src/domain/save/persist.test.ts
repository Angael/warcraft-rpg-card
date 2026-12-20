/** Verifies save writing and migration using the committed Dalinar fixture. */
import { createDefaultCharacter } from "@/types/character";
import { HANDBOOK_COMBAT } from "@wrpg/handbook";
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
  toPersistedCharacter,
} from "./persist";
import { characterFromSave, isSaveV4 } from "./saveV2";

const migrateLegacy = vi.hoisted(() => vi.fn());

vi.mock("./migrateLegacySave", async (importOriginal) => {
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
const v7 = migrateV6ToV7(v6, now).save;
const goldenV8 = migrateV7ToV8(v7).save;

it("writes derived resource maxima to the envelope metadata", () => {
  const character = characterFromSave(goldenV8);
  const { health, energy, stamina, maxPreparationPoints } = character.resources;
  const envelope = toPersistedCharacter(character, now);
  expect(envelope.meta.limits).toEqual({
    health: health.max,
    energy: energy.max,
    stamina: stamina.max,
    preparationPoints: maxPreparationPoints,
  });
});

it("saves only combat-enabled ownership and the extra pool maximum", () => {
  const character = createDefaultCharacter();
  const stance = "ability:orez:stan_bitewny";
  character.abilities.abilities.push({ abilityId: stance, bought: true });
  character.resources.other = { name: "Moc Runiczna", current: 2, max: 8 };
  const combat = toPersistedCharacter(character, now).meta.combat;
  expect(combat?.owned).toContain(stance);
  expect(combat?.owned.every((id) => HANDBOOK_COMBAT[id])).toBe(true);
  expect(combat?.otherMax).toBe(8);
});

describe("save reader", () => {
  it("hydrates v8 synchronously without running the migrator", async () => {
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
    expect(migrateLegacy).not.toHaveBeenCalled();
  });

  it.each([
    ["v1", dalinarV1],
    ["v2", dalinarV2],
    ["v7", v7],
  ])("migrates %s and hydrates the golden sheet", async (_version, fixture) => {
    expect(needsStoredCharacterMigration(fixture)).toBe(true);
    expect(parseStoredCharacter(fixture)).toBeNull();

    const { migration: _expectedReport, ...expected } =
      characterFromSave(goldenV8);
    const character = await parseStoredCharacterAsync(fixture, { now });
    expect(character).not.toBeNull();
    const { migration: _actualReport, ...sheet } = character ?? {};
    expect(sheet).toEqual(expected);
    expect(migrateLegacy).toHaveBeenCalledTimes(1);
  });
});
