/**
 * Why: campaigns on this device: the signed-in user's list, and one live copy of every campaign a screen
 * is showing (its view plus the members' characters), kept fresh by the API's event stream.
 * Pending actions and resource edits update the display while the API processes them in order.
 * A character is downloaded again only when its save changed.
 * Use in: the campaign pages and the sheet (`useCampaign`, `useCampaignList`).
 * Keep out: HTTP details (campaignApi) and the open character (store/characterStore).
 */
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import { flushCloudSaves } from "@/store/persistence/characterSync";
import { useAuthStore } from "@/store/useAuthStore";
import type { Character } from "@/types/character";
import {
  type CampaignAction,
  type CampaignSummary,
  type CampaignView,
  type Elapsed,
  type ResourceValues,
  type XpAward,
  applyAction,
} from "@wrpg/campaign";
import { useEffect } from "react";
import { create } from "zustand";
import { CampaignApiError, campaignApi } from "./campaignApi";
import { appliedResourceValues, withResourceValues } from "./resourceValues";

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

interface PendingResourceEdit {
  participantId: string;
  values: ResourceValues;
  /** Present once the write succeeds. Keep showing it until this view's save is downloaded. */
  savedVersion?: number;
}

interface LiveCampaignState extends LiveCampaign {
  serverView?: CampaignView;
  pending: CampaignAction[];
  downloaded: LiveCampaign["characters"];
  resourceEdits: PendingResourceEdit[];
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
  downloaded: {},
  resourceEdits: [],
};

const noOptimisticId = () => {
  throw new Error("Actions that create IDs must wait for the server");
};

const displayCharacters = (
  downloaded: LiveCampaign["characters"],
  edits: PendingResourceEdit[],
) => {
  if (!edits.length) return downloaded;
  const characters = { ...downloaded };
  for (const { participantId, values } of edits) {
    const entry = characters[participantId];
    if (entry) {
      const preview = withResourceValues(entry.character, values);
      characters[participantId] = {
        ...entry,
        character: withResourceValues(
          preview,
          appliedResourceValues(preview, values),
        ),
      };
    }
  }
  return characters;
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
    if (
      next.downloaded !== current.downloaded ||
      next.resourceEdits !== current.resourceEdits
    ) {
      next.characters = displayCharacters(next.downloaded, next.resourceEdits);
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
  const live = useCampaignStore.getState().live[view.id];
  if (live?.serverView?.version !== view.version) return;
  const pendingDownloads = new Set(
    live.resourceEdits
      .filter(
        ({ savedVersion }) =>
          savedVersion !== undefined && savedVersion <= view.version,
      )
      .map(({ participantId }) => participantId),
  );
  const loaded = new Set<string>();
  const entries = await Promise.all(
    view.characters.map(async ({ participantId, savedAt }) => {
      const old = live.downloaded[participantId];
      if (old?.savedAt === savedAt && !pendingDownloads.has(participantId))
        return [participantId, old] as const;
      const character = await campaignApi
        .characterSave(view.id, participantId)
        .then((save) => parseStoredCharacterAsync(save))
        .catch(() => null);
      if (character) loaded.add(participantId);
      return [participantId, character ? { savedAt, character } : old] as const;
    }),
  );
  const members = new Set(
    view.characters.map(({ participantId }) => participantId),
  );
  update(view.id, (current) => {
    if (current.serverView?.version !== view.version) return null;
    return {
      downloaded: Object.fromEntries(
        entries.flatMap(([id, entry]) => (entry ? [[id, entry]] : [])),
      ),
      resourceEdits: current.resourceEdits.filter(
        ({ participantId, savedVersion }) =>
          savedVersion === undefined ||
          savedVersion > view.version ||
          (members.has(participantId) && !loaded.has(participantId)),
      ),
    };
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
          downloaded: {},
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
      downloaded: {},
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

/** The signed-in user's campaigns. Loaded by OwnCampaignSync, which is mounted on every page. */
export const useCampaignList = () => {
  const list = useCampaignStore((s) => s.list);
  const failed = useCampaignStore((s) => s.listFailed);
  return { list, failed };
};

const actionQueues = new Map<string, Promise<boolean>>();

const enqueue = (
  id: string,
  send: () => Promise<boolean>,
): Promise<boolean> => {
  const previous = actionQueues.get(id) ?? Promise.resolve();
  const request = previous.then(send, send);
  actionQueues.set(id, request);
  const clearQueue = () => {
    if (actionQueues.get(id) === request) actionQueues.delete(id);
  };
  void request.then(clearQueue, clearQueue);
  return request;
};

/** The API counts these on the character's save, so what the player changed a moment ago has to be there first. */
const COUNTED_ON_SAVE: ReadonlySet<CampaignAction["type"]> = new Set([
  "endTurn",
  "answerRenewal",
]);

/** Shown only once the API agrees: one makes an ID, the other moves a companion between two saves. */
const WAITS_FOR_ANSWER: ReadonlySet<CampaignAction["type"]> = new Set([
  "addStatus",
  "takeCompanion",
]);

/** Shows the edit immediately and sends actions in order. Returns false if the API call fails. */
export const sendCampaignAction = (
  id: string,
  action: CampaignAction,
): Promise<boolean> => {
  const optimistic = !WAITS_FOR_ANSWER.has(action.type);
  const send = async () => {
    let view: CampaignView | null = null;
    if (COUNTED_ON_SAVE.has(action.type)) await flushCloudSaves();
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
  if (optimistic)
    update(id, ({ pending }) => ({ pending: [...pending, action] }));
  return enqueue(id, send);
};

export function editCampaignResources(
  id: string,
  participantId: string,
  values: ResourceValues,
): Promise<boolean> {
  const live = useCampaignStore.getState().live[id];
  if (!live?.downloaded[participantId]) return Promise.resolve(false);

  const edit: PendingResourceEdit = { participantId, values };
  update(id, ({ resourceEdits }) => ({
    resourceEdits: [...resourceEdits, edit],
  }));
  return enqueue(id, async () => {
    let view: CampaignView | null = null;
    let sent = values;
    try {
      const current = useCampaignStore.getState().live[id];
      if (current) {
        const earlier = current.resourceEdits.slice(
          0,
          current.resourceEdits.indexOf(edit),
        );
        const entry = displayCharacters(current.downloaded, earlier)[
          participantId
        ];
        if (entry) {
          sent = appliedResourceValues(
            withResourceValues(entry.character, values),
            values,
          );
          view = await campaignApi.editResources(id, participantId, sent);
        }
      }
    } catch {
      // Removing this edit restores the latest downloaded values.
    }
    const saved = view;
    update(id, (current) => ({
      ...(saved && viewUpdate(current, saved)),
      resourceEdits: current.resourceEdits.flatMap((pending) =>
        pending !== edit
          ? [pending]
          : saved
            ? [{ ...edit, values: sent, savedVersion: saved.version }]
            : [],
      ),
    }));
    if (saved) {
      const latest = useCampaignStore.getState().live[id]?.serverView;
      if (latest) void loadCharacters(latest);
    }
    return saved !== null;
  });
}

/** Throws when the API refuses it; the players' sheets show it when their saves come back. */
export const awardCampaignXp = async (id: string, award: XpAward) => {
  const view = await campaignApi.awardXp(id, award);
  applyView(view);
  void loadCharacters(view);
};

/** The GM passes time: the API renews every character's save and remembers it (`lastTimePassed`). */
const passCampaignTime = async (id: string, elapsed: Elapsed) => {
  const view = await campaignApi.passTime(id, elapsed);
  applyView(view);
  void loadCharacters(view);
};
/** The same, with false instead of an error. */
export const passTime = (id: string, elapsed: Elapsed): Promise<boolean> =>
  passCampaignTime(id, elapsed).then(
    () => true,
    () => false,
  );

export const replaceCampaignInvite = async (id: string) =>
  applyView(await campaignApi.replaceInvite(id));

export const renameCampaign = async (id: string, name: string) =>
  applyView(await campaignApi.rename(id, name));

/** The campaign's picture (see prepareCover); null takes it away. */
export const setCampaignCover = async (id: string, picture: Blob | null) =>
  applyView(
    await (picture
      ? campaignApi.setCover(id, picture)
      : campaignApi.removeCover(id)),
  );
