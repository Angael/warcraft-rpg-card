/**
 * Why: which characters a player can bring to a campaign: the cloud ones, the open one that was never saved there
 * (fresh from the wizard) and the one kept in this browser from before signing in. The best guess is picked for
 * them, so joining is usually one click.
 * Use in: JoinCampaignPage. Keep out: saving and joining.
 */
import type { CampaignSummary } from "@wrpg/campaign";

export interface JoinCandidate {
  slug: string;
  name: string;
  raceId?: string;
  classId?: string;
  characterImageUrl?: string;
  /** `open` and `browser` ones must be saved to the cloud before they can join. */
  source: "cloud" | "open" | "browser";
  /** The campaign it already plays in. */
  campaign?: Pick<CampaignSummary, "id" | "name">;
}

export const joinCandidates = (
  cloud: readonly Omit<JoinCandidate, "source" | "campaign">[],
  unsaved: readonly (JoinCandidate | null)[],
  campaigns: readonly CampaignSummary[],
): JoinCandidate[] => {
  const all = [
    ...unsaved.filter((candidate) => candidate !== null),
    ...cloud.map((meta) => ({ ...meta, source: "cloud" as const })),
  ];
  // The cloud copy wins over an unsaved one with the same key (the open character once saved, or a browser copy
  // with the same name, most likely already uploaded).
  const bySlug = new Map(all.map((candidate) => [candidate.slug, candidate]));
  return [...bySlug.values()].map((candidate) => ({
    ...candidate,
    campaign: campaigns.find(({ mySlugs }) => mySlugs.includes(candidate.slug)),
  }));
};

/** Plays in this campaign or in none. */
export const canSit = ({ campaign }: JoinCandidate, inviteId: string) =>
  !campaign || campaign.id === inviteId;

/** One that already sits here, else the open one, else the first that can come. */
export const defaultCandidate = (
  candidates: readonly JoinCandidate[],
  inviteId: string,
  openSlug: string | null,
): JoinCandidate | undefined =>
  candidates.find(({ campaign }) => campaign?.id === inviteId) ??
  candidates.find((c) => c.slug === openSlug && canSit(c, inviteId)) ??
  candidates.find((c) => canSit(c, inviteId));
