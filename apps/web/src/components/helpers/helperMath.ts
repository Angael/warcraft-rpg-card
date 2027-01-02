/**
 * Why: what the table tools count, apart from how they look: the degrees of a d100 test and a quick sum.
 * Use in: the players' tools (SuccessLevelsHelper, QuickSumHelper) and the GM's (campaign/components/GmHelpers).
 * Keep out: fields and results on screen.
 */

/** "Rzut w zakresie 92-100 zawsze kończy się porażką" (keyword:pech, checked in handbookRules.test.ts). */
export const BAD_LUCK_FROM = 92;

export interface TestOutcome {
  isSuccess: boolean;
  /** Degrees of success or of failure. */
  degrees: number;
  isBadLuck: boolean;
}

export const testOutcome = (roll: number, target: number): TestOutcome => {
  const isBadLuck = roll >= BAD_LUCK_FROM;
  const isSuccess = roll <= target && !isBadLuck;
  return {
    isSuccess,
    isBadLuck,
    degrees: isSuccess
      ? Math.floor((target - roll) / 10) + 1
      : Math.max(0, Math.floor((roll - target - 1) / 10)) + 1,
  };
};

/** "70 + 5 - 10" is 65; an operator left at the end waits for its number. Null when it is not a sum. */
export const sumOf = (text: string): number | null => {
  const sum = text
    .replaceAll(/\s+/g, "")
    .replaceAll("−", "-")
    .replace(/[+-]+$/, "");
  const terms = sum.match(/[+-]?\d+/g);
  if (!terms || terms.join("") !== sum) return null;
  return terms.reduce((total, term) => total + Number(term), 0);
};
