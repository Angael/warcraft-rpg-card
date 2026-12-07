import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ABILITY_TEXT_INDEX,
  ENGINE_ABILITY_INDEX,
  HANDBOOK_GRANTS,
} from "../src/catalog.ts";

const count = (value: object) => Object.keys(value).length;

test("catalog covers the handbook", () => {
  assert.ok(count(HANDBOOK_GRANTS.grants) >= 600);
  assert.ok(count(HANDBOOK_GRANTS.notGrants) >= 20);
  assert.ok(count(ENGINE_ABILITY_INDEX.mechanics) >= 650);
  assert.ok(count(ENGINE_ABILITY_INDEX.names) >= 250);
  assert.ok(count(ABILITY_TEXT_INDEX.abilities) >= 2950);
  assert.ok(count(ABILITY_TEXT_INDEX.schools) >= 50);
  assert.ok(count(ABILITY_TEXT_INDEX.skills) >= 30);
  assert.ok(count(ABILITY_TEXT_INDEX.classPaths) >= 100);
  assert.ok(count(ABILITY_TEXT_INDEX.pathLevels) >= 600);
  assert.ok(count(ABILITY_TEXT_INDEX.talentTiers) >= 70);
});

test("every granted ability has a name", () => {
  for (const id of Object.keys(ENGINE_ABILITY_INDEX.names))
    assert.ok(ENGINE_ABILITY_INDEX.names[id], id);
  assert.equal(
    ENGINE_ABILITY_INDEX.names["ability:orez:heroiczny_cios"],
    "Heroiczny cios",
  );
});

test("class:wojownik grants", () => {
  const grants = HANDBOOK_GRANTS.grants["class:wojownik"];
  assert.deepEqual(grants?.slice(0, 2), [
    { kind: "characteristic", stat: "WS", amount: 2 },
    { kind: "characteristic", stat: "STR", amount: 2 },
  ]);
  assert.deepEqual(
    grants?.filter((g) => g.kind === "ability").map((g) => g.abilityId),
    [
      "ability:furia:gniew",
      "ability:orez:heroiczny_cios",
      "ability:orez:triumf",
    ],
  );
  assert.deepEqual(grants?.at(-1), {
    kind: "points",
    pool: "freeBasicPu",
    amount: 3,
  });
});

test("Księżycowy Ogień mechanics and text", () => {
  const id = "ability:rownowaga:ksiezycowy_ogien";
  assert.deepEqual(ENGINE_ABILITY_INDEX.mechanics[id], {
    cost: [{ resource: "energy", amount: 1 }],
    range: { base: 10 },
    castTime: { turns: 0.5 },
  });
  const text = ABILITY_TEXT_INDEX.abilities[id];
  assert.equal(text?.kind, "ability");
  assert.equal(text?.name, "Księżycowy Ogień");
  assert.match(text?.text ?? "", /^Promień Energii, który zadaje obrażenia/);
  assert.equal(text?.parentId, "abilitySchool:rownowaga");
});

test("class path tree links levels and options", () => {
  for (const [id, path] of Object.entries(ABILITY_TEXT_INDEX.classPaths))
    for (const level of path.levels)
      assert.equal(ABILITY_TEXT_INDEX.pathLevels[level]?.classPathId, id);
  for (const level of Object.values(ABILITY_TEXT_INDEX.pathLevels))
    for (const option of level.options)
      assert.equal(ABILITY_TEXT_INDEX.abilities[option]?.kind, "pathOption");
});

test("a choice option without grants has a label to show", () => {
  for (const [entryId, grants] of Object.entries(HANDBOOK_GRANTS.grants))
    for (const grant of grants)
      if (grant.kind === "choice")
        for (const option of grant.options)
          assert.ok(
            option.grants.length > 0 || option.label,
            `${entryId}/${grant.id}/${option.id}`,
          );
});
