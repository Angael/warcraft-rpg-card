/**
 * Fixture tests for ./grant-checks.ts. Why: inline grants feed the engine; these pin
 * the source check (a grant must be stated in its entry) and the completeness check (a stated rank
 * must be curated or explained), so a loosened matcher fails here. The real-data run is in
 * entry-checks.test.ts (validate.ts checks the inline grants). Run with pnpm --filter @wrpg/handbook test.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import type { HandbookEntry } from "../src/types.ts";
import {
  grantIssues,
  matchSkillName,
  poolGrantIssues,
  skillIndex,
  skillMentions,
  statGrantIssues,
  statStated,
} from "./grant-checks.ts";

const E = (x: Record<string, unknown>) =>
  ({ name: "X", page: 1, text: "", ...x }) as unknown as HandbookEntry;
const skill = (slug: string, name: string, ranks: number) =>
  E({
    id: `skill:${slug}`,
    kind: "skill",
    name,
    category: ranks === 5 ? "basic" : "battle",
    characteristics: [],
    ranks: Array.from({ length: ranks }, (_, i) => ({ rank: i + 1, text: "" })),
  });
const SKILLS = [
  skill("sztuka_przetrwania", "Sztuka Przetrwania", 5),
  skill("sztuka_magiczna", "Sztuka Magiczna", 3),
  skill("sztuki_walki", "Sztuki Walki", 3),
  skill("koncentracja", "Koncentracja", 3),
  skill("zastraszanie_przesluchiwanie", "Zastraszanie & Przesłuchiwanie", 5),
  skill("przeszukiwanie", "Przeszukiwanie", 5),
  skill("pierwsza_pomoc_medycyna", "Pierwsza Pomoc & Medycyna", 5),
  skill("jezdziectwo", "Jeździectwo", 5),
  skill("majsterkowanie", "Majsterkowanie", 5),
  skill("wyczucie_aury", "Wyczucie Aury", 3),
  skill("mistrzostwo_broni_bialej", "Mistrzostwo Broni Białej", 3),
];
const skills = skillIndex(SKILLS);
const mentionsOf = (text: string, extra: Record<string, unknown> = {}) =>
  skillMentions(
    E({ id: "pathOption:x", kind: "pathOption", text, ...extra }),
    skills,
  );
const byId = (...entries: HandbookEntry[]) =>
  new Map([...SKILLS, ...entries].map((entry) => [entry.id, entry]));
const file = (grants: unknown = {}, notGrants: unknown = {}) => ({
  grants,
  notGrants,
});

test("skill names match through inflection and handbook typos, not shared prefixes", () => {
  assert.equal(
    matchSkillName("umiejętnością Sztukę Przetrwania", skills),
    "skill:sztuka_przetrwania",
  );
  assert.equal(matchSkillName("Koncentrację", skills), "skill:koncentracja");
  assert.equal(matchSkillName("Koncentacja", skills), "skill:koncentracja");
  assert.equal(
    matchSkillName("Zastraszenie & Przesłuchiwanie", skills),
    "skill:zastraszanie_przesluchiwanie",
  );
  assert.equal(
    matchSkillName("Pierwsza Pomoc", skills),
    "skill:pierwsza_pomoc_medycyna",
  );
  assert.equal(matchSkillName("Wyczucia Aury", skills), "skill:wyczucie_aury");
  assert.equal(matchSkillName("MBB", skills), "skill:mistrzostwo_broni_bialej");
  assert.equal(matchSkillName("efekt Przeszycie", skills), undefined);
  assert.equal(matchSkillName("natychmiastowe, pierścień", skills), undefined);
  assert.equal(matchSkillName("Sztuka", skills), null);
});

test("mentions read every rank form, links and increase sentences", () => {
  assert.deepEqual(mentionsOf("Otrzymujesz „Jeździectwo (1 i 2)”.").mentions, [
    { skillId: "skill:jezdziectwo", rank: 2, firstRank: 1 },
  ]);
  assert.deepEqual(
    mentionsOf("umiejętność „Jeździectwo” (1) i (2).").mentions,
    [{ skillId: "skill:jezdziectwo", rank: 2, firstRank: 1 }],
  );
  assert.deepEqual(mentionsOf("zyskuje „Koncentracja (2, 3)”").mentions, [
    { skillId: "skill:koncentracja", rank: 3, firstRank: 2 },
  ]);
  assert.deepEqual(
    mentionsOf(
      "Otrzymujesz umiejętność „[[Sztuka Przetrwania|skill:sztuka_przetrwania]] (1)”.",
    ).mentions,
    [{ skillId: "skill:sztuka_przetrwania", rank: 1, firstRank: 1 }],
  );
  assert.deepEqual(
    mentionsOf("+1 poziom umiejętności podst. „Majsterkowanie”").mentions,
    [{ skillId: "skill:majsterkowanie" }],
  );
  assert.deepEqual(
    mentionsOf("x", { fields: { Otrzymuje: "„Przeszukiwanie (1)”" } }).mentions,
    [{ skillId: "skill:przeszukiwanie", rank: 1, firstRank: 1 }],
  );
  // Requirements never grant, and "(0)" is never a rank.
  assert.deepEqual(
    mentionsOf("Strach (0)", { requirements: ["Koncentracja (2)"] }).mentions,
    [],
  );
  assert.deepEqual(mentionsOf("„Sztuka (2)”").ambiguous, ["Sztuka (2)"]);
});

test("a curated grant must be stated in its entry", () => {
  const entry = E({
    id: "origin:x:y",
    kind: "origin",
    fields: { Otrzymuje: "„Przeszukiwanie (1)”" },
  });
  const ok = file({
    "origin:x:y": [
      { kind: "skillRank", skillId: "skill:przeszukiwanie", rank: 1 },
    ],
  });
  assert.deepEqual(grantIssues(ok, byId(entry)), []);
  assert.deepEqual(
    grantIssues(
      file({
        "origin:x:y": [
          { kind: "skillRank", skillId: "skill:przeszukiwanie", rank: 2 },
        ],
      }),
      byId(entry),
    ),
    [
      'grants origin:x:y: skillRank skill:przeszukiwanie 2: text has no "skill:przeszukiwanie (2)" mention',
      "origin:x:y: skill:przeszukiwanie (1) not granted; add the grant or list it in notGrants",
    ],
  );
  assert.match(
    grantIssues(
      file({
        "origin:x:y": [{ kind: "skillRank", skillId: "skill:nope", rank: 1 }],
      }),
      byId(entry),
    )[0]!,
    /unknown skill skill:nope/,
  );
  assert.match(
    grantIssues(
      file({
        "origin:x:y": [
          {
            kind: "skillRankIncrease",
            skillId: "skill:koncentracja",
            levels: 1,
          },
        ],
      }),
      byId(entry),
    )[0]!,
    /does not mention the skill/,
  );
});

test("a skill chance grant needs a clause with its amount that names the skill", () => {
  const entry = E({
    id: "talent:x:5:y",
    kind: "talent",
    text: "Zwiększa szansę na „Koncentrację” o 5. Otrzymujesz 4 PU. Styl – +10 do Majsterkowania i „Jeździectwa”.",
  });
  const chance = (skillId: string, amount: number) =>
    grantIssues(
      file({ "talent:x:5:y": [{ kind: "skillChance", skillId, amount }] }),
      byId(entry),
    );
  assert.deepEqual(chance("skill:koncentracja", 5), []);
  assert.deepEqual(chance("skill:majsterkowanie", 10), []);
  assert.deepEqual(chance("skill:jezdziectwo", 10), []);
  // The amount must be in the same clause as the skill.
  assert.match(chance("skill:koncentracja", 4)[0]!, /no clause/);
  assert.match(chance("skill:koncentracja", 10)[0]!, /no clause/);
  assert.match(chance("skill:przeszukiwanie", 5)[0]!, /no clause/);
  assert.match(chance("skill:koncentracja", 0)[0]!, /amount must be/);
});

test("every stated rank is curated or explained, mention by mention", () => {
  const entry = E({
    id: "talent:x:5:y",
    kind: "talent",
    text: "Jeśli posiadasz „Koncentracja (3)”, efekt rośnie.",
  });
  const missing =
    "talent:x:5:y: skill:koncentracja (3) not granted; add the grant or list it in notGrants";
  const note = (mentions: string[]) => ({
    "talent:x:5:y": { reason: "requirement", mentions },
  });
  assert.deepEqual(grantIssues(file(), byId(entry)), [missing]);
  assert.deepEqual(
    grantIssues(file({}, note(["skill:koncentracja (3)"])), byId(entry)),
    [],
  );
  // A reason without the mentions it covers explains nothing.
  assert.deepEqual(
    grantIssues(file({}, { "talent:x:5:y": "requirement" }), byId(entry)),
    ["notGrants talent:x:5:y: needs a reason and its mentions", missing],
  );
  // A new mention in an explained entry is not hidden by the old explanation.
  const edited = E({
    id: "talent:x:5:y",
    kind: "talent",
    text: "Jeśli posiadasz „Koncentracja (3)”, efekt rośnie. Otrzymujesz „Koncentracja (1)”.",
  });
  assert.deepEqual(
    grantIssues(file({}, note(["skill:koncentracja (3)"])), byId(edited)),
    [
      "talent:x:5:y: skill:koncentracja (1) not granted; add the grant or list it in notGrants",
    ],
  );
  const granted = file(
    {
      "talent:x:5:y": [
        { kind: "skillRank", skillId: "skill:koncentracja", rank: 3 },
      ],
    },
    note(["skill:koncentracja (3)"]),
  );
  assert.deepEqual(grantIssues(granted, byId(entry)), [
    "notGrants talent:x:5:y: stale skill:koncentracja (3) (granted or no longer in the text)",
  ]);
  // Creatures can't grant, so their mentions are not scanned.
  const creature = E({
    id: "creature:x",
    kind: "creature",
    text: "„Koncentracja (3)”",
  });
  assert.deepEqual(grantIssues(file(), byId(creature)), []);
  assert.match(
    grantIssues(
      file({}, { "creature:x": { reason: "n/a", mentions: ["x"] } }),
      byId(creature),
    )[0]!,
    /creature entries can't grant/,
  );
});

test("race and origin ability grants equal the handbook parentage", () => {
  const race = E({ id: "race:x", kind: "race" });
  const own = E({ id: "ability:x:a", kind: "ability", parentId: "race:x" });
  const other = E({ id: "ability:y:b", kind: "ability", parentId: "race:y" });
  const entries = byId(race, own, other, E({ id: "race:y", kind: "race" }));
  const ability = (abilityId: string) => ({ kind: "ability", abilityId });
  const grantsOf = (x: unknown[], y: unknown[] = [ability("ability:y:b")]) =>
    file({ "race:x": x, "race:y": y });
  assert.deepEqual(
    grantIssues(grantsOf([ability("ability:x:a")]), entries),
    [],
  );
  assert.deepEqual(grantIssues(file(), entries), [
    "grants race:x: child abilities not listed as ability grants: ability:x:a",
    "grants race:y: child abilities not listed as ability grants: ability:y:b",
  ]);
  assert.deepEqual(
    grantIssues(
      grantsOf([ability("ability:x:a"), ability("ability:y:b")]),
      entries,
    ),
    [
      "grants race:x: ability grants that are not its child abilities: ability:y:b",
    ],
  );
  const cls = E({ id: "class:x", kind: "class" });
  assert.deepEqual(
    grantIssues(
      file({
        "class:x": [ability("ability:x:a")],
        "race:x": [ability("ability:x:a")],
      }),
      byId(cls, race, own),
    ),
    // Classes, path options and talents may grant abilities (unlocks), but
    // the entry must name the ability (./unlock-grant-checks.ts).
    ['grants class:x: ability ability:x:a: text does not name "X"'],
  );
});

test("choices need 2+ uniquely named options and count toward completeness", () => {
  const entry = E({
    id: "class:x",
    kind: "class",
    text: "„Mistrzostwo Broni Białej (1)” lub „Sztuka Magiczna (1)”",
  });
  const option = (id: string, skillId: string) => ({
    id,
    grants: [{ kind: "skillRank", skillId, rank: 1 }],
  });
  const choice = (options: unknown[]) =>
    file({ "class:x": [{ kind: "choice", id: "advanced_skill", options }] });
  assert.deepEqual(
    grantIssues(
      choice([
        option("mbb", "skill:mistrzostwo_broni_bialej"),
        option("sm", "skill:sztuka_magiczna"),
      ]),
      byId(entry),
    ),
    [],
  );
  assert.deepEqual(
    grantIssues(
      choice([
        option("mbb", "skill:mistrzostwo_broni_bialej"),
        option("mbb", "skill:sztuka_magiczna"),
      ]),
      byId(entry),
    ),
    [
      "grants class:x: choice advanced_skill: option id mbb must be a unique slug",
    ],
  );
  assert.deepEqual(
    grantIssues(
      choice([option("mbb", "skill:mistrzostwo_broni_bialej")]),
      byId(entry),
    ),
    [
      "grants class:x: choice advanced_skill: needs 2+ options",
      "class:x: skill:sztuka_magiczna (1) not granted; add the grant or list it in notGrants",
    ],
  );
});

// Numeric grants (characteristics and resources area of #35): the "stated in text" check.
const stat = (name: string, text = "") =>
  E({ id: "talent:x:5:y", kind: "talent", name, text });

test("statStated: a characteristic grant needs its stat and amount in one clause", () => {
  const entry = stat("+2 STA, +1 PER");
  assert.ok(
    statStated(entry, { kind: "characteristic", stat: "STA", amount: 2 }),
  );
  assert.ok(
    statStated(entry, { kind: "characteristic", stat: "PER", amount: 1 }),
  );
  assert.ok(
    !statStated(entry, { kind: "characteristic", stat: "STA", amount: 1 }),
  );
  assert.ok(
    !statStated(entry, { kind: "characteristic", stat: "AGY", amount: 2 }),
  );
});

test("statStated: the sign must match", () => {
  const entry = stat("-2 do wszystkich Cech");
  assert.ok(
    statStated(entry, { kind: "characteristic", stat: "INT", amount: -2 }),
  );
  assert.ok(
    !statStated(entry, { kind: "characteristic", stat: "INT", amount: 2 }),
  );
});

test("statStated: resources, destiny, PU, movement, speed, armor", () => {
  const entry = stat(
    "Trening",
    "Zwiększa Życie o 4. Otrzymujesz dodatkowy Punkt Przeznaczenia. Pancerz +1. " +
      "Ruch +1/+1/+2. Szybkość +3. Otrzymujesz 2 PU.",
  );
  assert.ok(
    statStated(entry, { kind: "resourceMax", resource: "health", amount: 4 }),
  );
  assert.ok(
    !statStated(entry, { kind: "resourceMax", resource: "energy", amount: 4 }),
  );
  assert.ok(statStated(entry, { kind: "destinyPoints", amount: 1 }));
  assert.ok(statStated(entry, { kind: "armor", amount: 1 }));
  assert.ok(
    statStated(entry, { kind: "movement", movement: 1, charge: 1, run: 2 }),
  );
  assert.ok(
    !statStated(entry, { kind: "movement", movement: 1, charge: 2, run: 2 }),
  );
  assert.ok(statStated(entry, { kind: "speed", amount: 3 }));
  assert.ok(
    statStated(entry, { kind: "points", pool: "generalPu", amount: 2 }),
  );
  assert.ok(
    !statStated(entry, { kind: "points", pool: "generalPu", amount: 5 }),
  );
});

test("statGrantIssues: shape errors and unstated grants are reported", () => {
  const entry = stat("+2 STA");
  assert.deepEqual(
    statGrantIssues({ kind: "characteristic", stat: "STA", amount: 2 }, entry),
    [],
  );
  assert.equal(
    statGrantIssues({ kind: "characteristic", stat: "XYZ", amount: 2 }, entry)
      .length,
    1,
  );
  assert.equal(
    statGrantIssues({ kind: "characteristic", stat: "STA", amount: 0 }, entry)
      .length,
    1,
  );
  assert.match(
    statGrantIssues({ kind: "armor", amount: 1 }, entry)[0] ?? "",
    /no clause in the text states it/,
  );
});

test("statGrantIssues: growing bonuses and numbers with their own formula follow the text", () => {
  const ok = (grant: Record<string, unknown>, text: string) =>
    statGrantIssues(grant, stat(text)).length === 0;
  const health = (every: number) => ({
    kind: "resourceMax",
    resource: "health",
    amount: 1,
    per: { of: "SPT", every },
  });
  assert.ok(ok(health(15), "Życie rośnie o 1+1/15 SPT"));
  assert.ok(!ok(health(10), "Życie rośnie o 1+1/15 SPT"));
  assert.ok(!ok({ ...health(15), per: { of: "luck", every: 15 } }, "1+1/15"));
  const crit = (amount: number) => ({
    kind: "derivedStat",
    stat: "criticalChance",
    amount,
  });
  const text = "Zwiększa szansę na trafienie krytyczne o 3%";
  assert.ok(ok(crit(3), text));
  assert.ok(!ok(crit(2), text));
  const load = {
    kind: "derivedStat",
    stat: "maxLoad",
    amount: 0,
    per: { of: "STR", every: 40, times: 4, max: 4 },
  };
  assert.ok(ok(load, "40 STR: Maksymalne Obciążenie rośnie o 4 j"));
  assert.ok(!ok(load, "30 STR: Maksymalne Obciążenie rośnie o 4 j"));
  const swap = {
    kind: "derivedStat",
    stat: "courage",
    amount: 5,
    useHigherOf: { from: "SPT", to: "STA" },
  };
  assert.ok(ok(swap, "STA zamiast SPT we wzorze na Odwagę. Odwaga +5"));
  assert.ok(!ok(swap, "Odwaga +5"));
});

test("poolGrantIssues: a resource and its maximum are quoted from the text", () => {
  const warrior = E({ kind: "class", id: "class:wojownik", text: "" });
  const issues = (grant: Record<string, unknown>, text: string) =>
    poolGrantIssues(
      { kind: "pool", ...grant },
      stat("Zasób", text),
      new Map([[warrior.id, warrior]]),
    ).length;
  const energy = { resource: "energy", formula: "5+1/5 poziomu" };
  const text = "Twoja [[Energia|keyword:energia]] jest równa 5+1/5 poziomu.";
  assert.equal(issues(energy, text), 0);
  assert.equal(issues({ ...energy, formula: "6+1/5 poziomu" }, text), 1);
  assert.equal(issues({ ...energy, resource: "rage" }, text), 1);
  assert.equal(issues({ ...energy, resource: "luck" }, text), 1);
  // Only a part of the formula.
  assert.equal(issues({ ...energy, formula: "5" }, text), 1);
  assert.equal(issues({ ...energy, onlyWithout: true }, text), 1);
  assert.equal(issues({ ...energy, replacesHealth: true }, text), 1);
  const rage = {
    resource: "rage",
    formula: "tyle samo",
    replacesEnergyOf: "class:wojownik",
  };
  const swap = "Energia wojownika zamienia się w Gniew: tyle samo.";
  assert.equal(issues(rage, swap), 0);
  assert.equal(issues({ ...rage, replacesEnergyOf: "class:x" }, swap), 1);
});

test("grant conditions check stated levels and existing entries, keys and options", () => {
  const entry = E({
    kind: "pathOption",
    id: "pathOption:x",
    text: "Na 5 poziomie zwiększa Pancerz o 2 i Szybkość o 1.",
  });
  const prerequisite = E({
    kind: "pathOption",
    id: "pathOption:prerequisite",
    text: "Zwiększa Pancerz o 1.",
  });
  const check = (when: unknown) =>
    grantIssues(
      file({
        [entry.id]: [
          {
            kind: "choice",
            id: "reward",
            when: { level: 5 },
            options: [
              { id: "a", grants: [{ kind: "armor", amount: 2, when }] },
              { id: "b", grants: [{ kind: "speed", amount: 1 }] },
            ],
          },
        ],
        [prerequisite.id]: [
          {
            kind: "choice",
            id: "pick",
            options: [
              { id: "first", grants: [{ kind: "armor", amount: 1 }] },
              { id: "second", grants: [] },
            ],
          },
        ],
      }),
      byId(entry, prerequisite),
    );
  const key = `${prerequisite.id}/pick`;
  const when = {
    level: 5,
    has: prerequisite.id,
    pick: { key, option: "first" },
    notPick: { key, option: "second" },
  };
  assert.deepEqual(check(when), []);
  assert.match(check("level 5").join(), /when: must be an object/);
  assert.match(
    check({ ...when, level: "5" }).join(),
    /when.level: must be a positive integer/,
  );
  assert.match(
    check({ ...when, level: 9 }).join(),
    /when.level: text never states 9/,
  );
  assert.match(
    check({ ...when, has: "pathOption:missing" }).join(),
    /when.has: unknown entry/,
  );
  for (const kind of ["pick", "notPick"]) {
    assert.match(
      check({ ...when, [kind]: { key } }).join(),
      /needs a key and option/,
    );
    assert.match(
      check({ ...when, [kind]: { key: "missing", option: "first" } }).join(),
      /unknown choice key/,
    );
    assert.match(
      check({ ...when, [kind]: { key, option: "missing" } }).join(),
      /unknown option/,
    );
  }
  assert.match(
    check({ ...when, level: 9 }).join(),
    /choice reward\/a: when.level/,
  );
});

test("statStated: a decrease can apply to all characteristics", () => {
  const grant = { kind: "characteristic", stat: "WS", amount: -1 };
  assert.ok(statStated(stat("Wszystkie twoje Cechy spadają o 1."), grant));
  assert.ok(!statStated(stat("Wszystkie twoje Cechy rosną o 1."), grant));
});

test("statStated: two named characteristics can share a single increase", () => {
  const entry = stat(
    "Spełniony Geniusz",
    "Po osiągnięciu poziomu 20-tego, Gnom otrzymuje 1 dodatkowy PU, a jego Inteligencja (INT) i Charyzma (CHA) rosną o 2.",
  );
  assert.ok(
    statStated(entry, { kind: "characteristic", stat: "INT", amount: 2 }),
  );
  assert.ok(
    statStated(entry, { kind: "characteristic", stat: "CHA", amount: 2 }),
  );
  assert.ok(
    !statStated(entry, { kind: "characteristic", stat: "INT", amount: 1 }),
  );
  assert.ok(
    !statStated(entry, { kind: "characteristic", stat: "SPT", amount: 2 }),
  );
});

test("dragon flight grants use only the selected flight's character blessing", () => {
  const entry = E({
    id: "ability:smoczy_sluzebnicy:moc_aspektow",
    kind: "ability",
    name: "Moc Aspektów",
    text: "Wybierz Smocze Stado z tabeli, a otrzymasz jego błogosławieństwo postaci.",
  });
  const table = E({
    id: "table:tabela_smoczych_blogoslawienstw",
    kind: "table",
    columns: [
      "Stado",
      "Błogosławieństwo Postaci",
      "Błogosławieństwo Zdolności Kapłana",
    ],
    rows: [
      ["Brązowe", "+1 SPT", "+2 INT"],
      ["Zielone", "+2 SPT", ""],
    ],
  });
  const byId = new Map([
    [entry.id, entry],
    [table.id, table],
  ]);
  const checkBlessing = (stat: string, amount: number) =>
    grantIssues(
      {
        notGrants: {},
        grants: {
          [entry.id]: [
            {
              kind: "choice",
              id: "stado",
              options: [
                {
                  id: "brazowe",
                  grants: [{ kind: "characteristic", stat, amount }],
                },
                { id: "zielone", grants: [] },
              ],
            },
          ],
        },
      },
      byId,
    );
  assert.deepEqual(checkBlessing("SPT", 1), []);
  assert.match(
    checkBlessing("SPT", 2).join(),
    /no clause in the text states it/,
  );
  assert.match(
    checkBlessing("INT", 2).join(),
    /no clause in the text states it/,
  );
});

test("firstRank must be the lowest rank the text names", () => {
  const issuesFor = (text: string) => {
    const entry = E({ id: "pathOption:x", kind: "pathOption", text });
    return grantIssues(
      file({
        "pathOption:x": [
          {
            kind: "skillRank",
            skillId: "skill:koncentracja",
            rank: 2,
            firstRank: 2,
          },
        ],
      }),
      byId(entry),
    );
  };
  assert.deepEqual(issuesFor("Otrzymujesz „Koncentracja (2)”."), []);
  assert.match(
    issuesFor("Otrzymujesz „Koncentracja (1 i 2)”.").join(),
    /does not start at firstRank 2/,
  );
});

test("rejects operations the formula or the breakdown cannot apply even when the words match", () => {
  const entry = E({
    text: "Odwaga +1/20 STA. Szarża SPT STA. Pancerz +1 na Głowie.",
  });
  for (const grant of [
    {
      kind: "derivedStat",
      stat: "chargeDamage",
      amount: 0,
      per: { of: "STA", every: 20, times: 2 },
    },
    {
      kind: "derivedStat",
      stat: "chargeDamage",
      useHigherOf: { from: "SPT", to: "STA" },
    },
    { kind: "armor", amount: 1, unlessArmorInSlot: "Nogi" },
  ])
    assert.ok(statGrantIssues(grant, entry).length);
});
