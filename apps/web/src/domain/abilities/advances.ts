/**
 * Why: a part of an ability that works only some levels after it was gained is printed under "Awanse (5)" or marked
 * "(3 Awanse)". The card says which of these work already, and other cards quote only those that do.
 * Use in: AbilityProse, abilityMentions.ts. Keep out: numbers (grants with `when.advances`).
 */
const MARK = /Awans\p{L}* \((\d+)\)|\((\d+) Awans\p{L}*\)/u;

/** The advances a heading or a list item waits for; undefined when it speaks of none. */
export const advancesOf = (line: string): number | undefined => {
  const match = MARK.exec(line.slice(0, 80));
  return match ? Number(match[1] ?? match[2]) : undefined;
};

export const hasAdvances = (text: string): boolean =>
  text
    .split("\n")
    .some(
      (line) => /^(#|- |\d+\. )/.test(line) && advancesOf(line) !== undefined,
    );
