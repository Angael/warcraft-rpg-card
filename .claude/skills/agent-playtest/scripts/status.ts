/**
 * Why: tells a playtest run what is covered and what to take next. Coverage comes only from the
 * frontmatter of reports/*.md, the order only from ORDER.md, so no second list can go stale.
 * Use: `node .claude/skills/agent-playtest/scripts/status.ts [--all]`. Exits 1 on an unknown id, a
 * duplicate combination, a malformed report or a class path, race or origin missing from ORDER.md.
 */
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { HANDBOOK_ENTRIES } from "../../../../packages/handbook/src/index.ts";

const skillDir = path.resolve(import.meta.dirname, "..");
const reportsDir = path.join(skillDir, "reports");
const problems: string[] = [];

const ids = new Set<string>();
const racesWithOrigins = new Set<string>();
for (const entry of HANDBOOK_ENTRIES) {
  if (!["race", "origin", "classPath"].includes(entry.kind)) continue;
  ids.add(entry.id);
  if (entry.kind === "origin") racesWithOrigins.add(entry.id.split(":")[1]);
}

const raceId = (race: string) =>
  race.includes(":") ? `origin:${race}` : `race:${race}`;

/** Checks both halves and returns the combination's key. */
const combo = (race: string, classPath: string, where: string) => {
  for (const id of [raceId(race), `classPath:${classPath}`])
    if (!ids.has(id)) problems.push(`${where}: no handbook entry ${id}`);
  if (racesWithOrigins.has(race))
    problems.push(`${where}: ${race} needs an origin (race:origin)`);
  return `${race} × ${classPath}`;
};

interface Row {
  key: string;
  race: string;
  classPath: string;
  tier: string;
  note: string;
}
const rows: Row[] = [];
let tier = "";
for (const line of readFileSync(path.join(skillDir, "ORDER.md"), "utf8").split(
  "\n",
)) {
  if (line.startsWith("## ")) tier = line.slice(3);
  if (!line.startsWith("- ")) continue;
  const match = /^- (\S+) × (\S+)(?: — (.+))?$/.exec(line);
  if (!match) {
    problems.push(`ORDER.md: cannot read "${line}"`);
    continue;
  }
  const [, race, classPath, note = ""] = match;
  const key = combo(race, classPath, "ORDER.md");
  if (rows.some((row) => row.key === key))
    problems.push(`ORDER.md: ${key} is listed twice`);
  rows.push({ key, race, classPath, tier, note });
}
const ordered = new Set(
  rows.flatMap((row) => [
    raceId(row.race),
    `race:${row.race.split(":")[0]}`,
    `classPath:${row.classPath}`,
  ]),
);
for (const id of ids)
  if (!ordered.has(id)) problems.push(`ORDER.md: ${id} is missing`);

interface Report {
  file: string;
  race: string;
  classPath: string;
  status: string;
  verdict: string;
  date: string;
  books: string[];
  open: number;
}
const reports = new Map<string, Report>();
for (const file of readdirSync(reportsDir).sort()) {
  if (!file.endsWith(".md")) continue;
  const text = readFileSync(path.join(reportsDir, file), "utf8");
  const head = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? "";
  const field = (name: string) =>
    new RegExp(`^${name}:[ \\t]*(.*)$`, "m").exec(head)?.[1].trim() ?? "";
  const report: Report = {
    file,
    race: field("race"),
    classPath: field("path"),
    status: field("status"),
    verdict: field("verdict"),
    date: field("date"),
    books: field("books").split(/,\s*/).filter(Boolean),
    open: text.match(/^### \[open\]/gm)?.length ?? 0,
  };
  const key = combo(report.race, report.classPath, file);
  if (!["partial", "done"].includes(report.status))
    problems.push(`${file}: status must be partial or done`);
  if (
    report.status === "done" &&
    !["playable", "playable-with-notes", "not-playable"].includes(
      report.verdict,
    )
  )
    problems.push(`${file}: a done report needs a verdict`);
  if (reports.has(key)) problems.push(`${file}: second report for ${key}`);
  reports.set(key, report);
}

const show = ({ key, tier, note }: Row) =>
  `  ${key}${note ? ` — ${note}` : ""}  [${tier}]`;
const describe = (key: string, report: Report) =>
  `  ${key}: ${report.verdict || "no verdict yet"}, ${report.open} open, ${report.date}, reports/${report.file}`;

const all = [...reports];
const done = all.filter(([, report]) => report.status === "done");
const partial = all.filter(([, report]) => report.status === "partial");
const todo = rows.filter((row) => !reports.has(row.key));

console.log(`Done: ${done.length} (${todo.length} in ORDER.md not started)`);
for (const [key, report] of done) console.log(describe(key, report));
console.log(`\nUnfinished, take these first: ${partial.length}`);
for (const [key, report] of partial) console.log(describe(key, report));
console.log("\nNext in order:");
for (const row of process.argv.includes("--all") ? todo : todo.slice(0, 5))
  console.log(show(row));

const next = partial[0]?.[1] ?? todo[0];
if (next) {
  const sameRace = (report: Report) =>
    report.race.split(":")[0] === next.race.split(":")[0];
  const sameClass = (report: Report) =>
    report.classPath.split(":")[0] === next.classPath.split(":")[0];
  const related = all.filter(
    ([, report]) => report !== next && (sameRace(report) || sameClass(report)),
  );
  console.log("\nRead before the first of them (same race or class):");
  for (const [key, report] of related) console.log(describe(key, report));
  if (!related.length) console.log("  none");
}
const books = new Set(all.flatMap(([, report]) => report.books));
console.log(`\nBooks already checked: ${[...books].sort().join(", ") || "none"}`);

if (problems.length) {
  console.error(`\nProblems:\n  ${problems.join("\n  ")}`);
  process.exitCode = 1;
}
