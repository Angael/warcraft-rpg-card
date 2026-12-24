import { describe, expect, it } from "vitest";
import { shortCooldown, splitCost, splitSpellStats } from "./abilitySpellStats";

const stat = (label: string, value: string) => ({ key: label, label, value });

describe("side column stats", () => {
  it("shortens a cooldown", () => {
    expect(shortCooldown("raz na dwie tury")).toBe("2 tury");
    expect(shortCooldown("raz na 5 tur")).toBe("5 tur");
    expect(shortCooldown("raz na turę")).toBe("raz na turę");
  });

  it("shows an amount alone only when nothing follows the resource", () => {
    expect(splitCost("4 Energii, 1 Punkt Przygotowania")).toEqual([
      { text: "4 Energii", amount: "4", resource: "energy" },
      {
        text: "1 Punkt Przygotowania",
        amount: "1",
        resource: "preparation",
      },
    ]);
    expect(splitCost("3 Energii za turę")[0]?.amount).toBeUndefined();
  });

  it("gives each cost its resource, and unknown ones the catch-all", () => {
    expect(
      splitCost("2 Gniewu, 1 Kondycji i 1 Triumfu, 1 Mocy Pomsty").map(
        (part) => [part.resource, part.amount],
      ),
    ).toEqual([
      ["rage", "2"],
      ["stamina", "1"],
      ["triumph", "1"],
      ["other", undefined],
    ]);
  });

  it("keeps a long value whole under the prose", () => {
    const cost = "6 Energii + 3 Energii za każdą turę podtrzymania";
    const { side, rest } = splitSpellStats([
      stat("Koszt", cost),
      stat("Czas rzucania", "1 tura (aktywacja i podtrzymywanie)"),
      stat("Zasięg", "5+1/10 INT"),
    ]);
    expect(side.cost).toMatchObject({ value: "6 Energii", full: cost });
    expect(side.castTime?.value).toBe("1 tura");
    expect(side.range?.value).toBe("5+1/10 INT");
    expect(rest.map((row) => row.label)).toEqual(["Koszt", "Czas rzucania"]);
  });
});
