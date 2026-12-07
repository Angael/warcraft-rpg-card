/** What the campaign API answers with. */
import type { CampaignState } from "./state.ts";

export type CampaignRole = "gm" | "player";

export interface CampaignSummary {
  id: string;
  name: string;
  role: CampaignRole;
  gmName: string;
  characterCount: number;
  inCombat: boolean;
  /** Cloud save slugs of the asking player's own characters in it. */
  mySlugs: string[];
}

export interface CampaignCharacter {
  participantId: string;
  ownerName: string;
  isMine: boolean;
  name: string;
  /** Changes with every save: refetch the save when it does. */
  savedAt: string;
}

export interface CampaignView {
  id: string;
  name: string;
  role: CampaignRole;
  gmName: string;
  /** GM only. */
  inviteCode?: string;
  /** Grows with every change, so an older answer that arrives late can be dropped. */
  version: number;
  state: CampaignState;
  characters: CampaignCharacter[];
}

export interface CampaignInvite {
  id: string;
  name: string;
  gmName: string;
}
