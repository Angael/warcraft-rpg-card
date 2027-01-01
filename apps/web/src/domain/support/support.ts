/**
 * Why: how well the app supports one race, origin, class or path, worked out from the playtests. A
 * playtest covers a combination, and the mark stands next to a single option, so one run never speaks
 * for more than it saw:
 * - a path is tested by one full run (it always comes with its own class);
 * - a class only when all its paths are;
 * - a race or origin only after runs with two classes, a race with origins when all of them are.
 * Until then the option is "started", whatever the run found.
 * Use in: the creation wizard's support marks.
 * Keep out: wording and icons (components/support) and the data (data/support).
 */
import type { KnownIssue, Playtest, SupportedId } from "@/data/support/types";
import {
  originOptionsOf,
  pathOptionsOf,
} from "@/domain/character/creationOptions";
import {
  type ClassPathId,
  isClassId,
  isClassPathId,
  isOriginId,
  isRaceId,
} from "@/types/enums";

export type SupportLevel =
  | "untested"
  | "started"
  | "works"
  | "notes"
  | "broken";

/** Runs with this many classes before a race or origin counts as tested. */
export const CLASSES_PER_RACE = 2;

export interface Support {
  level: SupportLevel;
  /** What to know, the most serious first; also of the class (for a path) or the race (for an origin). */
  known: readonly KnownIssue[];
  /** The parts of the option full runs covered: paths of a class, origins of a race, else classes. */
  tested: readonly SupportedId[];
  /** How many parts there are to cover. */
  parts: number;
  /** Date of the last full run. */
  date?: string;
}

const parentOf = (id: string, kind: "class" | "race") =>
  `${kind}:${id.split(":")[1]}` as SupportedId;
export const classOfPath = (path: ClassPathId) => parentOf(path, "class");

const SEVERITY = { no: 0, partly: 1, manual: 2 };

export const supportOf = (
  id: SupportedId,
  playtests: readonly Playtest[],
): Support => {
  const parent = isClassPathId(id)
    ? parentOf(id, "class")
    : isOriginId(id)
      ? parentOf(id, "race")
      : id;
  const known = playtests
    .flatMap((playtest) => playtest.known)
    .filter(({ affects }) => affects.includes(id) || affects.includes(parent))
    .sort((a, b) => SEVERITY[a.works] - SEVERITY[b.works]);
  const runs = playtests.filter(
    ({ status, race, path }) =>
      status === "done" &&
      (race === id ||
        path === id ||
        (isRaceId(id) && parentOf(race, "race") === id) ||
        (isClassId(id) && classOfPath(path) === id)),
  );
  const unique = (ids: SupportedId[]) => [...new Set(ids)];
  const origins = isRaceId(id) ? originOptionsOf(id) : [];

  let tested: SupportedId[];
  let parts: number;
  let complete: boolean;
  if (isClassPathId(id)) {
    tested = unique(runs.map(({ path }) => path));
    parts = 1;
    complete = tested.length === 1;
  } else if (isClassId(id)) {
    tested = unique(runs.map(({ path }) => path));
    parts = pathOptionsOf(id).length;
    complete = tested.length === parts;
  } else if (origins.length) {
    tested = unique(runs.map(({ race }) => race));
    parts = origins.length;
    complete = origins.every(
      (origin) =>
        supportOf(origin.id, playtests).tested.length >= CLASSES_PER_RACE,
    );
  } else {
    tested = unique(runs.map(({ path }) => classOfPath(path)));
    parts = CLASSES_PER_RACE;
    complete = tested.length >= parts;
  }

  // A race is not to blame for a class that does not work: only the runs of a class or path count here.
  const judged = isClassId(id) || isClassPathId(id) ? runs : [];
  const level: SupportLevel = !runs.length
    ? "untested"
    : !complete
      ? "started"
      : judged.length &&
          judged.every(({ verdict }) => verdict === "not-playable")
        ? "broken"
        : judged.some(({ verdict }) => verdict !== "playable") ||
            known.some(({ works }) => works !== "manual")
          ? "notes"
          : "works";
  const date = runs
    .map((run) => run.date)
    .sort()
    .at(-1);
  return { level, known, tested, parts, ...(date ? { date } : {}) };
};
