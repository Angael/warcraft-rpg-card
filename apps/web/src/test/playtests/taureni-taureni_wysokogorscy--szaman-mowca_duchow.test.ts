/**
 * Why: keeps the playtest of the same name true: Granit's build, its numbers from the source text and the findings fixed after it.
 * When one fails, check it in the app and correct the playtest file with the test.
 */
import { MANUAL_ENTRIES } from "@/components/abilities/manualEntries";
import { chargesAfterTime } from "@/domain/abilities/charges/charges";
import { applyUse, undoUse } from "@/domain/abilities/use/applyUse";
import { type Moment, statusOf } from "@/domain/abilities/use/useStatus";
import { usesOf } from "@/domain/abilities/use/uses";
import { standingBonus } from "@/domain/companions/standing";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import type { Character } from "@/types/character";
import { describe, expect, it } from "vitest";
import {
  type PlayedBuild,
  cardOf,
  offerOf,
  played,
  sheetOf,
  using,
} from "../playtest";

const PATH = "pathOption:szaman:mowca_duchow";
const TALENT = "talent:szaman";
const BOLT = "ability:powietrze:pocisk_blyskawic";
const FIRE = "ability:ogien:totem_ognistego_jezyka";
const EARTH = "ability:ziemia:totem_ziemiochwytny";
const LIFE = "ability:woda:totem_zyciodajny";
const MANA = "ability:woda:totem_przeplywu_many";

const granit: PlayedBuild = {
  race: "origin:taureni:taureni_wysokogorscy",
  path: "classPath:szaman:mowca_duchow",
  creation: {},
  kit: { bron: "maczuga_dwureczna" },
  levels: {
    4: {
      buy: [
        "ability:odnowienie:uzdrawiajacy_dotyk",
        "ability:odnowienie:orzezwienie",
      ],
    },
    5: { talent: `${TALENT}:5:wstrzas_burzy` },
    8: { options: [`${PATH}:8:rytualista`, `${PATH}:8:totemista`] },
    10: {
      talent: `${TALENT}:10:mistrzostwo_zywiolow_woda`,
      buy: [FIRE, EARTH, LIFE],
    },
    15: { talent: `${TALENT}:15:wzmocnienie_totemow` },
    18: {
      options: [`${PATH}:18:komunia_z_zywiolami`, `${PATH}:18:duch_zycia`],
    },
    20: { talent: `${TALENT}:20:ochrona_ziemi` },
    25: { talent: `${TALENT}:25:wybraniec_wladcy_zywiolow` },
  },
};
const at = played(granit);

const WIR = "Wir Duchów";
const RITUALS = "Pula Rytualna";
const chargeOf = ({ resources }: Character, charge: string) =>
  resources.custom.find(({ name }) => name === charge)?.current ?? 0;

describe("numbers", () => {
  it.each([
    [
      1,
      {
        // The recommended characteristics, the class, the race and +2 STA, +2 SPT of the path.
        ...{ WS: 24, BS: 14, STR: 22, AGY: 18, STA: 26 },
        ...{ INT: 24, SPT: 28, PER: 16, CHA: 16 },
        ...{ health: 18, energy: 10, stamina: 7 },
        ...{ movement: 2, charge: 4, run: 7 },
        ...{ pu: 5, basicPu: 4 },
        charges: { [WIR]: 10 },
      },
    ],
    [4, { AGY: 20, SPT: 30 }],
    [8, { charges: { [WIR]: 10, [RITUALS]: 15 } }],
    [12, { SPT: 33, energy: 18 }],
    [15, { STA: 32, health: 42, charges: { [WIR]: 10, [RITUALS]: 15 } }],
    // Komunia z Żywiołami (s. 145).
    [18, { charges: { [WIR]: 15, [RITUALS]: 15 } }],
    [20, { STA: 34, health: 52, resistance: 0 }],
    // 12 + 7 + 45, 4 + 33/5 + 25 × 33/50; Neptulon gives 3 resistance (s. 353).
    [25, { STA: 36, health: 64, energy: 27, stamina: 9, resistance: 3 }],
  ])("level %i", (level, expected) => {
    expect(sheetOf(at(level))).toMatchObject(expected);
  });
});

describe("books", () => {
  it("opens Krąg III of Woda with the Mistrzostwo and not before (s. 248)", () => {
    expect(offerOf(at(8), MANA)?.state.kind).toBe("locked");
    expect(offerOf(at(10), MANA)?.state.kind).toBe("open");
    expect(offerOf(at(25), "ability:odnowienie:spokoj")?.state.kind).not.toBe(
      "open",
    );
  });

  it("pays for the first 2 PU of Odnowienie with the gift of Pierwotny Szaman", () => {
    // Both cost 1 PU, and neither the general PU nor the pool of Moc Duchów pays for them.
    const pools = deriveCharacter(at(4)).abilityPointPools;
    expect(pools.map(({ amount }) => amount).sort()).toEqual([10, 2]);
    expect(sheetOf(at(4)).pu).toBe(
      sheetOf(played({ ...granit, levels: { ...granit.levels, 4: {} } })(4)).pu,
    );
  });
});

describe("cards", () => {
  it("shows the signature spell", () => {
    // UM is (INT + SPT) / 2 + 10: 36 at first, 38 with 33 SPT; the spell adds 15.
    expect(cardOf(at(1), BOLT)).toMatchObject({ range: "10", chance: "51" });
    expect(cardOf(at(25), BOLT)?.chance).toBe("53");
    expect(cardOf(at(1), BOLT)?.cost).toContain("1 Energii");
  });

  it("makes the totems cheaper by 1 with Totemista and says what else it gives", () => {
    const costs = (id: string) => cardOf(at(25), id)?.cost;
    expect([FIRE, EARTH, LIFE].map(costs)).toEqual([
      "3 Energii",
      "2 Energii",
      "2 Energii",
    ]);
    expect(cardOf(at(25), FIRE)?.notes.join()).toContain(
      "zwiększa punkty Życia twoich Totemów o 5, a ich Pancerz o 1",
    );
  });
});

describe("fight", () => {
  const turn = (number: number): Moment => ({
    fight: 1,
    turn: number,
    clock: 0,
    day: 1,
  });
  const pressed = (character: Character, id: string, now: Moment) => {
    const [use] = usesOf(character, id);
    if (!use) throw new Error(`${id} has no "use" button`);
    return applyUse(character, use, "success", use.prices, now);
  };
  const leftOf = (character: Character, id: string, now: Moment) => {
    const [use] = usesOf(character, id);
    const status = use && statusOf(use, character.uses?.[id], now);
    return status?.kind === "on" ? status.left : undefined;
  };

  it.each([
    ["To ten totem", WIR, `${PATH}:12:to_ten_totem`],
    ["Duch Życia", WIR, `${PATH}:18:duch_zycia`],
    ["Zasoby Rytualne", RITUALS, "ability:harmonia_zywiolow:zasoby_rytualne"],
  ])("%s gives 1 to %s", (_, charge, id) => {
    const before = chargeOf(at(25), charge);
    expect(chargeOf(using(at(25), id), charge)).toBe(before + 1);
  });

  it("Rytualista adds 1 to the ritual pool at dawn, and the night does not empty it", () => {
    const filled = using(at(25), "ability:harmonia_zywiolow:zasoby_rytualne");
    const dawn = chargesAfterTime(filled, { minutes: 480, newDay: true });
    expect(chargeOf(dawn, RITUALS)).toBe(2);
  });

  it("Wzmocnienie totemów adds 2 turns to the totems that stand, and undo takes them back", () => {
    const standing = pressed(
      pressed(at(25), FIRE, turn(1)).character,
      LIFE,
      turn(1),
    ).character;
    const TOTEMS = `${TALENT}:15:wzmocnienie_totemow`;
    const before = leftOf(standing, FIRE, turn(2)) ?? 0;
    const { character, undo } = pressed(standing, TOTEMS, turn(2));
    expect(leftOf(character, FIRE, turn(2))).toBe(before + 2);
    expect(leftOf(character, LIFE, turn(2))).toBe(before + 2);
    expect(leftOf(undoUse(character, undo), FIRE, turn(2))).toBe(before);
    // A totem that is gone does not come back.
    const late = pressed(standing, TOTEMS, turn(9)).character;
    expect(leftOf(late, FIRE, turn(9))).toBeUndefined();
  });
});

describe("totems", () => {
  it("stand with 5 more Życie and 1 more Pancerz of Totemista (s. 145)", () => {
    const changesOf = (level: number, id: string) =>
      standingBonus(at(level), id)?.changes;
    expect(usesOf(at(25), FIRE)[0]?.calls).toMatchObject([
      { creatures: [{ id: FIRE }], usual: 1, fixed: true },
    ]);
    expect(changesOf(25, FIRE)).toEqual({ health: "+5", armor: "+1" });
    expect(changesOf(25, EARTH)).toEqual({ health: "+5", armor: "+1" });
    expect(changesOf(4, FIRE)).toBeUndefined();
  });
});

describe("gear", () => {
  it("keeps the light breastplate of the kit in the backpack (s. 145)", () => {
    const plate = at(1).gear.find(({ name }) => name === "Napierśnik");
    expect(plate?.stowed).toBe(true);
    expect(sheetOf(at(1)).armor).toBe(0);
  });
});

describe("Dar Cenariusa", () => {
  it("adds 5 more to the chance of Szarża (s. 29)", () => {
    expect(deriveCharacter(at(1)).derivedStats.chargeHit.bonus.total).toBe(5);
  });
});

describe("dawn", () => {
  it("the card says how many dice the player rolls, 3d4 after Komunia", () => {
    expect(MANUAL_ENTRIES[`${PATH}:1:duchowy_wir`]?.hint).toContain("2d4");
    expect(MANUAL_ENTRIES[`${PATH}:18:komunia_z_zywiolami`]?.hint).toContain(
      "3d4",
    );
  });
});
