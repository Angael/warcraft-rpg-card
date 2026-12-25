/** Creature normalisation, bone mounts, barding and owner formulas. */
import type { Companion } from "@/types/companions";
import { describe, expect, it } from "vitest";
import { companionView, raisedStat, statNumber } from "./companionStats";
import {
  CATALOG_CREATURES,
  CATALOG_MOUNTS,
  CATALOG_SUMMONS,
  UNDEAD_MOUNT_ID,
  sizeRank,
} from "./creatureCatalog";

const companion = (change: Partial<Companion>): Companion => ({
  id: "x",
  kind: "mount",
  name: "",
  health: null,
  active: true,
  note: "",
  ...change,
});

describe("creature catalogue", () => {
  it("lists twelve bought mounts and three summoned ones, comparable", () => {
    expect(CATALOG_MOUNTS).toHaveLength(15);
    for (const { mount, block, id } of CATALOG_MOUNTS) {
      if (mount.group === "Przyzywane") continue;
      expect(mount.price, id).toMatch(/^[\d,]+ (?:złota|srebra)$/);
      expect(block.stats.courage, id).toMatch(/^\d+$/);
      expect(block.stats.capacity, id).toMatch(/^\d+ j\.$/);
      expect(block.stats.heaviestArmor, id).toMatch(
        /^(?:Tkanina|Skórzany|Lekki|Płytowy)$/,
      );
      expect(block.stats.attack, id).toMatch(/^1d\d+\+\d \[fizyczne\], \d+%$/);
      expect(sizeRank(block.size), id).toBeDefined();
    }
  });

  it("gives summoned creatures the same keys whatever the book calls them", () => {
    const byId = (id: string) =>
      CATALOG_SUMMONS.find((creature) => creature.id === `creature:${id}`);
    expect(byId("zywiolak_powietrza_przywolany")?.block.stats).toMatchObject({
      health: "9",
      move: "4",
      charge: "6",
      run: "10",
      dodge: "30",
      reactions: "2",
    });
    expect(byId("ofensywny_przywolany")?.block.stats).toMatchObject({
      parry: "20 + 1/2 CHA",
      attack: "1d10+1/10 CHA, 50+2/5 CHA%",
    });
  });

  it("never lists one ability twice", () => {
    for (const { id, block } of CATALOG_CREATURES) {
      const lines = block.abilities.map(({ name, text }) => `${name}: ${text}`);
      expect(new Set(lines).size, id).toBe(lines.length);
    }
  });
});

describe("a companion's stats", () => {
  it("builds a bone mount on the mount it was", () => {
    const { block } = companionView(
      companion({
        creatureId: UNDEAD_MOUNT_ID,
        baseCreatureId: "creature:wierzchowiec_bojowy_duzy",
      }),
    );
    expect(block).toMatchObject({
      size: "Duży",
      stats: {
        health: "25",
        move: "5",
        charge: "7",
        run: "12",
        dodge: "50",
        courage: "pewne",
        capacity: "6 j.",
        heaviestArmor: "Lekki",
        attack: "1d8+3 [fizyczne], 50%",
      },
      characteristics: { AGY: "45" },
    });
    expect(block.abilities.map(({ name }) => name)).toContain("Niezłamany");
  });

  it("wears barding only up to the heaviest it can carry, rounded down", () => {
    const horse = { creatureId: "creature:wierzchowiec_bojowy_duzy" };
    expect(
      companionView(companion({ ...horse, armorId: "item:zbroja_lekka" })).block
        .stats.armor,
    ).toBe("3");
    expect(
      companionView(companion({ ...horse, armorId: "item:zbroja_plytowa" }))
        .block.stats.armor,
    ).toBeUndefined();
  });

  it("works out formulas with the owner's values", () => {
    const values = { CHA: 30, LVL: 5 };
    expect(statNumber("10 + 1/10 CHA + 1/2 poziomu", values)).toBe(15);
    expect(statNumber("25+1/2 CHA [rozmiar duży lub średni]", values)).toBe(40);
    expect(statNumber("pewne", values)).toBeNull();
    expect(raisedStat("50", 15, values)).toBe("65");
    expect(raisedStat("pewne", 15, values)).toBe("pewne");
  });
});
