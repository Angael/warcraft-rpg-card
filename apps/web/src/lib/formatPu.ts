/**
 * Why: PU can come in halves; Polish prints them with a comma ("1,5").
 * Use in: any PU amount shown to the player.
 */
export const formatPu = (value: number) => String(value).replace(".", ",");
