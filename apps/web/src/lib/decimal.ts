/**
 * Why: numbers are shown with a decimal comma: 0.5 → "0,5".
 * Use in: weights and loads on the sheet.
 */
export const decimal = (value: number) => String(value).replace(".", ",");
