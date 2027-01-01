/** Exercises handbook talent progression and the resulting grants with real path rules. */
import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { derive } from "./derive";
import { walkGrants } from "./handbookGrants";
import { inputsFromCharacter } from "./inputs";
import {
  pathLevelIdOfOption,
  progressionState,
  talentLevelsOf,
} from "./progression";

const mentalista = "pathOption:kaplan:mentalista:1:naginanie_woli";
const komandos = "pathOption:lotr:komandos:1:doswiadczony_strzelec";
const sniper = "talent:lowca:10:strzelec_wyborowy";
const suffering = "talent:czarnoksieznik:10:mistrzostwo_cierpienia";
const domination = "abilitySchool:ksiega_dominacji";
const mentalAttack = "ability:ksiega_dominacji:natarcie_umyslu";

const pathInput = (classSlug: string, pathSlug: string) => ({
  classId: `class:${classSlug}` as const,
  pathId: `classPath:${classSlug}:${pathSlug}` as const,
  pathOptionIds: [],
});

describe("talent progression", () => {
  it.each([9, 10])(
    "grants a foreign talent only once its tier is reached at level %i",
    (level) => {
      const state = progressionState({
        ...pathInput("lotr", "komandos"),
        level,
        talentIds: [sniper],
      });
      expect(state.granted.some(({ entryId }) => entryId === sniper)).toBe(
        level === 10,
      );
      expect(state.unknownPicks).toEqual([]);
    },
  );

  it.each([9, 10])(
    "defers the alternative to level 10 at level %i",
    (level) => {
      const state = progressionState({
        ...pathInput("kaplan", "mentalista"),
        level,
        talentIds: [mentalista],
      });
      const picks = state.granted.filter(
        ({ entryId }) => entryId === mentalista,
      );
      expect(picks[0]).toMatchObject({ order: 1 });
      expect(picks.slice(1)).toEqual(
        level === 10
          ? [
              {
                entryId: mentalista,
                sourceId: mentalista,
                order: 10,
                alternative: true,
              },
            ]
          : [],
      );
    },
  );

  it.each([9, 10])(
    "keeps a pick dormant at an omitted level at level %i",
    (level) => {
      const { classId, pathId } = pathInput(
        "czarnoksieznik",
        "czarownik_pustki",
      );
      const option =
        "pathOption:czarnoksieznik:czarownik_pustki:1:pustka_w_umysle";
      const state = progressionState({
        classId,
        pathId,
        level,
        pathOptionIds: [],
        talentIds: [suffering],
      });
      expect(
        talentLevelsOf(classId, pathId, [option]).map((entry) => entry.level),
      ).not.toContain(10);
      expect(state.pendingTalentLevels).not.toContain(10);
      expect(state.unknownPicks).not.toContain(suffering);
      expect(state.granted.map(({ entryId }) => entryId)).toContain(option);
      expect(state.granted.map(({ entryId }) => entryId)).not.toContain(
        suffering,
      );
    },
  );

  it("offers and gives the talents of a tree an ability opens, and keeps the pick when it is sold", () => {
    const { classId, pathId } = pathInput("paladyn", "rycerz_smierci");
    const secrets = "ability:czarna_ksiega_smierci:sekrety_zza_grobu";
    const armor = "talent:rycerz_smierci:20:hebanowy_pancerz";
    const at20 = (abilityIds: string[]) =>
      talentLevelsOf(classId, pathId, [], abilityIds).find(
        ({ level }) => level === 20,
      )?.talentIds;
    expect(at20([])).not.toContain(armor);
    expect(at20([secrets])).toEqual(
      expect.arrayContaining([armor, ...(at20([]) ?? [])]),
    );
    const state = (abilityIds: string[]) => {
      const { granted, unknownPicks } = progressionState({
        classId,
        pathId,
        level: 20,
        pathOptionIds: [],
        talentIds: [armor],
        abilityIds,
      });
      return {
        has: granted.some(({ entryId }) => entryId === armor),
        unknownPicks,
      };
    };
    expect(state([secrets])).toEqual({ has: true, unknownPicks: [] });
    expect(state([])).toEqual({ has: false, unknownPicks: [] });
  });

  it("replaces Protekcja with Zawodowy alkoholik", () => {
    const { classId, pathId } = pathInput("wojownik", "karczemny_awanturnik");
    const option = "pathOption:wojownik:karczemny_awanturnik:1:pijak";
    const offering = talentLevelsOf(classId, pathId, [option]).find(
      ({ level }) => level === 10,
    );
    expect(offering?.talentIds).toContain("talent:mnich:10:zawodowy_alkoholik");
    expect(offering?.talentIds).not.toContain(
      "talent:wojownik:10:specjalizacja_protekcja",
    );
    expect(offering?.talentIds).toContain(
      "talent:wojownik:10:specjalizacja_orez",
    );
  });

  it("uses the last stored pick rather than handbook order", () => {
    const ownTalent = "talent:lotr:10:zabojca_cieni";
    const state = progressionState({
      ...pathInput("lotr", "komandos"),
      level: 10,
      talentIds: [sniper, ownTalent],
    });
    expect(
      state.granted
        .filter(
          ({ order, entryId }) => order === 10 && entryId.startsWith("talent:"),
        )
        .map(({ entryId }) => entryId),
    ).toEqual([ownTalent]);
    expect(state.unknownPicks).toEqual([]);
  });
});

describe("derived talent effects", () => {
  const base = inputsFromCharacter(createDefaultCharacter());
  it.each([
    [9, [mentalista], undefined, undefined],
    [10, [], undefined, undefined],
    [10, [mentalista], 3, 5],
  ] as const)(
    "applies Mentalista's alternative at the right level (%i, %j)",
    (level, talentIds, circle, chance) => {
      const derived = derive({
        ...base,
        ...pathInput("kaplan", "mentalista"),
        level,
        talentIds: [...talentIds],
      });
      const source = pathLevelIdOfOption(mentalista);
      expect(derived.unlockedSchools[domination]).toEqual([source]);
      expect(derived.abilities[mentalAttack]?.grantedBy).toEqual([source]);
      expect(derived.abilities[mentalista]?.grantedBy).toEqual([source]);
      expect(derived.schoolCircles[domination]?.total).toBe(circle);
      expect(derived.schoolChance[domination]?.total).toBe(chance);
    },
  );

  it("walks Mentalista's normal grants once and only walks alternative grants at their tier", () => {
    const normal = {
      entryId: mentalista,
      sourceId: pathLevelIdOfOption(mentalista)!,
      order: 1,
    };
    const talent = {
      entryId: mentalista,
      sourceId: mentalista,
      order: 10,
      alternative: true,
    } as const;
    for (const level of [9, 10]) {
      const reached = walkGrants([normal, talent], {}, level).grants;
      const fromPath = reached.filter(({ entryId }) => entryId === mentalista);
      expect(
        fromPath
          .filter(({ order }) => order === 1)
          .map(({ grant }) => grant.kind),
      ).toEqual(["ability", "schoolAccess", "schoolLoss"]);
      expect(
        fromPath
          .filter(({ order }) => order === 10)
          .map(({ grant }) => grant.kind),
      ).toEqual(level === 10 ? ["schoolCircle", "schoolChance"] : []);
    }
  });

  it("applies Strzelec Wyborowy's grants for Komandos", () => {
    const derived = derive({
      ...base,
      ...pathInput("lotr", "komandos"),
      level: 10,
      pathOptionIds: [komandos],
      talentIds: [sniper],
    });
    expect(derived.schoolCircles["abilitySchool:strzelectwo"]?.total).toBe(3);
    expect(derived.schoolChance["abilitySchool:strzelectwo"]?.total).toBe(5);
  });

  it("walks the talent picked by an ordinary extra-talent choice", () => {
    const development = "talent:szaman:15:mistrzostwo_zywiolow_rozwoj";
    const fire = "talent:szaman:10:mistrzostwo_zywiolow_ogien";
    const derived = derive({
      ...base,
      classId: "class:szaman",
      level: 15,
      talentIds: [development],
      grantChoices: {
        [`${development}/extra_talent`]: "mistrzostwo_zywiolow_ogien",
      },
    });
    expect(derived.abilities[fire]).toBeDefined();
    expect(derived.schoolCircles["abilitySchool:ogien"]?.total).toBe(3);
  });
});
