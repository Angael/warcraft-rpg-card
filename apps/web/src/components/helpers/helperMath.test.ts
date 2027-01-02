import { ruleText } from "@/lib/handbookRules";
import { describe, expect, it } from "vitest";
import { sumOf, testOutcome } from "./helperMath";

describe("testOutcome", () => {
  it("counts degrees like the handbook's examples for a chance of 42", () => {
    const degrees = (roll: number) => {
      const { isSuccess, degrees } = testOutcome(roll, 42);
      return isSuccess ? degrees : -degrees;
    };
    expect([42, 33, 32, 23, 22].map(degrees)).toEqual([1, 1, 2, 2, 3]);
    expect([43, 52, 53, 62, 63].map(degrees)).toEqual([-1, -1, -2, -2, -3]);
  });

  it("fails every roll of bad luck, also under a chance above it", () => {
    expect(ruleText("keyword:pech")).toContain(
      "Rzut w zakresie 92-100 zawsze kończy się porażką.",
    );
    const lost = { isSuccess: false, isBadLuck: true, degrees: 1 };
    expect(testOutcome(92, 117)).toEqual(lost);
    expect(testOutcome(100, 117)).toEqual(lost);
    expect(testOutcome(91, 117)).toMatchObject({ isSuccess: true, degrees: 3 });
  });
});

it("sums whole numbers and nothing else", () => {
  expect(sumOf("70 + 5 - 10")).toBe(65);
  expect(sumOf("12 −")).toBe(12);
  for (const text of ["", "2 * 3", "1 ++ 2", "1,5"])
    expect(sumOf(text)).toBeNull();
});
