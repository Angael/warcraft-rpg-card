// @vitest-environment happy-dom
/** Exercises the live campaign hook with delayed action responses and event-stream reads. */
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import { refreshDerivedFields } from "@/domain/save/saveV2";
import { flushCloudSaves } from "@/store/persistence/characterSync";
import { createDefaultCharacter } from "@/types/character";
import type { CampaignAction, CampaignView } from "@wrpg/campaign";
import { act, createElement } from "react";
import { type Root, createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { campaignApi } from "./campaignApi";
import {
  editCampaignResources,
  sendCampaignAction,
  useCampaign,
} from "./campaignStore";
import { MOCK_CHARACTER_ID, MOCK_NPC, mockCampaign } from "./mockCampaign";

vi.mock("@/store/useAuthStore", () => ({ useAuthStore: {} }));
vi.mock("@/domain/save/persist", () => ({
  parseStoredCharacterAsync: vi.fn(),
}));
vi.mock("@/store/persistence/characterSync", () => ({
  flushCloudSaves: vi.fn(async () => true),
}));
vi.mock("./campaignApi", () => ({
  CampaignApiError: class extends Error {},
  campaignApi: {
    get: vi.fn(),
    act: vi.fn(),
    eventsUrl: vi.fn(),
    editResources: vi.fn(),
    characterSave: vi.fn(),
  },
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

test("saves the sheet before an action the API counts on it, and only then", async () => {
  let saved!: (ok: boolean) => void;
  vi.mocked(flushCloudSaves).mockReturnValueOnce(
    new Promise((resolve) => {
      saved = resolve;
    }),
  );
  vi.mocked(campaignApi.act).mockResolvedValue(answer);
  await act(async () => {
    void sendCampaignAction(initial.id, {
      type: "answerRenewal",
      participantId: MOCK_CHARACTER_ID,
      ruleId: "ability:pandareni:wielki_apetyt",
      yes: true,
    });
  });
  expect(campaignApi.act).not.toHaveBeenCalled();
  await act(async () => saved(true));
  expect(campaignApi.act).toHaveBeenCalledOnce();
  await act(async () => {
    await sendCampaignAction(initial.id, edit);
  });
  expect(flushCloudSaves).toHaveBeenCalledOnce();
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

const member = {
  participantId: MOCK_CHARACTER_ID,
  ownerName: "Player",
  isMine: false,
  name: "Sali",
  savedAt: "first",
};
const currentResources = () =>
  live?.characters[MOCK_CHARACTER_ID]?.character.resources;

async function downloadMember() {
  const view = { ...initial, version: 3, characters: [member] };
  const character = createDefaultCharacter();
  character.resources.custom = [
    { id: "a", name: "Charges", current: 1, max: 2 },
  ];
  character.resources.health.current = 1;
  const downloaded = refreshDerivedFields(character);
  vi.mocked(campaignApi.get).mockResolvedValue(view);
  vi.mocked(campaignApi.characterSave).mockResolvedValue({});
  vi.mocked(parseStoredCharacterAsync).mockResolvedValue(downloaded);
  await act(async () => source.dispatchEvent(new Event("changed")));
  return { view, downloaded };
}

test("a resource edit waits for the character download", async () => {
  expect(
    await editCampaignResources(initial.id, MOCK_CHARACTER_ID, { health: 4 }),
  ).toBe(false);
  expect(campaignApi.editResources).not.toHaveBeenCalled();
});

test("shows a bounded edit before the request and rolls back a failure", async () => {
  const { downloaded } = await downloadMember();
  const response = delayedView();
  vi.mocked(campaignApi.editResources).mockReturnValueOnce(response.promise);
  let result!: Promise<boolean>;
  await act(async () => {
    result = editCampaignResources(initial.id, MOCK_CHARACTER_ID, {
      "custom:a": 999,
      rage: 999,
      stamina: 999,
    });
  });
  const expected = {
    "custom:a": downloaded.resources.custom[0]?.max,
    rage: downloaded.resources.rage?.max,
    stamina: downloaded.resources.stamina.max,
  };
  expect(campaignApi.editResources).toHaveBeenCalledWith(
    initial.id,
    MOCK_CHARACTER_ID,
    expected,
  );
  expect(currentResources()?.custom[0]?.current).toBe(expected["custom:a"]);
  expect(currentResources()?.rage?.current).toBe(expected.rage);
  expect(currentResources()?.stamina.current).toBe(expected.stamina);

  await act(async () => {
    response.reject(new Error("offline"));
    expect(await result).toBe(false);
  });
  expect(currentResources()).toBe(downloaded.resources);
});

test("shares the action queue and keeps a successful resource edit until the new save arrives", async () => {
  const { view, downloaded } = await downloadMember();
  const actionResponse = delayedView();
  const resourceResponse = delayedView();
  vi.mocked(campaignApi.act).mockReturnValueOnce(actionResponse.promise);
  vi.mocked(campaignApi.editResources).mockReturnValueOnce(
    resourceResponse.promise,
  );
  let resolveSave!: (value: unknown) => void;
  vi.mocked(campaignApi.characterSave).mockReturnValueOnce(
    new Promise((resolve) => {
      resolveSave = resolve;
    }),
  );
  let result!: Promise<boolean>;
  await act(async () => {
    void sendCampaignAction(initial.id, edit);
    result = editCampaignResources(initial.id, MOCK_CHARACTER_ID, {
      "custom:a": 2,
    });
  });
  expect(currentResources()?.custom[0]?.current).toBe(2);
  expect(campaignApi.editResources).not.toHaveBeenCalled();

  await act(async () =>
    actionResponse.resolve({ ...view, state: answer.state, version: 4 }),
  );
  expect(campaignApi.editResources).toHaveBeenCalledTimes(1);
  await act(async () => {
    resourceResponse.resolve({
      ...view,
      version: 5,
      characters: [{ ...member, savedAt: "second" }],
    });
    expect(await result).toBe(true);
  });
  expect(live?.view?.version).toBe(5);
  expect(currentResources()?.custom[0]?.current).toBe(2);
  expect(live?.characters[MOCK_CHARACTER_ID]?.savedAt).toBe("first");

  const saved = {
    ...downloaded,
    resources: {
      ...downloaded.resources,
      custom: downloaded.resources.custom.map((own) => ({
        ...own,
        current: 2,
      })),
      health: { ...downloaded.resources.health, current: 0 },
    },
  };
  vi.mocked(parseStoredCharacterAsync).mockResolvedValueOnce(saved);
  await act(async () => resolveSave({}));
  expect(live?.characters[MOCK_CHARACTER_ID]).toEqual({
    savedAt: "second",
    character: saved,
  });
});
