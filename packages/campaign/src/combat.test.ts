/** Exercises the shared combat transitions with small, isolated handbook definitions. */
import assert from "node:assert/strict";
import { test } from "node:test";
import type { ActionFacts, CombatData, Trigger } from "@wrpg/handbook";
import {
  type CombatContext,
  type CombatResult,
  type CombatState,
  EMPTY_COMBAT,
  type Outcome,
  correctRoll,
  damageTaken,
  fightEnd,
  fightStart,
  fireManual,
  leaveEffect,
  manualTriggers,
  renewalStopped,
  setOutcome,
  timePassed,
  turnEnd,
  turnStart,
  undoUse,
  useEntry,
  usesSoFar,
} from "./index.ts";
import type { ResourceValues } from "./resources.ts";

const stance: CombatData = { effect: { kind: "stance", bonuses: [] } };
const fixtures: Record<string, CombatData> = { a: stance, b: stance };
const attack: ActionFacts = { kind: "basicAttack", weapons: ["melee"] };
const ability: ActionFacts = { kind: "ability" };

function context(
  values: ResourceValues = {},
  defs: Record<string, CombatData> = fixtures,
  options: Partial<CombatContext> = {},
): CombatContext {
  return {
    defs: (id) => defs[id],
    names: (id) =>
      ({ a: "Stan bitewny", loa: "Dzieci Loa Błyskawic" })[id as "a" | "loa"] ??
      id,
    owned: Object.keys(defs),
    values,
    max: (field) => (field === "other" ? 3 : 10),
    poolOf: (resource) => {
      switch (resource) {
        case "energy":
        case "health":
        case "stamina":
          return resource;
        case "rage":
          return "other";
        case "preparation":
          return "preparationPoints";
        default:
          return null;
      }
    },
    inFight: true,
    ...options,
  };
}

function use(
  state: CombatState,
  ctx: CombatContext,
  id: string,
  entryId?: string,
  paid: ResourceValues = {},
  facts = ability,
) {
  return useEntry(state, ctx, {
    id,
    key: entryId ?? "test",
    ...(entryId ? { entryId } : {}),
    facts,
    paid: { values: paid, counters: {} },
  });
}

function report(
  step: CombatResult,
  ctx: CombatContext,
  id: string,
  outcome: Outcome[],
) {
  return setOutcome(step.state, { ...ctx, values: step.values }, id, outcome);
}

test("entering a stance replaces the previous stance", () => {
  const ctx = context();
  const a = use(EMPTY_COMBAT, ctx, "1", "a");
  const b = use(a.state, ctx, "2", "b");
  assert.deepEqual(b.state.active, [{ entryId: "b" }]);
  assert.deepEqual(b.state.turn[1].replaced, [{ entryId: "a" }]);
  assert.deepEqual(b.ended, ["a"]);
  assert.deepEqual(b.started, ["b"]);
  assert.deepEqual(b.notes, ["Stan bitewny: koniec"]);
  assert.deepEqual(a.state.active, [{ entryId: "a" }]);
  assert.deepEqual(EMPTY_COMBAT.active, []);
});

test("failure restores the previous stance and rounds the cost down", () => {
  for (const [paid, refunded] of [
    [5, 3],
    [4, 2],
  ]) {
    const ctx = context({ energy: 10 - paid });
    const a = use(EMPTY_COMBAT, ctx, "1", "a");
    const b = use(a.state, ctx, "2", "b", { energy: paid });
    const failed = report(b, ctx, "2", ["fail"]);
    assert.deepEqual(failed.values, { energy: 10 - paid + refunded });
    assert.deepEqual(failed.state.turn[1].refunded, {
      values: { energy: refunded },
      counters: {},
    });
    assert.deepEqual(failed.state.active, [{ entryId: "a" }]);
    assert.deepEqual(failed.started, ["a"]);
    assert.deepEqual(failed.ended, ["b"]);
  }
});

test("clearing a failure reclaims its refund and switches the effect back on", () => {
  const ctx = context({ energy: 5 });
  const a = use(EMPTY_COMBAT, ctx, "1", "a");
  const b = use(a.state, ctx, "2", "b", { energy: 5 });
  const failed = report(b, ctx, "2", ["fail"]);
  const cleared = report(failed, ctx, "2", []);
  assert.deepEqual(cleared.values, { energy: 5 });
  assert.deepEqual(cleared.state.active, [{ entryId: "b" }]);
  assert.deepEqual(cleared.state.turn[1].outcome, []);
  assert.deepEqual(cleared.state.turn[1].refunded, {
    values: {},
    counters: {},
  });
});

test("no-cost and full-cost failures override the default for pools and counters", () => {
  const key = "a#charge";
  for (const [onFail, expected] of [
    ["noCost", 5],
    ["fullCost", 0],
  ] as const) {
    const ctx = context(
      { energy: 5 },
      {
        a: { onFail, counters: [{ id: "charge", name: "Ładunek", max: 5 }] },
      },
    );
    const step = useEntry(EMPTY_COMBAT, ctx, {
      id: "1",
      key: "a",
      entryId: "a",
      facts: ability,
      paid: { values: { energy: 5 }, counters: { [key]: 5 } },
    });
    const failed = report(step, ctx, "1", ["fail"]);
    assert.deepEqual(failed.values, { energy: 5 + expected });
    assert.deepEqual(failed.state.counters, expected ? { [key]: 5 } : {});
    assert.deepEqual(
      failed.state.turn[0].refunded,
      expected
        ? { values: { energy: 5 }, counters: { [key]: 5 } }
        : { values: {}, counters: {} },
    );
  }
});

test("Loa counts net turn spending, clamps the counter and clears it at fight end", () => {
  const key = "loa#napiecie";
  const ctx = context(
    { energy: 7 },
    {
      loa: {
        counters: [
          { id: "napiecie", name: "Napięcie", max: 3, resetOn: "fightEnd" },
        ],
        triggers: [
          {
            on: "turnEnd",
            when: [
              {
                kind: "spentThisTurn",
                resources: ["energy", "rage", "energy"],
                atLeast: 3,
              },
            ],
            gain: [{ pool: { counter: "napiecie" }, amount: 1 }],
          },
        ],
      },
    },
  );
  const paid = use(EMPTY_COMBAT, ctx, "1", undefined, { energy: 3 });
  const counted = turnEnd(paid.state, ctx);
  assert.deepEqual(counted.state.counters, { [key]: 1 });
  assert.deepEqual(counted.notes, ["+1 Napięcie (Dzieci Loa Błyskawic)"]);
  assert.deepEqual(counted.values, { energy: 7 });

  const failureCtx = { ...ctx, values: { energy: 5 } };
  const failed = report(
    use(EMPTY_COMBAT, failureCtx, "2", undefined, { energy: 5 }),
    failureCtx,
    "2",
    ["fail"],
  );
  assert.deepEqual(
    turnEnd(failed.state, { ...failureCtx, values: failed.values }).state
      .counters,
    {},
  );
  const aliased: CombatContext = { ...ctx, poolOf: () => "energy" };
  assert.deepEqual(turnEnd(failed.state, aliased).state.counters, {});
  const mixed = use(EMPTY_COMBAT, ctx, "3", undefined, { energy: 2, other: 1 });
  assert.deepEqual(turnEnd(mixed.state, ctx).state.counters, { [key]: 1 });

  const capped = turnEnd({ ...paid.state, counters: { [key]: 3 } }, ctx);
  assert.deepEqual(capped.state.counters, { [key]: 3 });
  assert.deepEqual(capped.notes, []);
  const ended = fightEnd(capped.state, ctx);
  assert.deepEqual(ended.state.counters, {});
  assert.deepEqual(ended.state.turn, []);
});

const rage: Trigger = {
  on: "hit",
  scope: { kind: "basicAttack", weapon: "melee" },
  gain: [{ pool: { resource: "rage" }, amount: 1 }],
};

test("Gniew gains apply once on a melee hit or critical hit and respect the pool maximum", () => {
  const ctx = context({ other: 1 }, { rage: { triggers: [rage] } });
  for (const outcome of [["hit"], ["crit"], ["hit", "crit"]] as Outcome[][]) {
    const hit = report(
      use(EMPTY_COMBAT, ctx, "1", undefined, {}, attack),
      ctx,
      "1",
      outcome,
    );
    assert.deepEqual(hit.values, { other: 2 });
    assert.deepEqual(hit.state.turn[0].gained, {
      values: { other: 1 },
      counters: {},
    });
  }
  const shot = use(
    EMPTY_COMBAT,
    ctx,
    "1",
    undefined,
    {},
    { ...attack, kind: "basicShot" },
  );
  assert.deepEqual(report(shot, ctx, "1", ["hit"]).values, { other: 1 });
  const cappedCtx = { ...ctx, values: { other: 3 } };
  assert.deepEqual(
    report(
      use(EMPTY_COMBAT, cappedCtx, "1", undefined, {}, attack),
      cappedCtx,
      "1",
      ["hit"],
    ).values,
    { other: 3 },
  );
});

test("taking damage grants Gniew only while Stan Berserkera is active", () => {
  const ctx = context(
    { other: 0 },
    {
      berserker: {
        effect: {
          kind: "stance",
          bonuses: [],
          triggers: [{ on: "damageTaken", gain: rage.gain }],
        },
      },
    },
  );
  const active = use(EMPTY_COMBAT, ctx, "1", "berserker");
  assert.deepEqual(damageTaken(active.state, ctx, 4).values, { other: 1 });
  assert.deepEqual(damageTaken(active.state, ctx, 0).values, { other: 0 });
  const left = leaveEffect(active.state, ctx, "berserker");
  assert.deepEqual(left.ended, ["berserker"]);
  assert.deepEqual(damageTaken(left.state, ctx, 4).values, { other: 0 });
});

test("per-turn triggers fire once, reset at turn start, and release their slot on outcome edits", () => {
  const ctx = context(
    { other: 0 },
    { rage: { triggers: [{ ...rage, perTurn: 1 }] } },
  );
  const hit = (state: CombatState, values: ResourceValues, id: string) =>
    report(use(state, { ...ctx, values }, id, undefined, {}, attack), ctx, id, [
      "hit",
    ]);
  const first = hit(EMPTY_COMBAT, ctx.values, "1");
  const second = hit(first.state, first.values, "2");
  assert.deepEqual(first.values, { other: 1 });
  assert.deepEqual(second.values, { other: 1 });
  assert.deepEqual(second.state.fired, { "rage:0": 1 });
  const cleared = report(second, ctx, "1", []);
  assert.deepEqual(cleared.values, { other: 0 });
  assert.deepEqual(cleared.state.fired, {});
  const edited = report(cleared, ctx, "2", ["hit"]);
  assert.deepEqual(edited.values, { other: 1 });
  const next = turnStart(edited.state, { ...ctx, values: edited.values });
  assert.deepEqual(next.state.fired, {});
  assert.deepEqual(next.state.turn, []);
  assert.deepEqual(hit(next.state, next.values, "3").values, { other: 2 });
});

test("turn, fight and minute durations expire on their respective events", () => {
  const ctx = context(
    {},
    {
      turns: { effect: { kind: "buff", bonuses: [], duration: { turns: 2 } } },
      fight: {
        effect: { kind: "buff", bonuses: [], duration: { fight: true } },
      },
      minutes: {
        effect: { kind: "buff", bonuses: [], duration: { minutes: 10 } },
      },
    },
  );
  const start = use(EMPTY_COMBAT, ctx, "1", "turns");
  const first = turnEnd(start.state, ctx);
  assert.deepEqual(first.state.active, [{ entryId: "turns", turnsLeft: 1 }]);
  const second = turnEnd(first.state, ctx);
  assert.deepEqual(second.state.active, []);
  assert.deepEqual(second.ended, ["turns"]);

  const fight = use(start.state, ctx, "2", "fight");
  const minutes = use(fight.state, ctx, "3", "minutes");
  const ended = fightEnd(minutes.state, ctx);
  assert.deepEqual(ended.ended, ["turns", "fight"]);
  assert.deepEqual(ended.state.active, [
    { entryId: "minutes", minutesLeft: 10 },
  ]);
  const expired = timePassed(ended.state, ctx, 10, false);
  assert.deepEqual(expired.state.active, []);
  assert.deepEqual(expired.ended, ["minutes"]);
});

test("unaffordable turn-start upkeep ends the effect without spending any energy", () => {
  const ctx = context(
    { energy: 1 },
    {
      sustained: {
        effect: {
          kind: "sustained",
          bonuses: [],
          upkeep: {
            at: "turnStart",
            cost: [{ resource: "energy", amount: 2 }],
          },
        },
      },
    },
  );
  const start = use(EMPTY_COMBAT, ctx, "1", "sustained");
  const next = turnStart(start.state, ctx);
  assert.deepEqual(next.values, { energy: 1 });
  assert.deepEqual(next.state.active, []);
  assert.deepEqual(next.ended, ["sustained"]);
  assert.deepEqual(next.notes, [
    "sustained: koniec (brak zasobów na podtrzymanie)",
  ]);
});

test("undo returns payment, removes a hit gain and restores the replaced effect", () => {
  const ctx = context(
    { energy: 6, other: 0 },
    { ...fixtures, rage: { triggers: [rage] } },
  );
  const a = use(EMPTY_COMBAT, ctx, "1", "a");
  const b = use(a.state, ctx, "2", "b", { energy: 4 }, attack);
  const hit = report(b, ctx, "2", ["hit"]);
  assert.deepEqual(hit.values, { energy: 6, other: 1 });
  const undone = undoUse(hit.state, { ...ctx, values: hit.values }, "2");
  assert.deepEqual(undone.values, { energy: 10, other: 0 });
  assert.deepEqual(undone.state.active, [{ entryId: "a" }]);
  assert.deepEqual(undone.state.turn, a.state.turn);
});

test("a judged condition adds a reminder and does not fire", () => {
  const ctx = context(
    { other: 0 },
    {
      rage: {
        triggers: [
          {
            ...rage,
            perTurn: 1,
            when: [{ kind: "judged", note: "Sprawdź odległość" }],
          },
        ],
      },
    },
  );
  const hit = report(
    use(EMPTY_COMBAT, ctx, "1", undefined, {}, attack),
    ctx,
    "1",
    ["hit"],
  );
  assert.deepEqual(hit.values, { other: 0 });
  assert.deepEqual(hit.state.fired, {});
  assert.deepEqual(hit.notes, ["Pamiętaj: Sprawdź odległość"]);
});

test("renewal stops only while the matching effect is on and its conditions hold", () => {
  const ctx = context(
    { health: 4 },
    {
      stance: {
        effect: {
          kind: "stance",
          bonuses: [
            {
              kind: "renewal",
              resource: "energy",
              stop: true,
              when: [{ kind: "healthBelowPercent", percent: 50 }],
            },
          ],
        },
      },
      passive: {
        passive: [
          {
            kind: "renewal",
            resource: "energy",
            stop: true,
            when: [{ kind: "effectActive", entryId: "stance" }],
          },
        ],
      },
    },
  );
  assert.deepEqual(renewalStopped(EMPTY_COMBAT, ctx), []);
  const active = use(EMPTY_COMBAT, ctx, "1", "stance");
  assert.deepEqual(renewalStopped(active.state, ctx), ["energy"]);
  assert.deepEqual(
    renewalStopped(active.state, { ...ctx, owned: [], values: { health: 5 } }),
    [],
  );
  assert.deepEqual(
    renewalStopped(leaveEffect(active.state, ctx, "stance").state, ctx),
    [],
  );
});

test("editing outcomes preserves use gains and undo reverses both trigger phases", () => {
  const ctx = context(
    { energy: 1, other: 2 },
    {
      a: {
        triggers: [
          { on: "use", gain: [{ pool: { resource: "energy" }, amount: 1 }] },
          { on: "success", gain: [{ pool: { resource: "rage" }, amount: 3 }] },
          { on: "fail", gain: [{ pool: { resource: "rage" }, amount: -1 }] },
        ],
      },
    },
  );
  const used = use(EMPTY_COMBAT, ctx, "1", "a", { energy: 4 });
  assert.deepEqual(used.values, { energy: 2, other: 2 });
  const success = report(used, ctx, "1", ["success"]);
  assert.deepEqual(success.values, { energy: 2, other: 3 });
  assert.deepEqual(success.state.turn[0].gained, {
    values: { energy: 1, other: 1 },
    counters: {},
  });
  const failed = report(success, ctx, "1", ["fail"]);
  assert.deepEqual(failed.values, { energy: 4, other: 1 });
  assert.deepEqual(
    undoUse(failed.state, { ...ctx, values: failed.values }, "1").values,
    { energy: 5, other: 2 },
  );
});

test("fight start initializes counters before triggers and new day clears day counters", () => {
  const ctx = context(
    {},
    {
      a: {
        counters: [
          {
            id: "charge",
            name: "Ładunek",
            max: 3,
            fightStart: 2,
            resetOn: "dayStart",
          },
        ],
        triggers: [
          {
            on: "fightStart",
            when: [
              { kind: "poolAtLeast", pool: { counter: "charge" }, amount: 2 },
            ],
            gain: [{ pool: { counter: "charge" }, amount: 1 }],
          },
        ],
      },
    },
  );
  const started = fightStart(EMPTY_COMBAT, ctx);
  assert.deepEqual(started.state.counters, { "a#charge": 3 });
  assert.deepEqual(fightEnd(started.state, ctx).state.counters, {
    "a#charge": 3,
  });
  assert.deepEqual(timePassed(started.state, ctx, 0, true).state.counters, {});
});

test("an effect ended by an outcome trigger returns when that outcome is cleared", () => {
  const ctx = context(
    {},
    {
      a: {
        effect: {
          kind: "buff",
          bonuses: [],
          triggers: [{ on: "hit", endsEffect: true }],
        },
      },
    },
  );
  const active = use(EMPTY_COMBAT, ctx, "1", "a");
  const hit = report(
    use(active.state, ctx, "2", undefined, {}, attack),
    ctx,
    "2",
    ["hit"],
  );
  assert.deepEqual(hit.state.active, []);
  assert.deepEqual(hit.ended, ["a"]);
  assert.deepEqual(report(hit, ctx, "2", []).state.active, [{ entryId: "a" }]);
});

test("undoing an older stance updates the later stance's replacement history", () => {
  const ctx = context({}, { ...fixtures, c: stance });
  const a = use(EMPTY_COMBAT, ctx, "1", "a");
  const b = use(a.state, ctx, "2", "b");
  const c = use(b.state, ctx, "3", "c");
  const undone = undoUse(c.state, ctx, "2");
  assert.deepEqual(undone.state.active, [{ entryId: "c" }]);
  assert.deepEqual(undone.state.turn[1].replaced, [{ entryId: "a" }]);
  assert.deepEqual(undoUse(undone.state, ctx, "3").state.active, [
    { entryId: "a" },
  ]);
});

test("failed costs and their reversals preserve health below zero and refund odd counter costs", () => {
  const ctx = context(
    { health: -5 },
    {
      a: { counters: [{ id: "charge", name: "Ładunek", max: 5 }] },
    },
  );
  const used = useEntry(EMPTY_COMBAT, ctx, {
    id: "1",
    key: "a",
    entryId: "a",
    facts: ability,
    paid: { values: { health: 5 }, counters: { "a#charge": 5 } },
  });
  const failed = report(used, ctx, "1", ["fail"]);
  assert.deepEqual(failed.values, { health: -2 });
  assert.deepEqual(failed.state.counters, { "a#charge": 3 });
  assert.deepEqual(failed.state.turn[0].refunded, {
    values: { health: 3 },
    counters: { "a#charge": 3 },
  });
  const cleared = report(failed, ctx, "1", []);
  assert.deepEqual(cleared.values, { health: -5 });
  assert.deepEqual(cleared.state.counters, {});
  const undone = undoUse(failed.state, { ...ctx, values: failed.values }, "1");
  assert.deepEqual(undone.values, { health: 0 });
  assert.deepEqual(undone.state.counters, { "a#charge": 5 });
});

test("turn-end gains are available for upkeep before an effect ticks down", () => {
  const ctx = context(
    { energy: 1 },
    {
      a: {
        effect: {
          kind: "sustained",
          bonuses: [],
          duration: { turns: 2 },
          upkeep: { at: "turnEnd", cost: [{ resource: "energy", amount: 2 }] },
          triggers: [
            {
              on: "turnEnd",
              gain: [{ pool: { resource: "energy" }, amount: 1 }],
            },
          ],
        },
      },
    },
  );
  const used = use(EMPTY_COMBAT, ctx, "1", "a");
  const ended = turnEnd(used.state, ctx);
  assert.deepEqual(ended.values, { energy: 0 });
  assert.deepEqual(ended.ended, []);
  assert.deepEqual(ended.state.active, [{ entryId: "a", turnsLeft: 1 }]);
});

test("undoing a failed use cannot revive an effect ended by its own use trigger", () => {
  const ctx = context(
    {},
    {
      ...fixtures,
      b: {
        effect: {
          kind: "stance",
          bonuses: [],
          triggers: [{ on: "use", endsEffect: true }],
        },
      },
    },
  );
  const a = use(EMPTY_COMBAT, ctx, "1", "a");
  const b = use(a.state, ctx, "2", "b");
  assert.deepEqual(b.state.active, []);
  const failed = report(b, ctx, "2", ["fail"]);
  assert.deepEqual(failed.state.active, [{ entryId: "a" }]);
  assert.deepEqual(undoUse(failed.state, ctx, "2").state.active, [
    { entryId: "a" },
  ]);
});

test("uses per day and per fight are counted, undone and reset", () => {
  const defs: Record<string, CombatData> = {
    day: { uses: { per: "day", count: 3 } },
    fight: { uses: { per: "fight", count: 1 } },
  };
  const ctx = context({}, defs);
  let state = use(EMPTY_COMBAT, ctx, "1", "day").state;
  state = use(state, ctx, "2", "day").state;
  state = use(state, ctx, "3", "fight").state;
  assert.equal(usesSoFar(state, "day"), 2);
  assert.equal(usesSoFar(state, "fight"), 1);
  state = undoUse(state, ctx, "2").state;
  assert.equal(usesSoFar(state, "day"), 1);
  state = fightEnd(state, ctx).state;
  assert.equal(usesSoFar(state, "day"), 1);
  assert.equal(usesSoFar(state, "fight"), 0);
  state = use(state, ctx, "4", "fight").state;
  state = timePassed(state, ctx, 60, false).state;
  assert.equal(usesSoFar(state, "day"), 1);
  state = timePassed(state, ctx, 60, true).state;
  assert.equal(usesSoFar(state, "day"), 0);
  assert.equal(usesSoFar(state, "fight"), 0);
});

test("a primed effect ends on the first matching use and comes back on undo", () => {
  const defs: Record<string, CombatData> = {
    primed: {
      effect: {
        kind: "buff",
        duration: { turns: 2 },
        consumedBy: { kind: "basicAttack" },
        bonuses: [],
      },
    },
  };
  const ctx = context({}, defs);
  let state = use(EMPTY_COMBAT, ctx, "p", "primed").state;
  assert.deepEqual(
    state.active.map(({ entryId }) => entryId),
    ["primed"],
  );
  // An ability is not a basic attack: still primed.
  state = use(state, ctx, "x", undefined, {}, ability).state;
  assert.equal(state.active.length, 1);
  const attacked = use(state, ctx, "atk", undefined, {}, attack);
  assert.deepEqual(attacked.ended, ["primed"]);
  assert.equal(attacked.state.active.length, 0);
  const undone = undoUse(attacked.state, ctx, "atk");
  assert.deepEqual(
    undone.state.active.map(({ entryId }) => entryId),
    ["primed"],
  );
});

test("a trigger with startsEffect primes the entry's effect, reversed with the outcome", () => {
  const defs: Record<string, CombatData> = {
    hunter: {
      triggers: [
        { on: "hit", scope: { kind: "basicShot" }, startsEffect: true },
      ],
      effect: {
        kind: "buff",
        duration: { turns: 2 },
        consumedBy: { kind: "basicShot" },
        bonuses: [],
      },
    },
  };
  const ctx = context({}, defs);
  const shot: ActionFacts = { kind: "basicShot", weapons: ["ranged"] };
  let state = use(EMPTY_COMBAT, ctx, "s1", undefined, {}, shot).state;
  assert.equal(state.active.length, 0);
  const hit = setOutcome(state, ctx, "s1", ["hit"]);
  assert.deepEqual(hit.started, ["hunter"]);
  state = hit.state;
  assert.equal(state.active[0]?.turnsLeft, 2);
  // Changing the outcome takes the primed effect back.
  const missed = setOutcome(state, ctx, "s1", ["success"]);
  assert.equal(missed.state.active.length, 0);
  // The next basic shot after a hit spends it.
  const next = use(state, ctx, "s2", undefined, {}, shot);
  assert.deepEqual(next.ended, ["hunter"]);
});

test("a manual trigger primes a one-shot effect that the next basic attack consumes; undo reverses it", () => {
  const defs: Record<string, CombatData> = {
    parada: {
      triggers: [{ on: "manual", label: "Udana Parada", startsEffect: true }],
      effect: {
        kind: "buff",
        duration: { turns: 2 },
        consumedBy: { kind: "basicAttack" },
        noManualExit: true,
        bonuses: [
          { kind: "damage", scope: { kind: "basicAttack" }, amount: 2 },
        ],
      },
    },
  };
  const ctx = context({}, defs);
  const [manual] = manualTriggers(defs.parada, "parada");
  assert.equal(manual.key, "parada:0");
  let fired = fireManual(EMPTY_COMBAT, ctx, { id: "m1", key: manual.key });
  assert.deepEqual(fired.state.active, [{ entryId: "parada", turnsLeft: 2 }]);
  const undone = undoUse(fired.state, ctx, "m1");
  assert.deepEqual(undone.state.active, []);
  assert.deepEqual(undone.state.turn, []);

  fired = fireManual(EMPTY_COMBAT, ctx, { id: "m1", key: manual.key });
  const attacked = use(fired.state, ctx, "u1", undefined, {}, attack);
  assert.deepEqual(attacked.state.active, []);
  assert.deepEqual(attacked.ended, ["parada"]);
});

test("a manual trigger respects when and perTurn, and only fires the asked key", () => {
  const defs: Record<string, CombatData> = {
    gniew: {
      triggers: [
        {
          on: "manual",
          label: "Śmierć sojusznika",
          perTurn: 1,
          gain: [{ pool: { resource: "rage" }, amount: 3 }],
        },
        {
          on: "manual",
          label: "Inne",
          when: [{ kind: "inFight" }],
          gain: [{ pool: { resource: "energy" }, amount: 1 }],
        },
      ],
    },
  };
  const ctx = context({ other: 0, energy: 0 }, defs, { inFight: false });
  const first = fireManual(EMPTY_COMBAT, ctx, { id: "m1", key: "gniew:0" });
  assert.equal(first.values.other, 3);
  assert.equal(first.values.energy, 0);
  const second = fireManual(
    first.state,
    { ...ctx, values: first.values },
    { id: "m2", key: "gniew:0" },
  );
  assert.equal(second.state.turn.length, 1, "perTurn blocks the second");
  const outside = fireManual(EMPTY_COMBAT, ctx, { id: "m3", key: "gniew:1" });
  assert.equal(outside.values.energy, 0, "when: inFight does not hold");
});

test("dice gains are rolled, reported, picked among alternative pools and corrected", () => {
  const defs: Record<string, CombatData> = {
    duch: {
      triggers: [
        {
          on: "manual",
          label: "Zdana Koncentracja",
          gain: [
            {
              pool: { resource: "energy" },
              or: [{ resource: "rage" }],
              amount: "1d4+1",
            },
          ],
        },
      ],
    },
  };
  const ctx = context({ energy: 2, other: 0 }, defs, { roll: () => 4 });
  const fired = fireManual(EMPTY_COMBAT, ctx, { id: "m1", key: "duch:0" });
  assert.equal(fired.values.energy, 6);
  assert.equal(fired.rolls.length, 1);
  assert.equal(fired.rolls[0].dice, "1d4+1");
  assert.equal(fired.rolls[0].rolled, 4);
  assert.ok(fired.notes[0].startsWith("1d4+1: wypadło 4, +4 Energia"));

  const corrected = correctRoll(
    fired.state,
    { ...ctx, values: fired.values },
    fired.rolls[0],
    2,
  );
  assert.equal(corrected.values.energy, 4);
  assert.equal(corrected.roll.applied, 2);
  const undone = undoUse(
    corrected.state,
    { ...ctx, values: corrected.values },
    "m1",
  );
  assert.equal(undone.values.energy, 2);

  const picked = fireManual(EMPTY_COMBAT, ctx, {
    id: "m2",
    key: "duch:0",
    choices: { picks: { 0: 1 }, rolled: { 0: 3 } },
  });
  assert.equal(picked.values.other, 3, "the player picked Gniew, rolled 3");
  assert.equal(picked.values.energy, 2);

  const noEnergy = context({ other: 0 }, defs, {
    roll: () => 5,
    poolOf: (resource) => (resource === "rage" ? "other" : null),
  });
  const fallback = fireManual(EMPTY_COMBAT, noEnergy, {
    id: "m3",
    key: "duch:0",
  });
  assert.equal(
    fallback.values.other,
    3,
    "first tracked pool, clamped at max 3",
  );
  assert.equal(fallback.rolls[0].applied, 3);
});

test("a dice gain without a roller asks the player to roll; formulas use ctx.amount", () => {
  const defs: Record<string, CombatData> = {
    x: {
      triggers: [
        {
          on: "turnEnd",
          gain: [
            { pool: { resource: "energy" }, amount: "1d6" },
            { pool: { resource: "stamina" }, amount: "1/10 SPT" },
          ],
        },
      ],
    },
  };
  const ctx = context({ energy: 0, stamina: 0 }, defs, {
    amount: (amount) => (amount === "1/10 SPT" ? 2 : undefined),
  });
  const ended = turnEnd(EMPTY_COMBAT, ctx);
  assert.equal(ended.values.energy, 0);
  assert.equal(ended.values.stamina, 2);
  assert.ok(ended.notes.includes("Rzuć 1d6 (x)"));
});

test("uses per turn reset at the turn's start", () => {
  const defs: Record<string, CombatData> = {
    raz: { uses: { per: "turn", count: 1 } },
  };
  const ctx = context({}, defs);
  const used = use(EMPTY_COMBAT, ctx, "u1", "raz");
  assert.equal(usesSoFar(used.state, "raz"), 1);
  assert.equal(usesSoFar(turnStart(used.state, ctx).state, "raz"), 0);
});

test("a primed effect is consumed by a matching reaction or ability type", () => {
  const defs: Record<string, CombatData> = {
    unik: {
      effect: {
        kind: "buff",
        consumedBy: { kind: "reaction", skillIds: ["skill:unik"] },
        bonuses: [{ kind: "reminder", note: "+10 do następnego Uniku" }],
      },
    },
    uderzenie: {
      effect: {
        kind: "buff",
        consumedBy: { kind: "abilityType", type: "uderzenie" },
        bonuses: [
          {
            kind: "damage",
            scope: { kind: "abilityType", type: "uderzenie" },
            amount: 2,
          },
        ],
      },
    },
  };
  const ctx = context({}, defs);
  let state = use(EMPTY_COMBAT, ctx, "a", "unik").state;
  state = use(state, ctx, "b", "uderzenie").state;
  const parry = use(
    state,
    ctx,
    "c",
    undefined,
    {},
    {
      kind: "reaction",
      skillId: "skill:parada",
    },
  );
  assert.equal(
    parry.state.active.length,
    2,
    "Parada does not consume a Unik bonus",
  );
  const dodge = use(
    state,
    ctx,
    "d",
    undefined,
    {},
    {
      kind: "reaction",
      skillId: "skill:unik",
    },
  );
  assert.deepEqual(dodge.ended, ["unik"]);
  const strike = use(
    state,
    ctx,
    "e",
    undefined,
    {},
    {
      kind: "ability",
      types: ["uderzenie"],
    },
  );
  assert.deepEqual(strike.ended, ["uderzenie"]);
});
