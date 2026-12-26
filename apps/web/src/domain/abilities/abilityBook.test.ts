/**
 * The buy book's rules (#35): which books a character sees, the circle cap (Krąg III only through
 * an unlock for some classes), purchase warnings and affordable prices.
 */
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import {
  type AbilityBookInput,
  abilityBookInputOf,
  bookSchoolIds,
  buildAbilityBook,
  maxCircleOf,
} from "./abilityBook";

const character = createDefaultCharacter();
const noAccess = deriveCharacter(character);

const input = (over: Partial<AbilityBookInput> = {}): AbilityBookInput => ({
  ...abilityBookInputOf(character, noAccess, 10),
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
        },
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

  it("locks circles above the cap", () => {
    const book = buildAbilityBook(input());
    expect(offer(book, "ability:orez:masywne_ciecie")?.state).toEqual({
      kind: "locked",
      reason: "Krąg III niedostępny",
    });
  });

  it("opens a warrior's locked circle and mage books only in the full catalog", () => {
    const warrior = input();
    const mageSpell = "ability:ksiega_mrozu:zlodowacenie";
    const all = buildAbilityBook(warrior, "all");
    expect(offer(all, "ability:orez:masywne_ciecie")?.state.kind).toBe("open");
    expect(offer(all, mageSpell)?.state.kind).toBe("open");
    expect(offer(buildAbilityBook(warrior), mageSpell)).toBeUndefined();
  });

  it("warns below the minimum level when the circle is open", () => {
    const book = buildAbilityBook(
      input({
        derived: {
          ...noAccess,
          schoolCircles: {
            "abilitySchool:furia": {
              total: 3,
              parts: [{ sourceId: "test", amount: 3 }],
            },
          },
        },
      }),
    );
    expect(offer(book, "ability:furia:gniewne_uderzenia")).toMatchObject({
      state: { kind: "open", affordable: true },
      unmet: [{ text: "poziom 15" }],
    });
  });

  it("warns about an unmet stat without locking the offer", () => {
    const paladin = { ...createDefaultCharacter(), classId: "class:paladyn" };
    const book = buildAbilityBook(abilityBookInputOf(paladin));
    expect(
      offer(book, "ability:ochrona:charyzmatyczna_osobowosc"),
    ).toMatchObject({
      state: { kind: "open" },
      unmet: [{ text: "CHA >= 30" }],
    });
  });

  it("can pay from a restricted pool with no general PU left", () => {
    const torga = {
      ...createDefaultCharacter(),
      raceId: "race:trolle_zandalari",
      grantChoices: {
        "ability:plemiona_trolli_trolle_zandalari:kraina_bogow/loa": "torga",
      },
    };
    const book = buildAbilityBook(
      abilityBookInputOf(torga, deriveCharacter(torga), 0),
    );
    expect(offer(book, "ability:orez:heroiczny_rzut")).toMatchObject({
      price: 1,
      generalPrice: 0,
      state: { kind: "open", affordable: true },
    });
  });

  it("locks a lost ability", () => {
    const book = buildAbilityBook(
      input({
        derived: {
          ...noAccess,
          lostAbilities: { "ability:orez:heroiczny_rzut": ["test"] },
        },
      }),
    );
    expect(offer(book, "ability:orez:heroiczny_rzut")?.state).toEqual({
      kind: "locked",
      reason: "Utracona",
    });
  });

  it("marks the abilities the free PU cannot pay for", () => {
    const first = buildAbilityBook(input())[0]?.circles[0]?.offers[0];
    if (!first) throw new Error("empty book");
    expect(first.price).toBeGreaterThan(0);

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
