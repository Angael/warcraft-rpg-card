import { describe, expect, it } from "vitest";
import { gearFromText, inferArmorSlot, inferGearType } from "./gear";

describe("inferGearType", () => {
  it.each([
    ["Miecz dwuręczny", "melee"],
    ["Topór do miotania", "thrown"],
    ["Kusza Cichego Zabójcy", "ranged"],
    ["Pawęż Poltriego", "shield"],
    ["Skórzane rękawice", "armor"],
    ["Pierścionek", "other"],
    ["4 mikstur energii", "potion"],
    ["Bełty do kuszy", "other"],
    ["Pasek papieru", "other"],
    ["", "other"],
  ])("%s → %s", (name, type) => expect(inferGearType(name)).toBe(type));

  it("finds the body part", () => {
    expect(inferArmorSlot("Hełm strażnika")).toBe("Głowa");
    expect(inferArmorSlot("Buty")).toBe("Nogi");
    expect(inferArmorSlot("Kolczuga")).toBe("Tułów");
  });
});

describe("gearFromText", () => {
  it.each([
    ["2x Lina 1 j", { name: "Lina", count: 2, weight: 0.5, notes: "" }],
    ["-1x Krzesiwo", { name: "Krzesiwo", count: 1 }],
    ["Dynamit 17 4,25 j", { name: "Dynamit", count: 17, weight: 0.25 }],
    [
      "1 Mikstura leczenia (1d8+4)",
      { name: "Mikstura leczenia", notes: "1d8+4" },
    ],
    ["40 bełtów", { name: "40 bełtów", count: 1 }],
    [
      "- nasiona warzyw - 0.05j ",
      { name: "Nasiona warzyw", weight: 0.05, notes: "" },
    ],
    ["broszka +2 INT, +2 SPT", { name: "Broszka", notes: "+2 INT, +2 SPT" }],
    ["Pas -2 STR", { name: "Pas", notes: "-2 STR" }],
    [
      "Kostur\n+5 UM\nZnaleziony w lesie.",
      { name: "Kostur", notes: "+5 UM\nZnaleziony w lesie." },
    ],
    [
      "Znak lasu (+2 STR, 0,25 j.)",
      { name: "Znak lasu", weight: 0.25, notes: "+2 STR" },
    ],
  ])("%j", (text, item) => expect(gearFromText(text)).toMatchObject(item));
});
