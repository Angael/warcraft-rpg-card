import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { parseStoredCharacter, toPersistedCharacter } from "./persistence";

describe("character persistence boundary", () => {
  it("loads a persisted envelope", () => {
    const character = createDefaultCharacter();
    character.name = "Thrall";
    character.scratchNotes = "Burza, ognisko, wilki";

    const loaded = parseStoredCharacter(toPersistedCharacter(character));

    expect(loaded?.name).toBe("Thrall");
    expect(loaded?.scratchNotes).toBe("Burza, ognisko, wilki");
  });

  it("loads a raw character object without an envelope", () => {
    const raw = createDefaultCharacter();
    raw.name = "Jaina";

    const loaded = parseStoredCharacter(raw);

    expect(loaded?.name).toBe("Jaina");
  });

  it("migrates legacy string notes and missing isCreated", () => {
    const legacy = createDefaultCharacter() as unknown as Record<
      string,
      unknown
    >;
    legacy.isCreated = undefined;
    legacy.notes = "stara notatka";

    const loaded = parseStoredCharacter(legacy);

    expect(loaded?.isCreated).toBe(true);
    expect(loaded?.notes).toHaveLength(1);
    expect(loaded?.notes[0]?.content).toBe("stara notatka");
    expect(loaded?.scratchNotes).toBe("");
  });
});
