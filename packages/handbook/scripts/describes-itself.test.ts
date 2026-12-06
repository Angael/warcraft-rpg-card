/** Fixtures for ./describes-itself.ts, and the rule itself over the whole handbook. */
import assert from "node:assert/strict";
import test from "node:test";
import { HANDBOOK_ENTRIES, HANDBOOK_GRANTS } from "../src/index.ts";
import type { PathOptionEntry, TalentEntry } from "../src/types.ts";
import { selfDescriptionIssues } from "./describes-itself.ts";

const option = (over: Partial<PathOptionEntry>): PathOptionEntry => ({
  id: "pathOption:x:y:1:z",
  kind: "pathOption",
  name: "Mobilność",
  page: 1,
  text: "",
  classPathId: "classPath:x:y",
  level: 1,
  ...over,
});
const talent: TalentEntry = {
  id: "talent:x:5:y",
  kind: "talent",
  name: "Częsty Konsument",
  page: 1,
  text: "",
  classId: "class:x",
  level: 5,
  activation: "zadanie",
};
const rules = (...args: Parameters<typeof selfDescriptionIssues>) =>
  selfDescriptionIssues(...args).map((issue) => issue.split(":")[0]);

test("a bare title is reported, also when its text only repeats it", () => {
  assert.deepEqual(rules(option({})), ["no-description"]);
  assert.deepEqual(rules(option({ text: "„Mobilność (pasywna)”" })), [
    "no-description",
  ]);
  assert.deepEqual(rules({ ...talent, activation: "pasywna" }), [
    "no-description",
  ]);
});

test("text, stats, grants or a one-line rule describe an entry", () => {
  assert.deepEqual(rules(option({ text: "raz na turę…" })), []);
  assert.deepEqual(rules(option({ fields: { Koszt: "1 Energii" } })), []);
  assert.deepEqual(
    rules(option({}), [{ kind: "ability", abilityId: "talent:x:5:y" }]),
    [],
  );
  assert.deepEqual(rules(option({ name: "+ 10 Szaleństwa" })), []);
});

test("a quest needs a task and a reward", () => {
  assert.deepEqual(rules({ ...talent, quest: { task: "a", reward: "" } }), [
    "empty-quest",
  ]);
  assert.deepEqual(rules(talent), ["empty-quest"]);
  assert.deepEqual(rules({ ...talent, quest: { task: "a", reward: "b" } }), []);
});

test("list headers and placeholder names are not options", () => {
  const header = "Wybierz 1 z poniższych:";
  assert.deepEqual(rules(option({ name: header, text: header })), [
    "list-header",
  ]);
  assert.deepEqual(
    rules({
      ...talent,
      name: "Opt 4",
      quest: undefined,
      activation: undefined,
      text: "opis",
    }),
    ["placeholder-name"],
  );
});

test("every handbook ability, talent and path option says what it does", () => {
  const issues = HANDBOOK_ENTRIES.flatMap((entry) =>
    selfDescriptionIssues(entry, HANDBOOK_GRANTS.grants[entry.id]).map(
      (issue) => `${entry.id}: ${issue}`,
    ),
  );
  assert.deepEqual(issues, []);
});
