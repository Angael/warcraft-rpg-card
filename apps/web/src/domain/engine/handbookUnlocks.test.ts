import { inputsFromV1Character } from "@/domain/save/v1/engineInputs";
import { parseV1Character } from "@/domain/save/v1/persistence";
/**
 * Unlocks and ability modifications rebuilt from choices (#35 unlocks area): Sali's Wężowe Formy
 * rename and Symbiosis on Orzeźwienie, book access from a path pick, removal of a choice taking
 * its modification away, and a v1-owned ability nobody grants kept as a labelled legacy source.
 */
import { describe, expect, it } from "vitest";
import sali from "../character/__fixtures__/v1-saves/sali.json";
import { LEGACY_ABILITY_SOURCE, derive } from "./derive";
import type { EngineInputs } from "./inputs";

const saliInputs = (): EngineInputs => {
  const character = parseV1Character(sali);
  if (!character) throw new Error("fixture failed to load");
  return inputsFromV1Character(character).inputs;
};

const ORZEZWIENIE = "ability:odnowienie:orzezwienie";
const FORMA_KOTA = "ability:dzikosc:forma_kota";

describe("unlocks and ability modifications (#35)", () => {
  it("turns Forma Kota into Forma Kobry through Wężowe Formy: new name and text", () => {
    const ability = derive(saliInputs()).abilities[FORMA_KOTA];
    expect(ability?.name).toBe("Forma Kobry");
    expect(ability?.text).toContain("Jad Węża");
    expect(ability?.modifications).toEqual([
      expect.objectContaining({
        sourceId: "pathLevel:druid:druid_kla:1",
        ruleId: "pathOption:druid:druid_kla:1:wezowe_formy",
        rename: "Forma Kobry",
      }),
    ]);
  });

  it("applies Symbiosis to Orzeźwienie: cooldown 5 turns, no Energy cost, a note", () => {
    const ability = derive(saliInputs()).abilities[ORZEZWIENIE];
    expect(ability?.mechanics?.cooldown).toEqual({ every: 5, unit: "turn" });
    expect(ability?.mechanics?.cost ?? []).not.toContainEqual(
      expect.objectContaining({ resource: "energy" }),
    );
    expect(ability?.modifications).toEqual([
      expect.objectContaining({
        sourceId: "talentTier:druid:5",
        note: expect.stringContaining("sojusznikowi"),
        unapplied: [],
      }),
    ]);
  });

  it("removing the talent removes its modification", () => {
    const inputs = saliInputs();
    inputs.talentIds = inputs.talentIds.filter(
      (talentId) => !talentId.startsWith("talent:druid:5:"),
    );
    const ability = derive(inputs).abilities[ORZEZWIENIE];
    expect(ability?.modifications).toEqual([]);
    expect(ability?.mechanics?.cooldown).not.toEqual({
      every: 5,
      unit: "turn",
    });
  });

  it("unlocks a book from a path pick, and only while it is picked", () => {
    const inputs = saliInputs();
    const derived = derive(inputs);
    expect(derived.unlockedSchools["abilitySchool:powietrze"]).toEqual([
      "pathLevel:druid:druid_kla:1",
    ]);
    expect(derived.schoolMaxCircle["abilitySchool:powietrze"]).toBe(2);
    // Druid Kła level 1 has no choice (it gives all its options): below it, no book.
    inputs.level = 0;
    expect(
      derive(inputs).unlockedSchools["abilitySchool:powietrze"],
    ).toBeUndefined();
  });

  it("keeps a v1-owned ability nobody grants as a labelled legacy source", () => {
    const inputs = saliInputs();
    inputs.customAbilityIds = [
      ...(inputs.customAbilityIds ?? []),
      "ability:dzikosc:forma_niedzwiedzia",
    ];
    const ability =
      derive(inputs).abilities["ability:dzikosc:forma_niedzwiedzia"];
    expect(ability).toMatchObject({
      legacy: true,
      grantedBy: [LEGACY_ABILITY_SOURCE],
      bought: false,
    });
  });
});
