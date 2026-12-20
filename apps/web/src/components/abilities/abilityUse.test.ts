import type { CombatData } from "@wrpg/handbook/combat";
import { describe, expect, it } from "vitest";
import {
  type PoolValues,
  type UseSpec,
  abilityUseSpec,
  campaignCooldown,
  castTurns,
  checkUse,
  effectLeftText,
  effectState,
  planPayments,
  poolOf,
  useWays,
  usedSummary,
  usesText,
} from "./abilityUse";

const VALUES: PoolValues = {
  energy: 5,
  stamina: 3,
  health: 4,
  preparation: 1,
  other: 2,
  otherName: "Triumf",
};

describe("paying a cost", () => {
  it("maps each resource to its pool", () => {
    expect(poolOf("energy", "")).toBe("energy");
    expect(poolOf("rage", "")).toBe("energy");
    expect(poolOf("stamina", "")).toBe("stamina");
    expect(poolOf("health", "")).toBe("health");
    expect(poolOf("preparation", "")).toBe("preparation");
    expect(poolOf("triumph", "Triumf")).toBe("other");
    expect(poolOf("runicPower", "Moc Runiczna")).toBe("other");
    expect(poolOf("triumph", "Moc Runiczna")).toBeNull();
    expect(poolOf("scrap", "")).toBeNull();
  });

  it("clamps at 0 and says what is missing; health may go below", () => {
    const { payments, missing, uncounted } = planPayments(
      [
        { resource: "energy", amount: 3 },
        { resource: "energy", amount: 4 },
        { resource: "health", amount: 6 },
        { resource: "soulShard", amount: 1 },
      ],
      VALUES,
    );
    expect(payments).toEqual([
      { resource: "energy", pool: "energy", amount: 3 },
      { resource: "energy", pool: "energy", amount: 2 },
      { resource: "health", pool: "health", amount: 6 },
    ]);
    expect(missing).toEqual(["Brakuje 2 Energii", "Brakuje 2 Życia"]);
    expect(uncounted).toEqual(["soulShard"]);
  });

  it("sums up what was paid", () => {
    expect(
      usedSummary([{ resource: "energy", pool: "energy", amount: 3 }], 0.5),
    ).toBe("−3 Energii · 0,5 tury");
    expect(usedSummary([], 0)).toBe("");
  });
});

describe("time and cooldown in a fight", () => {
  it("counts cast time in turns; free and minutes take none", () => {
    expect(castTurns({ turns: 1 })).toBe(1);
    expect(castTurns({ free: true })).toBe(0);
    expect(castTurns({ minutes: 1 })).toBe(0);
    expect(castTurns(undefined)).toBe(0);
  });

  it("turns cooldowns into the action's value", () => {
    expect(campaignCooldown(undefined)).toBe(0);
    expect(campaignCooldown({ every: 4, unit: "turn" })).toBe(4);
    expect(campaignCooldown({ every: 2, unit: "minute" })).toBe(20);
    expect(campaignCooldown({ every: 1, unit: "hour" })).toBe("fight");
    expect(campaignCooldown({ every: 1, unit: "day" })).toBe("fight");
    expect(campaignCooldown({ every: 1, unit: "fight" })).toBe("fight");
  });
});

describe("reasons and notes", () => {
  const spec: UseSpec = {
    key: "ability:x",
    name: "Kula",
    cost: [{ resource: "energy", amount: 7 }],
    castTime: { turns: 1 },
    cooldown: { every: 3, unit: "turn" },
  };

  it("outside a fight only the cost matters", () => {
    const check = checkUse(spec, VALUES, null);
    expect(check.reasons).toEqual(["Brakuje 2 Energii"]);
    expect(check.time).toBe(0);
    expect(check.cooldown).toBe(0);
  });

  it("lists every reason in a fight", () => {
    const check = checkUse(spec, VALUES, {
      isMine: true,
      spent: 0.5,
      cooldown: { turns: 2 },
    });
    expect(check.reasons).toEqual([
      "Brakuje 2 Energii",
      "Odnowienie: jeszcze 2 tury",
      "Zostało 0,5 tury, potrzeba 1",
    ]);
    expect(check.time).toBe(1);
    expect(check.cooldown).toBe(3);
  });

  it("says when it is someone else's turn or the cooldown lasts the fight", () => {
    expect(
      checkUse({ ...spec, cost: [] }, VALUES, {
        isMine: false,
        spent: 0,
        cooldown: { turns: null },
      }).reasons,
    ).toEqual(["Odnowienie do końca walki", "To nie twoja tura"]);
    expect(
      checkUse({ ...spec, cost: [], castTime: { free: true } }, VALUES, {
        isMine: false,
        spent: 1,
      }).reasons,
    ).toEqual([]);
  });

  it("notes what the sheet does not count", () => {
    expect(
      checkUse(
        {
          key: "custom:x",
          name: "X",
          cost: null,
          castTime: { minutes: 1 },
        },
        VALUES,
        { isMine: true, spent: 0 },
      ).notes,
    ).toEqual([
      "Koszt nie liczony — odejmij ręcznie",
      "Czas rzucania 1 min: w walce nie liczony do czasu tury",
    ]);
    expect(
      checkUse(
        { ...spec, cost: [{ resource: "scrap", amount: 1 }] },
        VALUES,
        null,
      ).notes,
    ).toEqual(["Złomu nie liczone — odejmij ręcznie"]);
  });
});

describe("abilityUseSpec", () => {
  it("passives and quests are not used; custom abilities have an unknown cost", () => {
    expect(
      abilityUseSpec(
        { abilityId: "a", name: "A", isPassive: true, quest: undefined },
        undefined,
      ),
    ).toBeNull();
    expect(
      abilityUseSpec(
        { abilityId: undefined, name: "Mój cios", isPassive: false },
        undefined,
      ),
    ).toEqual({ key: "custom:Mój cios", name: "Mój cios", cost: null });
    expect(
      abilityUseSpec(
        { abilityId: "ability:x", name: "X", isPassive: false },
        {
          cost: [{ resource: "energy", amount: 2 }],
          castTime: { turns: 0.5 },
        },
      ),
    ).toEqual({
      key: "ability:x",
      name: "X",
      cost: [{ resource: "energy", amount: 2 }],
      castTime: { turns: 0.5 },
    });
  });
});

describe("ways of use", () => {
  const base: UseSpec = {
    key: "ability:x:cios",
    name: "Cios",
    cost: [{ resource: "energy", amount: 2 }],
    castTime: { turns: 0.5 },
  };
  const combat: CombatData = {
    counters: [{ id: "napiecie", name: "Napięcie", max: 3 }],
    ways: [
      { id: "lekki", label: "Lekko" },
      {
        id: "ciezki",
        label: "Mocno",
        mechanics: {
          cost: [{ resource: "energy", amount: 4 }],
          castTime: { turns: 1 },
        },
        counterCost: [{ counter: "napiecie", amount: 3 }],
      },
    ],
  };

  it("offers nothing with fewer than two ways", () => {
    expect(
      useWays(base, "ability:x:cios", { ways: [{ id: "a", label: "A" }] }),
    ).toEqual([]);
    expect(useWays(base, undefined, combat)).toEqual([]);
  });

  it("pays the chosen way's cost and cast time over the ability's", () => {
    const [light, heavy] = useWays(base, "ability:x:cios", combat);
    expect(light.spec.cost).toEqual(base.cost);
    expect(light.spec.wayId).toBe("lekki");
    const check = checkUse(
      heavy.spec,
      VALUES,
      { isMine: true, spent: 0 },
      {
        "ability:x:cios#napiecie": 3,
      },
    );
    expect(check.payments).toEqual([
      { resource: "energy", pool: "energy", amount: 4 },
    ]);
    expect(check.time).toBe(1);
    expect(check.counterPayments).toEqual([
      { key: "ability:x:cios#napiecie", name: "Napięcie", amount: 3 },
    ]);
    expect(check.reasons).toEqual([]);
    expect(usedSummary(check.payments, check.time, check.counterPayments)).toBe(
      "−4 Energii · −3 Napięcia · 1 tura",
    );
  });

  it("mutes a way when its counter is short", () => {
    const heavy = useWays(base, "ability:x:cios", combat)[1];
    const check = checkUse(heavy.spec, VALUES, null, {
      "ability:x:cios#napiecie": 1,
    });
    expect(check.reasons).toEqual(["Brakuje 2 ładunków Napięcia"]);
    expect(check.counterPayments).toEqual([
      { key: "ability:x:cios#napiecie", name: "Napięcie", amount: 1 },
    ]);
  });
});

describe("states", () => {
  const defs = (id: string): CombatData | undefined =>
    ({
      "a:stan1": { effect: { kind: "stance", bonuses: [] } },
      "a:stan2": {
        effect: { kind: "stance", bonuses: [], noManualExit: true },
      },
      "a:buff": {
        effect: { kind: "buff", bonuses: [], duration: { turns: 2 } },
      },
    })[id] as CombatData | undefined;

  it("knows what is on and what entering would end", () => {
    const off = effectState("a:stan2", defs, [{ entryId: "a:stan1" }]);
    expect(off).toMatchObject({
      kind: "stance",
      active: undefined,
      ends: ["a:stan1"],
      noManualExit: true,
    });
    const on = effectState("a:buff", defs, [
      { entryId: "a:stan1" },
      { entryId: "a:buff", turnsLeft: 2 },
    ]);
    expect(on?.active?.turnsLeft).toBe(2);
    expect(on?.ends).toEqual([]);
    expect(effectState("a:none", defs, [])).toBeNull();
  });

  it("says how long an effect runs", () => {
    expect(effectLeftText({ entryId: "x", turnsLeft: 2 })).toBe("2 tury");
    expect(effectLeftText({ entryId: "x", untilFightEnd: true })).toBe(
      "do końca walki",
    );
    expect(effectLeftText({ entryId: "x" })).toBeUndefined();
  });
});

describe("uses per day / fight", () => {
  const spec: UseSpec = { key: "ability:x", name: "Dar", cost: [] };
  it("shows the count and only warns past the limit", () => {
    const fresh = checkUse(
      spec,
      VALUES,
      null,
      {},
      {
        used: 1,
        max: 3,
        per: "day",
      },
    );
    expect(fresh.reasons).toEqual([]);
    expect(usesText(fresh.uses!)).toBe("1/3 dziś");
    const spent = checkUse(
      spec,
      VALUES,
      null,
      {},
      {
        used: 1,
        max: 1,
        per: "fight",
      },
    );
    expect(spent.reasons).toEqual(["Wykorzystane: 1/1 użyć w tej walce"]);
    expect(usesText(spent.uses!)).toBe("1/1 w walce");
  });
});
