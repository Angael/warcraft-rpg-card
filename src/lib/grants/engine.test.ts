import type { UnifiedGrantBundle } from "@/types/grants/unified";
import { createEmptyGrantLedger } from "@/types/grants/unified";
import { describe, expect, it } from "vitest";
import {
  applyGrantBundle,
  recomputeFromBaseAndLedger,
  rollbackSource,
} from "./engine";

const baseState = {
  statBonuses: {},
  skillRanksByKey: {},
  skillChanceBonusesByKey: {},
  resourceMaxBonuses: {},
  armorBonus: 0,
  pointsBonuses: {},
  abilityOwnershipById: {},
  unlockedAbilitySchools: [],
  unlockedAbilitySchoolCircles: {},
};

describe("grants engine", () => {
  it("applies and rolls back overlapping grants by source", () => {
    const a: UnifiedGrantBundle = {
      sourceId: "source:a",
      effects: {
        statBonuses: { STR: 2 },
        abilities: [{ abilityId: "school:orez:heroiczny_cios" }],
      },
    };
    const b: UnifiedGrantBundle = {
      sourceId: "source:b",
      effects: {
        statBonuses: { STR: 3 },
        abilities: [{ abilityId: "school:orez:heroiczny_cios" }],
      },
    };

    const withA = applyGrantBundle(createEmptyGrantLedger(), a);
    const withAB = applyGrantBundle(withA, b);
    const effectiveAB = recomputeFromBaseAndLedger(baseState, withAB);

    expect(effectiveAB.statBonuses.STR).toBe(5);
    expect(
      effectiveAB.abilityOwnershipById["school:orez:heroiczny_cios"]
        ?.grantedBySourceIds,
    ).toEqual(["source:a", "source:b"]);

    const afterRollbackA = rollbackSource(withAB, "source:a");
    const effectiveAfterRollbackA = recomputeFromBaseAndLedger(
      baseState,
      afterRollbackA,
    );
    expect(effectiveAfterRollbackA.statBonuses.STR).toBe(3);
    expect(
      effectiveAfterRollbackA.abilityOwnershipById["school:orez:heroiczny_cios"]
        ?.grantedBySourceIds,
    ).toEqual(["source:b"]);
  });

  it("is deterministic regardless of grant apply order", () => {
    const first: UnifiedGrantBundle = {
      sourceId: "source:first",
      effects: {
        statBonuses: { CHA: 4 },
        skillChanceBonuses: [{ skillKey: "spostrzegawczosc", amount: 5 }],
        resourceMaxBonuses: { health: 2 },
      },
    };
    const second: UnifiedGrantBundle = {
      sourceId: "source:second",
      effects: {
        statBonuses: { CHA: 1 },
        skillChanceBonuses: [{ skillKey: "spostrzegawczosc", amount: 5 }],
        resourceMaxBonuses: { health: 1 },
      },
    };

    const aThenB = recomputeFromBaseAndLedger(
      baseState,
      applyGrantBundle(
        applyGrantBundle(createEmptyGrantLedger(), first),
        second,
      ),
    );
    const bThenA = recomputeFromBaseAndLedger(
      baseState,
      applyGrantBundle(
        applyGrantBundle(createEmptyGrantLedger(), second),
        first,
      ),
    );

    expect(aThenB.statBonuses).toEqual(bThenA.statBonuses);
    expect(aThenB.skillChanceBonusesByKey).toEqual(
      bThenA.skillChanceBonusesByKey,
    );
    expect(aThenB.resourceMaxBonuses).toEqual(bThenA.resourceMaxBonuses);
  });
});
