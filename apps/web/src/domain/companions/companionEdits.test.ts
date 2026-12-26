/** What the player types into a companion's value, and where it is kept. */
import type { Companion } from "@/types/companions";
import { describe, expect, it } from "vitest";
import {
  type EditedStat,
  clearStat,
  editAbilities,
  editStat,
  missingStats,
  typedStat,
} from "./companionEdits";
import { companionView, createCompanionBlock } from "./companionStats";

const pet: Companion = {
  id: "pet",
  kind: "summon",
  creatureId: "creature:ofensywny_przywolany",
  name: "",
  health: null,
  active: true,
  note: "",
};
const own: Companion = {
  ...pet,
  creatureId: undefined,
  block: {
    ...createCompanionBlock(),
    stats: { dodge: "20 + 1/2 AGY", attack: "1d6, 40%" },
    characteristics: { STR: "30" },
  },
};
const edited = (companion: Companion, stat: EditedStat, typed: string) => ({
  ...companion,
  ...editStat(companion, stat, typed),
});

describe("a handbook creature", () => {
  it("keeps its block and takes a change back", () => {
    const changed = edited(pet, "dodge", "+5");
    expect(changed.block).toBeUndefined();
    expect(changed.modifications).toEqual({ changes: { dodge: "+5" } });
    expect(typedStat(changed, "dodge")).toBe("+5");
    expect(edited(changed, "dodge", " ").modifications).toBeUndefined();
    expect({ ...changed, ...clearStat(changed, "dodge") }).toEqual({
      ...pet,
      modifications: undefined,
    });
  });

  it("refuses what is not a number", () => {
    expect(editStat(pet, "dodge", "dużo")).toBeUndefined();
    expect(editStat(pet, "dodge", "+")).toBeUndefined();
  });

  it("keeps a changed list of abilities beside the numbers", () => {
    const written = companionView(pet).block.abilities;
    const more = [...written, { name: "", text: "Lata" }];
    const changed = {
      ...edited(pet, "dodge", "+5"),
    };
    const both = {
      ...changed,
      ...editAbilities(changed, [...more, { name: " ", text: "" }]),
    };
    expect(companionView(both).block.abilities).toEqual(more);
    expect(both.modifications?.changes).toEqual({ dodge: "+5" });
    expect(editAbilities(pet, written).modifications).toBeUndefined();
  });
});

describe("the player's own creature", () => {
  it("has a new value written into its block, a formula too", () => {
    const changed = edited(own, "dodge", "30 + 1/5 AGY");
    expect(changed.block?.stats.dodge).toBe("30 + 1/5 AGY");
    expect(changed.modifications).toBeUndefined();
    expect(edited(own, "attack", "2d6, 50%").block?.stats.attack).toBe(
      "2d6, 50%",
    );
  });

  it("has a signed number put on top, and a new value replaces it", () => {
    const raised = edited(own, "STR", "+5");
    expect(companionView(raised).block.characteristics.STR).toBe("35");
    expect(raised.block?.characteristics.STR).toBe("30");
    const set = edited(raised, "STR", "50");
    expect(set.modifications).toBeUndefined();
    expect(set.block?.characteristics.STR).toBe("50");
  });

  it("loses its change first, then the value", () => {
    const raised = edited(own, "STR", "+5");
    const plain = { ...raised, ...clearStat(raised, "STR") };
    expect(companionView(plain).block.characteristics.STR).toBe("30");
    expect(clearStat(plain, "STR").block?.characteristics).toEqual({});
  });

  it("can be given only what its card lacks", () => {
    const missing = missingStats(own, companionView(own)).map(([stat]) => stat);
    expect(missing).toContain("parry");
    for (const stat of ["dodge", "STR", "armor", "attack", "capacity"])
      expect(missing).not.toContain(stat);
  });
});
