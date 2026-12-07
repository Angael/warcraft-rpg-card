import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import { HANDBOOK_GRANTS } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { collectSkillGrants } from "./handbookGrants";
describe("handbook skill grants", () => {
  it("only grants skills the sheet has", () => {
    const skillIds = new Set<string>();
    for (const grants of Object.values(HANDBOOK_GRANTS.grants)) {
      for (const grant of grants) {
        if (grant.kind === "choice") {
          for (const option of grant.options) {
            for (const inner of option.grants)
              if ("skillId" in inner) skillIds.add(inner.skillId);
          }
        } else if ("skillId" in grant) skillIds.add(grant.skillId);
      }
    }
    expect([...skillIds].filter((id) => !getSkillReferenceByKey(id))).toEqual(
      [],
    );
  });

  it("combines ranks by max and increases by sum, per source", () => {
    const result = collectSkillGrants(
      [
        { sourceId: "class", entryId: "class:wojownik" },
        {
          sourceId: "path",
          entryId: "pathOption:wojownik:gladiator:1:zawodowiec",
        },
        { sourceId: "talent", entryId: "talent:lotr:5:treningi_sprawnosciowe" },
        {
          sourceId: "path",
          entryId: "pathOption:wojownik:technologiczna_piechota:14:opt_2",
        },
        {
          sourceId: "ability",
          entryId: "talent:lotr:5:treningi_sprawnosciowe",
        },
      ],
      {},
      20,
    );
    expect(result.ranks["skill:parada"]).toEqual([
      { sourceId: "class", amount: 1 },
      { sourceId: "path", amount: 2, firstRank: 2 },
    ]);
    // A talent reached again as an owned ability counts once, as the talent.
    expect(result.increases["skill:atletyka"]).toEqual([
      { sourceId: "talent", amount: 1 },
    ]);
    expect(result.increases["skill:majsterkowanie"]).toEqual([
      { sourceId: "path", amount: 1 },
    ]);
    // Only the class's "+2 STA lub +2 CHA", which has no pick here.
    expect(result.pendingChoices).toEqual(["class:wojownik/characteristic"]);
  });

  it("follows race abilities only from their race", () => {
    const viaRace = collectSkillGrants(
      [{ sourceId: "race:murloki", entryId: "race:murloki" }],
      {},
      20,
    );
    expect(viaRace.ranks["skill:plywanie"]).toEqual([
      { sourceId: "ability:murloki:jak_ryba_w_wodzie", amount: 3 },
    ]);
    const owned = collectSkillGrants(
      [
        {
          sourceId: "ability:murloki:jak_ryba_w_wodzie",
          entryId: "ability:murloki:jak_ryba_w_wodzie",
        },
      ],
      {},
      20,
    );
    expect(owned.ranks).toEqual({});
  });

  it("gives a choice's grants only for a known pick and reports the rest", () => {
    const lowca = [{ sourceId: "class:lowca", entryId: "class:lowca" }];
    expect(collectSkillGrants(lowca, {}, 1).pendingChoices).toEqual([
      "class:lowca/advanced_skill",
      "class:lowca/starter_ability",
    ]);
    const picked = collectSkillGrants(
      lowca,
      {
        "class:lowca/advanced_skill": "mistrzostwo_broni_strzeleckiej",
      },
      1,
    );
    expect(picked.ranks["skill:mistrzostwo_broni_strzeleckiej"]).toEqual([
      { sourceId: "class:lowca", amount: 2 },
    ]);
    expect(picked.ranks["skill:mistrzostwo_broni_bialej"]).toBeUndefined();
    expect(picked.unresolved).toEqual([]);
    const stale = collectSkillGrants(
      lowca,
      {
        "class:lowca/advanced_skill": "removed",
        "ability:gone/loa": "gonk",
      },
      1,
    );
    expect(stale.ranks["skill:mistrzostwo_broni_strzeleckiej"]).toBeUndefined();
    expect(stale.unresolved).toEqual([
      "class:lowca/advanced_skill:removed",
      "ability:gone/loa:gonk",
    ]);
  });
});
