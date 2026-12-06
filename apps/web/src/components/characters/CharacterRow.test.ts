/** Checks identity text for cloud records across the v5 ID switch. */
import { expect, it } from "vitest";
import { characterSubtitle } from "./CharacterRow";

it("displays the same handbook names for v1 and v5 cloud documents", () => {
  const subtitle = characterSubtitle("race:tolvir", "class:wojownik");
  expect(subtitle).toMatch(/ · Wojownik$/);
  expect(characterSubtitle("tol_vir", "wojownik")).toBe(subtitle);
});
