/** Checks identity text for cloud records across the v5 ID switch. */
import { normalizeStoredCharacterIdentity } from "@/domain/save/persist";
import { expect, it } from "vitest";
import { characterSubtitle } from "./CharacterRow";

it("displays the same handbook names for v1 and v5 cloud documents", async () => {
  const subtitle = characterSubtitle("race:tolvir", "class:wojownik");
  expect(subtitle).toMatch(/ · Wojownik$/);
  const { raceId, classId } = await normalizeStoredCharacterIdentity({
    raceId: "tol_vir",
    classId: "wojownik",
  });
  expect(characterSubtitle(raceId, classId)).toBe(subtitle);
});
