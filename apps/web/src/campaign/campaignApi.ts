/**
 * Why: HTTP calls of the campaign screens (`/api/campaigns`), typed with the shapes the API shares
 * (packages/campaign).
 * Use in: campaignStore and the campaign pages.
 * Keep out: state and the live connection (campaignStore).
 */
import type {
  CampaignAction,
  CampaignInvite,
  CampaignSummary,
  CampaignView,
  ResourceValues,
  XpAward,
} from "@wrpg/campaign";

export class CampaignApiError extends Error {
  readonly status: number;
  constructor(status: number) {
    super(`HTTP ${status}`);
    this.status = status;
  }
}

const request = async (
  path: string,
  method = "GET",
  body?: unknown,
): Promise<Response> => {
  const res = await fetch(`/api/campaigns${path}`, {
    method,
    credentials: "include",
    ...(body === undefined
      ? {}
      : {
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }),
  });
  if (!res.ok) throw new CampaignApiError(res.status);
  return res;
};
const json = async <T>(...args: Parameters<typeof request>): Promise<T> =>
  (await request(...args)).json() as Promise<T>;

const url = (id: string) => `/${encodeURIComponent(id)}`;
const characterUrl = (id: string, participantId: string) =>
  `${url(id)}/characters/${encodeURIComponent(participantId)}`;

/** Every call throws CampaignApiError on an error status and TypeError when the API is unreachable. */
export const campaignApi = {
  list: () => json<CampaignSummary[]>(""),
  create: (name: string) => json<CampaignView>("", "POST", { name }),
  rename: (id: string, name: string) =>
    json<CampaignView>(url(id), "PATCH", { name }),
  get: (id: string) => json<CampaignView>(url(id)),
  remove: (id: string) => request(url(id), "DELETE"),
  /** The campaign's picture, as image bytes (see prepareCover). */
  setCover: async (id: string, picture: Blob): Promise<CampaignView> => {
    const res = await fetch(`/api/campaigns${url(id)}/cover`, {
      method: "PUT",
      credentials: "include",
      body: picture,
    });
    if (!res.ok) throw new CampaignApiError(res.status);
    return res.json() as Promise<CampaignView>;
  },
  removeCover: (id: string) => json<CampaignView>(`${url(id)}/cover`, "DELETE"),
  act: (id: string, action: CampaignAction) =>
    json<CampaignView>(`${url(id)}/actions`, "POST", action),
  replaceInvite: (id: string) =>
    json<CampaignView>(`${url(id)}/invite`, "POST"),
  invite: (code: string) =>
    json<CampaignInvite>(`/invites/${encodeURIComponent(code)}`),
  join: (code: string, slug: string) =>
    json<CampaignView>(`/invites/${encodeURIComponent(code)}`, "POST", {
      slug,
    }),
  /** A member's save without their private texts. */
  characterSave: (id: string, participantId: string) =>
    json<unknown>(characterUrl(id, participantId)),
  editResources: (id: string, participantId: string, values: ResourceValues) =>
    json<CampaignView>(
      `${characterUrl(id, participantId)}/resources`,
      "PATCH",
      values,
    ),
  /** Raw session XP for each of the characters; it waits in their saves until their players take it. */
  awardXp: (id: string, award: XpAward) =>
    json<CampaignView>(`${url(id)}/xp`, "POST", award),
  passTime: (id: string, elapsed: { minutes: number; newDay: boolean }) =>
    json<CampaignView>(`${url(id)}/time`, "POST", elapsed),
  removeCharacter: (id: string, participantId: string) =>
    request(characterUrl(id, participantId), "DELETE"),
  eventsUrl: (id: string) => `/api/campaigns${url(id)}/events`,
};
