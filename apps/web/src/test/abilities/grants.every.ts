/**
 * Why: every bonus an ability, a path option or a talent gives has to reach the sheet. For each one a character that owns
 * it is built, its condition is met the way the player does it (the form is switched on with its button, the shield is
 * taken up, Życie falls), and the sheet is compared with the same character without that one bonus. The size of the
 * bonus is counted here from the grant, and the grant itself is checked against the rule's text by
 * `pnpm validate:handbook`. When the condition ends, so must the bonus.
 * Use in: `pnpm test:abilities`.
 */
import { applyUse } from "@/domain/abilities/use/applyUse";
import { usesAt } from "@/domain/abilities/use/useStatus";
import { usesOf } from "@/domain/abilities/use/uses";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import type { Character } from "@/types/character";
import {
  type ChoiceOptionGrant,
  type Grant,
  type GrantScale,
  HANDBOOK_GRANTS,
  PERMANENT_FORMS,
  type SituationId,
  choiceKey,
  isStatGrant,
} from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import {
  ENTRY_IDS,
  NOW,
  later,
  loaded,
  nameOf,
  neededBy,
  numbersOf,
  ownerOf,
  withCondition,
  withCounted,
  withoutGrant,
} from "./owner";

interface Given {
  id: string;
  grant: Exclude<Grant, { kind: "choice" }>;
  /** The option it comes from, and when that choice is there at all. */
  pick?: { key: string; option: string };
}

const given: Given[] = ENTRY_IDS.flatMap((id) =>
  (HANDBOOK_GRANTS.grants[id] ?? []).flatMap((grant): Given[] =>
    grant.kind === "choice"
      ? grant.options.flatMap((option) =>
          option.grants.map((inner: ChoiceOptionGrant) => ({
            id,
            grant: inner,
            pick: { key: choiceKey(id, grant.id), option: option.id },
          })),
        )
      : [{ id, grant }],
  ),
);

/** The character that has the grant and meets its condition, and the same one before it did. */
const ready = ({ id, grant, pick }: Given) => {
  const when = "when" in grant ? grant.when : undefined;
  const owner = ownerOf(
    id,
    neededBy(when, "resource" in grant ? grant.resource : undefined),
  );
  if (pick) owner.grantChoices = { [pick.key]: pick.option };
  const before = withCounted(
    loaded(owner),
    "per" in grant ? grant.per : undefined,
  );
  return { before, after: withCondition(before, when), when };
};

const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;

const change = (
  character: Character,
  { id, grant }: Given,
  situation?: SituationId,
) => {
  const numbers = numbersOf(character, situation);
  const without = withoutGrant(id, grant, () =>
    numbersOf({ ...character }, situation),
  );
  return Object.fromEntries(
    [...new Set([...Object.keys(numbers), ...Object.keys(without)])].flatMap(
      (key) => {
        const by = (numbers[key] ?? 0) - (without[key] ?? 0);
        return near(by, 0) ? [] : [[key, by]];
      },
    ),
  );
};

/** "1/20 STA" of this character; undefined for what is counted from purchases and quests. */
const grown = (
  per: GrantScale | undefined,
  character: Character,
): number | undefined => {
  if (!per) return 0;
  const { characteristics, skills } = deriveCharacter(character);
  const value =
    per.of in characteristics
      ? characteristics[per.of as keyof typeof characteristics].total
      : per.of === "level"
        ? character.experience.level
        : per.of === "madness"
          ? character.madness
          : per.of.startsWith("skill:")
            ? (skills[per.of as keyof typeof skills]?.rank ?? 0)
            : undefined;
  if (value === undefined) return undefined;
  const steps = Math.floor(value / per.every) * (per.times ?? 1);
  return per.max === undefined ? steps : Math.min(per.max, steps);
};

/** The name in numbersOf and the size of what a numeric bonus should change. */
const expected = (
  grant: Given["grant"],
  character: Character,
): Record<string, number | undefined> | undefined => {
  if (grant.kind === "movement") {
    const { movement, charge, run } = grant;
    return { movement, charge, run };
  }
  if (grant.kind === "skillRankIncrease")
    return { [`rank:${grant.skillId}`]: undefined };
  if (grant.kind === "characteristicChoice") return undefined;
  if (!isStatGrant(grant) && grant.kind !== "skillChance") return undefined;
  const by = grown("per" in grant ? grant.per : undefined, character);
  const size = by === undefined ? undefined : grant.amount + by;
  switch (grant.kind) {
    case "characteristic":
      return { [grant.stat]: size };
    case "resourceMax":
      return { [`max:${grant.resource}`]: size };
    case "points":
      return { [`points:${grant.pool}`]: undefined };
    case "skillChance":
      return { [`chance:${grant.skillId}`]: size };
    case "derivedStat":
      return { [grant.stat]: size };
    default:
      return { [grant.kind]: size };
  }
};

const isNumeric = ({ grant }: Given) =>
  isStatGrant(grant) || grant.kind.startsWith("skill");

describe("a numeric bonus is on the sheet", () => {
  it.each(
    given
      .filter(isNumeric)
      .map(
        (it) => [`${nameOf(it.id)}: ${JSON.stringify(it.grant)}`, it] as const,
      ),
  )("%s", (_name, it) => {
    const { grant } = it;
    const { before, after, when } = ready(it);
    const wanted = expected(grant, after);
    if (grant.kind === "characteristicChoice") {
      const key = choiceKey(it.id, grant.id);
      const picked = {
        ...after,
        grantChoices: { ...after.grantChoices, [key]: "CHA" },
      };
      expect(change(picked, it).CHA).toBe(grant.amount);
      return;
    }
    if (grant.kind === "skillRank") {
      // Another entry may give the same rank: then this one adds nothing.
      const rank = numbersOf(after)[`rank:${grant.skillId}`];
      expect(rank).toBeGreaterThanOrEqual(grant.rank);
      return;
    }
    const real = change(after, it, when?.situation);
    for (const [key, size] of Object.entries(wanted ?? {})) {
      // A term of a formula ("1/20 STA") is counted together with the formula's own.
      if (grant.kind === "derivedStat" && key === "chargeDamage" && grant.per) {
        expect(real[`${key}:1/${grant.per.of}`]).toBe(grant.per.every);
        continue;
      }
      const by =
        real[key] ??
        Object.entries(real).find(([name]) =>
          name.startsWith(`${key}:1/`),
        )?.[1];
      if (size === undefined) expect(by, key).toBeTruthy();
      else if (!("fixed" in grant)) expect(by ?? 0, key).toBeCloseTo(size);
      else expect(numbersOf(after, when?.situation)[key], key).toBe(size);
    }
    // "W locie" is listed beside the number, never counted into it.
    if (when?.situation && when.situation !== "land")
      expect(change(after, it)).toEqual({});
    const isEnding =
      when?.active || when?.activeStance || when?.gear || when?.share;
    const isAlways =
      when?.gear === "noShield" ||
      when?.gear === "bareChest" ||
      when?.gear === "noLightArmor" ||
      when?.share?.from ||
      PERMANENT_FORMS.some(
        ({ one, by }) => one === when?.active && by === it.id,
      );
    if (isEnding && !isAlways) expect(change(before, it)).toEqual({});
  });
});

describe("what is switched on ends", () => {
  const forms = [
    ...new Set(
      given.flatMap(({ grant }) =>
        "when" in grant ? (grant.when?.active ?? []) : [],
      ),
    ),
  ];
  it.each(forms.map((id) => [nameOf(id), id] as const))("%s", (_name, id) => {
    const base = loaded(ownerOf(id));
    const use = usesOf(base, id).find(({ stays }) => stays);
    if (!use) throw new Error("no button");
    const on = applyUse(base, use, "success", [], NOW).character;
    // It survives a reload, and turning it off brings the old numbers back.
    expect(characterFromSave(toSave(on)).uses?.[use.key]?.on).toBeTruthy();
    const off = applyUse(on, use, "ended", [], NOW).character;
    expect(numbersOf(off)).toEqual(numbersOf(base));
    const { turns, minutes } = use.stays ?? {};
    if (turns) {
      expect(usesAt(on.uses, later(turns - 1))?.[use.key]?.on).toBeTruthy();
      expect(usesAt(on.uses, later(turns))?.[use.key]?.on).toBeUndefined();
    }
    if (minutes)
      expect(
        usesAt(on.uses, { clock: NOW.clock + minutes, day: NOW.day })?.[use.key]
          ?.on,
      ).toBeUndefined();
  });
});

describe("a stance stays after a reload", () => {
  const stances = [
    ...new Set(
      given.flatMap(({ grant }) =>
        "when" in grant ? (grant.when?.activeStance ?? []) : [],
      ),
    ),
  ];
  it.each(stances.map((id) => [nameOf(id), id] as const))("%s", (_name, id) => {
    const base = loaded(ownerOf(id));
    const [use] = usesOf(base, id);
    if (!use) throw new Error("no button");
    const on = applyUse(base, use, "success", [], NOW).character;
    expect(characterFromSave(toSave(on)).activeStanceId).toBe(id);
    const off = applyUse(on, use, "ended", [], NOW).character;
    expect(numbersOf(off)).toEqual(numbersOf(base));
  });
});
