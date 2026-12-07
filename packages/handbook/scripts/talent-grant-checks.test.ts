/** Checks talent progression grants and extra talent choices against handbook wording. */
import assert from "node:assert/strict";
import { test } from "node:test";
import type { HandbookEntry } from "../src/types.ts";
import { grantIssues } from "./grant-checks.ts";

const warrior = { kind: "class", id: "class:warrior", name: "Wojownik" };
const mage = { kind: "class", id: "class:mage", name: "Mag" };
const path = {
  kind: "classPath",
  id: "classPath:warrior:test",
  classId: warrior.id,
};
const warriorTier = {
  kind: "talentTier",
  id: "talentTier:warrior:10",
  parentId: warrior.id,
  level: 10,
};
const mageTier = {
  ...warriorTier,
  id: "talentTier:mage:10",
  parentId: mage.id,
};
const foreign = {
  kind: "talent",
  id: "talent:mage:10:ice",
  name: "Mistrzostwo Lodu",
  classId: mage.id,
  parentId: mageTier.id,
  level: 10,
};
const native = {
  kind: "talent",
  id: "talent:warrior:10:axe",
  name: "Specjalizacja Topora",
  classId: warrior.id,
  parentId: warriorTier.id,
  level: 10,
};
const book = { kind: "abilitySchool", id: "abilitySchool:lodu", name: "Lód" };
const entryId = "pathOption:warrior:test:1:rule";
const option = {
  kind: "pathOption",
  id: entryId,
  classPathId: path.id,
  name: "Wybór",
};
const check = (text: string, grants: unknown[], source = option) =>
  grantIssues(
    { grants: { [source.id]: grants }, notGrants: {} },
    new Map(
      [
        ...([
          warrior,
          mage,
          path,
          warriorTier,
          mageTier,
          foreign,
          native,
          book,
        ] as unknown as HandbookEntry[]),
        { ...source, text } as HandbookEntry,
      ].map((e) => [e.id, e]),
    ),
  );

const offer = {
  kind: "talentOption",
  level: 10,
  talentIds: [foreign.id],
  replaces: native.id,
};
const offerText =
  "Na poziomie 10-tym możesz wybrać talent „Mistrzostwo Lodu” zamiast „Specjalizacja Topora”.";
const alternative = {
  kind: "talentAlternative",
  level: 10,
  grants: [{ kind: "schoolCircle", schoolId: book.id, circle: 3 }],
};
const alternativeText =
  "Na poziomie 10 możesz zamiast talentu wykupić zdolności kręgu III Księgi Lodu.";

test("offers and replacements must reference existing talents", () => {
  assert.deepEqual(check(offerText, [offer]), []);
  assert.match(
    check(offerText, [
      { ...offer, talentIds: [book.id], replaces: "talent:missing" },
    ]).join(),
    /unknown talent abilitySchool:lodu.*unknown talent talent:missing/,
  );
});

test("offers must name each talent including the replaced talent", () => {
  assert.deepEqual(check(offerText, [offer]), []);
  assert.match(
    check("Na poziomie 10 wybierasz talent.", [offer]).join(),
    /does not name "Mistrzostwo Lodu".*does not name "Specjalizacja Topora"/,
  );
});

test("a replacement belongs to the class and level of the withdrawn talent", () => {
  assert.deepEqual(check(offerText, [offer]), []);
  assert.match(
    check(offerText, [{ ...offer, replaces: foreign.id }]).join(),
    /replaces must be a talent from the class tree/,
  );
});

test("talent grants accept only the standard talent levels", () => {
  assert.deepEqual(check(offerText, [offer]), []);
  assert.match(
    check(offerText, [{ ...offer, level: 7 }]).join(),
    /invalid talent level 7/,
  );
  assert.match(
    check(alternativeText, [{ ...alternative, level: 7 }]).join(),
    /invalid talent level 7/,
  );
  assert.match(
    check("Nie wybierasz talentu na poziomie 7.", [
      { kind: "talentLoss", levels: [7] },
    ]).join(),
    /invalid talent level 7/,
  );
});

test("a lost level needs a level reference for every number", () => {
  const loss = { kind: "talentLoss", levels: [15, 20, 25] };
  assert.deepEqual(
    check("Nie wybierasz talentu na poziomie 15, 20 i 25.", [loss]),
    [],
  );
  assert.match(
    check("Na poziomie 15 i 25 nie wybierasz talentu. Zyskujesz 20 PU.", [
      loss,
    ]).join(),
    /text never states level 20/,
  );
  assert.match(
    check(offerText.replace("10-", "110-"), [offer]).join(),
    /text never states level 10/,
  );
});

test("only one alternative is allowed per entry and its inner grants are checked", () => {
  assert.deepEqual(check(alternativeText, [alternative]), []);
  assert.match(
    check(alternativeText, [alternative, alternative]).join(),
    /duplicate talentAlternative/,
  );
  assert.match(
    check(alternativeText.replace("III", "II"), [alternative]).join(),
    /talentAlternative: schoolCircle .*text never names circle III/,
  );
});

test("talent progression grants belong at the top level of a path option", () => {
  assert.deepEqual(check(offerText, [offer]), []);
  assert.match(
    check(offerText, [
      {
        kind: "choice",
        id: "test",
        options: [
          { id: "one", grants: [offer] },
          { id: "two", grants: [] },
        ],
      },
    ]).join(),
    /talentOption: not allowed inside another grant/,
  );
  assert.match(
    check(offerText, [offer], { ...option, kind: "talent" }).join(),
    /requires a path option/,
  );
});

test("an extra talent choice can cite the owner and level of a class tier", () => {
  const choices = {
    kind: "choice",
    id: "extra_talent",
    options: [
      { id: "ice", grants: [{ kind: "ability", abilityId: foreign.id }] },
      { id: "other", grants: [] },
    ],
  };
  assert.deepEqual(
    check("Możesz wybrać 1 z talentów 10-tego poziomu z drzewka Maga.", [
      choices,
    ]),
    [],
  );
  assert.match(
    check("Możesz wybrać 1 z talentów 5-tego poziomu z drzewka Maga.", [
      choices,
    ]).join(),
    /does not name "Mistrzostwo Lodu"/,
  );
  assert.match(
    check("Możesz wybrać 1 z talentów 10-tego poziomu z drzewka Wojownika.", [
      choices,
    ]).join(),
    /does not name "Mistrzostwo Lodu"/,
  );
});

test("talent progression grants carry non-empty payloads and have no conditions", () => {
  const loss = { kind: "talentLoss", levels: [10] };
  assert.deepEqual(check(offerText, [offer, loss]), []);
  assert.match(
    check(offerText, [{ ...offer, talentIds: [] }]).join(),
    /needs at least one talent id/,
  );
  assert.match(
    check(offerText, [{ ...loss, levels: [] }]).join(),
    /needs at least one level/,
  );
  assert.match(
    check(alternativeText, [{ ...alternative, grants: [] }]).join(),
    /needs at least one grant/,
  );
  assert.match(
    check(offerText, [{ ...offer, when: { level: 10 } }]).join(),
    /does not accept a condition/,
  );
});
