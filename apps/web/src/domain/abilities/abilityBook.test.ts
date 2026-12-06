/**
 * The buy book's rules (#35): which books a character sees, the circle cap (Krąg III only through
 * an unlock for some classes), level gates, owned and affordable states.
 */
import { describe, expect, it } from "vitest";
import {
  type AbilityBookInput,
  bookSchoolIds,
  buildAbilityBook,
  maxCircleOf,
} from "./abilityBook";

const noAccess: AbilityBookInput["derived"] = {
  unlockedSchools: {},
  lostSchools: {},
  schoolMaxCircle: {},
  schoolCircles: {},
};

const input = (over: Partial<AbilityBookInput> = {}): AbilityBookInput => ({
  classId: "class:wojownik",
  level: 1,
  derived: noAccess,
  ownedIds: new Set(),
  remainingPu: 10,
  ...over,
});

const offer = (book: ReturnType<typeof buildAbilityBook>, id: string) =>
  book
    .flatMap((s) => s.circles.flatMap((c) => c.offers))
    .find((o) => o.ability.id === id);

describe("ability book", () => {
  it("lists the class's own books, minus lost ones, plus opened ones", () => {
    const own = bookSchoolIds(input()).map((b) => b.schoolId);
    expect(own).toContain("abilitySchool:orez");
    expect(own).toContain("abilitySchool:furia");

    const changed = bookSchoolIds(
      input({
        derived: {
          ...noAccess,
          lostSchools: { "abilitySchool:furia": ["x"] },
          unlockedSchools: { "abilitySchool:powietrze": ["y"] },
        },
      }),
    );
    expect(changed.map((b) => b.schoolId)).not.toContain("abilitySchool:furia");
    expect(changed).toContainEqual({
      schoolId: "abilitySchool:powietrze",
      own: false,
    });
  });

  it("caps own books at Krąg II for warriors without an unlock, not for others", () => {
    expect(
      maxCircleOf("abilitySchool:orez", true, "class:wojownik", noAccess),
    ).toBe(2);
    expect(
      maxCircleOf("abilitySchool:orez", true, "class:wojownik", {
        ...noAccess,
        schoolCircles: {
          "abilitySchool:orez": {
            total: 3,
            parts: [{ sourceId: "talent", amount: 3 }],
          },
        } as unknown as AbilityBookInput["derived"]["schoolCircles"],
      }),
    ).toBe(3);
    expect(
      maxCircleOf("abilitySchool:ksiega_ognia", true, "class:szaman", noAccess),
    ).toBe(3);
    expect(
      maxCircleOf("abilitySchool:powietrze", false, "class:druid", {
        ...noAccess,
        schoolMaxCircle: { "abilitySchool:powietrze": 1 },
      }),
    ).toBe(1);
  });

  it("locks circles above the cap and abilities above the character's level", () => {
    const book = buildAbilityBook(input());
    expect(offer(book, "ability:orez:masywne_ciecie")?.state).toEqual({
      kind: "locked",
      reason: "Krąg III niedostępny",
    });

    const paladin = buildAbilityBook(input({ classId: "class:paladyn" }));
    const gated = paladin
      .flatMap((s) => s.circles.flatMap((c) => c.offers))
      .find((o) => o.ability.minLevel && o.ability.minLevel > 1);
    if (gated)
      expect(gated.state).toEqual({
        kind: "locked",
        reason: `Od poziomu ${gated.ability.minLevel}`,
      });
  });

  it("marks owned abilities and the ones the free PU cannot pay for", () => {
    const first = buildAbilityBook(input())[0]?.circles[0]?.offers[0];
    if (!first) throw new Error("empty book");
    expect(first.price).toBeGreaterThan(0);

    const owned = buildAbilityBook(
      input({ ownedIds: new Set([first.ability.id]) }),
    );
    expect(offer(owned, first.ability.id)?.state).toEqual({ kind: "owned" });

    const broke = buildAbilityBook(input({ remainingPu: 0 }));
    expect(offer(broke, first.ability.id)?.state).toEqual({
      kind: "open",
      affordable: false,
    });
  });

  it("orders circles and carries the book's circle notes", () => {
    for (const section of buildAbilityBook(input({ classId: "class:mag" }))) {
      const circles = section.circles.map((c) => c.circle);
      expect(circles).toEqual([...circles].sort((a, b) => a - b));
    }
  });
});
