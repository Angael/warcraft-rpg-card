import { setAbilityNote } from "@/domain/character/mutations";
import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import {
  catalogAbility,
  createEmptyAbilityDraft,
  getAbilityIdentityKey,
  isCustomAbility,
  toAbilityDraft,
  toStoredCustomAbility,
  withAbilityNote,
} from "./editor";

const CIOS = "school:orez:heroiczny_cios";

describe("ability editor helpers", () => {
  it("prefers ability id for identity keys", () => {
    expect(getAbilityIdentityKey(CIOS, "X")).toBe(`id:${CIOS}`);
  });

  it("normalizes identity keys for custom ability names", () => {
    expect(getAbilityIdentityKey(undefined, '  "Cios"  ')).toBe("name:cios");
  });

  it("adds a book ability as its id only (never overridden)", () => {
    expect(catalogAbility(CIOS)).toEqual({
      abilityId: CIOS,
      bought: true,
      grantedBySourceIds: [],
    });
    expect(isCustomAbility(catalogAbility(CIOS))).toBe(false);
  });

  it("round-trips a custom ability and keeps its note on edit", () => {
    const draft = createEmptyAbilityDraft();
    draft.name = "Dar MG";
    draft.description = "Raz na sesję przerzut.";
    draft.puCost = 2;
    const stored = toStoredCustomAbility(draft);
    expect(isCustomAbility(stored)).toBe(true);
    expect(toAbilityDraft(stored)).toMatchObject({ name: "Dar MG", puCost: 2 });

    const edited = toStoredCustomAbility(
      { ...toAbilityDraft(stored), name: "Dar Elune" },
      { ...stored, helperNote: "od sesji 12" },
    );
    expect(edited).toMatchObject({
      name: "Dar Elune",
      helperNote: "od sesji 12",
    });
  });

  it("sets, trims and clears a note", () => {
    const withNote = withAbilityNote(catalogAbility(CIOS), "  +1 od MG  ");
    expect(withNote.helperNote).toBe("+1 od MG");
    expect("helperNote" in withAbilityNote(withNote, "   ")).toBe(false);
  });

  it("a note on a granted ability the save doesn't list adds it, unbought", () => {
    const character = createDefaultCharacter();
    const next = setAbilityNote(character, -1, CIOS, "MG: -1 do szansy");
    expect(next.abilities.abilities).toEqual([
      {
        abilityId: CIOS,
        bought: false,
        grantedBySourceIds: [],
        helperNote: "MG: -1 do szansy",
      },
    ]);
    // An empty note on an unlisted ability adds nothing.
    expect(setAbilityNote(character, -1, CIOS, " ")).toBe(character);
  });
});
