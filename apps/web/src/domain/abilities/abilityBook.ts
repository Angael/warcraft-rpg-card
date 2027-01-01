/**
 * Why: what the buy book offers (#35): the character's books or the full catalog with each
 * ability's circle, PU price, purchase requirements and access (open, or
 * closed and why: the GM may still allow it, so it can be bought with a warning), from the handbook text index and the engine's
 * book access (unlocked/lost books, max circle, circle III unlocks). Pure, so
 * the rules are tested without React.
 * Use in: AbilityEditorModal.
 * Keep out: store access, UI, v1 catalogs, what the character already owns
 * (components/abilities/abilityEditorEntries.ts).
 */
import {
  type HandbookAbility,
  type HandbookSchoolId,
  allSchoolIds,
  handbookAbility,
  handbookSchool,
  purchasePrice,
  schoolAbilities,
} from "@/domain/abilities/handbookAbilities";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import type { DerivedCharacter } from "@/domain/engine/derive";
import { circleThreeLevel } from "@/domain/engine/handbookUnlocks";
import { progressionOf } from "@/domain/engine/progression";
import { calculatePuPools, generalPuCostOf } from "@/lib/puSpending";
import type { Character } from "@/types/character";
import { bookSchoolIds } from "./bookAccess";
import {
  type PurchaseRequirementContext,
  unmetRequirements,
} from "./purchaseRequirements";

export { bookSchoolIds } from "./bookAccess";

export type OfferState =
  | { kind: "open"; affordable: boolean }
  /** Not for this character by the rules. Never a ban: the sheet warns, and the GM may allow it. */
  | { kind: "locked"; reason: string };

export interface BookOffer {
  ability: HandbookAbility;
  price: number;
  generalPrice: number;
  unmet: { text: string }[];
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
  /** Outside the class's own books. */
  foreign: boolean;
  circles: BookCircle[];
}

export interface AbilityBookInput extends PurchaseRequirementContext {
  /** Handbook class id (`class:mag`). */
  classId: string | undefined;
  /** General PU left to spend. */
  remainingPu: number;
  generalCostOf: (ability: HandbookAbility) => number;
  pickedEntryIds: ReadonlySet<string>;
}

const ROMAN = ["", "I", "II", "III"];
export const circleLabel = (circle: number) =>
  `Krąg ${ROMAN[circle] ?? circle}`;

/**
 * The circle a character may buy in a book (1–3). Krąg III needs a talent or a path that opens it, unless the book's own
 * note gives it at a level (handbook p. 248).
 */
export const maxCircleOf = (
  schoolId: HandbookSchoolId,
  own: boolean,
  derived: Pick<
    DerivedCharacter,
    "level" | "schoolMaxCircle" | "schoolCircles"
  >,
): number => {
  if (derived.schoolCircles[schoolId]?.parts.length) return 3;
  const from = circleThreeLevel(schoolId);
  const reach = own ? (from ? 3 : 2) : (derived.schoolMaxCircle[schoolId] ?? 2);
  return from && derived.level < from ? Math.min(reach, 2) : reach;
};

/** Why a circle above the reach is closed: some open by themselves later. */
const closedReason = (
  schoolId: HandbookSchoolId,
  own: boolean,
  circle: number,
  derived: Parameters<typeof maxCircleOf>[2],
) => {
  const from = circle === 3 && circleThreeLevel(schoolId);
  return from && (own || derived.schoolMaxCircle[schoolId] === 3)
    ? `${circleLabel(circle)} od ${from} poziomu`
    : `${circleLabel(circle)} niedostępny`;
};

/**
 * Whether an ability stands in a circle its open book no longer reaches (the talent that opened Krąg III was changed).
 * A book bought from without access is not judged: that was the player's own choice.
 */
export const isCircleClosed = (
  { schoolId, circle }: Pick<HandbookAbility, "schoolId" | "circle">,
  classId: string | undefined,
  derived: Parameters<typeof maxCircleOf>[2] &
    Parameters<typeof bookSchoolIds>[0]["derived"],
): boolean => {
  const book = bookSchoolIds({ classId, derived }).find(
    (open) => open.schoolId === schoolId,
  );
  return Boolean(
    book && (circle ?? 0) > maxCircleOf(book.schoolId, book.own, derived),
  );
};

/** Capture the sheet state needed to price offers and evaluate purchase warnings. */
export const abilityBookInputOf = (
  character: Character,
  derived: DerivedCharacter = deriveCharacter(character),
  remainingPu = calculatePuPools(character, derived).general.remaining,
): AbilityBookInput => {
  const boughtPuBySchool: AbilityBookInput["boughtPuBySchool"] = {};
  for (const owned of Object.values(derived.abilities)) {
    if (!owned.bought || owned.grantedBy.length) continue;
    const ability = handbookAbility(owned.handbookId);
    if (!ability?.schoolId) continue;
    boughtPuBySchool[ability.schoolId] =
      (boughtPuBySchool[ability.schoolId] ?? 0) +
      purchasePrice(ability, derived);
  }

  return {
    classId: character.classId,
    level: character.experience.level,
    derived,
    remainingPu,
    boughtPuBySchool,
    pickedEntryIds: new Set(
      progressionOf(character).granted.map(({ entryId }) => entryId),
    ),
    generalCostOf: generalPuCostOf(character, derived),
  };
};

export const buildAbilityBook = (
  input: AbilityBookInput,
  scope: "character" | "all" = "character",
): BookSection[] => {
  const reachable = new Set(
    bookSchoolIds(input).map(({ schoolId }) => schoolId),
  );
  const schools = scope === "all" ? allSchoolIds : [...reachable];
  return schools.flatMap((schoolId) => {
    const school = handbookSchool(schoolId);
    if (!school) return [];
    const own = school.classId === input.classId;
    const maxCircle = maxCircleOf(schoolId, own, input.derived);
    const circles = new Map<number, BookOffer[]>();
    for (const ability of schoolAbilities(schoolId)) {
      const circle = ability.circle ?? 0;
      const price = purchasePrice(ability, input.derived);
      const generalPrice = input.generalCostOf(ability);
      const unmet = unmetRequirements(ability, input).map(({ text }) => ({
        text,
      }));
      let state: OfferState;
      if (Object.hasOwn(input.derived.lostAbilities, ability.id))
        state = { kind: "locked", reason: "Utracona" };
      else if (!reachable.has(schoolId))
        state = { kind: "locked", reason: "Księga niedostępna" };
      else if (circle > maxCircle)
        state = {
          kind: "locked",
          reason: closedReason(schoolId, own, circle, input.derived),
        };
      else
        state = {
          kind: "open",
          affordable: generalPrice === 0 || generalPrice <= input.remainingPu,
        };
      const list = circles.get(circle) ?? [];
      list.push({ ability, price, generalPrice, state, unmet });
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
};
