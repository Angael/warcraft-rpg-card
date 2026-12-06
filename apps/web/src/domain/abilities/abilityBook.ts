/**
 * Why: what the buy book offers (#35): the character's books with each
 * ability's circle, PU price, purchase requirements and state (owned, open,
 * locked and why, affordable), from the handbook text index and the engine's
 * book access (unlocked/lost books, max circle, circle III unlocks). Pure, so
 * the rules are tested without React.
 * Use in: AbilityEditorModal / AbilityBookBrowser.
 * Keep out: store access, UI, v1 catalogs.
 */
import {
  type HandbookAbility,
  type HandbookSchoolId,
  classSchoolIds,
  handbookSchool,
  schoolAbilities,
} from "@/domain/abilities/handbookAbilities";
import type { DerivedCharacter } from "@/domain/engine/derive";

/**
 * Classes whose own books open Krąg III only through an unlock (a talent or
 * path "pozwala na wykupienie zdolności Kręgu III"); the other classes buy
 * their own Krąg III freely (class pages of the handbook).
 */
export const CIRCLE_III_BY_UNLOCK_CLASSES: readonly string[] = [
  "class:wojownik",
  "class:lotr",
  "class:druid",
  "class:mag",
];

export type OfferState =
  | { kind: "owned" }
  | { kind: "open"; affordable: boolean }
  | { kind: "locked"; reason: string };

export interface BookOffer {
  ability: HandbookAbility;
  price: number;
  state: OfferState;
}

export interface BookCircle {
  circle: number;
  /** The book's note under this circle's header (unlock rules), verbatim. */
  note?: string;
  offers: BookOffer[];
}

export interface BookSection {
  schoolId: HandbookSchoolId;
  name: string;
  /** Opened by a grant, not one of the class's own books. */
  foreign: boolean;
  circles: BookCircle[];
}

export interface AbilityBookInput {
  /** Handbook class id (`class:mag`). */
  classId: string | undefined;
  level: number;
  derived: Pick<
    DerivedCharacter,
    "unlockedSchools" | "lostSchools" | "schoolMaxCircle" | "schoolCircles"
  >;
  /** Handbook ids the character already has. */
  ownedIds: ReadonlySet<string>;
  /** General PU left to spend. */
  remainingPu: number;
}

const ROMAN = ["", "I", "II", "III"];
export const circleLabel = (circle: number) =>
  `Krąg ${ROMAN[circle] ?? circle}`;

/** The circle a character may buy in a book (1–3). */
export const maxCircleOf = (
  schoolId: HandbookSchoolId,
  own: boolean,
  classId: string | undefined,
  derived: AbilityBookInput["derived"],
): number => {
  const circleIii = Boolean(derived.schoolCircles[schoolId]?.parts.length);
  if (own)
    return circleIii || !CIRCLE_III_BY_UNLOCK_CLASSES.includes(classId ?? "")
      ? 3
      : 2;
  return circleIii ? 3 : (derived.schoolMaxCircle[schoolId] ?? 2);
};

/** The character's books: own class books not lost, then opened ones. */
export const bookSchoolIds = (
  input: Pick<AbilityBookInput, "classId" | "derived">,
): { schoolId: HandbookSchoolId; own: boolean }[] => {
  const own = input.classId ? classSchoolIds(input.classId) : [];
  const lost = new Set(Object.keys(input.derived.lostSchools));
  const result = own
    .filter((id) => !lost.has(id))
    .map((schoolId) => ({ schoolId, own: true }));
  for (const id of Object.keys(
    input.derived.unlockedSchools,
  ) as HandbookSchoolId[])
    if (!result.some((entry) => entry.schoolId === id))
      result.push({ schoolId: id, own: own.includes(id) });
  return result;
};

export const buildAbilityBook = (input: AbilityBookInput): BookSection[] =>
  bookSchoolIds(input).flatMap(({ schoolId, own }) => {
    const school = handbookSchool(schoolId);
    if (!school) return [];
    const maxCircle = maxCircleOf(schoolId, own, input.classId, input.derived);
    const circles = new Map<number, BookOffer[]>();
    for (const ability of schoolAbilities(schoolId)) {
      const circle = ability.circle ?? 0;
      const price = ability.puCost;
      let state: OfferState;
      if (input.ownedIds.has(ability.id)) state = { kind: "owned" };
      else if (circle > maxCircle)
        state = {
          kind: "locked",
          reason: `${circleLabel(circle)} niedostępny`,
        };
      else if (ability.minLevel && input.level < ability.minLevel)
        state = { kind: "locked", reason: `Od poziomu ${ability.minLevel}` };
      else state = { kind: "open", affordable: price <= input.remainingPu };
      const list = circles.get(circle) ?? [];
      list.push({ ability, price, state });
      circles.set(circle, list);
    }
    return [
      {
        schoolId,
        name: school.name,
        foreign: !own,
        circles: [...circles.entries()]
          .sort(([a], [b]) => a - b)
          .map(([circle, offers]) => {
            const note =
              school.circleNotes?.[String(circle) as "1" | "2" | "3"];
            return { circle, ...(note ? { note } : {}), offers };
          }),
      },
    ];
  });
