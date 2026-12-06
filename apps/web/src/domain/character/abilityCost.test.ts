import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { payAbilityCost, planAbilityCost } from "./abilityCost";

const TRIUMF = {
  name: "Triumf",
  formula: "1/5 CHA - 2 + 1/10 poziomu",
  base: 3,
  max: 3,
  bonus: { total: 0, parts: [] },
} as unknown as Parameters<typeof planAbilityCost>[1];
const NO_CLASS_RESOURCE = {
  bonus: { total: 0, parts: [] },
} as unknown as Parameters<typeof planAbilityCost>[1];

const character = () => {
  const c = createDefaultCharacter();
  c.resources.energyName = "Energia";
  c.resources.energy.current = 10;
  c.resources.stamina.current = 4;
  c.resources.other = { name: "", current: 2, max: 0 };
  return c;
};

describe("ability cost", () => {
  it("pays Triumf from the class resource, naming it", () => {
    const paid = payAbilityCost(character(), TRIUMF, [
      { resource: "triumph", amount: 1 },
    ]);
    expect(paid.resources.other).toMatchObject({ name: "Triumf", current: 1 });
  });

  it("refuses when there is not enough", () => {
    const c = character();
    const cost = [{ resource: "triumph" as const, amount: 3 }];
    expect(planAbilityCost(c.resources, TRIUMF, cost).payable).toBe(false);
    expect(payAbilityCost(c, TRIUMF, cost)).toBe(c);
  });

  it("pays several pools at once", () => {
    const paid = payAbilityCost(character(), NO_CLASS_RESOURCE, [
      { resource: "energy", amount: 4 },
      { resource: "stamina", amount: 2 },
    ]);
    expect(paid.resources.energy.current).toBe(6);
    expect(paid.resources.stamina.current).toBe(2);
  });

  it("pays Gniew from the energy pool only when it is named Gniew", () => {
    const c = character();
    const cost = [{ resource: "rage" as const, amount: 2 }];
    expect(planAbilityCost(c.resources, NO_CLASS_RESOURCE, cost).payable).toBe(
      false,
    );
    c.resources.energyName = "Gniew";
    expect(
      payAbilityCost(c, NO_CLASS_RESOURCE, cost).resources.energy.current,
    ).toBe(8);
  });

  it("matches a player-named resource", () => {
    const c = character();
    c.resources.other = { name: "Moc Runiczna", current: 5, max: 10 };
    const paid = payAbilityCost(c, NO_CLASS_RESOURCE, [
      { resource: "runicPower", amount: 2 },
    ]);
    expect(paid.resources.other.current).toBe(3);
  });

  it("sums parts drawn from one pool", () => {
    const c = character();
    c.resources.energyName = "Gniew";
    c.resources.energy.current = 3;
    const plan = planAbilityCost(c.resources, NO_CLASS_RESOURCE, [
      { resource: "energy", amount: 2 },
      { resource: "rage", amount: 2 },
    ]);
    expect(plan.payable).toBe(false);
  });
});
