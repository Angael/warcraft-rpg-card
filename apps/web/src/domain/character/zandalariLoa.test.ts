import { normalizeAndReconcileCharacter } from "@/domain/character/persistence";
import { createDefaultCharacter } from "@/types/character";
import { RACE_ID } from "@/types/enums";
import { choiceKey } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import {
  ZANDALARI_LOA_CHOICE_KEY,
  ZANDALARI_LOA_SOURCE_ID,
  setZandalariLoa,
} from "./zandalariLoa";

const zandalari = () =>
  normalizeAndReconcileCharacter({
    ...createDefaultCharacter(),
    raceId: RACE_ID.trolle_zandalari,
    isCreated: true,
  });

describe("Zandalari Loa", () => {
  it("uses the handbook choice key", () => {
    expect(ZANDALARI_LOA_CHOICE_KEY).toBe(
      choiceKey("ability:plemiona_trolli_trolle_zandalari:kraina_bogow", "loa"),
    );
  });

  it("grants Gonk's skill and undoes it when the pick changes", () => {
    let character = setZandalariLoa(zandalari(), "gonk");
    expect(character.raceCreationChoices.zandalariLoa).toBe("gonk");
    expect(character.skills["sztuka-przetrwania"]?.rank).toBe(1);

    character = setZandalariLoa(character, "torga");
    expect(character.skills["sztuka-przetrwania"]).toBeUndefined();
    expect(character.skills.koncentracja?.rank).toBe(1);
    expect(
      character.grantLedger.skillRankGrantsByKey.sztuka_przetrwania?.[
        ZANDALARI_LOA_SOURCE_ID
      ],
    ).toBeUndefined();
  });

  it("keeps a rank the character already had", () => {
    const base = zandalari();
    base.skills.koncentracja = { rank: 2 };
    let character = setZandalariLoa(base, "torga");
    expect(character.skills.koncentracja?.rank).toBe(2);
    character = setZandalariLoa(character, "jani");
    expect(character.skills.koncentracja?.rank).toBe(2);
  });

  it("gives Rezan's destiny point and takes it back", () => {
    const before = zandalari().resources.destinyPoints;
    let character = setZandalariLoa(zandalari(), "rezan");
    expect(character.resources.destinyPoints).toBe(before + 1);
    character = setZandalariLoa(character, "paku");
    expect(character.resources.destinyPoints).toBe(before);
  });

  it("ignores other races and loads old saves without a pick", () => {
    const human = { ...createDefaultCharacter(), raceId: RACE_ID.ludzie };
    expect(setZandalariLoa(human, "gonk")).toBe(human);
    const { raceCreationChoices: _, ...old } = zandalari();
    expect(
      normalizeAndReconcileCharacter(old as never).raceCreationChoices,
    ).toEqual({});
  });
});
