import {
  type CampaignState,
  EMPTY_CAMPAIGN_STATE,
  type RenewalState,
} from "@wrpg/campaign";
import { describe, expect, it } from "vitest";
import {
  type Renewal,
  elapsedTitle,
  formatTimePassed,
  mergeRenewals,
  reasonLabel,
  renewalDirection,
  renewalLabel,
  renewalOf,
  renewalReasonsOf,
  renewalSentence,
  takeReasons,
  timePassedRules,
} from "./renewal";

const pool = (current: number, max = 10) => ({ current, max });

describe("renewalOf", () => {
  it("lists the pools that changed, in sheet order, and skips pools one side lacks", () => {
    expect(
      renewalOf(
        {
          stamina: pool(2),
          energy: pool(1),
          health: pool(5),
          triumph: pool(1),
        },
        { stamina: pool(10), energy: pool(4), health: pool(5) },
        [{ kind: "turn" }, { kind: "turn" }],
      ),
    ).toEqual({
      changes: [
        { pool: "energy", from: 1, to: 4, max: 10 },
        { pool: "stamina", from: 2, to: 10, max: 10 },
      ],
      reasons: [{ kind: "turn" }],
    });
  });

  it("is null when nothing changed", () => {
    expect(renewalOf({ energy: pool(3) }, { energy: pool(3, 12) })).toBeNull();
  });
});

describe("mergeRenewals", () => {
  const turn: Renewal = {
    changes: [{ pool: "energy", from: 1, to: 2, max: 10 }],
    reasons: [{ kind: "turn" }],
  };
  it("runs each pool from its first start to its last end and keeps every reason once", () => {
    const time: Renewal = {
      changes: [
        { pool: "energy", from: 2, to: 10, max: 10 },
        { pool: "stamina", from: 4, to: 9, max: 9 },
      ],
      reasons: [{ kind: "time", minutes: 60, newDay: false }, { kind: "turn" }],
    };
    expect(mergeRenewals(turn, time)).toEqual({
      changes: [
        { pool: "energy", from: 1, to: 10, max: 10 },
        { pool: "stamina", from: 4, to: 9, max: 9 },
      ],
      reasons: [{ kind: "turn" }, { kind: "time", minutes: 60, newDay: false }],
    });
  });

  it("drops a pool back where it started, and is null when none is left", () => {
    const back: Renewal = {
      changes: [{ pool: "energy", from: 2, to: 1, max: 10 }],
      reasons: [{ kind: "gm" }],
    };
    expect(mergeRenewals(turn, back)).toBeNull();
  });
});

describe("renewalDirection", () => {
  const of = (...pairs: [number, number][]): Renewal => ({
    changes: pairs.map(([from, to]) => ({ pool: "energy", from, to, max: 9 })),
    reasons: [],
  });
  it("tells a gain, a drop and a mix apart", () => {
    expect(renewalDirection(of([1, 2], [3, 9]))).toBe("gain");
    expect(renewalDirection(of([4, 0]))).toBe("drop");
    expect(renewalDirection(of([4, 0], [1, 2]))).toBe("mixed");
  });
});

describe("renewalReasonsOf", () => {
  const me = "character:1:sali";
  const table: CampaignState = {
    ...EMPTY_CAMPAIGN_STATE,
    participants: [me, "npc:wolf"].map((id) => ({
      id,
      kind: id === me ? "character" : "enemy",
      initiative: null,
      inCombat: true,
      statuses: [],
      ended: [],
    })),
  };
  const fight = (activeId: string, round = 1): CampaignState => ({
    ...table,
    combat: { round, activeId },
  });

  it("knows the start of the character's own turn, also a new round on it", () => {
    expect(renewalReasonsOf(fight("npc:wolf"), fight(me), me)).toEqual([
      { kind: "turn" },
    ]);
    expect(renewalReasonsOf(fight(me), fight(me, 2), me)).toEqual([
      { kind: "turn" },
    ]);
    expect(renewalReasonsOf(fight(me), fight("npc:wolf"), me)).toEqual([
      { kind: "turnEnd" },
    ]);
    expect(renewalReasonsOf(table, fight(me), me)).toEqual([
      { kind: "fightStart" },
      { kind: "turn" },
    ]);
  });

  it("knows an answer by the question that no longer waits", () => {
    const withRenewal = (renewal: RenewalState): CampaignState => ({
      ...fight("npc:wolf"),
      participants: table.participants.map((p) =>
        p.id === me ? { ...p, renewal } : p,
      ),
    });
    const owing = withRenewal({ owed: { rule: 1 } });
    expect(renewalReasonsOf(owing, withRenewal({}), me)).toEqual([
      { kind: "answer" },
    ]);
    // Answered before anything was owed: no points come of it.
    expect(
      renewalReasonsOf(
        withRenewal({}),
        withRenewal({ answers: { rule: true } }),
        me,
      ),
    ).toEqual([]);
  });

  it("knows a new passing of time and the end of a fight", () => {
    const passed = { minutes: 60, newDay: true, at: 5 };
    const after = { ...table, lastTimePassed: passed };
    expect(renewalReasonsOf(table, after, me)).toEqual([
      { kind: "time", minutes: 60, newDay: true },
    ]);
    expect(renewalReasonsOf(after, { ...after }, me)).toEqual([]);
    expect(renewalReasonsOf(fight(me), table, me)).toEqual([
      { kind: "fightEnd" },
    ]);
  });

  it("has no reason without an earlier state to compare with", () => {
    expect(renewalReasonsOf(null, fight(me), me)).toEqual([]);
  });
});

describe("takeReasons", () => {
  it("keeps only reasons noted within the last five seconds", () => {
    const log = [
      { reason: { kind: "turn" as const }, at: 0 },
      { reason: { kind: "fightEnd" as const }, at: 4_000 },
    ];
    expect(takeReasons(log, 6_000)).toEqual([{ kind: "fightEnd" }]);
  });
});

describe("labels", () => {
  it("say how much time passed, with the verb in agreement", () => {
    expect(formatTimePassed({ minutes: 1 })).toBe("Minęła 1 min");
    expect(formatTimePassed({ minutes: 10 })).toBe("Minęło 10 min");
    expect(formatTimePassed({ minutes: 60 })).toBe("Minęła 1 godz.");
    expect(formatTimePassed({ minutes: 150 })).toBe("Minęły 2 godz. 30 min");
    expect(formatTimePassed({ minutes: 12 * 60 })).toBe("Minęło 12 godz.");
    expect(formatTimePassed({ minutes: 22 * 60 })).toBe("Minęły 22 godz.");
    expect(formatTimePassed({ minutes: 3 * 24 * 60 })).toBe("Minęły 3 doby");
    expect(formatTimePassed({ minutes: 5 * 24 * 60 + 60 })).toBe(
      "Minęło 5 dób 1 godz.",
    );
  });

  it("name each reason, a new day first of all", () => {
    expect(reasonLabel({ kind: "time", minutes: 480, newDay: true })).toBe(
      "Nowy dzień",
    );
    expect(reasonLabel({ kind: "fightEnd" })).toBe("Koniec walki");
    const renewal: Renewal = {
      changes: [
        { pool: "energy", from: 1, to: 2, max: 9 },
        { pool: "stamina", from: 5, to: 3, max: 9 },
      ],
      reasons: [{ kind: "turn" }, { kind: "gm" }],
    };
    expect(renewalLabel(renewal)).toBe("Twoja tura · Mistrz gry");
    expect(renewalLabel({ ...renewal, reasons: [] })).toBe(
      "Zasoby się zmieniły",
    );
    expect(renewalSentence(renewal, { energy: "Gniew" })).toBe(
      "Twoja tura · Mistrz gry: Gniew +1, Kondycja −2.",
    );
  });

  it("sum up for the GM what passing time renews", () => {
    expect(timePassedRules({ minutes: 60, newDay: false })).toEqual([
      "Energia +600",
      "Kondycja +60",
      "Gniew wygasa",
    ]);
    expect(
      timePassedRules({ minutes: 0, newDay: false, newSession: true }),
    ).toEqual(["Przeznaczenie do pełna", "Gniew wygasa"]);
    expect(elapsedTitle({ minutes: 480, newDay: true, newSession: true })).toBe(
      "Minęło 8 godz. · nowy dzień · nowa sesja",
    );
    expect(elapsedTitle({ minutes: 0, newDay: false, newSession: true })).toBe(
      "Nowa sesja",
    );
    expect(timePassedRules({ minutes: 480, newDay: true })).toEqual([
      "Energia +4800",
      "Kondycja +480",
      "Zdrowie +1",
      "Przygotowanie do pełna",
      "Gniew wygasa",
    ]);
  });
});
