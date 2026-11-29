import { ABILITY_SCHOOL_ID, CLASS_ID } from "@/types/enums";
import { describe, expect, it } from "vitest";
import { getClassAbilityBook } from "./classAbilityBook";
import { canAddClassBookAbility } from "./classAbilityEligibility";

describe("class ability purchases", () => {
  it("requires a school grant for a Mage to see advanced books", () => {
    const advancedSchool = ABILITY_SCHOOL_ID.ksiega_kosmosu;
    expect(
      getClassAbilityBook(CLASS_ID.mag).some(
        (entry) => entry.schoolId === advancedSchool,
      ),
    ).toBe(false);
    expect(
      getClassAbilityBook(CLASS_ID.mag, [advancedSchool]).some(
        (entry) => entry.schoolId === advancedSchool,
      ),
    ).toBe(true);
  });

  it("requires a talent or effect for Circle III of a base Mage school", () => {
    const schoolId = ABILITY_SCHOOL_ID.ksiega_ognia;
    expect(
      canAddClassBookAbility({ schoolId, krag: 2 }, CLASS_ID.mag, 1, {}),
    ).toBe(true);
    expect(
      canAddClassBookAbility({ schoolId, krag: 3 }, CLASS_ID.mag, 10, {}),
    ).toBe(false);
    expect(
      canAddClassBookAbility({ schoolId, krag: 3 }, CLASS_ID.mag, 10, {
        [schoolId]: 3,
      }),
    ).toBe(true);
  });

  it("applies the Cosmos and Pact book level requirements", () => {
    const cosmos = { schoolId: ABILITY_SCHOOL_ID.ksiega_kosmosu, krag: 3 };
    expect(canAddClassBookAbility(cosmos, CLASS_ID.mag, 19, {})).toBe(false);
    expect(canAddClassBookAbility(cosmos, CLASS_ID.mag, 20, {})).toBe(true);

    const pact = { schoolId: ABILITY_SCHOOL_ID.ksiega_paktow, krag: 2 };
    expect(canAddClassBookAbility(pact, CLASS_ID.szaman, 4, {})).toBe(false);
    expect(canAddClassBookAbility(pact, CLASS_ID.szaman, 5, {})).toBe(true);
  });

  it("unlocks Majster's Circle III engineering at level 15", () => {
    const engineering = {
      schoolId: ABILITY_SCHOOL_ID.inzynieria_ogolna,
      krag: 3,
    };
    expect(canAddClassBookAbility(engineering, CLASS_ID.majster, 14, {})).toBe(
      false,
    );
    expect(canAddClassBookAbility(engineering, CLASS_ID.majster, 15, {})).toBe(
      true,
    );
  });
});
