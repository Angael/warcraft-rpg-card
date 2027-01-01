/** Totems, stations and statues as companions: their numbers, what talents add and which one makes room. */
import { createDefaultCharacter } from "@/types/character";
import { STANDING_THINGS } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { companionHealth, companionView } from "./companionStats";
import { getCatalogCreature } from "./creatureCatalog";
import { goesWithTime, replacedBy, standingBonus } from "./standing";
import { callCreatures } from "./summons";

const FIRE = "ability:ogien:totem_ognistego_jezyka";
const LIFE = "ability:woda:totem_zyciodajny";
const ARMED = "ability:rozbiorka:mechanizm_stacja_z_uzbrojeniem";
const FORT = "ability:fortyfikacja:mechanizm_stacja_fortyfikacji";
const TIGER = "ability:chodzacy_po_wietrze:statuetka_bialego_tygrysa";
const OX = "ability:gorzelnik:statuetka_czarnego_wolu";

const call = (id: string) => callCreatures(getCatalogCreature(id)!, 1)[0]!;

describe("things that stand on the field", () => {
  it("are all known as companions with Życie", () => {
    for (const [id, { health }] of Object.entries(STANDING_THINGS)) {
      const companion = call(id);
      expect(
        companionHealth(companion, companionView(companion), null),
      ).toEqual({ current: health, max: health });
    }
    expect(companionView(call(ARMED)).name).toBe("Stacja z uzbrojeniem");
  });

  it("get what the character's own entries add", () => {
    const shaman = {
      ...createDefaultCharacter(),
      classId: "class:szaman",
      pathId: "classPath:szaman:mowca_duchow",
      pathOptionIds: ["pathOption:szaman:mowca_duchow:8:totemista"],
      experience: { ...createDefaultCharacter().experience, level: 8 },
    } as const;
    expect(standingBonus(shaman as never, FIRE)).toEqual({
      changes: { health: "+5", armor: "+1" },
    });
    expect(standingBonus(shaman as never, ARMED)).toBeUndefined();
    const modifications = standingBonus(shaman as never, FIRE)!;
    const { stats } = companionView({ ...call(FIRE), modifications }).block;
    expect(stats).toMatchObject({ health: "10", armor: "2" });
  });

  it("make room: one totem of a type, one statue of any, any number of stations", () => {
    const [fire, life, armed, tiger] = [FIRE, LIFE, ARMED, TIGER].map(call);
    const all = [fire!, life!, armed!, tiger!];
    expect(replacedBy(all, FIRE)).toEqual([fire]);
    expect(replacedBy(all, OX)).toEqual([tiger]);
    expect(replacedBy(all, ARMED)).toEqual([]);
    expect(replacedBy(all, FORT)).toEqual([]);
  });

  it("go when their time runs out, except stations", () => {
    expect([FIRE, TIGER, ARMED, "creature:sadzonka"].map(goesWithTime)).toEqual(
      [true, true, false, false],
    );
  });
});
