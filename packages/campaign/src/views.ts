/** Campaign API response types and the player preview used by the web app. */
import type { ResourceEdit } from "./resources.ts";
import { type CampaignState, stateForPlayers } from "./state.ts";

export type CampaignRole = "gm" | "player";

/** The campaign's picture (its background) may be this big; the web app shrinks bigger ones first. */
export const MAX_COVER_BYTES = 8 * 1024 * 1024;

export interface CampaignSummary {
  id: string;
  name: string;
  role: CampaignRole;
  gmName: string;
  /** Its picture, the background of its cards and invite; absent = none. */
  coverUrl?: string;
  characterCount: number;
  inCombat: boolean;
  /** Cloud save slugs of the asking player's own characters in it. */
  mySlugs: string[];
}

/** The campaign a character of the asking user plays in, whatever their `role`: a GM can have a character of their
 * own at the table they run. */
export const campaignOfSlug = <T extends Pick<CampaignSummary, "mySlugs">>(
  campaigns: readonly T[] | null | undefined,
  slug: string | null,
): T | undefined =>
  slug === null
    ? undefined
    : campaigns?.find(({ mySlugs }) => mySlugs.includes(slug));

export interface CampaignCharacter {
  participantId: string;
  ownerName: string;
  isMine: boolean;
  name: string;
  /** Changes with every save: refetch the save when it does. */
  savedAt: string;
  /** Edits to this save, visible only to its owner. */
  resourceEdits?: ResourceEdit[];
}

export interface CampaignView {
  id: string;
  name: string;
  role: CampaignRole;
  gmName: string;
  /** Its picture, the background of its cards and invite; absent = none. */
  coverUrl?: string;
  /** GM only. */
  inviteCode?: string;
  /** Grows with every change, so an older answer that arrives late can be dropped. */
  version: number;
  /** Read the notes again when it differs from theirs (`CampaignNotes.version`). */
  notesVersion: number;
  state: CampaignState;
  characters: CampaignCharacter[];
}

/** Who already sits at the table, as the invite shows them. */
export interface InviteCharacter {
  name: string;
  raceId?: string;
  classId?: string;
  characterImageUrl?: string;
  /** Its cloud slug, only when it is the signed-in viewer's own: says which seat is theirs (names repeat). */
  mySlug?: string;
}

export interface CampaignInvite {
  id: string;
  name: string;
  gmName: string;
  /** Its picture, the background of its cards and invite; absent = none. */
  coverUrl?: string;
  characters: InviteCharacter[];
}

/** Shows the campaign as a player who owns no characters. */
export const viewForPlayer = ({
  inviteCode: _inviteCode,
  ...view
}: CampaignView): CampaignView => ({
  ...view,
  role: "player",
  state: stateForPlayers(view.state),
  characters: view.characters.map(
    ({ resourceEdits: _resourceEdits, ...character }) => ({
      ...character,
      isMine: false,
    }),
  ),
});
