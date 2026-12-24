/** What a class tab level says it offers before the player picks, and how a talent sums its bonuses up. */
import { expect, it } from "vitest";
import { grantSummaries } from "./grantSummary";
import { pathLevelStep } from "./pathLevelStep";

const OPTIONS = [
  "ability:orez:egzekucja",
  "ability:orez:triumf",
  "ability:orez:prawdziwa_szarza",
  "ability:furia:kulturystyka",
];

const titleOf = (count: number, choose?: number) =>
  pathLevelStep({
    key: "level",
    level: 11,
    entryIds: [],
    optionIds: OPTIONS.slice(0, count),
    reached: false,
    choose,
    hasChoice: true,
    pending: false,
    testId: "level",
    onPick: () => {},
  }).title;

it("says how many options the level lets the player pick", () => {
  expect(titleOf(4)).toBe("1 z 4 zdolności");
  expect(titleOf(4, 2)).toBe("2 z 4 zdolności");
  expect(titleOf(3, 2)).toBe("2 z 3 zdolności");
  expect(titleOf(2)).toContain(" lub ");
});

it("tells the same bonus to all characteristics in one line", () => {
  expect(
    grantSummaries("talent:wojownik:5:bohaterski_wizerunek").map(
      ({ label }) => label,
    ),
  ).toEqual([
    "+2 i 1/5 poziomu do wszystkich Cech",
    "Pancerz +0,5 (bez pancerza na Głowie)",
  ]);
});
