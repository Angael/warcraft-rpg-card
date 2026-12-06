import {
  parseStoredCharacter,
  toPersistedCharacter,
} from "@/domain/save/persist";
import { V1_SCHEMA_VERSION, createDefaultCharacter } from "@/types/character";
import { ORIGIN_ID, RACE_ID } from "@/types/enums";
import { describe, expect, it } from "vitest";

/** A v1 record as an old tab or an old export wrote it. */
const v1Record = () => {
  const record = createDefaultCharacter() as unknown as Record<string, unknown>;
  record.schemaVersion = V1_SCHEMA_VERSION;
  return record;
};

describe("character persistence boundary", () => {
  it("loads a persisted v2 envelope", () => {
    const character = createDefaultCharacter();
    character.name = "Thrall";
    character.scratchNotes = "Burza, ognisko, wilki";

    const envelope = toPersistedCharacter(character);
    expect(envelope.character.schemaVersion).toBe(4);
    const loaded = parseStoredCharacter(envelope);

    expect(loaded?.name).toBe("Thrall");
    expect(loaded?.scratchNotes).toBe("Burza, ognisko, wilki");
    expect(loaded?.migration).toBeUndefined();
  });

  it("loads a raw v1 character object without an envelope (migrated)", () => {
    const raw = v1Record();
    raw.name = "Jaina";

    const loaded = parseStoredCharacter(raw);

    expect(loaded?.name).toBe("Jaina");
    expect(loaded?.schemaVersion).toBe(2);
    expect(loaded?.migration?.from).toBe(1);
  });

  it("migrates legacy string notes and missing isCreated", () => {
    const legacy = v1Record();
    legacy.isCreated = undefined;
    legacy.notes = "stara notatka";
    legacy.schemaVersion = undefined;

    const loaded = parseStoredCharacter(legacy);

    expect(loaded?.isCreated).toBe(true);
    expect(loaded?.notes).toHaveLength(1);
    expect(loaded?.notes[0]?.content).toBe("stara notatka");
    expect(loaded?.scratchNotes).toBe("");
  });

  it("migrates legacy origin labels to persisted origin IDs", () => {
    const legacy = v1Record();
    legacy.raceId = RACE_ID.ludzie;
    legacy.originId = "KRÓLESTWO STORMWIND";

    const loaded = parseStoredCharacter(legacy);

    expect(loaded?.originId).toBe(ORIGIN_ID.ludzie__krolestwo_stormwind);
  });

  it("keeps a v1 hand-edited Kondycja maximum as a modifier, once", () => {
    const legacy = v1Record() as unknown as ReturnType<
      typeof createDefaultCharacter
    >;
    legacy.characteristics.STA.base = 20;
    legacy.skills.atletyka = { rank: 5 };
    legacy.resources.maxStaminaBonus = 2;

    const migrated = parseStoredCharacter(legacy);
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
