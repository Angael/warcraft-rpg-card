/**
 * Why: a player opens an invite without a character, makes or imports one and comes back to the invite. The way there
 * is several screens long, so the invite is remembered for this browser tab.
 * Use in: JoinCampaignPage (remembers, forgets), the wizard route (says where it leads) and every place that ends with
 * a new character (`useLeaveWithNewCharacter`).
 */
import { useNavigate } from "react-router";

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

/** In the router state of the invite: the open character was made for it just now, so it takes the seat. */
export interface NewCharacterState {
  newCharacter?: boolean;
}

/** Where a character that was just created or imported goes: back to the invite it was made for, else its sheet. */
export const useLeaveWithNewCharacter = () => {
  const navigate = useNavigate();
  return () => {
    const invite = readPendingInvite();
    if (!invite) return navigate("/info");
    const state: NewCharacterState = { newCharacter: true };
    return navigate(`/join/${encodeURIComponent(invite.code)}`, { state });
  };
};
