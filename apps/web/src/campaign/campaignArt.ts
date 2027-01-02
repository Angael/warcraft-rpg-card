/**
 * Why: a campaign without a picture of its own still has a background: one of the handbook's pictures, always the same one
 * for the same name, so the GM sees in the settings what an invited player sees.
 * Use in: Invitation and CampaignBanner. Keep out: preparing a picked file (prepareCover).
 */
import { HERO_ART } from "@/components/shared/handbookArt";

export const campaignArt = (name: string): string => {
  let sum = 0;
  for (const char of name) sum += char.codePointAt(0) ?? 0;
  return HERO_ART[sum % HERO_ART.length];
};
