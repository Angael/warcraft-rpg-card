/**
 * Why: several threads draw regions at once. Shows who works on what, and keeps the one line of a region in issue #199
 * up to date without touching what others wrote there.
 * Use in: map.mjs (`status`, `issue`, and the warning in `start`). Keep out: the map itself (land.mjs).
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const ISSUE = "199";
const run = (root, command, ...args) =>
  execFileSync(command, args, {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 1e8,
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();

const SURVEY = /^apps\/web\/src\/wiki\/map\/surveys\/(\w+)\.ts$/;
/** Open PRs and local worktrees that change the map; `regions` are the surveys they touch. */
export function othersAtWork(root) {
  const here = run(root, "git", "rev-parse", "--abbrev-ref", "HEAD");
  const work = JSON.parse(
    run(
      root,
      "gh",
      "pr",
      "list",
      "--limit",
      "100",
      "--json",
      "number,title,headRefName,files",
    ),
  ).map(({ number, title, headRefName, files }) => ({
    who: `PR #${number} ${title}`,
    branch: headRefName,
    files: files.map(({ path }) => path),
  }));
  // The worktree of a merged PR often stays behind.
  const merged = JSON.parse(
    run(
      root,
      "gh",
      "pr",
      "list",
      "--state",
      "merged",
      "--limit",
      "200",
      "--json",
      "headRefName",
    ),
  ).map(({ headRefName }) => headRefName);
  const known = new Set([here, ...merged, ...work.map(({ branch }) => branch)]);
  for (const block of run(root, "git", "worktree", "list", "--porcelain").split(
    "\n\n",
  )) {
    const path = /^worktree (.+)$/m.exec(block)?.[1];
    const branch = /^branch refs\/heads\/(.+)$/m.exec(block)?.[1];
    if (!path || (branch && known.has(branch)) || /^prunable/m.test(block))
      continue;
    try {
      const base = run(path, "git", "merge-base", "HEAD", "origin/main");
      const files = [
        run(path, "git", "diff", "--name-only", base),
        run(path, "git", "ls-files", "--others", "--exclude-standard"),
      ];
      // A branch squashed into main differs from its base for ever: count only what main lacks.
      const isMerged = (file) => {
        try {
          run(path, "git", "diff", "--quiet", "origin/main", "--", file);
          return true;
        } catch {
          return false;
        }
      };
      work.push({
        who: `worktree ${path}`,
        branch: branch ?? "(detached)",
        files: files
          .join("\n")
          .split("\n")
          .filter((file) => file.includes("wiki/map/") && !isMerged(file)),
      });
    } catch {
      // Gone or broken: somebody else's to clean up.
    }
  }
  return work
    .map(({ files, ...rest }) => ({
      ...rest,
      regions: files.flatMap((file) => SURVEY.exec(file)?.[1] ?? []),
      shared: files.filter(
        (file) => file.includes("wiki/map/") && !SURVEY.test(file),
      ).length,
    }))
    .filter(
      ({ branch, regions, shared }) =>
        branch !== here && (regions.length || shared),
    );
}

const read = (root) =>
  run(root, "gh", "issue", "view", ISSUE, "--json", "body", "-q", ".body");
const isLineOf = (region) => (line) =>
  /^(\d+\.|-) \[[ x]\] /.test(line) && line.includes(`\`${region}\``);

/** The body with the line of one region changed; `step` is start, pr or merged. */
export function withStep(body, region, step, url) {
  const lines = body.split("\n");
  const at = lines.findIndex(isLineOf(region));
  if (at < 0)
    throw new Error(`Issue #${ISSUE} has no line with \`${region}\`.`);
  const before = lines[at];
  const isDone = before.includes("[x]");
  if (isDone && step !== "merged") throw new Error(`Already ticked: ${before}`);
  const plain = before.replace(/ · 🔨 w toku.*$/, "");
  const number = url && /\/pull\/(\d+)/.exec(url)?.[1];
  if (step !== "start" && !number)
    throw new Error(`\`${step}\` needs the link to the PR.`);
  lines[at] =
    step === "start"
      ? `${plain} · 🔨 w toku`
      : step === "pr"
        ? `${plain} · 🔨 w toku, [#${number}](${url})`
        : `${plain.replace("[ ]", "[x]").replace(/, \[#\d+\]\(\S+\)$/, "")}, [#${number}](${url})`;
  if (step === "start" && before.includes("🔨"))
    throw new Error(`Somebody has it already: ${before}`);
  if (step === "merged" && !isDone) {
    // The TLDR counts regions and names the next free one.
    const tasks = lines.filter((line) =>
      /^(\d+\.|-) \[[ x]\] .*· `\w+` ·? ?/.test(line),
    );
    const done = tasks.filter((line) => line.includes("[x]")).length;
    const next = tasks.find(
      (line) => line.includes("[ ]") && !line.includes("🔨"),
    );
    const name = next && /\*\*(.+?)\*\*/.exec(next)?.[1];
    const tldr = lines.findIndex((line) => line.startsWith("**TLDR:**"));
    if (tldr >= 0)
      lines[tldr] = lines[tldr]
        .replace(/\*\*\d+ z \d+\*\*/, `**${done} z ${tasks.length}**`)
        .replace(
          /krain \((.+?)\)/,
          (_, all) => `krain (${all}, ${/\*\*(.+?)\*\*/.exec(lines[at])?.[1]})`,
        )
        .replace(/zostały \*\*\d+\*\*/, `zostały **${tasks.length - done}**`)
        .replace(
          /Następna jest \*\*.+?\*\*/,
          name ? `Następna jest **${name}**` : "$&",
        );
  }
  return lines.join("\n");
}
const changes = (from, to) => {
  const [a, b] = [from, to].map((text) => text.split("\n"));
  return b.flatMap((line, i) =>
    line === a[i] ? [] : [`- ${a[i]}`, `+ ${line}`],
  );
};

/** Prints the change; with `isWriting` also makes it, on the newest text, and looks whether it held. */
export function updateIssue(root, region, step, url, isWriting) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const body = read(root);
    const wanted = withStep(body, region, step, url);
    console.log(changes(body, wanted).join("\n") || "Nothing to change.");
    if (!isWriting) {
      console.log("\nNot written. Add --write to change the issue.");
      return;
    }
    if (wanted === body) return;
    // Somebody may have written since: GitHub keeps the last text without a word.
    if (read(root) !== body) continue;
    const folder = mkdtempSync(join(tmpdir(), "map-maker-"));
    try {
      writeFileSync(join(folder, "body.md"), wanted);
      run(
        root,
        "gh",
        "issue",
        "edit",
        ISSUE,
        "--body-file",
        join(folder, "body.md"),
      );
    } finally {
      rmSync(folder, { recursive: true });
    }
    const line = wanted.split("\n").find(isLineOf(region));
    if (read(root).split("\n").includes(line)) {
      console.log(`\nIssue #${ISSUE} updated.`);
      return;
    }
  }
  throw new Error(`Issue #${ISSUE} keeps changing: look at it and try again.`);
}
