import {
  parseStoredCharacter,
  parseStoredCharacterAsync,
  toPersistedCharacter,
} from "@/domain/save/persist";
import { SAVE_VERSION } from "@/domain/save/saveV2";
import { v1SkillKeyFromHandbook } from "@/domain/save/v1/skillKeys";
import { V1_SCHEMA_VERSION, createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";

/** A v1 record as an old tab or an old export wrote it. */
const v1Record = () => {
  const record = createDefaultCharacter() as unknown as Record<string, unknown>;
  record.schemaVersion = V1_SCHEMA_VERSION;
  record.raceId = "ludzie";
  record.classId = "wojownik";
  record.skills = {};
  return record;
};

describe("character persistence boundary", () => {
  it("loads a persisted v7 envelope", () => {
    const character = createDefaultCharacter();
    character.name = "Thrall";
    character.scratchNotes = "Burza, ognisko, wilki";

    const envelope = toPersistedCharacter(character);
    expect(envelope.character.schemaVersion).toBe(SAVE_VERSION);
    const loaded = parseStoredCharacter(envelope);

    expect(loaded?.name).toBe("Thrall");
    expect(loaded?.scratchNotes).toBe("Burza, ognisko, wilki");
    expect(loaded?.migration).toBeUndefined();
  });

  it("loads a raw v1 character object without an envelope (migrated)", async () => {
    const raw = v1Record();
    raw.name = "Jaina";

    const loaded = await parseStoredCharacterAsync(raw);

    expect(loaded?.name).toBe("Jaina");
    expect(loaded?.schemaVersion).toBe(2);
    expect(loaded?.migration?.from).toBe(1);
  });

  it("migrates legacy string notes and missing isCreated", async () => {
    const legacy = v1Record();
    legacy.isCreated = undefined;
    legacy.notes = "stara notatka";
    legacy.schemaVersion = undefined;

    const loaded = await parseStoredCharacterAsync(legacy);

    expect(loaded?.isCreated).toBe(true);
    expect(loaded?.notes).toHaveLength(1);
    expect(loaded?.notes[0]?.content).toBe("stara notatka");
    expect(loaded?.scratchNotes).toBe("");
  });

  it("migrates legacy origin labels to persisted origin IDs", async () => {
    const legacy = v1Record();
    legacy.raceId = "ludzie";
    legacy.originId = "KRÓLESTWO STORMWIND";

    const loaded = await parseStoredCharacterAsync(legacy);

    expect(loaded?.originId).toBe("origin:ludzie:krolestwo_stormwind");
  });

  it("keeps a v1 hand-edited Kondycja maximum as a modifier, once", async () => {
    const legacy = v1Record() as unknown as ReturnType<
      typeof createDefaultCharacter
    >;
    legacy.characteristics.STA.base = 20;
    legacy.skills[v1SkillKeyFromHandbook("skill:atletyka")] = { rank: 5 };
    legacy.resources.maxStaminaBonus = 2;

    const migrated = await parseStoredCharacterAsync(legacy);
    expect(migrated?.resources.stamina.max).toBe(9);
    expect(migrated?.modifiers).toContainEqual(
      expect.objectContaining({
        id: "v1:hand-edit:stamina",
        amount: 2,
        source: "v1:hand-edit",
      }),
    );

    const reloaded = parseStoredCharacter(
      toPersistedCharacter(migrated ?? createDefaultCharacter()),
    );
    expect(reloaded?.resources.stamina.max).toBe(9);
  });

  it("refuses an unknown newer format", () => {
    const future = v1Record();
    future.schemaVersion = 3;
    expect(parseStoredCharacter(future)).toBeNull();
  });
});
