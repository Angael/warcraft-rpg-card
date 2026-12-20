/**
 * Why: players may judge an enemy's health by eye, never read it. The API sends them a rounded share
 * (`Participant.condition`, packages/campaign); this turns it into a colour that slides smoothly from green
 * through yellow and orange to red, and black when the creature is down, plus a word for the tooltip and
 * screen readers (colour alone is not enough for everyone).
 * Use in: ConditionMark.
 * Keep out: the rounding (packages/campaign `healthCondition`, done on the server so no number reaches players).
 */

/** Share of health → colour token. Between two stops the colour is mixed, so the change is gradual. */
const STOPS: readonly (readonly [share: number, token: string])[] = [
  [1, "--condition-healthy"],
  [0.72, "--condition-healthy"],
  [0.58, "--condition-hurt"],
  [0.38, "--condition-wounded"],
  [0.15, "--condition-dying"],
  [0.05, "--condition-dying"],
];

/** A CSS colour for a share of health (0–1). 0 = down: black. */
export const conditionColor = (condition: number): string => {
  if (condition <= 0) return "var(--condition-down)";
  const share = Math.min(1, condition);
  for (let i = 1; i < STOPS.length; i++) {
    const [lowShare, lowToken] = STOPS[i]!;
    const [highShare, highToken] = STOPS[i - 1]!;
    if (share < lowShare) continue;
    if (lowToken === highToken) return `var(${lowToken})`;
    const high = Math.round(
      ((share - lowShare) / (highShare - lowShare)) * 100,
    );
    return `color-mix(in oklab, var(${highToken}) ${high}%, var(${lowToken}))`;
  }
  return `var(${STOPS.at(-1)![1]})`;
};

/** Roughly how it looks, in the bands of the colours. */
export const conditionWord = (condition: number): string =>
  condition <= 0
    ? "Powalony"
    : condition >= 1
      ? "Nietknięty"
      : condition >= 0.66
        ? "Lekko ranny"
        : condition >= 0.5
          ? "Ranny"
          : condition >= 0.25
            ? "Ciężko ranny"
            : "Ledwo żywy";
