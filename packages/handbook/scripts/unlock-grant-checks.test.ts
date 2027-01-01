/**
 * Fixture tests for ./unlock-grant-checks.ts (through grantIssues). Why: unlock and
 * ability-modification grants are hand data the engine trusts; these pin that each one must be
 * stated in its entry (book, circle III, recipe count, ability name, every op number, rename,
 * verbatim note) and that book-access wording is either granted or explained. The real-data run is
 * entry-checks.test.ts (validate.ts checks the inline grants).
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import type { HandbookEntry } from "../src/types.ts";
import { grantIssues } from "./grant-checks.ts";

const E = (x: Record<string, unknown>) =>
  ({ name: "X", page: 1, text: "", ...x }) as unknown as HandbookEntry;
const BOOKS = [
  E({ id: "class:druid", kind: "class", name: "Druid" }),
  E({ id: "class:szaman", kind: "class", name: "Szaman" }),
  E({
    id: "abilitySchool:powietrze",
    kind: "abilitySchool",
    name: "Powietrze",
    parentId: "class:szaman",
  }),
  E({
    id: "abilitySchool:rownowaga",
    kind: "abilitySchool",
    name: "Równowaga",
    parentId: "class:druid",
  }),
  E({
    id: "ability:odnowienie:orzezwienie",
    kind: "ability",
    name: "Orzeźwienie",
  }),
  E({ id: "ability:dzikosc:forma_kota", kind: "ability", name: "Forma Kota" }),
];
const option = (text: string, name = "Opcja") =>
  E({ id: "pathOption:x", kind: "pathOption", name, text });
const talent = (text: string) => E({ id: "talent:x", kind: "talent", text });
const check = (
  entry: HandbookEntry,
  grants: unknown[],
  unlockNotGrants: Record<string, string> = {},
) =>
  grantIssues(
    { grants: { [entry.id]: grants }, notGrants: {}, unlockNotGrants },
    new Map([...BOOKS, entry].map((e) => [e.id, e])),
  );

const access = (maxCircle?: number) => ({
  kind: "schoolAccess",
  schoolId: "abilitySchool:powietrze",
  ...(maxCircle ? { maxCircle } : {}),
});

test("school access must name the book (or its old name) and speak of access", () => {
  const moc = option(
    "zyskujesz dostęp do 1-wszego i 2giego kręgu Księgi Wiatru Szamana.",
  );
  assert.deepEqual(check(moc, [access()]), []);
  assert.match(
    check(option("zyskujesz dostęp do Księgi Ognia."), [access()]).join(),
    /does not name the book/,
  );
  assert.match(
    check(option("Księga Powietrza jest piękna."), [access()]).join(),
    /never speaks of access|no school grant/,
  );
  assert.match(
    check(option("zyskujesz dostęp do Księgi Powietrza."), [access(1)]).join(),
    /circle I/,
  );
});

test("circle III and loss need their own wording", () => {
  const circle = {
    kind: "schoolCircle",
    schoolId: "abilitySchool:rownowaga",
    circle: 3,
  };
  assert.deepEqual(
    check(talent("pozwala na wykupienie zdolności Kręgu III typu Równowagi."), [
      circle,
    ]),
    [],
  );
  assert.match(
    check(talent("pozwala na wykupienie zdolności Równowagi."), [
      circle,
    ]).join(),
    /circle III/,
  );
  const loss = { kind: "schoolLoss", schoolId: "abilitySchool:rownowaga" };
  assert.deepEqual(
    check(option("tracisz dostęp do zdolności z Księgi Równowagi Druida."), [
      loss,
    ]),
    [],
  );
  assert.match(
    check(option("zyskujesz dostęp do Księgi Równowagi."), [loss]).join(),
    /losing/,
  );
});

test("book access wording without a school grant must be explained, and the reason must not go stale", () => {
  const entry = option("Jeśli X, zyskujesz dostęp do Księgi Powietrza.");
  assert.match(
    check(entry, [
      { kind: "ability", abilityId: "ability:odnowienie:orzezwienie" },
    ]).join(),
    /no school grant/,
  );
  assert.deepEqual(
    check(option("Jeśli X, zyskujesz dostęp do Księgi Powietrza."), []).length,
    2,
  ); // empty array + missing
  assert.ok(
    !check(entry, [], { "pathOption:x": "conditional" }).some((m) =>
      m.includes("no school grant"),
    ),
  );
  assert.match(
    check(option("+2 INT"), [], { "pathOption:x": "conditional" }).join(),
    /stale/,
  );
  // Armor and resources are not books.
  assert.deepEqual(
    check(option("Tracisz dostęp do pancerzy lekkich."), [], {}).filter((m) =>
      m.includes("no school grant"),
    ),
    [],
  );
});

test("free alchemy recipes: count, circle and a potion must be stated (the option name counts)", () => {
  const grant = { kind: "alchemyFreeRecipes", circle: 2, count: 2 };
  assert.deepEqual(
    check(option("", "+2 wybrane mikstury drugiego poziomu"), [grant]),
    [],
  );
  assert.match(
    check(option("", "+2 wybrane mikstury pierwszego poziomu"), [
      { ...grant, count: 3 },
    ]).join(),
    /never states 3/,
  );
});

test("modifyAbility: the ability, every op number, the rename and a verbatim note come from the text", () => {
  const symbioza = talent(
    "Orzeźwienia można teraz użyć raz na 5 tur, ale przywraca Energię zarówno sojusznikowi, jak i rzucającemu Druidowi. Usuwa koszt Energii tej zdolności.",
  );
  const grant = {
    kind: "modifyAbility",
    abilityId: "ability:odnowienie:orzezwienie",
    ops: [
      { op: "setCooldown", cooldown: { every: 5, unit: "turn" } },
      { op: "setCost", resource: "energy", amount: 0 },
    ],
    note: "przywraca Energię zarówno sojusznikowi, jak i rzucającemu Druidowi",
  };
  assert.deepEqual(check(symbioza, [grant]), []);
  assert.match(
    check(symbioza, [
      {
        ...grant,
        ops: [{ op: "setCooldown", cooldown: { every: 4, unit: "turn" } }],
      },
    ]).join(),
    /never states 4/,
  );
  assert.match(
    check(symbioza, [{ ...grant, note: "przywraca dużo Energii" }]).join(),
    /not verbatim/,
  );
  assert.match(
    check(symbioza, [
      { ...grant, ops: [{ op: "addCost", resource: "mana", amount: 1 }] },
    ]).join(),
    /unknown resource/,
  );
  assert.match(
    check(talent("Usuwa koszt Energii."), [grant]).join(),
    /does not name "Orzeźwienie"/,
  );
  const kobra = option("„Forma Kota” zmienia się w Formę Kobry.");
  const rename = {
    kind: "modifyAbility",
    abilityId: "ability:dzikosc:forma_kota",
    rename: "Forma Kobry",
  };
  assert.deepEqual(check(kobra, [rename]), []);
  assert.match(
    check(kobra, [{ ...rename, rename: "Forma Żmiji" }]).join(),
    /rename/,
  );
  const transformation = {
    ...rename,
    text: "Przemienia Druida w Formę Kobry.",
  };
  assert.deepEqual(check(kobra, [transformation]), []);
  assert.match(
    check(kobra, [{ ...transformation, rename: undefined }]).join(),
    /needs a rename/,
  );
  assert.match(
    check(kobra, [
      { ...transformation, note: "zmienia się w Formę Kobry" },
    ]).join(),
    /already holds the note/,
  );
  assert.match(
    check(kobra, [
      { ...transformation, text: "Przemienia Druida.\nKoszt: brak" },
    ]).join(),
    /stat lines/,
  );
});

test("ability grants on a path option must name the ability; choices may hold unlocks", () => {
  assert.deepEqual(
    check(option("Otrzymujesz zdolność „Orzeźwienie” Druida."), [
      { kind: "ability", abilityId: "ability:odnowienie:orzezwienie" },
    ]),
    [],
  );
  assert.match(
    check(option("Otrzymujesz zdolność „Forma Kota”."), [
      { kind: "ability", abilityId: "ability:odnowienie:orzezwienie" },
    ]).join(),
    /does not name/,
  );
  const choice = (schoolId: string) => ({
    kind: "choice",
    id: "ksiega",
    options: [
      { id: "a", grants: [{ kind: "schoolAccess", schoolId }] },
      {
        id: "b",
        grants: [{ kind: "schoolAccess", schoolId: "abilitySchool:rownowaga" }],
      },
    ],
  });
  const text = "zyskujesz dostęp do wybranej z Ksiąg: Powietrza lub Równowagi.";
  assert.deepEqual(
    check(option(text), [choice("abilitySchool:powietrze")]),
    [],
  );
  assert.match(
    check(option(text), [choice("abilitySchool:nie_ma")]).join(),
    /unknown book/,
  );
});

test("a school chance bonus must name the book and state the amount next to the chance", () => {
  const chance = (amount: number) => ({
    kind: "schoolChance",
    schoolId: "abilitySchool:rownowaga",
    amount,
  });
  const guardian = talent(
    "Zwiększa szansę na sukces wszystkich zdolności typu Równowagi o 5.",
  );
  assert.deepEqual(check(guardian, [chance(5)]), []);
  assert.match(check(guardian, [chance(10)])[0]!, /success chance with \+10/);
  // "tego typu" after the book is named earlier in the text.
  assert.deepEqual(
    check(
      talent(
        "Mistrz zdolności typu Równowaga. Zwiększa szansę na sukces umiejętności tego typu o +5.",
      ),
      [chance(5)],
    ),
    [],
  );
  assert.match(
    check(talent("Zwiększa szansę na sukces wszystkich zdolności o 5."), [
      chance(5),
    ])[0]!,
    /does not name the book/,
  );
  assert.match(
    check(guardian, [{ ...chance(5), schoolId: "abilitySchool:nope" }])[0]!,
    /unknown book/,
  );
});

test("changed words: printed on the card, with numbers the entry states, and creatures that exist", () => {
  const kota = "ability:dzikosc:forma_kota";
  const glands = option("zwiększa obrażenia Jadu Węża do 1d6.");
  const kobra = E({
    id: "pathOption:kobra",
    kind: "pathOption",
    text: "„Forma Kota” zmienia się w Formę Kobry.",
  });
  const issues = (change: Record<string, unknown>) =>
    grantIssues(
      {
        grants: {
          [kobra.id]: [
            {
              kind: "modifyAbility",
              abilityId: kota,
              rename: "Forma Kobry",
              text: "Zadaje 1d4 prawdziwych obrażeń.",
            },
          ],
          [glands.id]: [{ kind: "modifyAbility", abilityId: kota, ...change }],
        },
        notGrants: {},
        unlockNotGrants: {},
      },
      new Map([...BOOKS, kobra, glands].map((e) => [e.id, e])),
    );
  const words = [{ was: "1d4 prawdziwych", now: "1d6 prawdziwych" }];
  assert.deepEqual(issues({ words }), []);
  assert.match(
    issues({ words: [{ was: "1d8", now: "1d6" }] }).join(),
    /"1d8" is not printed/,
  );
  assert.match(
    issues({ words: [{ was: "1d4", now: "2d6" }] }).join(),
    /never states 2d6/,
  );
  assert.match(
    issues({
      words,
      summons: [{ text: "3 Węże", creatures: ["creature:nikt"], count: 3 }],
    }).join(),
    /not in the changed text.*creature:nikt is not a creature/,
  );
});

test("a modification may be a note only (a duration the mechanics have no field for)", () => {
  const lasting = option(
    "trucizny wyprodukowane przez „Orzeźwienie” utrzymują się przez godzinę.",
  );
  const note = (text: string) => ({
    kind: "modifyAbility",
    abilityId: "ability:odnowienie:orzezwienie",
    note: text,
  });
  assert.deepEqual(check(lasting, [note("utrzymują się przez godzinę")]), []);
  assert.match(
    check(lasting, [note("utrzymują się przez dzień")])[0]!,
    /not verbatim/,
  );
  assert.match(
    check(lasting, [
      { kind: "modifyAbility", abilityId: "ability:odnowienie:orzezwienie" },
    ])[0]!,
    /needs ops, a rename or a note/,
  );
});

test("ability-or-points must name the ability, state the PU and the 'already own it' condition", () => {
  const grant = {
    kind: "abilityOrPoints",
    abilityId: "ability:odnowienie:orzezwienie",
    pool: "generalPu",
    amount: 2,
  };
  const ok = option(
    "otrzymujesz zdolność „Orzeźwienie” (jeśli już ją posiadasz, otrzymujesz zamiast tego +2 PU).",
  );
  assert.deepEqual(check(ok, [grant]), []);
  const noCondition = option("otrzymujesz zdolność „Orzeźwienie” i +2 PU.");
  assert.match(check(noCondition, [grant]).join(), /condition/);
  const wrongAmount = option(
    "otrzymujesz zdolność „Orzeźwienie” (jeśli już ją posiadasz, odzyskujesz 3 PU).",
  );
  assert.match(check(wrongAmount, [grant]).join(), /never states 2 PU/);
  assert.match(
    check(ok, [{ ...grant, abilityId: "ability:nope" }]).join(),
    /unknown ability/,
  );
});

test("ability-or-points accepts a refund when the character owns the ability", () => {
  const grant = {
    kind: "abilityOrPoints",
    abilityId: "ability:odnowienie:orzezwienie",
    pool: "generalPu",
    amount: 2,
  };
  assert.deepEqual(
    check(
      option(
        "Postać zyskuje zdolność „Orzeźwienie” (jeśli ją posiada, refunduje 2 PU).",
      ),
      [grant],
    ),
    [],
  );
  assert.match(
    check(
      option(
        "Postać zyskuje zdolność „Orzeźwienie” (jeśli jej użyje, refunduje 2 PU).",
      ),
      [grant],
    ).join(),
    /condition/,
  );
});

test("restricted ability points need a stated amount and PU, and valid restrictions", () => {
  const grant = {
    kind: "abilityPoints",
    amount: 2,
    schoolIds: ["abilitySchool:powietrze"],
    maxCircle: 1,
    activeOnly: true,
  };
  const entry = option(
    "Otrzymujesz 2 PU na aktywne zdolności I Kręgu Powietrza.",
  );
  assert.deepEqual(check(entry, [grant]), []);
  assert.deepEqual(check(entry, [{ kind: "abilityPoints", amount: 2 }]), []);
  const growing = {
    kind: "abilityPoints",
    amount: 0,
    per: { of: "skill:mistycyzm", every: 1 },
  };
  const mystic = option("za każdy poziom „Mistycyzmu” otrzymujesz 1 PU");
  assert.deepEqual(check(mystic, [growing]), []);
  assert.match(check(entry, [growing]).join(), /never states/);
  assert.match(
    check(mystic, [{ ...growing, per: { of: "skill:mistycyzm" } }]).join(),
    /every must be/,
  );
  assert.match(
    check(entry, [{ ...grant, amount: 3 }]).join(),
    /never states 3 PU/,
  );
  assert.match(
    check(option("Otrzymujesz 2 punkty."), [grant]).join(),
    /never states 2 PU/,
  );
  assert.match(
    check(entry, [{ ...grant, amount: 0 }]).join(),
    /amount must be positive/,
  );
  assert.match(
    check(entry, [{ ...grant, schoolIds: ["abilitySchool:missing"] }]).join(),
    /unknown book/,
  );
  assert.match(
    check(entry, [{ ...grant, schoolIds: "abilitySchool:powietrze" }]).join(),
    /schoolIds must be an array/,
  );
  assert.match(
    check(entry, [{ ...grant, maxCircle: 3 }]).join(),
    /maxCircle must be 1 or 2/,
  );
  assert.match(
    check(entry, [{ ...grant, activeOnly: false }]).join(),
    /activeOnly must be true/,
  );
});

test("ability loss needs a known ability, its name and loss wording", () => {
  const grant = {
    kind: "abilityLoss",
    abilityId: "ability:odnowienie:orzezwienie",
  };
  const entry = option("Tracisz dostęp do zdolności „Orzeźwienie”.");
  assert.deepEqual(check(entry, [grant]), []);
  assert.match(
    check(entry, [{ ...grant, abilityId: "ability:missing" }]).join(),
    /unknown ability/,
  );
  assert.match(
    check(option("Tracisz dostęp do zdolności „Forma Kota”."), [grant]).join(),
    /does not name/,
  );
  assert.match(
    check(option("Otrzymujesz „Orzeźwienie”."), [grant]).join(),
    /never speaks of losing/,
  );
});

test("school loss accepts an explicit refund", () => {
  const entry = option(
    "Tracisz dostęp do Księgi Równowagi i odzyskujesz wydane PU.",
  );
  const grant = {
    kind: "schoolLoss",
    schoolId: "abilitySchool:rownowaga",
    refund: true,
  };
  assert.deepEqual(check(entry, [grant]), []);
  assert.match(
    check(entry, [{ ...grant, refund: false }]).join(),
    /refund must be true/,
  );
});

test("global ability chance requires a stated amount in a chance clause", () => {
  const entry = talent("Zwiększa szansę na sukces wszystkich zdolności o 10.");
  const grant = { kind: "abilityChance", amount: 10 };
  assert.deepEqual(check(entry, [grant]), []);
  assert.match(
    check(entry, [{ ...grant, amount: 1 }]).join(),
    /no clause speaks of success chance/,
  );
  assert.match(
    check(talent("Otrzymujesz 10 PU."), [grant]).join(),
    /no clause speaks of success chance/,
  );
  assert.match(
    check(entry, [{ ...grant, amount: 0 }]).join(),
    /amount must be a non-zero integer/,
  );
});

test("book modifications require a known and named book and a verbatim note", () => {
  const note = "Zdolności Księgi Powietrza kosztują Gniew zamiast Energii.";
  const entry = talent(note);
  const op = { op: "convertCost", from: "energy", to: "rage" };
  const grant = {
    kind: "modifySchool",
    schoolId: "abilitySchool:powietrze",
    ops: [op],
  };
  assert.deepEqual(check(entry, [{ ...grant, note }]), []);
  assert.deepEqual(check(entry, [{ ...grant, ops: undefined, note }]), []);
  assert.match(
    check(entry, [{ ...grant, schoolId: "abilitySchool:missing" }]).join(),
    /unknown book/,
  );
  assert.match(
    check(talent("Zdolności kosztują Gniew zamiast Energii."), [grant]).join(),
    /does not name the book/,
  );
  assert.match(
    check(entry, [{ ...grant, note: "Zdolności kosztują Gniew." }]).join(),
    /note is not verbatim/,
  );
  assert.match(check(entry, [{ ...grant, ops: [] }]).join(), /non-empty array/);
  for (const resource of ["from", "to"])
    assert.match(
      check(entry, [{ ...grant, ops: [{ ...op, [resource]: "mana" }] }]).join(),
      /unknown resource mana/,
    );
});

test("school chance accepts a bonus to all abilities of the stated book", () => {
  const grant = {
    kind: "schoolChance",
    schoolId: "abilitySchool:powietrze",
    amount: 5,
  };
  assert.deepEqual(
    check(
      option(
        "Księga Powietrza daje bonus +5 do wszystkich zdolności z tej księgi.",
      ),
      [grant],
    ),
    [],
  );
  assert.match(
    check(
      option(
        "Księga Powietrza daje bonus +5 do wybranej zdolności z tej księgi.",
      ),
      [grant],
    ).join(),
    /no clause speaks of success chance with \+5/,
  );
});

test("receiving the remaining second circles grants access through circle II", () => {
  const receive = option("Otrzymujesz II Kręgi pozostałych ksiąg Szamana.");
  assert.deepEqual(check(receive, [access(2)]), []);
  assert.match(check(receive, [access(1)]).join(), /never speaks of access/);
});

test("school success chance accepts an explicit percentage, not critical chance", () => {
  const grant = {
    kind: "schoolChance",
    schoolId: "abilitySchool:powietrze",
    amount: 5,
  };
  assert.deepEqual(
    check(
      option("Zwiększa szansę na sukces zdolności z Księgi Powietrza o 5%."),
      [grant],
    ),
    [],
  );
  assert.match(
    check(
      option(
        "Zwiększa szansę na trafienie krytyczne zdolności z Księgi Powietrza o 5%.",
      ),
      [grant],
    ).join(),
    /no clause speaks of success chance/,
  );
});

test("circle III accepts the ordinal after the circle noun", () => {
  const grant = {
    kind: "schoolCircle",
    schoolId: "abilitySchool:rownowaga",
    circle: 3,
  };
  assert.deepEqual(
    check(option("Zyskujesz dostęp do kręgu trzeciego Księgi Równowagi."), [
      grant,
    ]),
    [],
  );
  assert.match(
    check(option("Zyskujesz dostęp do kręgu drugiego Księgi Równowagi."), [
      grant,
    ]).join(),
    /never names circle III/,
  );
});

test("circle III accepts the dotted numeral immediately before the circle noun", () => {
  const grant = {
    kind: "schoolCircle",
    schoolId: "abilitySchool:rownowaga",
    circle: 3,
  };
  assert.deepEqual(
    check(option("Zyskujesz dostęp do zdolności 3. Kręgu Równowagi."), [grant]),
    [],
  );
  assert.match(
    check(option("Zyskujesz dostęp do 3. Równowaga daje Krąg II."), [
      grant,
    ]).join(),
    /never names circle III/,
  );
});

test("school loss accepts an explicit prohibition on using its abilities", () => {
  const grant = { kind: "schoolLoss", schoolId: "abilitySchool:rownowaga" };
  assert.deepEqual(
    check(
      option("Uniemożliwia Ci korzystanie ze zdolności Księgi Równowagi."),
      [grant],
    ),
    [],
  );
  assert.match(
    check(option("Umożliwia Ci korzystanie ze zdolności Księgi Równowagi."), [
      grant,
    ]).join(),
    /never speaks of losing it/,
  );
});

test("ability-or-points accepts a refund for an ability the character already has", () => {
  const grant = {
    kind: "abilityOrPoints",
    abilityId: "ability:odnowienie:orzezwienie",
    pool: "generalPu",
    amount: 2,
  };
  assert.deepEqual(
    check(
      option(
        "Postać zyskuje zdolność „Orzeźwienie” (jeśli ją posiada, refunduje 2 PU).",
      ),
      [grant],
    ),
    [],
  );
  assert.match(
    check(
      option(
        "Postać zyskuje zdolność „Orzeźwienie” (jeśli jej potrzebuje, refunduje 2 PU).",
      ),
      [grant],
    ).join(),
    /condition/,
  );
});

test("a row that gives a named ability needs its grant or a reason", () => {
  const gives = option("otrzymujesz zdolność „Orzeźwienie”.");
  const given = {
    kind: "ability",
    abilityId: "ability:odnowienie:orzezwienie",
  };
  assert.match(check(gives, []).join("\n"), /text gives "Orzeźwienie"/);
  assert.deepEqual(check(gives, [given]), []);
  const explained = (reasons: Record<string, string>, entry = gives) =>
    grantIssues(
      {
        grants: {},
        notGrants: {},
        unlockNotGrants: {},
        abilityNotGrants: reasons,
      },
      new Map([...BOOKS, entry].map((e) => [e.id, e])),
    );
  assert.deepEqual(explained({ "pathOption:x": "only as a Lich" }), []);
  assert.match(
    explained({ "pathOption:x": "x" }, option("nic nie daje")).join("\n"),
    /stale/,
  );
});

test("a changed damage must be stated in the text", () => {
  const more = option("„Orzeźwienie” zadaje dodatkowo 1d6 obrażeń.");
  const op = (formula: string) => ({
    kind: "modifyAbility",
    abilityId: "ability:odnowienie:orzezwienie",
    ops: [{ op: "addValue", value: "damage", formula }],
  });
  assert.deepEqual(check(more, [op("1d6")]), []);
  assert.match(check(more, [op("1d8")]).join("\n"), /never states 1d8/);
});
