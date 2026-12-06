/**
 * Ability notes in the v2 save (#35): catalog abilities are never overridden,
 * the player's changes live in the note, and undoing the decision that
 * granted an ability takes it (and its note) off the sheet.
 */
import { setAbilityNote } from "@/domain/character/mutations";
import { rollbackPathDecisionRecord } from "@/lib/classPathDecisions";
import type { Character } from "@/types/character";
import { describe, expect, it } from "vitest";
import sali from "./__fixtures__/v1-exports/sali.json";
import { parseStoredCharacter } from "./persist";
import { characterFromSave, refreshDerivedFields, toSave } from "./saveV2";

const DRUIDYCZNY_SEN = "pathOption:druid:druid_kla:9:druidyczny_sen";
const FORMA_KOTA = "ability:dzikosc:forma_kota";

const loadSali = (): Character => {
  const character = parseStoredCharacter(structuredClone(sali));
  if (!character) throw new Error("Sali did not load");
  return character;
};

const indexOf = (character: Character, abilityId: string) =>
  character.abilities.abilities.findIndex(
    (ability) => ability.abilityId === abilityId,
  );

const noted = (character: Character, abilityId: string, note: string) =>
  refreshDerivedFields(
    setAbilityNote(character, indexOf(character, abilityId), abilityId, note),
  );

describe("ability notes (v2 save)", () => {
  it("keeps a note on a granted ability through save → load", () => {
    const character = noted(
      loadSali(),
      DRUIDYCZNY_SEN,
      "MG: działa też na bossów",
    );
    const save = toSave(character);
    expect(save.abilities).toContainEqual({
      abilityId: DRUIDYCZNY_SEN,
      bought: false,
      helperNote: "MG: działa też na bossów",
    });
    const reloaded = characterFromSave(structuredClone(save));
    expect(
      reloaded.abilities.abilities[indexOf(reloaded, DRUIDYCZNY_SEN)]
        ?.helperNote,
    ).toBe("MG: działa też na bossów");
  });

  it("undoing the path decision removes the granted ability, note and all", () => {
    const character = noted(
      loadSali(),
      DRUIDYCZNY_SEN,
      "MG: działa też na bossów",
    );
    const record = character.pathDecisionHistory.find(
      (entry) => entry.decisionId === "druid_druid_kla::9",
    );
    if (!record) throw new Error("Sali has no level 9 path decision");

    const rolledBack = rollbackPathDecisionRecord(character, record);
    expect(indexOf(rolledBack, DRUIDYCZNY_SEN)).toBe(-1);
    expect(
      toSave(rolledBack).abilities.map((ability) => ability.abilityId),
    ).not.toContain(DRUIDYCZNY_SEN);
    // A bought ability with a note stays.
    expect(indexOf(rolledBack, FORMA_KOTA)).toBeGreaterThanOrEqual(0);
  });

  it("never saves an override on a catalog ability", () => {
    const character = loadSali();
    const index = indexOf(character, FORMA_KOTA);
    const edited = structuredClone(character);
    Object.assign(edited.abilities.abilities[index] ?? {}, {
      name: "Forma Kobry",
      description: "tekst gracza",
      puCost: 7,
      isPassive: true,
    });
    const saved = toSave(edited).abilities.find(
      (ability) => ability.abilityId === FORMA_KOTA,
    );
    // Her v1 Forma Kobry text is shown by the rules now (dropped on
    // migration); the overrides set here are never saved either.
    expect(saved).toEqual({ abilityId: FORMA_KOTA, bought: true });
  });
});
