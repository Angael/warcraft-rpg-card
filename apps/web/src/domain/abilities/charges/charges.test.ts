/** Charges by themselves: where they come from, how they grow and when they go; and the things a use makes and takes. */
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import { createGear } from "@/domain/character/gear";
import { maxAlchemyPreparation } from "@/domain/character/mutations/alchemy";
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import type { Character } from "@/types/character";
import { CHARGE_IDS, type ChargeId } from "@wrpg/handbook";
import { beforeAll, describe, expect, it } from "vitest";
import { applyUse, fullPrice, isShortOf, undoUse } from "../use/applyUse";
import { type Moment, statusOf } from "../use/useStatus";
import { type OwnUse, basicAttack, usesOf } from "../use/uses";
import {
  type TurnTally,
  afterEvent,
  afterSpending,
  askedAfterUse,
  chargeNow,
  chargesAfterTime,
  chargesAt,
  cleanTally,
  isAttackCounted,
  withCharges,
} from "./charges";

let mage: Character;
beforeAll(async () => {
  const one = await parseStoredCharacterAsync(sali);
  if (!one?.resources.energy) throw new Error("fixture");
  mage = {
    ...one,
    resources: {
      ...one.resources,
      energy: { current: 20, max: 20 },
      preparationPoints: 1,
    },
  };
});

const owning = (...ids: string[]): Character => {
  const [first] = mage.abilities.abilities;
  return withCharges({
    ...mage,
    abilities: {
      ...mage.abilities,
      abilities: [
        ...mage.abilities.abilities,
        ...ids.map((abilityId) => ({ ...first, abilityId, bought: true })),
      ] as Character["abilities"]["abilities"],
    },
  });
};
const with_ = (character: Character, id: ChargeId, current: number) => ({
  ...character,
  resources: {
    ...character.resources,
    custom: character.resources.custom.map((it) =>
      it.id === id ? { ...it, current } : it,
    ),
  },
});
type At = NonNullable<TurnTally["at"]>;
const turn = (number: number, more: Partial<At> = {}): At => ({
  fight: 1,
  turn: number,
  clock: 0,
  day: 0,
  ...more,
});
const PEACE: At = { clock: 0, day: 0 };
const NOW: Moment = { fight: 1, turn: 1, clock: 0, day: 0 };
const press = (
  character: Character,
  use: OwnUse | undefined,
  said?: Parameters<typeof applyUse>[5],
  result: "success" | "failure" = "success",
) => {
  if (!use) throw new Error("no use");
  return applyUse(character, use, result, fullPrice(use, 1), NOW, said);
};

const SOPLE = "ability:ksiega_mrozu:lodowe_sople";
const JUCHA = "ability:furia:pragnienie_juchy";
const POISON = "ability:zabojstwo:trucizny_na_bronie";
const TRAP = "ability:przetrwanie:ognista_pulapka";

describe("whose they are", () => {
  it("come with the ability and go with it", () => {
    const owner = owning(JUCHA);
    expect(chargeNow(owner, "jucha")).toBe(0);
    const { abilities } = mage;
    expect(chargeNow(withCharges({ ...owner, abilities }), "jucha")).toBe(
      undefined,
    );
  });

  it("take over what the player kept by hand under the name, in its place", () => {
    const { custom } = mage.resources;
    const byHand = { id: "7", name: "Sople", current: 3, max: 5 };
    const kept = withCharges({
      ...owning(SOPLE),
      resources: { ...mage.resources, custom: [byHand, ...custom] },
    }).resources.custom;
    expect(kept[0]).toMatchObject({
      id: "lodowe-sople",
      name: "Lodowe Sople",
      current: 3,
    });
    expect(kept.filter(({ id }) => id === "lodowe-sople")).toHaveLength(1);
  });

  it("the Napięcie of a Sethrak is there without doing anything", () => {
    expect(chargeNow(mage, "napiecie")).toBeDefined();
  });
});

describe("turns", () => {
  it("3 Energii in a turn give one at its end, 2 do not", () => {
    const start = chargesAt(with_(mage, "napiecie", 0), turn(1));
    const spent = (points: number) =>
      chargeNow(chargesAt(afterSpending(start, points), turn(2)), "napiecie");
    expect(spent(2)).toBe(0);
    expect(spent(3)).toBe(1);
  });

  it("counts a turn once, though its end is seen twice", () => {
    const start = afterSpending(chargesAt(mage, turn(1)), 4);
    const over = chargesAt(start, turn(1, { isOver: true }));
    const later = chargesAt(over, turn(2));
    const before = chargeNow(start, "napiecie") ?? 0;
    expect(chargeNow(over, "napiecie")).toBe(before + 1);
    expect(chargeNow(later, "napiecie")).toBe(before + 1);
  });

  it("what is spent in somebody else's turn does not count", () => {
    const over = chargesAt(mage, turn(1, { isOver: true }));
    expect(afterSpending(over, 5).tally?.spent).toBeUndefined();
  });

  it("the end of the fight takes them", () => {
    const start = chargesAt(mage, turn(1));
    const full = with_(start, "napiecie", 4);
    expect(chargeNow(chargesAt(full, PEACE), "napiecie")).toBe(0);
  });

  it("the start of a fight takes what was added between fights", () => {
    const peace = with_(chargesAt(mage, PEACE), "napiecie", 3);
    expect(chargeNow(chargesAt(peace, turn(1)), "napiecie")).toBe(0);
    const unseen = with_(mage, "napiecie", 3);
    expect(chargeNow(chargesAt(unseen, turn(1)), "napiecie")).toBe(0);
  });

  it("the start of a fight leaves charges that last longer", () => {
    const peace = with_(chargesAt(owning(SOPLE), PEACE), "lodowe-sople", 3);
    expect(chargeNow(chargesAt(peace, turn(1)), "lodowe-sople")).toBe(3);
  });

  it("nothing changes when the moment has not", () => {
    const start = chargesAt(mage, turn(1));
    expect(chargesAt(start, turn(1))).toBe(start);
  });

  it("a minute without a fight takes Lodowe Sople", () => {
    const some = with_(owning(SOPLE), "lodowe-sople", 3);
    expect(
      chargeNow(chargesAfterTime(some, { minutes: 1 }), "lodowe-sople"),
    ).toBe(0);
  });
});

describe("damage", () => {
  it("is asked for only by one who has a charge from it", () => {
    const hit = "ability:orez:heroiczny_cios";
    expect(askedAfterUse(mage, hit)).toBeUndefined();
    expect(askedAfterUse(owning(JUCHA), hit)).toBe("damage");
    expect(isAttackCounted(mage)).toBe(false);
    expect(isAttackCounted(owning(JUCHA))).toBe(true);
  });

  it("above zero gives the charge, and undo takes it back", () => {
    const owner = chargesAt(owning(JUCHA), turn(1));
    const attack = basicAttack("melee", "Atak podstawowy");
    expect(
      chargeNow(press(owner, attack, { damage: 0 }).character, "jucha"),
    ).toBe(0);
    const { character, undo } = press(owner, attack, { damage: 6 });
    expect(chargeNow(character, "jucha")).toBe(1);
    expect(chargeNow(undoUse(character, undo), "jucha")).toBe(0);
  });
});

describe("limits", () => {
  it("never go past the maximum", () => {
    const full = with_(owning(SOPLE), "lodowe-sople", 5);
    const after = afterEvent(full, {
      kind: "use",
      abilityId: "ability:ksiega_mrozu:lodowy_pocisk",
      isSuccess: true,
      spent: 0,
      takes: [],
    });
    expect(chargeNow(after, "lodowe-sople")).toBe(5);
  });

  it("every rule has a maximum of at least 1 for anybody", () => {
    for (const id of CHARGE_IDS) {
      const all = withCharges({
        ...mage,
        resources: {
          ...mage.resources,
          custom: [],
        },
      });
      expect(all.resources.custom.every(({ max }) => max >= 1)).toBe(true);
      expect(id).toMatch(/^[a-z-]+$/);
    }
  });

  it("a broken tally of a save is cleaned", () => {
    expect(cleanTally("x")).toBeUndefined();
    expect(cleanTally({ spent: "3", at: { turn: 2 } })).toEqual({
      at: { turn: 2, clock: 0, day: 0 },
    });
  });
});

describe("things of the backpack", () => {
  const uses = (character: Character, id: string) => usesOf(character, id);

  it("a poison is made into the backpack, put on the weapon and wears off with 6 hits", () => {
    const start = owning(POISON);
    const [make] = uses(start, POISON);
    expect(make?.makes).toEqual({ thing: "trucizna", count: 1 });
    const made = press(start, make, {
      made: { thing: "trucizna", name: "Trucizna Martwicza", count: 1 },
    });
    expect(made.character.resources.preparationPoints).toBe(0);
    const poison = made.character.gear.at(-1);
    expect(poison).toMatchObject({
      name: "Trucizna Martwicza",
      type: "potion",
      count: 1,
      weight: 0.1,
    });
    expect(poison?.notes).toContain("prawdziwych");
    expect(undoUse(made.character, made.undo).gear).toEqual(start.gear);

    const [, apply] = uses(made.character, POISON);
    if (!apply) throw new Error("no action");
    const on = press(made.character, apply);
    expect(on.character.gear).toEqual(start.gear);
    let now = on.character;
    const attack = basicAttack("melee", "Atak podstawowy");
    now = press(now, attack, {}, "failure").character;
    expect(now.uses?.[apply.key]?.on?.hits).toBe(6);
    for (let hit = 0; hit < 5; hit += 1) now = press(now, attack).character;
    expect(now.uses?.[apply.key]?.on?.hits).toBe(1);
    const last = press(now, attack);
    expect(last.character.uses?.[apply.key]).toBeUndefined();
    expect(undoUse(last.character, last.undo).uses).toEqual(now.uses);
    expect(statusOf(apply, last.character.uses?.[apply.key], NOW).kind).toBe(
      "ready",
    );
    expect(undoUse(on.character, on.undo).gear).toEqual(made.character.gear);
  });

  const poisoner = (level: number, ...pathOptionIds: string[]): Character => {
    const owner = owning(POISON);
    return {
      ...owner,
      classId: "class:lotr",
      pathId: "classPath:lotr:truciciel",
      talentIds: [],
      pathOptionIds: pathOptionIds as Character["pathOptionIds"],
      experience: { ...owner.experience, level },
      alchemy: { ...owner.alchemy, alchemyPreparationPoints: 0 },
    };
  };
  const LASTING = "pathOption:lotr:truciciel:9:wytrzymale_trucizny";

  it("a Truciciel's poison lasts an hour, and 10 hits with Wytrzymałe Trucizny", () => {
    for (const id of [POISON, "talent:lotr:15:szybka_trutka"]) {
      const stays = (character: Character) =>
        usesOf(character, id).at(-1)?.stays;
      expect(stays(owning(POISON))).toMatchObject({ minutes: 1, hits: 6 });
      expect(stays(poisoner(1))).toMatchObject({ minutes: 60, hits: 6 });
      expect(stays(poisoner(9, LASTING))).toMatchObject({
        minutes: 60,
        hits: 10,
      });
    }
  });

  it("a poisoned bolt is lost also when it misses", () => {
    const start = poisoner(4);
    const rich = {
      ...start,
      gear: [createGear({ name: "Trucizna Martwicza", count: 1 })],
    };
    const [, apply] = usesOf(rich, POISON);
    if (!apply) throw new Error("no action");
    const on = press(rich, apply).character;
    const shot = press(on, basicAttack("shot", "Kusza"), {}, "failure");
    expect(shot.character.uses?.[apply.key]?.on).toMatchObject({
      minutes: 60,
      hits: 5,
    });
  });

  it("poisons and Herbalizm take the alchemist's points first, then the ordinary ones", () => {
    const start = chargesAfterTime(poisoner(4), {
      minutes: 480,
      newDay: true,
    });
    const full = start.alchemy.alchemyPreparationPoints;
    expect(full).toBe(maxAlchemyPreparation(start));
    expect(full).toBeGreaterThan(0);
    for (const id of [
      POISON,
      "ability:ksiega_tajemnic_alchemicznych:herbalizm",
    ]) {
      const [use] = usesOf(start, id);
      const paid = press(start, use);
      expect(paid.character.alchemy.alchemyPreparationPoints).toBe(full - 1);
      expect(paid.character.resources.preparationPoints).toBe(1);
      expect(
        undoUse(paid.character, paid.undo).alchemy.alchemyPreparationPoints,
      ).toBe(full);
      const empty = poisoner(4);
      const [last] = usesOf(empty, id);
      expect(press(empty, last).character.resources.preparationPoints).toBe(0);
    }
  });

  it("a night in a campaign gives the alchemist's points back, an hour does not", () => {
    const at = { clock: 600, day: 1 };
    const now = { ...poisoner(4), tally: { at } };
    const points = (moment: Moment) =>
      chargesAt(now, moment).alchemy.alchemyPreparationPoints;
    expect(points({ clock: 660, day: 1 })).toBe(0);
    expect(points({ clock: 1080, day: 2 })).toBe(maxAlchemyPreparation(now));
  });

  it("without a poison there is nothing to put on the weapon", () => {
    const start = owning(POISON);
    const [, apply] = uses(start, POISON);
    expect(isShortOf(start, fullPrice(apply!, 1))).toBe(true);
  });

  it("Żółty Proch is taken when it is there, and only named when it is not", () => {
    const start = owning(TRAP);
    const [, bare] = uses(start, TRAP);
    expect(bare?.prices).toEqual([{ resource: "zolty-proch", amount: 2 }]);
    const rich = {
      ...start,
      gear: [...start.gear, createGear({ name: "Żółty proch", count: 5 })],
    };
    const [, make] = uses(rich, TRAP);
    const made = press(rich, make, {
      made: { thing: "ognista-pulapka", name: "Ognista pułapka", count: 1 },
    });
    expect(
      made.character.gear.slice(-2).map(({ name, count }) => [name, count]),
    ).toEqual([
      ["Żółty proch", 3],
      ["Ognista pułapka", 1],
    ]);
    expect(undoUse(made.character, made.undo).gear).toEqual(rich.gear);
  });

  it("the picked item goes first, the same kind of thing after it", () => {
    const start = owning(POISON);
    const a = createGear({ name: "Trucizna Martwicza", count: 2 });
    const b = createGear({ name: "Trucizna Dezorientacji", count: 1 });
    const rich = { ...start, gear: [a, b] };
    const [, apply] = uses(rich, POISON);
    expect(press(rich, apply, { itemId: b.id }).character.gear).toEqual([a]);
  });
});

it("a day's points used after the night do not come back when the sheet is opened again", () => {
  const owner = owning(
    "pathOption:mag:dziedzic_tytanow:1:forma_wykuta_przez_tytanow",
  );
  const at = { clock: 480, day: 1 };
  const use = basicAttack("melee", "Atak podstawowy");
  expect(applyUse(owner, use, "success", [], at).character.tally?.at).toEqual(
    at,
  );
});
