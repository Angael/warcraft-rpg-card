import { CLASS_PATH_DEFINITIONS } from "@/data/paths/classPathData";
import { CLASS_STARTING_DATA } from "@/data/starting/classStartingData";
import { getRaceStartingData } from "@/data/starting/raceStartingData";
import { CLASS_TALENT_DEFINITIONS } from "@/data/talents/classTalentData";
import { SKILL_REFERENCES } from "@/lib/skillReferenceData";
import { CLASS_ID, RACE_ID, isOriginId } from "@/types/enums";
import type { HandbookGrants } from "@wrpg/handbook";
import GRANTS_FILE from "@wrpg/handbook/grants.json";
import { describe, expect, it } from "vitest";
import {
  collectSkillGrants,
  handbookChoiceOptions,
  skillKeyOf,
} from "./handbookGrants";
import { mapV1Id, mapV1PathOption } from "./idMap/idMap";

/** skill key → "2" (rank) or "+1" (increase); one map per v1 source. */
type SkillGrantSummary = Record<string, string>;

const v1Summary = (
  grants: readonly { skillKey: string; rank: number }[] = [],
): SkillGrantSummary =>
  Object.fromEntries(
    grants.map((grant) => [grant.skillKey, String(grant.rank)]),
  );

const handbookSummary = (
  entryIds: readonly (string | undefined)[],
  picks: Record<string, string> = {},
): SkillGrantSummary => {
  const result = collectSkillGrants(
    entryIds.flatMap((entryId) =>
      entryId ? [{ sourceId: "s", entryId }] : [],
    ),
    picks,
  );
  const summary: SkillGrantSummary = {};
  for (const [key, parts] of Object.entries(result.ranks)) {
    summary[key] = String(Math.max(...parts.map((part) => part.amount)));
  }
  for (const [key, parts] of Object.entries(result.increases)) {
    summary[key] = `+${parts.reduce((total, part) => total + part.amount, 0)}`;
  }
  return summary;
};

const differences = (
  source: string,
  v1: SkillGrantSummary,
  handbook: SkillGrantSummary,
) =>
  [...new Set([...Object.keys(v1), ...Object.keys(handbook)])]
    .filter((key) => v1[key] !== handbook[key])
    .sort()
    .map(
      (key) =>
        `${source} ${key}: v1 ${v1[key] ?? "-"}, handbook ${handbook[key] ?? "-"}`,
    );

/** Every skill grant where the handbook (10.1.0) and v1 rule data (9.3.0) disagree. */
const allDifferences = (): string[] => {
  const found: string[] = [];
  for (const raceId of Object.values(RACE_ID)) {
    const race = getRaceStartingData(raceId);
    found.push(
      ...differences(
        `race:${raceId}`,
        v1Summary(race?.base.skills),
        handbookSummary([mapV1Id("races", raceId)]),
      ),
    );
    for (const [originId, origin] of Object.entries(race?.origins ?? {})) {
      if (!isOriginId(originId)) continue;
      found.push(
        ...differences(
          `origin:${originId}`,
          v1Summary(origin?.skills),
          handbookSummary([mapV1Id("origins", originId)]),
        ),
      );
    }
  }
  for (const classId of Object.values(CLASS_ID)) {
    const data = CLASS_STARTING_DATA[classId];
    const entryId = mapV1Id("classes", classId);
    const fixed = [
      ...data.basicSkills,
      ...data.combatSkills,
      ...data.advancedSkills,
    ];
    const packages = data.advancedSkillChoice?.options ?? [[]];
    for (const [index, v1Package] of packages.entries()) {
      const v1Keys = v1Package
        .map((grant) => grant.skillKey)
        .sort()
        .join();
      const option = entryId
        ? handbookChoiceOptions(entryId, "advanced_skill")?.find(
            (candidate) =>
              candidate.grants
                .map((grant) => skillKeyOf(grant.skillId))
                .sort()
                .join() === v1Keys,
          )
        : undefined;
      found.push(
        ...differences(
          `class:${classId}${packages.length > 1 ? `#${index}` : ""}`,
          v1Summary([...fixed, ...v1Package]),
          handbookSummary(
            [entryId],
            option && entryId
              ? { [`${entryId}/advanced_skill`]: option.id }
              : {},
          ),
        ),
      );
    }
  }
  for (const [pathId, path] of Object.entries(CLASS_PATH_DEFINITIONS)) {
    for (const decision of path?.decisions ?? []) {
      for (const option of decision.options) {
        found.push(
          ...differences(
            `path:${pathId}/${option.optionId}`,
            v1Summary(option.grants?.skillRanks),
            handbookSummary(mapV1PathOption(pathId, option.optionId) ?? []),
          ),
        );
      }
    }
  }
  for (const [classId, tiers] of Object.entries(CLASS_TALENT_DEFINITIONS)) {
    for (const tier of tiers ?? []) {
      for (const option of tier.options) {
        found.push(
          ...differences(
            `talent:${classId}/${option.optionId}`,
            v1Summary(option.grants?.skillRanks),
            handbookSummary([
              mapV1Id("talents", `${classId}/${option.optionId}`),
            ]),
          ),
        );
      }
    }
  }
  return found;
};

/**
 * Where the handbook grants (10.1.0, the truth per #35 decision 3) and v1 rule
 * data (9.3.0) disagree. Race and origin grants include their handbook child
 * abilities (parentage), not v1's race books. Shadow mode reports these on real
 * saves until the sheet switches to the handbook grants; each needs a decision
 * there (the migrator turns covered bought levels into refunds).
 */
const KNOWN_DIFFERENCES = [
  // Grants that come with a race or origin ability; v1 never encoded those.
  // "Magia w Żyłach", "Głowa do Magii", "Maczuga od kołyski": one level above
  // the class grant (see FORMAT.md › Grants for the ruling this assumes).
  "race:wysokie_elfy sm: v1 -, handbook +1",
  "origin:nocne_elfy__wysoko_urodzeni sm: v1 -, handbook +1",
  "origin:nagi__syrena sm: v1 -, handbook +1",
  "origin:ogry__ogrzy_magowie sm: v1 -, handbook +1",
  "race:ogry mbb: v1 -, handbook +1",
  // "Żółw dotarł do wody!", "Życie w cieniach", "Jak ryba w wodzie" (Murloki,
  // Jinyu), "Postrach Wód", "Harmonia Wód", "Gibka Małpa", "Lud Lasów",
  // "Stepowy Łupieżca", "Łupieżca", "Wola Nieumarłego", "Obładowani Handlarze".
  "race:tortollanie plywanie: v1 -, handbook 2",
  "origin:arakkoa__przeklety_arakkoa ukrycie: v1 -, handbook 2",
  "race:murloki plywanie: v1 -, handbook 3",
  "race:jinyu plywanie: v1 -, handbook 3",
  "race:jinyu koncentracja: v1 -, handbook 1",
  "race:nagi plywanie: v1 -, handbook 4",
  "race:hozeni unik: v1 -, handbook 1",
  "race:furbolgi sztuka-przetrwania: v1 -, handbook 1",
  "race:centaury przeszukiwanie: v1 -, handbook 1",
  "race:gnolle przeszukiwanie: v1 -, handbook 1",
  "origin:vrykule__vrykule_ymirjar wytrzymalosc: v1 -, handbook 1",
  // v1 put Grummle's Targowanie (1) on the race and has no Atletyka (1).
  "race:grummle atletyka: v1 -, handbook 1",
  // Race and origin grants of 10.1.0 that v1 rule data lacks.
  "race:wysokie_elfy wyczucie-aury: v1 -, handbook 1",
  "race:taureni sztuka-przetrwania: v1 -, handbook 1",
  "race:plemie_mrocznej_wloczni plywanie: v1 -, handbook 1",
  "race:plemie_mrocznej_wloczni zegluga: v1 -, handbook 1",
  "origin:nieumarli__san_layn wyczucie-aury: v1 -, handbook 1",
  // v1's Syrena carries the Myrmidon's Parada (1) and v1's Pearlfin carries
  // Ankoanie's Sztuka Przetrwania (1 i 2); 10.1.0 gives both "Wyczucie Aury (1)".
  "origin:nagi__syrena parada: v1 1, handbook -",
  "origin:nagi__syrena wyczucie-aury: v1 -, handbook 1",
  "origin:jinyu__jinyu_z_pearlfin sztuka-przetrwania: v1 2, handbook -",
  "origin:jinyu__jinyu_z_pearlfin wyczucie-aury: v1 -, handbook 1",
  // Targowanie (1) belongs to the Vol'dunai origin, which v1 Vulpera lacks
  // (v1 has no Vulpera origin, so its characters have no origin pick).
  "race:vulpera targowanie: v1 1, handbook -",
  // "rośnie na poziom wyżej": one level above the current rank, even past the
  // purchase cap. v1 granted rank 1, so nothing for a rank already at 1+.
  "talent:lotr/treningi_sprawnosciowe akrobatyka: v1 1, handbook +1",
  "talent:lotr/treningi_sprawnosciowe atletyka: v1 1, handbook +1",
];

describe("handbook skill grants (#35 grants rebuilt from choices: skills)", () => {
  it("differs from v1 rule data only where listed", () => {
    expect(allDifferences().sort()).toEqual([...KNOWN_DIFFERENCES].sort());
  });

  it("maps every v1 creation pick, path option and talent to a handbook entry", () => {
    const missing: string[] = [];
    for (const raceId of Object.values(RACE_ID)) {
      if (!mapV1Id("races", raceId)) missing.push(`race:${raceId}`);
      for (const originId of Object.keys(
        getRaceStartingData(raceId)?.origins ?? {},
      )) {
        if (!mapV1Id("origins", originId)) missing.push(`origin:${originId}`);
      }
    }
    for (const classId of Object.values(CLASS_ID)) {
      if (!mapV1Id("classes", classId)) missing.push(`class:${classId}`);
    }
    for (const [pathId, path] of Object.entries(CLASS_PATH_DEFINITIONS)) {
      for (const decision of path?.decisions ?? []) {
        for (const { optionId } of decision.options) {
          if (!mapV1PathOption(pathId, optionId)?.length)
            missing.push(`path:${pathId}/${optionId}`);
        }
      }
    }
    for (const [classId, tiers] of Object.entries(CLASS_TALENT_DEFINITIONS)) {
      for (const tier of tiers ?? []) {
        for (const { optionId } of tier.options) {
          if (!mapV1Id("talents", `${classId}/${optionId}`))
            missing.push(`talent:${classId}/${optionId}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it("only grants skills the sheet has", () => {
    const skillIds = new Set<string>();
    for (const grants of Object.values(
      (GRANTS_FILE as HandbookGrants).grants,
    )) {
      for (const grant of grants) {
        if (grant.kind === "choice") {
          for (const option of grant.options) {
            for (const inner of option.grants) skillIds.add(inner.skillId);
          }
        } else if (grant.kind !== "ability") skillIds.add(grant.skillId);
      }
    }
    expect([...skillIds].filter((id) => !skillKeyOf(id))).toEqual([]);
    expect(
      SKILL_REFERENCES.every((reference) => mapV1Id("skills", reference.key)),
    ).toBe(true);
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
    );
    expect(result.ranks.parada).toEqual([
      { sourceId: "class", amount: 1 },
      { sourceId: "path", amount: 2 },
    ]);
    // A talent reached again as an owned ability counts once, as the talent.
    expect(result.increases.atletyka).toEqual([
      { sourceId: "talent", amount: 1 },
    ]);
    expect(result.increases.majsterkowanie).toEqual([
      { sourceId: "path", amount: 1 },
    ]);
    expect(result.pendingChoices).toEqual([]);
  });

  it("follows race abilities only from their race", () => {
    const viaRace = collectSkillGrants(
      [{ sourceId: "race:murloki", entryId: "race:murloki" }],
      {},
    );
    expect(viaRace.ranks.plywanie).toEqual([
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
    );
    expect(owned.ranks).toEqual({});
  });

  it("gives a choice's grants only for a known pick and reports the rest", () => {
    const lowca = [{ sourceId: "class:lowca", entryId: "class:lowca" }];
    expect(collectSkillGrants(lowca, {}).pendingChoices).toEqual([
      "class:lowca/advanced_skill",
    ]);
    const picked = collectSkillGrants(lowca, {
      "class:lowca/advanced_skill": "mistrzostwo_broni_strzeleckiej",
    });
    expect(picked.ranks.mbs).toEqual([{ sourceId: "class:lowca", amount: 2 }]);
    expect(picked.ranks.mbb).toBeUndefined();
    expect(picked.unresolved).toEqual([]);
    const stale = collectSkillGrants(lowca, {
      "class:lowca/advanced_skill": "removed",
      "ability:gone/loa": "gonk",
    });
    expect(stale.ranks.mbs).toBeUndefined();
    expect(stale.unresolved).toEqual([
      "class:lowca/advanced_skill:removed",
      "ability:gone/loa:gonk",
    ]);
  });
});
