/**
 * Why: tells a playtest run what is covered and what to take next, from the same data the app shows
 * (apps/web/src/data/support): the playtests and the queue.
 * Use: `node .claude/skills/agent-playtest/scripts/status.ts [--all]`.
 * Keep out: checks of the data; apps/web/src/domain/support/support.test.ts does them.
 */
import { readdirSync } from "node:fs";
import path from "node:path";
import { PLAYTEST_QUEUE } from "../../../../apps/web/src/data/support/queue.ts";
import type {
  Playtest,
  PlaytestNotes,
} from "../../../../apps/web/src/data/support/types.ts";

const dir = path.resolve(
  import.meta.dirname,
  "../../../../apps/web/src/data/support/playtests",
);
const runs: { file: string; playtest: Playtest; notes: PlaytestNotes }[] =
  await Promise.all(
    readdirSync(dir)
      .sort()
      .map(async (file) => ({ file, ...(await import(path.join(dir, file))) })),
  );

const keyOf = (race: string, classPath: string) => `${race} × ${classPath}`;
const describe = ({ file, playtest, notes }: (typeof runs)[number]) =>
  `  ${keyOf(playtest.race, playtest.path)}: ${playtest.status}, ${playtest.known.filter(({ kind }) => kind === "error").length} errors, ${playtest.known.filter(({ kind }) => kind === "note").length} notes, ${notes.findings.filter(({ state }) => state === "open").length} open, ${playtest.date}, ${file}`;

const done = runs.filter(({ playtest }) => playtest.status === "done");
const unfinished = runs.filter(({ playtest }) => playtest.status !== "done");
const started = new Set(
  runs.map(({ playtest }) => keyOf(playtest.race, playtest.path)),
);
const todo = PLAYTEST_QUEUE.flatMap(({ title, combinations }) =>
  combinations.map(([race, classPath, note]) => ({
    race: race as string,
    classPath: classPath as string,
    line: `  ${keyOf(race, classPath)}${note ? ` — ${note}` : ""}  [${title}]`,
  })),
).filter(({ race, classPath }) => !started.has(keyOf(race, classPath)));

console.log(`Done: ${done.length} (${todo.length} in the queue not started)`);
for (const run of done) console.log(describe(run));
console.log(`\nUnfinished, take these first: ${unfinished.length}`);
for (const run of unfinished) console.log(describe(run));
console.log("\nNext in order:");
for (const { line } of process.argv.includes("--all") ? todo : todo.slice(0, 5))
  console.log(line);

const next = unfinished[0]
  ? {
      race: unfinished[0].playtest.race as string,
      classPath: unfinished[0].playtest.path as string,
    }
  : todo[0];
if (next) {
  // The second part of an id is its race or class: "origin:ludzie:…", "classPath:wojownik:…".
  const same = (a: string, b: string) => a.split(":")[1] === b.split(":")[1];
  const related = runs.filter(
    (run) =>
      run !== unfinished[0] &&
      (same(run.playtest.race, next.race) ||
        same(run.playtest.path, next.classPath)),
  );
  console.log("\nRead before the first of them (same race or class):");
  for (const run of related) console.log(describe(run));
  if (!related.length) console.log("  none");
}
const books = new Set(runs.flatMap(({ notes }) => notes.books));
console.log(`\nBooks already checked: ${[...books].sort().join(", ") || "none"}`);
