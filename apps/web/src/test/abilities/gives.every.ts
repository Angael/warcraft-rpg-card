/**
 * Why: what an ability gives beside numbers: another ability, a book, a circle, a resource, points, a cheaper or longer
 * reaching ability. Each such grant is taken away for a moment, and the sheet has to notice: an ability is not there, a
 * pool is gone, a price goes back to the printed one.
 * Use in: `pnpm test:abilities`.
 */
import { changedWords, reword } from "@/domain/abilities/changedText";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { usesOf } from "@/domain/abilities/use/uses";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { handbookSchoolOf, isOfType } from "@/domain/engine/handbookUnlocks";
import { offeredTalentLevels } from "@/domain/engine/progression";
import type { Character } from "@/types/character";
import {
  type Grant,
  HANDBOOK_GRANTS,
  type SituationId,
  choiceKey,
  isStatGrant,
} from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import {
  ENTRY_IDS,
  loaded,
  nameOf,
  neededBy,
  ownerOf,
  withCondition,
  withoutGrant,
} from "./owner";

type Inner = Exclude<Grant, { kind: "choice" }>;
interface Given {
  id: string;
  grant: Inner;
  pick?: { key: string; option: string };
}

const given: Given[] = ENTRY_IDS.flatMap((id) =>
  (HANDBOOK_GRANTS.grants[id] ?? []).flatMap((grant): Given[] =>
    grant.kind === "choice"
      ? grant.options.flatMap((option) =>
          option.grants.map((inner) => ({
            id,
            grant: inner as Inner,
            pick: { key: choiceKey(id, grant.id), option: option.id },
          })),
        )
      : [{ id, grant }],
  ),
).filter(({ grant }) => !isStatGrant(grant) && !grant.kind.startsWith("skill"));

const BOUGHT = ENTRY_IDS.filter((id) => handbookSchoolOf(id));

/** An ability the change is about, one whose price it can be seen on. */
const changedBy = (grant: Inner): string[] => {
  if (grant.kind === "modifyAbility" || grant.kind === "abilityLoss")
    return [grant.abilityId];
  if (grant.kind === "abilityChance" && grant.strikeOnly)
    return ["ability:orez:heroiczny_cios"];
  if (grant.kind === "abilityChance" && grant.abilityId)
    return [grant.abilityId];
  if (grant.kind !== "modifySchool") return [];
  // Its own books, or for "all books" enough of any.
  const books =
    "schoolIds" in grant && grant.schoolIds
      ? grant.schoolIds
      : "schoolId" in grant && grant.schoolId
        ? [grant.schoolId]
        : undefined;
  return BOUGHT.filter((id) => {
    const book = handbookSchoolOf(id);
    return (
      book &&
      (!books || (books as readonly string[]).includes(book)) &&
      (!grant.ofType || isOfType(id, grant.ofType))
    );
  }).filter(
    (id, index, all) =>
      // A few of each book are enough.
      all
        .slice(Math.max(0, index - 4), index)
        .filter((it) => handbookSchoolOf(it) === handbookSchoolOf(id)).length <
        4 || Boolean(books),
  );
};

const ownerWith = ({ id, grant, pick }: Given): Character => {
  const when = "when" in grant ? grant.when : undefined;
  const owner = ownerOf(id, [
    ...neededBy(when),
    ...changedBy(grant).filter((it) => it.startsWith("ability:")),
  ]);
  if (pick) owner.grantChoices = { [pick.key]: pick.option };
  return withCondition(loaded(owner), when);
};

/** What the sheet knows about the character apart from where it comes from. */
const seen = (character: Character, situation?: SituationId) => {
  const derived = deriveCharacter({ ...character }, situation);
  return JSON.stringify([
    derived.abilities,
    derived.lostAbilities,
    derived.abilityPointPools,
    derived.unlockedSchools,
    derived.schoolMaxCircle,
    derived.lostSchools,
    derived.refundedSchools,
    derived.schoolCircles,
    derived.schoolChance,
    derived.abilityChance,
    derived.alchemyFreeRecipeSlots,
    derived.resources,
    derived.points,
    offeredTalentLevels({ ...character }),
  ]);
};

const isHidden = (
  id: string,
  grant: Extract<Inner, { kind: "schoolAccess" }>,
) =>
  (HANDBOOK_GRANTS.grants[id] ?? []).some(
    (it) =>
      it.kind === "schoolAccess" &&
      it !== grant &&
      it.schoolId === grant.schoolId &&
      (it.maxCircle ?? 3) > (grant.maxCircle ?? 3),
  );

describe("a grant is seen on the sheet", () => {
  const list = given.filter(
    ({ id, grant }) =>
      // Resources have a test of their own below.
      grant.kind !== "pool" &&
      // A higher circle of the same book hides the lower one.
      !(grant.kind === "schoolAccess" && isHidden(id, grant)),
  );
  it.each(
    list.map(
      (it) =>
        [
          `${nameOf(it.id)}: ${JSON.stringify(it.grant).slice(0, 200)}`,
          it,
        ] as const,
    ),
  )("%s", (_name, it) => {
    const owner = ownerWith(it);
    const now = "when" in it.grant ? it.grant.when?.situation : undefined;
    const without = withoutGrant(it.id, it.grant, () => seen(owner, now));
    expect(seen(owner, now) === without).toBe(false);
  });
});

describe("a given ability is owned", () => {
  const abilities = given.flatMap((it) =>
    it.grant.kind === "ability"
      ? [
          [
            `${nameOf(it.id)} gives ${nameOf(it.grant.abilityId)}`,
            it,
            it.grant.abilityId,
          ] as const,
        ]
      : [],
  );
  it.each(abilities)("%s", (_name, it, abilityId) => {
    expect(
      deriveCharacter(ownerWith(it)).abilities[abilityId]?.grantedBy.length,
    ).toBeGreaterThan(0);
  });
});

describe("a given resource is there, with a maximum", () => {
  const pools = given.flatMap((it) =>
    it.grant.kind === "pool"
      ? [
          [
            `${nameOf(it.id)}: ${it.grant.resource}`,
            it,
            it.grant.resource,
          ] as const,
        ]
      : [],
  );
  it.each(pools)("%s", (_name, it, resource) => {
    const { resources } = deriveCharacter(ownerWith(it));
    const pool =
      resource === "energyOrRage"
        ? (resources.rage ?? resources.energy)
        : resources[resource];
    expect(pool?.max).toBeGreaterThan(0);
  });
});

describe("a changed price is the one paid", () => {
  const cheaper = given.flatMap((it) => {
    const { grant } = it;
    if (grant.kind !== "modifyAbility" && grant.kind !== "modifySchool")
      return [];
    return (grant.ops ?? []).flatMap((op) =>
      op.op === "addCost" || op.op === "setCost" || op.op === "convertCost"
        ? [[`${nameOf(it.id)}: ${JSON.stringify(op)}`, it, op] as const]
        : [],
    );
  });
  const pricesOf = (character: Character, id: string, resource: string) =>
    usesOf({ ...character }, id).map(
      ({ prices, once }) =>
        (once ?? prices).find((price) => price.resource === resource)?.amount ??
        0,
    );
  it.each(cheaper)("%s", (_name, it, op) => {
    const owner = ownerWith(it);
    const resource = op.op === "convertCost" ? op.from : op.resource;
    const changes = changedBy(it.grant).flatMap((id) => {
      const now = pricesOf(owner, id, resource);
      const was = withoutGrant(it.id, it.grant, () =>
        pricesOf(owner, id, resource),
      );
      return now.flatMap((amount, index) =>
        amount === was[index] ? [] : [{ id, amount, was: was[index] ?? 0 }],
      );
    });
    expect(changes.length, "no price changed").toBeGreaterThan(0);
    for (const { id, amount, was } of changes)
      if (op.op === "addCost")
        expect(amount, id).toBe(Math.max(op.minimum ?? 0, was + op.amount));
      else if (op.op === "setCost") expect(amount, id).toBe(op.amount);
      else expect(amount, id).toBe(0);
  });
});

describe("the maximum a card prints is the one on the bar", () => {
  const printed = given.flatMap(({ id, grant }) =>
    grant.kind === "pool" &&
    grant.formula !== undefined &&
    /^[\dA-Z+/ -]+(?:poziomu[\dA-Z+/ -]*)?$/.test(grant.formula)
      ? [[nameOf(id), id, grant.formula] as const]
      : [],
  );
  it.each(printed)("%s", (_name, id, formula) => {
    const text = handbookAbility(id)?.description ?? "";
    // Once, or the change would touch another number.
    expect(text.split(formula)).toHaveLength(2);
    const derived = deriveCharacter(ownerOf(id));
    const pool = Object.values(derived.resources).find(
      (it) => it && "entryId" in it && it.entryId === id,
    );
    if (!pool) return;
    const raised = {
      ...derived,
      resources: {
        triumph: { ...pool, formula, bonus: { total: 2, parts: [] } },
      },
    };
    const changed = reword(text, changedWords(raised as never, id));
    expect(changed).toContain(
      /^\d+$/.test(formula) ? String(Number(formula) + 2) : `${formula} + 2`,
    );
  });
});
