import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { PLAYTESTS } from "@/data/support";
import { PLAYTEST_QUEUE } from "@/data/support/queue";
import type {
  KnownIssue,
  Playtest,
  PlaytestNotes,
  PlaytestVerdict,
} from "@/data/support/types";
import {
  originOptionsOf,
  pathOptionsOf,
} from "@/domain/character/creationOptions";
import { CHARACTER_IDENTITIES, type ClassPathId } from "@/types/enums";
import { ABILITY_TEXT_INDEX } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { supportOf } from "./support";

const run = (
  race: Playtest["race"],
  classPath: ClassPathId,
  verdict: PlaytestVerdict = "playable",
  known: KnownIssue[] = [],
): Playtest => ({
  race,
  path: classPath,
  status: "done",
  verdict,
  date: "2026-12-22",
  known,
});
const GLADIATOR = "classPath:wojownik:gladiator";
const FALLEN = "origin:ludzie:upadle_krolestwa";

describe("supportOf", () => {
  it("is untested until a character is played to the end", () => {
    const sketch: Playtest = {
      ...run(FALLEN, GLADIATOR),
      status: "sketch",
      verdict: undefined,
      known: [
        { id: "x", affects: ["class:wojownik"], works: "no", text: "Nie." },
      ],
    };
    const support = supportOf("class:wojownik", [sketch]);
    expect(support.level).toBe("untested");
    // A problem found without playing is still shown.
    expect(support.known).toHaveLength(1);
    expect(supportOf(GLADIATOR, [sketch]).known).toHaveLength(1);
  });

  it("one good run vouches for the path only", () => {
    const runs = [run(FALLEN, GLADIATOR)];
    expect(supportOf(GLADIATOR, runs).level).toBe("works");
    for (const id of ["class:wojownik", "race:ludzie", FALLEN] as const)
      expect(supportOf(id, runs).level).toBe("started");
    expect(supportOf("race:sethrakowie", runs).level).toBe("untested");
  });

  it("a class works once all its paths do", () => {
    const runs = pathOptionsOf("class:wojownik").map(({ id }) =>
      run(FALLEN, id),
    );
    expect(supportOf("class:wojownik", runs).level).toBe("works");
    expect(supportOf("class:wojownik", runs.slice(1)).level).toBe("started");
    expect(
      supportOf("class:wojownik", [
        ...runs.slice(1),
        run(FALLEN, runs[0]!.path, "not-playable"),
      ]).level,
    ).toBe("notes");
  });

  it("a race works after two classes with each of its origins", () => {
    const both = (race: Playtest["race"]) => [
      run(race, GLADIATOR),
      run(race, "classPath:druid:druid_kla", "not-playable"),
    ];
    expect(supportOf("race:sethrakowie", both("race:sethrakowie")).level).toBe(
      "works",
    );
    expect(supportOf(FALLEN, both(FALLEN)).level).toBe("works");
    expect(supportOf("race:ludzie", both(FALLEN)).level).toBe("started");
    expect(
      supportOf(
        "race:ludzie",
        originOptionsOf("race:ludzie").flatMap(({ id }) => both(id)),
      ).level,
    ).toBe("works");
  });

  it("does not say everything works next to an open problem, manual work aside", () => {
    const withIssue = (works: KnownIssue["works"]) =>
      supportOf(GLADIATOR, [
        run(FALLEN, GLADIATOR, "playable", [
          { id: "x", affects: ["class:wojownik"], works, text: "…" },
        ]),
      ]).level;
    expect(withIssue("partly")).toBe("notes");
    expect(withIssue("manual")).toBe("works");
    expect(
      supportOf(GLADIATOR, [run(FALLEN, GLADIATOR, "not-playable")]).level,
    ).toBe("broken");
  });
});

const dir = path.resolve(import.meta.dirname, "../../data/support/playtests");
const files = import.meta.glob<{ playtest: Playtest; notes: PlaytestNotes }>(
  "../../data/support/playtests/*.ts",
  { eager: true },
);
const isId = (id: string) => Object.hasOwn(CHARACTER_IDENTITIES, id);
/** An origin, or a race that has none. */
const isPlayableRace = (id: string) =>
  isId(id) && !(id.startsWith("race:") && originOptionsOf(id).length);

describe("playtest files", () => {
  it("are all loaded, one per combination, named after it", () => {
    expect(existsSync(dir)).toBe(true);
    expect(PLAYTESTS).toHaveLength(readdirSync(dir).length);
    for (const [file, { playtest }] of Object.entries(files)) {
      const slug = (id: string) => id.split(":").slice(1).join("-");
      expect(path.basename(file, ".ts")).toBe(
        `${slug(playtest.race)}--${slug(playtest.path)}`,
      );
    }
  });

  it.each(Object.entries(files))("%s is consistent", (_, file) => {
    const { playtest, notes } = file;
    expect(isPlayableRace(playtest.race)).toBe(true);
    expect(isId(playtest.path)).toBe(true);
    expect(playtest.date).toMatch(/^\d{4}-\d\d-\d\d$/);
    expect(Boolean(playtest.verdict)).toBe(playtest.status === "done");
    for (const id of playtest.known.flatMap(({ affects }) => affects))
      expect(isId(id), id).toBe(true);
    for (const id of notes.books)
      expect(Object.hasOwn(ABILITY_TEXT_INDEX.schools, id), id).toBe(true);

    // What the player reads and what the developer can act on are the same open problems.
    const problems = playtest.known.filter(({ works }) => works !== "manual");
    const openKnown = notes.findings.flatMap(({ state, known }) =>
      state === "open" && known ? [known] : [],
    );
    expect(openKnown.sort()).toEqual(problems.map(({ id }) => id).sort());
    expect(
      notes.findings.filter((f) => f.state === "fixed" && f.known),
    ).toEqual([]);
    // An open problem comes with a way out; runs up to this day were written before that.
    if (playtest.date > "2027-01-01")
      expect(
        notes.findings.filter((f) => f.state === "open" && !f.proposal),
      ).toEqual([]);
    // "Works with notes" says which, and "everything works" has nothing to add.
    const pathKnown = supportOf(playtest.path, [playtest]).known;
    if (playtest.verdict === "playable") expect(problems).toEqual([]);
    else if (playtest.status === "done") expect(pathKnown).not.toEqual([]);
  });
});

// A played character has a test of its numbers, and everything players are warned about is pinned there: when the app
// changes, the test fails and the report is corrected with it.
describe("playtest tests", () => {
  // Played before tests were required (#178, #179, #180). Take a name off when its test is written; never add one.
  const waiting = [
    "sethrakowie--druid-druid_kla",
    "draenei-draenei_z_exodaru--lotr-truciciel",
  ];
  const tests = path.resolve(import.meta.dirname, "../../test/playtests");
  it.each(
    Object.entries(files).filter(
      ([file, { playtest }]) =>
        playtest.status !== "sketch" &&
        !waiting.includes(path.basename(file, ".ts")),
    ),
  )("%s has one, with every known issue", (file, { playtest }) => {
    const test = path.join(tests, `${path.basename(file, ".ts")}.test.ts`);
    expect(existsSync(test), test).toBe(true);
    const text = readFileSync(test, "utf8");
    expect(
      playtest.known.filter(({ id }) => !text.includes(`"known: ${id}:`)),
    ).toEqual([]);
  });
});

describe("playtest queue", () => {
  const rows = PLAYTEST_QUEUE.flatMap(({ combinations }) => combinations);
  it("holds each combination once, with real ids", () => {
    const keys = rows.map(([race, classPath]) => `${race} ${classPath}`);
    expect(new Set(keys).size).toBe(keys.length);
    expect(
      rows.filter(([race, p]) => !isPlayableRace(race) || !isId(p)),
    ).toEqual([]);
  });
  it("covers every race, origin and path", () => {
    const covered = new Set(
      rows.flatMap(([race, p]) => [race, `race:${race.split(":")[1]}`, p]),
    );
    expect(
      Object.keys(CHARACTER_IDENTITIES).filter(
        (id) => !id.startsWith("class:") && !covered.has(id),
      ),
    ).toEqual([]);
  });
});
