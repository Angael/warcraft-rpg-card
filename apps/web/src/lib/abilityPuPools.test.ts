import { describe, expect, it } from "vitest";
import { type AbilityPuItem, assignAbilityPuPools } from "./abilityPuPools";

const ore = "abilitySchool:orez";
const fury = "abilitySchool:furia";
const item: AbilityPuItem = {
  key: "attack",
  schoolId: ore,
  circle: 1,
  active: true,
  cost: 2,
};

describe("ability PU pools", () => {
  it("covers the cost of one ability from one pool", () => {
    const result = assignAbilityPuPools([item], [{ amount: 3 }]);
    expect(result.spentByPool).toEqual([2]);
    expect(result.coveredByItem.get(item.key)).toBe(2);
  });

  it("splits a cost over multiple pools and leaves the rest to general PU", () => {
    const result = assignAbilityPuPools(
      [{ ...item, cost: 5 }],
      [{ amount: 2 }, { amount: 1, activeOnly: true }],
    );
    expect(result.spentByPool).toEqual([2, 1]);
    expect(result.coveredByItem.get(item.key)).toBe(3);
  });

  it("reroutes a payment when overlapping pools could otherwise leave a cost uncovered", () => {
    const result = assignAbilityPuPools(
      [item, { ...item, key: "passive", active: false }],
      [
        { amount: 2, schoolIds: [ore] },
        { amount: 2, activeOnly: true },
      ],
    );
    expect(result.spentByPool).toEqual([2, 2]);
    expect([...result.coveredByItem.values()]).toEqual([2, 2]);
  });

  it("prefers restricted pools when there is a choice", () => {
    const result = assignAbilityPuPools(
      [item],
      [
        { amount: 2 },
        { amount: 2, schoolIds: [ore, fury] },
        { amount: 2, schoolIds: [ore] },
      ],
    );
    expect(result.spentByPool).toEqual([0, 0, 2]);
  });

  it("covers active abilities only from active-only pools", () => {
    const result = assignAbilityPuPools(
      [item, { ...item, key: "passive", active: false }],
      [{ amount: 4, activeOnly: true }],
    );
    expect([...result.coveredByItem.values()]).toEqual([2, 0]);
  });

  it("requires a known circle within the maximum", () => {
    const result = assignAbilityPuPools(
      [
        item,
        { ...item, key: "high", circle: 2 },
        { ...item, key: "unknown", circle: undefined },
      ],
      [{ amount: 6, maxCircle: 1 }],
    );
    expect([...result.coveredByItem.values()]).toEqual([2, 0, 0]);
  });

  it("covers a custom ability only from the unrestricted pool", () => {
    const result = assignAbilityPuPools(
      [{ key: "custom", active: false, cost: 5 }],
      [
        { amount: 3, schoolIds: [ore] },
        { amount: 3, maxCircle: 3 },
        { amount: 3, activeOnly: true },
        { amount: 2 },
      ],
    );
    expect(result.spentByPool).toEqual([0, 0, 0, 2]);
    expect(result.coveredByItem.get("custom")).toBe(2);
  });

  it("covers nothing without pools", () => {
    expect(assignAbilityPuPools([item], [])).toEqual({
      spentByPool: [],
      coveredByItem: new Map([[item.key, 0]]),
    });
  });
});
