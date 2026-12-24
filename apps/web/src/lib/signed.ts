/**
 * Why: bonuses are written with their sign, zero as "+0".
 * Use in: calculation rows and rule changes shown as text.
 */
export const signed = (n: number) => (n >= 0 ? `+${n}` : String(n));
