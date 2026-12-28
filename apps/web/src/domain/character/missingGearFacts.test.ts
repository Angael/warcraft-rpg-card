import type { GearItem } from "@/types/schemas";
/** Check inventory prompts against actual handbook grants and explicit player choices. */
import { expect, it } from "vitest";
import { createGear } from "./gear";
import { gearFacts } from "./gearFacts";
import { missingGearFacts } from "./missingGearFacts";

const prompt = (id: string, ...gear: GearItem[]) =>
  missingGearFacts([id], gearFacts(gear))[id];
const armor = createGear({ name: "Hełm", type: "armor" });
const weapon = createGear({ name: "Młot", type: "melee" });
const shield = createGear({ name: "Tarcza", type: "shield" });

it.each([
  "pathOption:szaman:wiedzma:1:szaty_obrzadkow",
  "pathOption:lotr:msciciel:8:pancerz_sprawiedliwosci",
  "pathOption:wojownik:piesniarz_bitewny:17:godna_prezencja",
  "pathOption:lowca:wybraniec_dzikich_ostepow:6:blogoslawienstwo_bogini",
  "pathOption:wojownik:wojownik_zywiolow:7:barbarzynca",
])("asks for the kind of worn armour for %s", (id) => {
  expect(prompt(id, armor)).toBe("armorKind");
  expect(prompt(id, { ...armor, stowed: true })).toBeUndefined();
  expect(prompt(id, { ...armor, armorKind: "light" })).toBeUndefined();
});
it.each([
  "ability:dyscyplina:podstawy_korzystania_z_rozdzek_i_kosturow",
  "pathOption:wojownik:kowal_wojenny:3:mlot_kowala",
  "ability:mistrzostwo_cieni:szpon_ciemnosci",
])("asks about held melee weapons for %s", (id) => {
  expect(prompt(id, shield)).toBeUndefined();
  expect(prompt(id, weapon)).toBe("inUse");
  expect(prompt(id, weapon, { ...shield, inUse: true })).toBeUndefined();
  expect(prompt(id, { ...weapon, inUse: true })).toBe("weaponKind");
  expect(
    prompt(id, { ...weapon, inUse: true, weaponKind: "other" }),
  ).toBeUndefined();
});
it.each([
  "pathOption:wojownik:gladiator:7:specjalizacja_tarcze",
  "ability:ksiega_tarczownika:niegodziwe_narzedzia_dwie_tarcze_sprawiedliwosci",
])("only asks for a carried shield before a weapon is chosen for %s", (id) => {
  expect(prompt(id, shield)).toBe("inUse");
  expect(prompt(id, { ...shield, carriedBy: "horse" })).toBeUndefined();
  expect(prompt(id, shield, { ...weapon, inUse: true })).toBeUndefined();
  expect(prompt(id, { ...shield, inUse: true })).toBeUndefined();
});
it.each(["ability:mogu:dziedzictwo_tytanow", "ability:tolvir:kraina_stworcow"])(
  "asks for magic on used gear for %s",
  (id) => {
    expect(prompt(id, weapon)).toBeUndefined();
    expect(prompt(id, armor)).toBe("magical");
    expect(prompt(id, { ...armor, magical: true })).toBeUndefined();
  },
);

it("asks about an eligible reward until a held item is chosen", () => {
  const id = "talent:czarnoksieznik:5:grymuar";
  const book = createGear({ type: "other", name: "Księga", rewardId: id });
  expect(prompt(id, shield)).toBeUndefined();
  expect(prompt(id, weapon)).toBe("inUse");
  expect(prompt(id, book)).toBe("inUse");
  expect(prompt(id, { ...book, inUse: true })).toBeUndefined();
  expect(prompt(id, book, { ...shield, inUse: true })).toBeUndefined();
});
