/**
 * Why: a player opens an invite without a character, makes one in the wizard and comes back to the invite. The wizard
 * is several screens long, so the invite is remembered for this browser tab.
 * Use in: JoinCampaignPage (remembers, forgets) and the wizard route (says where it leads, returns there).
 */
const KEY = "wrpg-pending-invite";

export interface PendingInvite {
  code: string;
  campaign: string;
}

export const readPendingInvite = (): PendingInvite | null => {
  try {
    const value = JSON.parse(
      sessionStorage.getItem(KEY) ?? "null",
    ) as Partial<PendingInvite> | null;
    return typeof value?.code === "string" && typeof value.campaign === "string"
      ? { code: value.code, campaign: value.campaign }
      : null;
  } catch {
    return null;
  }
};

/** Null forgets it. */
export const rememberInvite = (invite: PendingInvite | null) => {
  try {
    if (invite) sessionStorage.setItem(KEY, JSON.stringify(invite));
    else sessionStorage.removeItem(KEY);
  } catch {
    // No storage: the wizard ends on the sheet, as without an invite.
  }
};
