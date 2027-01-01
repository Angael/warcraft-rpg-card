/** Starred abilities in the save: kept on granted ones too, and nothing is left after the star is taken off. */
import { setAbilityFavorite } from "@/domain/character/mutations";
import { createDefaultCharacter } from "@/types/character";
import { expect, it } from "vitest";
import { parseStoredCharacterAsync } from "./persist";
import {
  SAVE_V15_VERSION,
  SAVE_V16_VERSION,
  characterFromSave,
  refreshDerivedFields,
  toSave,
} from "./saveV2";

const human = () =>
  refreshDerivedFields({
    ...createDefaultCharacter(),
    raceId: "race:ludzie",
  });

it("keeps the star of a granted ability through save and load", () => {
  const character = human();
  const index = character.abilities.abilities.findIndex(
    (ability) => ability.abilityId && !ability.bought,
  );
  const abilityId = character.abilities.abilities[index]?.abilityId;
  expect(abilityId).toBeTruthy();

  const starred = setAbilityFavorite(character, index, abilityId, true);
  const save = toSave(starred);
  expect(save.abilities).toEqual([
    { abilityId, bought: false, favorite: true },
  ]);
  const loaded = characterFromSave(structuredClone(save));
  expect(toSave(loaded)).toEqual(save);

  const at = loaded.abilities.abilities.findIndex(
    (ability) => ability.abilityId === abilityId,
  );
  expect(
    toSave(setAbilityFavorite(loaded, at, abilityId, false)).abilities,
  ).toEqual([]);
});

it("loads a v15 save", async () => {
  const save = toSave(human());
  const character = await parseStoredCharacterAsync({
    character: { ...save, schemaVersion: SAVE_V15_VERSION },
  });
  expect(character && toSave(character)).toEqual(save);
});

it("a v16 save keeps its stars", async () => {
  const character = human();
  const save = toSave(
    setAbilityFavorite(
      character,
      0,
      character.abilities.abilities[0]?.abilityId,
      true,
    ),
  );
  const loaded = await parseStoredCharacterAsync({
    character: { ...save, schemaVersion: SAVE_V16_VERSION },
  });
  expect(save.abilities[0]?.favorite).toBe(true);
  expect(loaded && toSave(loaded)).toEqual(save);
});
