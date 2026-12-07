import { describe, expect, it } from "vitest";
import { abilityPoolViews } from "./abilityPoolViews";

const pu = (total: number, spent: number) => ({
  total,
  spent,
  remaining: total - spent,
});

describe("ability pool views", () => {
  it("names each restriction", () => {
    const labels = abilityPoolViews([
      pu(1, 0),
      { ...pu(3, 0), activeOnly: true },
      { ...pu(2, 0), schoolIds: ["abilitySchool:orez"], maxCircle: 2 },
    ]).map(({ label }) => label);
    expect(labels).toEqual([
      "zdolności",
      "zdolności aktywne",
      "Oręż do Kręgu II",
    ]);
  });

  it("adds up equal restrictions and drops empty pools", () => {
    expect(
      abilityPoolViews([
        { ...pu(3, 2), activeOnly: true },
        { ...pu(1, 0), activeOnly: true },
        pu(0, 0),
      ]),
    ).toEqual([{ label: "zdolności aktywne", ...pu(4, 2) }]);
  });
});
