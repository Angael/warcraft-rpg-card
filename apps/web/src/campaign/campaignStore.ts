/**
 * Why: campaigns on this device: the signed-in user's list, and one live copy of every campaign a screen
 * is showing (its view plus the members' characters), kept fresh by the API's event stream.
 * Pending actions update the displayed view while the API processes them in order.
 * A character is downloaded again only when its save changed.
 * Use in: the campaign pages and the combat strip (`useCampaign`, `useCampaignList`).
 * Keep out: HTTP details (campaignApi) and the open character (store/characterStore).
 */
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import { useAuthStore } from "@/store/useAuthStore";
import type { Character } from "@/types/character";
import {
  type CampaignAction,
  type CampaignSummary,
  type CampaignView,
  applyAction,
} from "@wrpg/campaign";
import { useEffect } from "react";
import { create } from "zustand";
import { CampaignApiError, campaignApi } from "./campaignApi";

const RETRY_MS = 4_000;

export interface LiveCampaign {
  /** `missing`: deleted, or the user no longer belongs to it. */
  status: "loading" | "ready" | "missing";
  /** The last read failed; `view` may be old. */
  offline: boolean;
  view?: CampaignView;
  /** By participant id; absent until downloaded. */
  characters: Record<string, { savedAt: string; character: Character }>;
}

interface LiveCampaignState extends LiveCampaign {
  serverView?: CampaignView;
  pending: CampaignAction[];
}

interface CampaignStore {
  /** Null until the first answer for the signed-in user. */
  list: CampaignSummary[] | null;
  listFailed: boolean;
  live: Record<string, LiveCampaignState>;
}

const useCampaignStore = create<CampaignStore>(() => ({
  list: null,
  listFailed: false,
  live: {},
}));

const NEW_CAMPAIGN: LiveCampaignState = {
  status: "loading",
  offline: false,
  characters: {},
  pending: [],
};

const noOptimisticId = () => {
  throw new Error("Actions that create IDs must wait for the server");
};

const update = (
  id: string,
  change:
    | Partial<LiveCampaignState>
    | ((current: LiveCampaignState) => Partial<LiveCampaignState> | null),
) =>
  useCampaignStore.setState((store) => {
    const { live } = store;
    const current = live[id] ?? NEW_CAMPAIGN;
    const patch = typeof change === "function" ? change(current) : change;
    if (!patch) return store;
    const next = { ...current, ...patch };
    const { serverView, pending } = next;
    if (serverView !== current.serverView || pending !== current.pending) {
      next.view = serverView;
      if (serverView && pending.length) {
        const state = pending.reduce(
          (state, action) => applyAction(state, action, noOptimisticId),
          serverView.state,
        );
        if (state !== serverView.state) next.view = { ...serverView, state };
      }
    }
    return { live: { ...live, [id]: next } };
  });

const viewUpdate = (current: LiveCampaignState, view: CampaignView) =>
  current.serverView && current.serverView.version > view.version
    ? null
    : { status: "ready" as const, offline: false, serverView: view };

const applyView = (view: CampaignView) =>
  update(view.id, (current) => viewUpdate(current, view));

/** Downloads the saves that changed and forgets the characters that left. */
const loadCharacters = async (view: CampaignView) => {
  const known = useCampaignStore.getState().live[view.id]?.characters ?? {};
  const entries = await Promise.all(
    view.characters.map(async ({ participantId, savedAt }) => {
      const old = known[participantId];
      if (old?.savedAt === savedAt) return [participantId, old] as const;
      const character = await campaignApi
        .characterSave(view.id, participantId)
        .then((save) => parseStoredCharacterAsync(save))
        .catch(() => null);
      return [participantId, character ? { savedAt, character } : old] as const;
    }),
  );
  update(view.id, {
    characters: Object.fromEntries(
      entries.flatMap(([id, entry]) => (entry ? [[id, entry]] : [])),
    ),
  });
};

/** One connection per campaign, shared by the screens that show it. */
interface Connection {
  users: number;
  source: EventSource | null;
  retry?: ReturnType<typeof setTimeout>;
  /** A read is running; `again`: something changed meanwhile. */
  reading: boolean;
  again: boolean;
}
const connections = new Map<string, Connection>();

const read = async (id: string, connection: Connection) => {
  if (connection.reading) {
    connection.again = true;
    return;
  }
  connection.reading = true;
  do {
    connection.again = false;
    try {
      const view = await campaignApi.get(id);
      if (connections.get(id) !== connection) return;
      applyView(view);
      await loadCharacters(view);
    } catch (error) {
      if (connections.get(id) !== connection) return;
      if (
        error instanceof CampaignApiError &&
        [401, 404].includes(error.status)
      )
        update(id, {
          status: "missing",
          offline: false,
          characters: {},
          serverView: undefined,
        });
      else update(id, { offline: true });
    }
  } while (connection.again);
  connection.reading = false;
};

const connect = (id: string, connection: Connection) => {
  const source = new EventSource(campaignApi.eventsUrl(id));
  connection.source = source;
  source.addEventListener("changed", () => void read(id, connection));
  source.onerror = () => {
    // The browser reconnects by itself, except after an error status (a restart of the server, no access).
    if (source.readyState !== EventSource.CLOSED) return;
    connection.retry = setTimeout(async () => {
      await read(id, connection);
      const { status } = useCampaignStore.getState().live[id] ?? NEW_CAMPAIGN;
      if (connections.get(id) === connection && status !== "missing")
        connect(id, connection);
    }, RETRY_MS);
  };
};

const open = (id: string) => {
  let connection = connections.get(id);
  if (!connection) {
    connection = { users: 0, source: null, reading: false, again: false };
    connections.set(id, connection);
    update(id, {
      status: "loading",
      offline: false,
      characters: {},
      serverView: undefined,
    });
    void read(id, connection);
    connect(id, connection);
  }
  connection.users += 1;
  return () => {
    connection.users -= 1;
    if (connection.users > 0) return;
    connection.source?.close();
    clearTimeout(connection.retry);
    if (connections.get(id) === connection) connections.delete(id);
  };
};

/** The live campaign while the calling component is mounted. */
export const useCampaign = (id: string | null): LiveCampaign | null => {
  useEffect(() => (id ? open(id) : undefined), [id]);
  return useCampaignStore((s) => (id ? (s.live[id] ?? NEW_CAMPAIGN) : null));
};

export const refreshCampaignList = async () => {
  const userId = useAuthStore.getState().user?.id;
  if (!userId) {
    useCampaignStore.setState({ list: null, listFailed: false });
    return;
  }
  const result = await campaignApi.list().catch(() => null);
  if (useAuthStore.getState().user?.id !== userId) return;
  useCampaignStore.setState(
    result ? { list: result, listFailed: false } : { listFailed: true },
  );
};

/** The signed-in user's campaigns. Loaded by CombatStrip, which is mounted on every page. */
export const useCampaignList = () => {
  const list = useCampaignStore((s) => s.list);
  const failed = useCampaignStore((s) => s.listFailed);
  return { list, failed };
};

const actionQueues = new Map<string, Promise<boolean>>();

/** Shows the edit immediately and sends actions in order. Returns false if the API call fails. */
export const sendCampaignAction = (
  id: string,
  action: CampaignAction,
): Promise<boolean> => {
  const optimistic = action.type !== "addNpc" && action.type !== "addStatus";
  const previous = actionQueues.get(id) ?? Promise.resolve();
  const send = async () => {
    let view: CampaignView | null = null;
    try {
      view = await campaignApi.act(id, action);
    } catch {
      // Removing the pending action below rolls back a failed edit.
    }
    update(id, (current) => {
      const patch = view && viewUpdate(current, view);
      if (!optimistic) return patch || null;
      const index = current.pending.indexOf(action);
      return {
        ...patch,
        pending: current.pending.filter((_, i) => i !== index),
      };
    });
    return view !== null;
  };
  const request = previous.then(send, send);
  actionQueues.set(id, request);
  if (optimistic)
    update(id, ({ pending }) => ({ pending: [...pending, action] }));
  const clearQueue = () => {
    if (actionQueues.get(id) === request) actionQueues.delete(id);
  };
  void request.then(clearQueue, clearQueue);
  return request;
};

export const replaceCampaignInvite = async (id: string) =>
  applyView(await campaignApi.replaceInvite(id));

export const renameCampaign = async (id: string, name: string) =>
  applyView(await campaignApi.rename(id, name));
