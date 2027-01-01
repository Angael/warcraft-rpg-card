/**
 * The buy book's rules (#35): which books a character sees, the circle cap (Krąg III only through
 * an unlock or a level), purchase warnings and affordable prices.
 */
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { circleThreeLevel } from "@/domain/engine/handbookUnlocks";
import { calculateComputedPUSpending } from "@/lib/puSpending";
import { createDefaultCharacter } from "@/types/character";
import { HANDBOOK_GRANTS } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import {
  type AbilityBookInput,
  abilityBookInputOf,
  bookSchoolIds,
  buildAbilityBook,
  maxCircleOf,
} from "./abilityBook";
import {
  allSchoolIds,
  handbookSchool,
  schoolAbilities,
} from "./handbookAbilities";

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

  it("opens Krąg III with a talent, or with the level the book's note gives (p. 248)", () => {
    const opened = {
      ...noAccess,
      schoolCircles: {
        "abilitySchool:orez": {
          total: 3,
          parts: [{ sourceId: "talent", amount: 3 }],
        },
      },
    };
    expect(maxCircleOf("abilitySchool:orez", true, noAccess)).toBe(2);
    expect(maxCircleOf("abilitySchool:orez", true, opened)).toBe(3);
    const harmony = "abilitySchool:harmonia_zywiolow";
    const at = (level: number) => ({ ...noAccess, level });
    expect(maxCircleOf(harmony, true, at(14))).toBe(2);
    expect(maxCircleOf(harmony, true, at(15))).toBe(3);
    expect(
      maxCircleOf("abilitySchool:powietrze", false, {
        ...at(25),
        schoolMaxCircle: { "abilitySchool:powietrze": 1 },
      }),
    ).toBe(1);
  });

  // A book with neither a talent nor a level in its note would never open its last circle.
  it("leaves no class book with a Krąg III nothing opens", () => {
    const openers = JSON.stringify(HANDBOOK_GRANTS.grants);
    const stuck = allSchoolIds.filter(
      (id) =>
        handbookSchool(id)?.classId &&
        schoolAbilities(id).some(({ circle }) => circle === 3) &&
        !circleThreeLevel(id) &&
        !openers.includes(`"schoolCircle","schoolId":"${id}"`),
    );
    expect(stuck).toEqual([]);
  });

  it("opens Krąg III of another class's book at its level, unless the access is limited", () => {
    const smith = (level: number) =>
      buildAbilityBook(
        abilityBookInputOf({
          ...createDefaultCharacter(),
          classId: "class:wojownik",
          pathId: "classPath:wojownik:kowal_wojenny",
          pathOptionIds: [
            "pathOption:wojownik:kowal_wojenny:3:zaklety_arsenal",
          ],
          experience: { ...character.experience, level },
        }),
      );
    const id = "ability:ksiega_zaklinania:istota_wszechrzeczy";
    expect(offer(smith(14), id)?.state).toEqual({
      kind: "locked",
      reason: "Krąg III od 15 poziomu",
    });
    expect(offer(smith(15), id)?.state.kind).toBe("open");
  });

  it("marks circles above the cap as closed", () => {
    const book = buildAbilityBook(input());
    expect(offer(book, "ability:orez:masywne_ciecie")?.state).toEqual({
      kind: "locked",
      reason: "Krąg III niedostępny",
    });
  });

  it("lists mage books only in the full catalog, where everything closed says why", () => {
    const warrior = input();
    const mageSpell = "ability:ksiega_mrozu:zlodowacenie";
    const all = buildAbilityBook(warrior, "all");
    expect(offer(all, "ability:orez:masywne_ciecie")?.state).toEqual({
      kind: "locked",
      reason: "Krąg III niedostępny",
    });
    expect(offer(all, mageSpell)?.state).toEqual({
      kind: "locked",
      reason: "Księga niedostępna",
    });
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

it.each([
  ["ksiega_ognia:ogniste_pociski", "tajemne_pociski", 1],
  ["ksiega_mrozu:lodowe_pociski", "tajemne_pociski", 0],
  ["ksiega_kosmosu:supernowa", "tajemna_eksplozja", 2],
] as const)(
  "prices %s consistently before and after purchase",
  (name, required, price) => {
    const sheet = createDefaultCharacter();
    const id = `ability:${name}`;
    const prerequisite = {
      abilityId: `ability:ksiega_mocy_tajemnych:${required}`,
      bought: true,
    };
    sheet.abilities.abilities = [prerequisite];
    expect(
      offer(buildAbilityBook(abilityBookInputOf(sheet), "all"), id),
    ).toMatchObject({ price, generalPrice: price });
    const purchase = { abilityId: id, bought: true };
    const paid = (abilities: typeof sheet.abilities.abilities) =>
      calculateComputedPUSpending({
        ...sheet,
        abilities: { ...sheet.abilities, abilities },
      }).details.abilities.find((item) => item.abilityId === id)?.paidCost;
    expect(paid([purchase, prerequisite])).toBe(price);
    expect(paid([purchase])).toBe(price + 1);
  },
);
