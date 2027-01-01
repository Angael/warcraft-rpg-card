/**
 * Why: every action of every ability has to cost what the handbook prints, take it from a pool the character really
 * has, rest as long as the rule says, and be taken back whole. Costs and limits are read here straight from the printed
 * text ("Koszt: 3 Gniewu", "raz na 5 tur"), apart from the app's own reading, so the two check each other.
 * Use in: `pnpm test:abilities`.
 */
import { isTransformation } from "@/domain/abilities/abilityTypes";
import {
  applyUse,
  fullPrice,
  priceAfter,
  undoUse,
} from "@/domain/abilities/use/applyUse";
import { abilitiesOn, statusOf } from "@/domain/abilities/use/useStatus";
import {
  type OwnUse,
  inPool,
  usesOf,
  withOption,
} from "@/domain/abilities/use/uses";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import type { Character } from "@/types/character";
import { HANDBOOK_ENTRIES } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { ENTRY_IDS, NOW, later, loaded, nameOf, ownerOf, rich } from "./owner";

const fieldsOf = new Map(
  HANDBOOK_ENTRIES.map((entry) => [
    entry.id,
    ("fields" in entry && entry.fields) || {},
  ]),
);
const textOf = new Map(
  HANDBOOK_ENTRIES.map(({ id, text }) => [id, text ?? ""]),
);

const OWNERS = new Map(
  ENTRY_IDS.map((id) => {
    const owner = rich(id);
    return [id, { owner, uses: usesOf(owner, id) }] as const;
  }),
);
const USED = ENTRY_IDS.filter((id) => OWNERS.get(id)?.uses.length);
const given = (id: string) =>
  OWNERS.get(id) as { owner: Character; uses: OwnUse[] };

/** Each action at each of its prices. */
const waysOf = (use: OwnUse) =>
  use.options
    ? use.options.map((option) => ({
        name: `${use.name} (${option.label})`,
        use: withOption(use, option.id),
        prices: fullPrice(option, use.per?.min ?? 1),
      }))
    : [{ name: use.name, use, prices: fullPrice(use, use.per?.min ?? 1) }];

const WAYS = USED.flatMap((id) =>
  given(id).uses.flatMap((use) =>
    waysOf(use).map((way) => ({ id, owner: given(id).owner, ...way })),
  ),
);
const named = <T extends { id: string; name: string }>(list: T[]) =>
  list.map((it) => [`${nameOf(it.id)} › ${it.name}`, it] as const);

const PRINTED = {
  Energii: "energy",
  Gniewu: "rage",
  Kondycji: "stamina",
  Życia: "health",
  Triumfu: "triumph",
  "Mocy Runicznej": "runicPower",
  "Punktów Przygotowania": "preparation",
} as const;
const COST = new RegExp(
  `^(\\d+) (?:punkt(?:y|ów)? )?(${Object.keys(PRINTED).join("|")})$`,
);

/** "2 Kondycji, 2 Energii" as numbers; undefined when it is more than a plain list. */
const plainCost = (id: string) => {
  const parts = fieldsOf
    .get(id)
    ?.Koszt?.replace(/\.$/, "")
    .split(/, | i | oraz /);
  const read = parts?.map((part) => COST.exec(part.trim()));
  if (!read?.every((it) => it !== null)) return undefined;
  return Object.fromEntries(
    read.map(([, amount, word]) => [
      PRINTED[word as keyof typeof PRINTED],
      Number(amount),
    ]),
  );
};

describe("the price is the printed one", () => {
  const plain = USED.flatMap((id) => {
    const cost = plainCost(id);
    return cost ? [[nameOf(id), id, cost] as const] : [];
  });
  it.each(plain)("%s", (_name, id, cost) => {
    // Things from the backpack are printed in another place.
    const prices = given(id)
      .uses.flatMap(waysOf)
      .map((way) =>
        Object.fromEntries(
          way.prices.map(({ resource, amount }) => [resource, amount]),
        ),
      );
    expect(prices).toContainEqual(expect.objectContaining(cost));
  });
});

/** What a use may change. */
const kept = ({
  resources,
  uses,
  activeStanceId,
  tally,
  gear,
  equipment,
}: Character) => ({
  resources,
  uses,
  activeStanceId,
  tally,
  gear,
  equipment,
});

describe("a use takes its price and gives it back", () => {
  it.each(named(WAYS))("%s", (_name, { owner, use, prices }) => {
    for (const price of prices)
      if (price.amount)
        expect(price.pool, `no pool for ${price.resource}`).toBeDefined();
    for (const result of ["success", "failure"] as const) {
      const { character, undo } = applyUse(owner, use, result, prices, NOW);
      const wanted = new Map<string, number>();
      for (const { pool, amount, resource } of prices) {
        if (!pool) continue;
        const isHalved =
          result === "failure" &&
          !use.fullOnFail &&
          (resource === "energy" || resource === "health");
        wanted.set(
          pool,
          (wanted.get(pool) ?? 0) +
            (isHalved ? Math.floor(amount / 2) : amount),
        );
      }
      expect(
        priceAfter(use, prices, result).every(({ amount }) => amount >= 0),
      ).toBe(true);
      // Charges may also grow with the use: charges.every.ts.
      for (const [pool, amount] of wanted)
        if (!pool.startsWith("custom:"))
          expect(
            inPool(owner, pool as never) - inPool(character, pool as never),
            `${result}: ${pool}`,
          ).toBe(Math.min(amount, inPool(owner, pool as never)));
      expect(kept(undoUse(character, undo))).toEqual(kept(owner));
    }
  });
});

const TIMES = "(raz|dwa razy|trzy razy|\\d+ raz(?:y)?)";
const LIMITS: [RegExp, (count: number) => { every: number; unit: string }][] = [
  [
    new RegExp(`${TIMES} na (\\d+) tur`, "i"),
    (every) => ({ every, unit: "turn" }),
  ],
  [
    new RegExp(`${TIMES} na (?:swoją )?turę`, "i"),
    () => ({ every: 1, unit: "turn" }),
  ],
  [new RegExp(`${TIMES} na walkę`, "i"), () => ({ every: 1, unit: "fight" })],
  [
    new RegExp(`${TIMES} (?:na dzień|dziennie)`, "i"),
    () => ({ every: 1, unit: "day" }),
  ],
];
const COUNT: Record<string, number> = { raz: 1, "dwa razy": 2, "trzy razy": 3 };

/** "raz na 4 tury na cel", "Efekt może aktywować się raz na turę": not about pressing the button again. */
const OTHER = /na cel|na celu|jeden cel|na każdy|aktywować|zadziałać|nastąpić/i;
/** The phrase is about something else in the text. */
const ELSEWHERE: Record<string, string> = {
  "pathOption:kaplan:dziedzic_starozytnych:22:tytaniczny_kolos": "ruch Kolosa",
  "ability:zakazana_ksiega_nekromancji:filakterium":
    "zdolność Lisza po wskrzeszeniu",
  "ability:ksiega_moczarow:forma_zaby": "test połkniętej istoty",
  "ability:gorzelnik:zlamanie_limitu_alkoholizm":
    "darmowy Antałek w czasie działania",
  "ability:harmonia_zywiolow:zasoby_rytualne": "dwa razy od 20. poziomu",
  "ability:ksiega_zmierzchu:zasoby_rytualne": "dwa razy od 20. poziomu",
  "pathOption:mag:arkaniczny_animator:21:burza_materii":
    "ruch przedmiotów w burzy",
  "pathOption:wojownik:zolnierz_upadlych:4:nieuchronna_smierc":
    "dopiero powyżej 75 Szaleństwa",
};

describe("it rests as long as the rule says", () => {
  const limited = USED.flatMap((id) =>
    LIMITS.flatMap(([pattern, of]) => {
      const text = [
        textOf.get(id),
        ...Object.values(fieldsOf.get(id) ?? {}),
      ].join("\n");
      const sentence = text.split(/[.\n]/).find((it) => pattern.test(it)) ?? "";
      if (OTHER.test(sentence) || id in ELSEWHERE) return [];
      const [phrase, times = "", every] = pattern.exec(text) ?? [];
      return phrase
        ? [
            [
              nameOf(id),
              phrase,
              id,
              {
                times: COUNT[times.toLowerCase()] ?? Number.parseInt(times),
                ...of(Number(every)),
              },
            ] as const,
          ]
        : [];
    }),
  );
  it.each(limited)("%s: %s", (_name, _phrase, id, limit) => {
    expect(given(id).uses.flatMap(({ limits }) => limits)).toContainEqual(
      limit,
    );
  });
});

describe("a limited action is ready again on time", () => {
  const limited = WAYS.filter(
    ({ use }) => use.limits.length === 1 && !use.stays && !use.isStance,
  );
  it.each(named(limited))("%s", (_name, { owner, use, prices }) => {
    const [limit] = use.limits as [OwnUse["limits"][number]];
    let character = owner;
    const status = (now = NOW) =>
      statusOf(use, character.uses?.[use.key], now).kind;
    for (let used = 0; used < limit.times; used++) {
      expect(status()).toBe("ready");
      character = applyUse(character, use, "success", prices, NOW).character;
    }
    character = characterFromSave(toSave(character));
    expect(status()).toBe("rest");
    const { every, unit } = limit;
    const wait = {
      turn: (n: number) => later(n),
      fight: (n: number) => ({ ...NOW, fight: 1 + n, turn: 1 }),
      day: (n: number) => ({ ...NOW, day: NOW.day + n }),
      hour: (n: number) => ({ ...NOW, clock: NOW.clock + 60 * n }),
      minute: (n: number) => ({ ...NOW, clock: NOW.clock + n }),
    }[unit];
    if (every > 1) expect(status(wait(every - 1))).toBe("rest");
    expect(status(wait(every))).toBe("ready");
  });
});

describe("one transformation at a time", () => {
  const forms = ENTRY_IDS.filter(isTransformation);
  it("is every shape of the handbook", () => {
    expect(forms.map((id) => id.split(":").at(-1)).sort()).toEqual([
      "duch_wilka",
      "forma_diablozaura",
      "forma_drzewca",
      "forma_jelenia",
      "forma_kota",
      "forma_krokoliszka",
      "forma_morsa",
      "forma_niedzwiedzia",
      "forma_ognistej_wiwerny",
      "forma_wilka",
      "forma_wrony",
      "forma_zaby",
    ]);
  });
  it.each(forms.map((id) => [nameOf(id), id] as const))("%s", (_name, id) => {
    const owner = loaded(ownerOf(id));
    const use = usesOf(owner, id).find(({ stays }) => stays);
    if (!use) throw new Error("no button");
    const at = { at: NOW, paid: NOW };
    const shield = { on: at };
    const before = {
      ...owner,
      uses: Object.fromEntries([
        ...forms.filter((it) => it !== id).map((it) => [it, { on: at }]),
        ["ability:dzikosc:tarcza_zywej_kory", shield],
      ]),
    };
    const on = applyUse(before, use, "success", [], NOW);
    expect(Object.keys(on.character.uses ?? {}).sort()).toEqual(
      [use.key, "ability:dzikosc:tarcza_zywej_kory"].sort(),
    );
    expect(undoUse(on.character, on.undo).uses).toEqual(before.uses);
    const failed = applyUse(before, use, "failure", [], NOW).character;
    expect(abilitiesOn(failed.uses)).toHaveLength(forms.length);
  });
});
