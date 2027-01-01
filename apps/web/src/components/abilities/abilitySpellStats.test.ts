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
    const cost = "2 Gniewu (gdy cel jest ogłuszony, zdolność jest darmowa)";
    const { side, rest } = splitSpellStats([
      stat("Koszt", cost),
      stat("Czas rzucania", "1 tura (aktywacja i podtrzymywanie)"),
      stat("Zasięg", "5+1/10 INT"),
    ]);
    expect(side.cost).toMatchObject({ value: "2 Gniewu", full: cost });
    expect(side.castTime?.value).toBe("1 tura");
    expect(side.range?.value).toBe("5+1/10 INT");
    expect(rest.map((row) => row.label)).toEqual(["Koszt", "Czas rzucania"]);
  });

  // Every repeated cost of the handbook, by what the column shows.
  it.each([
    ["6 Energii + 3 Energii za każdą turę podtrzymania", ["6+3 energy"]],
    [
      "4 Energii + 1 Energii w początku kolejnych tur podtrzymania",
      ["4+1 energy"],
    ],
    ["5 Energii (aktywacja)/ 2 Energii (podtrzymywanie)", ["5+2 energy"]],
    [
      "2 Energii (aktywacja) +1 Energii na początku każdej tury (podtrzymanie)",
      ["2+1 energy"],
    ],
    [
      "6 Energii, 1 Punkt Przygotowania (aktywacja) / 3 Energii (podtrzymywanie)",
      ["6+3 energy", "1 preparation"],
    ],
    [
      "10 Energii (otwarcie) oraz 2 Energii za każdą istotę, która przemieszcza się przez Portal",
      ["10+2 energy"],
    ],
    [
      "13 Energii + 3x Kryształ Magiczny (otwarcie) oraz 4 Energii za każdą istotę",
      ["13+4 energy", "? other"],
    ],
    [
      "3 Kondycji + 1 Energii na początku każdej tury",
      ["3 stamina", "+1 energy"],
    ],
    [
      "4 Energii, 1 Mocy Runicznej (aktywacja) / 1 Mocy Runicznej (podtrzymywanie)",
      ["4 energy", "?+1 other"],
    ],
    [
      "2 Energii + 1 Energii za każde 3 obrażeń przyjętych przez tarczę",
      ["2+1 energy"],
    ],
  ])("adds a repeated cost to its resource: %s", (cost, expected) => {
    const { side, rest } = splitSpellStats([stat("Koszt", cost)]);
    expect(
      splitCost(side.cost!.value).map(
        ({ amount = "?", again, resource }) =>
          `${amount}${again ? `+${again}` : ""} ${resource}`,
      ),
    ).toEqual(expected);
    expect(rest.map(({ value }) => value)).toEqual([cost]);
  });

  it.each([
    "2 Energii (broń dwuręczna) / 1 Energii (broń jednoręczna)",
    "1 Energii, +1 Punkt Szaleństwa",
    "1 Energii + 1 Punkt Przygotowania",
  ])("leaves other double costs alone: %s", (cost) => {
    expect(splitCost(cost).every(({ again }) => again === undefined)).toBe(
      true,
    );
  });
});

it("shows both weapon prices and the common combo cost without treating the first as the actual price", () => {
  const value =
    "2 Energii (broń dwuręczna)/6 Energii (broń jednoręczna), 4 ładunki Zabójczej Kombinacji";
  const { side, rest } = splitSpellStats([stat("Koszt", value)]);
  expect(side.cost).toMatchObject({ value: "Warianty", full: value });
  expect(rest.map((r) => [r.label, r.value])).toEqual([
    ["broń dwuręczna", "2 Energii, 4 ładunki Zabójczej Kombinacji"],
    ["broń jednoręczna", "6 Energii, 4 ładunki Zabójczej Kombinacji"],
  ]);
});

it("drops the full stop a talent's price is printed with", () => {
  const { side, type } = splitSpellStats([
    stat("Typ", "inne."),
    stat("Koszt", "2 Energii."),
    stat("Zasięg", "10 j."),
  ]);
  expect([type?.value, side.cost?.value, side.range?.value]).toEqual([
    "inne",
    "2 Energii",
    "10 j.",
  ]);
});
