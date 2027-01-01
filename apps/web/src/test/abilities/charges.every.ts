/**
 * Why: a charge or points an ability brings („Napięcie”, „Złom”) have to be on the sheet of whoever owns it, with the
 * printed maximum, grow by each thing that makes them grow and go when the rule says. Each rule of
 * packages/handbook › charges.ts is played through the way the game does it: a use, an attack, the end of a turn.
 * Use in: `pnpm test:abilities`.
 */
import {
  type TurnTally,
  afterEvent,
  chargeNow,
  chargesAt,
  dealsDamage,
} from "@/domain/abilities/charges/charges";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import type { Character } from "@/types/character";
import {
  ABILITY_TEXT_INDEX,
  CHARGE_IDS,
  CHARGE_RULES,
  type ChargeGain,
  type ChargeId,
  HANDBOOK_ENTRIES,
  stripLinks,
} from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { ENTRY_IDS, loaded, nameOf, ownerOf } from "./owner";

type At = NonNullable<TurnTally["at"]>;
const PEACE: At = { clock: 0, day: 0, session: 1 };
const turn = (number: number): At => ({ ...PEACE, fight: 1, turn: number });

const holding = (
  character: Character,
  id: ChargeId,
  points: number,
): Character => ({
  ...character,
  resources: {
    ...character.resources,
    custom: character.resources.custom.map((it) =>
      it.id === id ? { ...it, current: Math.min(points, it.max) } : it,
    ),
  },
});
const maxOf = ({ resources }: Character, id: ChargeId) =>
  resources.custom.find((it) => it.id === id)?.max ?? 0;

const LIST = CHARGE_IDS.map((id) => [CHARGE_RULES[id].name, id] as const);

/** "1/5 INT+1/10 PER" of this character, at level 25. */
const count = (formula: number | string, character: Character): number =>
  typeof formula === "number"
    ? formula
    : Math.floor(
        formula.split("+").reduce((sum, part) => {
          const [, up, down, of] =
            /^(\d+)\/(\d+) (.+)$/.exec(part.trim()) ?? [];
          return down
            ? sum +
                (Number(up) *
                  (of === "poziomu"
                    ? 25
                    : deriveCharacter(character).characteristics[of as "INT"]
                        .total)) /
                  Number(down)
            : sum + Number(part);
        }, 0) + 1e-9,
      );

/** The handbook gives no maximum: it is ours, so that the bar has an end. */
const OWN_MAX = new Set<ChargeId>([
  "napiecie",
  "grzmot",
  "sztuczki-kuglarza",
  "postrach",
  "pieczecie",
  "jucha",
  "niezachwiany-obronca",
  "obronca-niewinnych",
  "moc-pomsty",
  "starozytna-sila",
  "przyplyw",
  "flary",
  "zlom",
  "lepszy-zlom",
]);

describe("whoever owns the entry has the charge", () => {
  it.each(
    CHARGE_IDS.flatMap((id) =>
      CHARGE_RULES[id].from.map(
        (from) => [CHARGE_RULES[id].name, nameOf(from), id, from] as const,
      ),
    ),
  )("%s: %s", (_name, _from, id, from) => {
    const owner = loaded(ownerOf(from));
    const { max } = CHARGE_RULES[id];
    if (max === "health") expect(maxOf(owner, id)).toBeGreaterThan(0);
    else if (typeof max === "number") expect(maxOf(owner, id)).toBe(max);
    else expect(maxOf(owner, id)).toBeGreaterThan(0);
    const text =
      HANDBOOK_ENTRIES.find((entry) => entry.id === from)?.text ?? "";
    if (typeof max === "number" && !OWN_MAX.has(id))
      expect(text, "the maximum is in the text").toMatch(
        new RegExp(
          `(?<!\\d)${max}(?!\\d)|${{ 3: "trzy|trzech", 4: "cztery|czterech" }[max] ?? "–––"}`,
        ),
      );
    // Nobody else has it.
    expect(
      chargeNow(loaded(ownerOf("ability:hozeni:malpia_ucieczka")), id),
    ).toBeUndefined();
  });
});

const matching = (
  gain: Extract<ChargeGain, { on: "used" | "failed" | "damage" }>,
) => {
  const { of, only } = gain;
  const [first] = of ?? [];
  const inBook = ENTRY_IDS.filter(
    (id) =>
      !of ||
      of.some((it) => (it.endsWith(":") ? id.startsWith(it) : id === it)),
  );
  const fields = (id: string) => ABILITY_TEXT_INDEX.abilities[id]?.fields ?? {};
  return (
    inBook.find((id) =>
      only === "healing"
        ? Object.keys(fields(id)).some((it) => /leczeni/i.test(it))
        : only === "shot"
          ? /^strzał/.test(stripLinks(fields(id).Typ ?? ""))
          : gain.on === "damage"
            ? dealsDamage(id)
            : true,
    ) ?? first
  );
};

/** What happens in the game that this gain is about. */
const played = (character: Character, gain: ChargeGain): Character => {
  const fighting = chargesAt(chargesAt(character, PEACE), turn(1));
  const use = { spent: 0, takes: [], isSuccess: true, kind: "use" } as const;
  switch (gain.on) {
    case "used":
    case "failed":
    case "damage":
      return afterEvent(fighting, {
        ...use,
        abilityId: matching(gain) ?? "",
        isSuccess: gain.on !== "failed",
        damage: gain.on === "damage" ? 5 : 0,
        times: 1,
      });
    case "attack":
      return afterEvent(gain.inForm ? inForm(fighting) : fighting, {
        kind: "attack",
        with: gain.with === "shot" ? "shot" : "melee",
        damage: gain.hits ? 5 : 0,
      });
    case "lifePaid":
      return afterEvent(fighting, { ...use, abilityId: "", isLifePaid: true });
    case "destiny":
      return afterEvent(fighting, { kind: "destiny" });
    case "turnEnd": {
      const { spent = 0, ifDamaged, ifUsed, inForm: form } = gain;
      const done = form ? inForm(fighting) : fighting;
      return chargesAt(
        {
          ...done,
          tally: {
            ...done.tally,
            spent,
            ...(ifDamaged ? { damaged: true } : {}),
            ...(ifUsed ? { used: true } : {}),
          },
        },
        turn(2),
      );
    }
    case "day":
      return chargesAt(chargesAt(character, PEACE), { ...PEACE, day: 1 });
    case "session":
      return chargesAt(chargesAt(character, PEACE), { ...PEACE, session: 2 });
  }
};
const FORM = "ability:dzikosc:forma_kota";
const inForm = (character: Character): Character => {
  const at = { ...PEACE, fight: 1, turn: 1 };
  return {
    ...character,
    uses: { ...character.uses, [FORM]: { on: { at, paid: at } } },
  };
};

describe("each thing that feeds a charge feeds it", () => {
  const gains = CHARGE_IDS.flatMap((id) =>
    (CHARGE_RULES[id].gains ?? []).map(
      (gain: ChargeGain) =>
        [CHARGE_RULES[id].name, JSON.stringify(gain), id, gain] as const,
    ),
  );
  it.each(gains)("%s: %s", (_name, _gain, id, gain) => {
    const [from = ""] = CHARGE_RULES[id].from;
    const { amount = 1 } = gain;
    const points = (also: string[], start: number) => {
      const owner = holding(loaded(ownerOf(from, also)), id, start);
      return {
        before: start,
        after: chargeNow(played(owner, gain), id) ?? 0,
        max: maxOf(owner, id),
      };
    };
    const size =
      amount === "max"
        ? Number.POSITIVE_INFINITY
        : count(amount, loaded(ownerOf(from)));
    if (size < 0) {
      const { after, max } = points([], 99);
      // A fight that sets it at its start does so here too.
      const from = CHARGE_RULES[id].start ?? max;
      expect(after).toBe(Math.max(0, from + size));
      return;
    }
    // What the fight gives at its start is there anyway.
    const start = CHARGE_RULES[id].start ?? 0;
    const alone = points([], start);
    if (gain.owner && CHARGE_RULES[id].from.includes(gain.owner)) {
      const owner = holding(loaded(ownerOf(gain.owner)), id, 0);
      expect(chargeNow(played(owner, gain), id)).toBe(size);
    } else if (gain.owner) {
      const both = points([gain.owner], start);
      expect(both.after - alone.after).toBe(size);
    } else {
      const others = (CHARGE_RULES[id].gains ?? []).filter(
        (it: ChargeGain) =>
          it !== gain && !it.owner && it.on === gain.on && it.on === "day",
      ).length;
      expect(alone.after).toBe(Math.min(alone.max, start + size + others));
    }
  });
});

describe("charges go when the rule says", () => {
  it.each(LIST)("%s", (_name, id) => {
    const rule = CHARGE_RULES[id];
    const full = holding(loaded(ownerOf(rule.from[0] ?? "")), id, 1);
    const peace = chargesAt(full, PEACE);
    const { until } = rule;
    const left = (at: Partial<At>, from = peace) =>
      chargeNow(chargesAt(from, { ...PEACE, ...at }), id);
    if (typeof until === "object") {
      expect(left({ clock: until.minutes - 1 })).toBe(1);
      expect(left({ clock: until.minutes })).toBe(0);
    }
    if (until === "fight") {
      const fighting = holding(chargesAt(peace, turn(1)), id, 1);
      expect(chargeNow(chargesAt(fighting, PEACE), id)).toBe(0);
    }
    if (until === undefined) {
      expect(left({ clock: 600 })).toBe(1);
      const fighting = holding(chargesAt(peace, turn(1)), id, 1);
      expect(chargeNow(chargesAt(fighting, PEACE), id)).toBe(1);
    }
    if (until === "day" || until === "halfDay")
      expect(left({ clock: 60 })).toBe(1);
    if (
      until === "day" &&
      !rule.gains?.some(({ on }: ChargeGain) => on === "day")
    )
      expect(left({ day: 1 })).toBe(0);
    for (const abilityId of rule.spentBy ?? []) {
      const [one] = abilityId.endsWith(":")
        ? ENTRY_IDS.filter((it) => it.startsWith(abilityId))
        : [abilityId];
      const spent = afterEvent(peace, {
        kind: "use",
        abilityId: one ?? "",
        isSuccess: true,
        spent: 0,
        takes: [],
      });
      expect(chargeNow(spent, id), abilityId).toBe(0);
    }
    if (rule.spentByAttack)
      expect(
        chargeNow(
          afterEvent(peace, { kind: "attack", with: "melee", damage: 3 }),
          id,
        ),
      ).toBe(0);
  });
});
