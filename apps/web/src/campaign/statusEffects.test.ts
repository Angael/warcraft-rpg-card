/** Campaign effects belong to a read-only view. A normal save must stay unchanged. */
import {
  characterArmor,
  characterSpeed,
} from "@/domain/character/combatSummary";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { toSave } from "@/domain/save/saveV2";
import { statBreakdowns } from "@/lib/statBreakdowns";
import { createDefaultCharacter } from "@/types/character";
import { expect, it } from "vitest";
import { statusView } from "./statusEffects";

it("keeps the source of each bonus and never mutates the owner's save", () => {
  const owner = createDefaultCharacter();
  const saved = toSave(owner);
  const base = {
    name: "Kamienna skóra",
    tone: "info",
    turns: 2,
    note: "",
  } as const;
  const c = statusView(owner, [
    { ...base, id: "a", effect: { stat: "armor", amount: 3 } },
    { ...base, id: "b", name: "Klątwa", effect: { stat: "armor", amount: -1 } },
    { ...base, id: "c", name: "Bieg", effect: { stat: "speed", amount: 2 } },
    {
      ...base,
      id: "d",
      name: "Aura",
      effect: { stat: "resistance", amount: 4 },
    },
  ]);
  const d = deriveCharacter(c);
  expect(characterArmor(c)).toBe(characterArmor(owner) + 2);
  expect(characterSpeed(c)).toBe(characterSpeed(owner) + 2);
  expect(d.resistanceBonus.total).toBe(
    deriveCharacter(owner).resistanceBonus.total + 4,
  );
  expect(statBreakdowns(c, d).armor.terms).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ label: "Kamienna skóra" }),
      expect.objectContaining({ label: "Klątwa" }),
    ]),
  );
  expect(statusView(owner, [])).toBe(owner);
  expect(toSave(owner)).toEqual(saved);
});
