/**
 * Why: numbers the app writes out use a true minus ("−3"), never a hyphen.
 * Use in: bonuses, changes and results shown as text. Keep out: text the player types and handbook text.
 */

/** "3", "−3". */
export const withMinus = (n: number) => (n < 0 ? `−${-n}` : String(n));

/** With its sign, zero as "+0": "+3", "−3". */
export const signed = (n: number) => (n < 0 ? withMinus(n) : `+${n}`);

/** `signed` where nothing to add reads as a plain "0". */
export const signedOrZero = (n: number) => (n ? signed(n) : "0");
