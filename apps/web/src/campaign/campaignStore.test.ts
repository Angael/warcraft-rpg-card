// @vitest-environment happy-dom
/** Exercises the live campaign hook with delayed action responses and event-stream reads. */
import type { CampaignAction, CampaignView } from "@wrpg/campaign";
import { act, createElement } from "react";
import { type Root, createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { campaignApi } from "./campaignApi";
import { sendCampaignAction, useCampaign } from "./campaignStore";
import { MOCK_CHARACTER_ID, MOCK_NPC, mockCampaign } from "./mockCampaign";

vi.mock("@/store/useAuthStore", () => ({ useAuthStore: {} }));
vi.mock("@/domain/save/persist", () => ({
  parseStoredCharacterAsync: vi.fn(),
}));
vi.mock("./campaignApi", () => ({
  CampaignApiError: class extends Error {},
  campaignApi: { get: vi.fn(), act: vi.fn(), eventsUrl: vi.fn() },
}));

const initial: CampaignView = {
  ...mockCampaign(MOCK_CHARACTER_ID, "gm"),
  version: 2,
  characters: [],
};
const edit: CampaignAction = {
  type: "updateNpc",
  participantId: MOCK_NPC.id,
  name: "Wódz",
};
const answer: CampaignView = {
  ...initial,
  version: 3,
  state: {
    ...initial.state,
    participants: [
      initial.state.participants[0]!,
      { ...MOCK_NPC, name: "Wódz" },
    ],
  },
};
let root: Root;
let source: EventTarget;
let live: ReturnType<typeof useCampaign>;

function delayedView() {
  let resolve!: (view: CampaignView) => void;
  let reject!: (error: Error) => void;
  const promise = new Promise<CampaignView>((accept, fail) => {
    resolve = accept;
    reject = fail;
  });
  return { promise, resolve, reject };
}

class FakeEventSource extends EventTarget {
  constructor() {
    super();
    source = this;
  }

  close() {}
}

function Subscriber() {
  live = useCampaign(initial.id);
  return null;
}

beforeEach(async () => {
  vi.resetAllMocks();
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("EventSource", FakeEventSource);
  vi.mocked(campaignApi.get).mockResolvedValue(initial);
  root = createRoot(document.createElement("div"));
  await act(async () => root.render(createElement(Subscriber)));
});

afterEach(async () => {
  await act(async () => root.unmount());
  vi.unstubAllGlobals();
});

test("shows an edit before the API answers and keeps the view stable across renders", async () => {
  const response = delayedView();
  vi.mocked(campaignApi.act).mockReturnValueOnce(response.promise);
  let result!: Promise<boolean>;
  await act(async () => {
    result = sendCampaignAction(initial.id, edit);
  });
  const pendingView = live?.view;
  expect(pendingView?.state.participants[1]?.name).toBe("Wódz");
  expect(pendingView?.version).toBe(initial.version);
  await act(async () => root.render(createElement(Subscriber)));
  expect(live?.view).toBe(pendingView);

  await act(async () => {
    response.resolve(answer);
    expect(await result).toBe(true);
  });
  expect(live?.view).toBe(answer);
});

test("rolls back a failed edit", async () => {
  const response = delayedView();
  vi.mocked(campaignApi.act).mockReturnValueOnce(response.promise);
  let result!: Promise<boolean>;
  await act(async () => {
    result = sendCampaignAction(initial.id, edit);
  });
  expect(live?.view?.state.participants[1]?.name).toBe("Wódz");

  await act(async () => {
    response.reject(new Error("offline"));
    expect(await result).toBe(false);
  });
  expect(live?.view).toBe(initial);
});

test("a stale stream read leaves a pending edit visible", async () => {
  const response = delayedView();
  vi.mocked(campaignApi.act).mockReturnValueOnce(response.promise);
  let result!: Promise<boolean>;
  await act(async () => {
    result = sendCampaignAction(initial.id, edit);
  });

  vi.mocked(campaignApi.get).mockResolvedValueOnce({ ...initial, version: 1 });
  await act(async () => source.dispatchEvent(new Event("changed")));
  expect(campaignApi.get).toHaveBeenCalledTimes(2);
  expect(live?.view?.state.participants[1]?.name).toBe("Wódz");
  expect(live?.view?.version).toBe(initial.version);

  const newer = { ...initial, name: "Nowa wyprawa", version: 4 };
  vi.mocked(campaignApi.get).mockResolvedValueOnce(newer);
  await act(async () => source.dispatchEvent(new Event("changed")));
  expect(live?.view?.name).toBe(newer.name);
  expect(live?.view?.state.participants[1]?.name).toBe("Wódz");

  await act(async () => {
    response.resolve(answer);
    expect(await result).toBe(true);
  });
  expect(live?.view).toBe(newer);
});

test("sends actions in call order even when the first request fails", async () => {
  const first = delayedView();
  const second = delayedView();
  vi.mocked(campaignApi.act)
    .mockReturnValueOnce(first.promise)
    .mockReturnValueOnce(second.promise);
  const drop: CampaignAction = {
    type: "place",
    participantId: MOCK_NPC.id,
    to: "table",
    beforeId: MOCK_CHARACTER_ID,
  };
  let firstResult!: Promise<boolean>;
  let secondResult!: Promise<boolean>;
  await act(async () => {
    firstResult = sendCampaignAction(initial.id, edit);
    secondResult = sendCampaignAction(initial.id, drop);
  });
  expect(live?.view?.state.participants[0]?.name).toBe("Wódz");
  expect(campaignApi.act).toHaveBeenCalledExactlyOnceWith(initial.id, edit);

  await act(async () => {
    first.reject(new Error("offline"));
    expect(await firstResult).toBe(false);
  });
  expect(campaignApi.act).toHaveBeenNthCalledWith(2, initial.id, drop);
  expect(live?.view?.state.participants[0]).toBe(MOCK_NPC);

  const reordered = {
    ...answer,
    state: {
      ...initial.state,
      participants: [MOCK_NPC, initial.state.participants[0]!],
    },
  };
  await act(async () => {
    second.resolve(reordered);
    expect(await secondResult).toBe(true);
  });
  expect(live?.view).toBe(reordered);
});
