import { deriveCharacter } from "@/domain/engine/characterDerived";
import {
  parseStoredCharacter,
  toPersistedCharacter,
} from "@/domain/save/persist";
import { createDefaultCharacter } from "@/types/character";
import { choiceKey } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { getZandalariLoa, setZandalariLoa } from "./zandalariLoa";
import { ZANDALARI_LOA_CHOICE_KEY } from "./zandalariLoaIds";

const zandalari = () => ({
  ...createDefaultCharacter(),
  raceId: "race:trolle_zandalari",
  isCreated: true,
});

describe("Zandalari Loa", () => {
  it("uses the handbook choice key", () => {
    expect(ZANDALARI_LOA_CHOICE_KEY).toBe(
      choiceKey("ability:plemiona_trolli_trolle_zandalari:kraina_bogow", "loa"),
    );
  });

  it("replaces Gonk's derived skill with Torga's when the pick changes", () => {
    const gonk = setZandalariLoa(zandalari(), "gonk");
    expect(gonk.grantChoices[ZANDALARI_LOA_CHOICE_KEY]).toBe("gonk");
    expect(deriveCharacter(gonk).skills["skill:sztuka_przetrwania"].rank).toBe(
      1,
    );

    const torga = setZandalariLoa(gonk, "torga");
    expect(deriveCharacter(torga).skills["skill:sztuka_przetrwania"].rank).toBe(
      0,
    );
    expect(deriveCharacter(torga).skills["skill:koncentracja"].rank).toBe(1);

    const restored = parseStoredCharacter(toPersistedCharacter(torga));
    expect(restored && getZandalariLoa(restored)).toBe("torga");
  });

  it("keeps bought ranks after the blessing is removed", () => {
    const base = zandalari();
    base.skills["skill:koncentracja"] = { rank: 2, boughtLevels: [1, 2] };
    const torga = setZandalariLoa(base, "torga");
    expect(deriveCharacter(torga).skills["skill:koncentracja"].rank).toBe(2);
    const jani = setZandalariLoa(torga, "jani");
    expect(deriveCharacter(jani).skills["skill:koncentracja"].rank).toBe(2);
  });

  it("derives Rezan's destiny maximum from the pick", () => {
    const base = zandalari();
    const before = deriveCharacter(base).resources.destinyPoints.max;
    const rezan = setZandalariLoa(base, "rezan");
    expect(rezan.resources).toBe(base.resources);
    expect(deriveCharacter(rezan).resources.destinyPoints.max).toBe(before + 1);
    const paku = setZandalariLoa(rezan, "paku");
    expect(deriveCharacter(paku).resources.destinyPoints.max).toBe(before);
  });

  it("can clear a Loa stored in older race choices", () => {
    const legacy = {
      ...zandalari(),
      raceCreationChoices: { zandalariLoa: "gonk" as const },
    };
    expect(getZandalariLoa(legacy)).toBe("gonk");
    expect(
      deriveCharacter(legacy).skills["skill:sztuka_przetrwania"].rank,
    ).toBe(1);
    const cleared = setZandalariLoa(legacy, null);
    expect(getZandalariLoa(cleared)).toBeNull();
    expect(
      deriveCharacter(cleared).skills["skill:sztuka_przetrwania"].rank,
    ).toBe(0);
  });

  it("ignores other races", () => {
    const human = { ...createDefaultCharacter(), raceId: "race:ludzie" };
    expect(setZandalariLoa(human, "gonk")).toBe(human);
  });
});
