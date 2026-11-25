import { describe, expect, it } from "vitest";
import {
  createEmptyAbilityDraft,
  getAbilityIdentityKey,
  getNonStandardAbilityParts,
  isDraftModifiedFromCatalog,
  isModifiedOrCustomAbility,
  toAbilityDraft,
  toStoredAbility,
} from "./editor";

describe("ability editor helpers", () => {
  it("prefers ability id for identity keys", () => {
    expect(getAbilityIdentityKey("school:orez:heroiczny_cios", "X")).toBe(
      "id:school:orez:heroiczny_cios",
    );
  });

  it("normalizes identity keys for custom ability names", () => {
    expect(getAbilityIdentityKey(undefined, '  "Cios"  ')).toBe("name:cios");
  });

  it("round-trips a catalog ability through draft and stored forms", () => {
    const draft = toAbilityDraft({
      abilityId: "school:orez:heroiczny_cios",
      bought: true,
    });
    const stored = toStoredAbility(draft);

    expect(stored.abilityId).toBe("school:orez:heroiczny_cios");
    expect(stored.name).toBeUndefined();
    expect(stored.description).toBeUndefined();
  });

  it("keeps only real overrides when storing a modified draft", () => {
    const draft = createEmptyAbilityDraft();
    draft.abilityId = "school:orez:heroiczny_cios";
    draft.name = "Nowy Cios";
    draft.description = "Zmiana";
    draft.isPassive = false;
    draft.puCost = 3;
    draft.hasHelperNote = true;
    draft.helperNote = "test";

    const stored = toStoredAbility(draft);

    expect(stored.name).toBe("Nowy Cios");
    expect(stored.description).toBe("Zmiana");
    expect(stored.helperNote).toBe("test");
  });

  it("detects custom or modified abilities", () => {
    expect(isModifiedOrCustomAbility({ abilityId: undefined, name: "X" })).toBe(
      true,
    );
    expect(
      isModifiedOrCustomAbility({ abilityId: "school:orez:heroiczny_cios" }),
    ).toBe(false);
  });

  it("lists only overridden parts and detects catalog draft changes", () => {
    const stored = {
      abilityId: "school:orez:heroiczny_cios",
      name: "Nowy Cios",
      helperNote: "x",
    };
    const draft = toAbilityDraft({
      abilityId: "school:orez:heroiczny_cios",
      bought: true,
    });
    draft.name = "Nowy Cios";

    expect(getNonStandardAbilityParts(stored)).toEqual(["nazwa", "notatka"]);
    expect(isDraftModifiedFromCatalog(draft)).toBe(true);
  });
});
