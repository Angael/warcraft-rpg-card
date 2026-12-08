import {
  createCharacterFromWizardInput,
  recommendedCharacteristics,
} from "@/domain/character/creation";
/**
 * The cloud-save data-loss cases of #82, against the real stores and a fake API (saveCharacter / loadCharacter):
 * signing out right after an edit, a new character before its first edit, edits, file imports and sign-out
 * during a cloud load, reopening a character just edited, and saves that answer out of order.
 */
import sali from "@/domain/save/__fixtures__/v2-saves/sali.json";
import zhaara from "@/domain/save/__fixtures__/v2-saves/zhaara.json";
import { parseStoredCharacter } from "@/domain/save/persist";
import { useCharacterStore } from "@/store/characterStore";
import {
  type SaveResult,
  loadCharacter,
  nameToSlug,
  saveCharacter,
} from "@/store/cloudCharacterRepository";
import { openCloudCharacter } from "@/store/openCloudCharacter";
import {
  flushCloudSaves,
  setCloudUserId,
} from "@/store/persistence/characterSync";
import { useAuthStore } from "@/store/useAuthStore";
import { notifications } from "@mantine/notifications";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/store/cloudCharacterRepository", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  saveCharacter: vi.fn(async (): Promise<SaveResult> => "saved"),
  loadCharacter: vi.fn(),
}));
vi.mock("@/domain/save/migrationAnalytics", () => ({
  trackSaveMigration: vi.fn(async () => {}),
}));

const saveMock = vi.mocked(saveCharacter);
const loadMock = vi.mocked(loadCharacter);
const SALI = nameToSlug(sali.name);
const user = {
  id: "user-1",
  email: "gracz@example.test",
  name: null,
  picture: null,
};

/** The slugs and scratch notes of every save sent so far. */
const sentSaves = () =>
  saveMock.mock.calls.map(([slug, envelope]) => ({
    slug,
    scratchNotes: parseStoredCharacter(envelope)?.scratchNotes,
  }));

/** A download that answers when the test says so. */
const deferredLoad = (raw: Record<string, unknown>) => {
  let answer: () => void = () => {};
  loadMock.mockReturnValueOnce(
    new Promise((resolve) => {
      answer = () => resolve(raw);
    }),
  );
  return () => answer();
};

const openSali = async () => {
  loadMock.mockResolvedValueOnce(sali);
  expect(await openCloudCharacter({ userId: user.id, slug: "sali" })).toEqual({
    status: "opened",
  });
};

beforeEach(async () => {
  vi.spyOn(notifications, "show").mockReturnValue("");
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(null, { status: 204 })),
  );
  setCloudUserId(user.id);
  useAuthStore.setState({ user, signOutState: "idle" });
  await openSali();
  saveMock.mockClear();
  loadMock.mockReset();
});

afterEach(async () => {
  saveMock.mockResolvedValue("saved");
  await flushCloudSaves();
  setCloudUserId(null);
  useAuthStore.setState({ user: null, signOutState: "idle" });
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("signing out", () => {
  it("sends the edit still waiting in its debounce first", async () => {
    useCharacterStore.getState().updateScratchNotes("tuż przed wylogowaniem");
    expect(saveMock).not.toHaveBeenCalled();

    await useAuthStore.getState().signOut();

    expect(sentSaves()).toEqual([
      { slug: SALI, scratchNotes: "tuż przed wylogowaniem" },
    ]);
    expect(useAuthStore.getState()).toMatchObject({
      user: null,
      signOutState: "idle",
    });
  });

  it("asks before signing out when that save fails, and signs out only when told to", async () => {
    saveMock.mockResolvedValueOnce("failed");
    useCharacterStore.getState().updateScratchNotes("bez sieci");

    await useAuthStore.getState().signOut();
    expect(useAuthStore.getState()).toMatchObject({
      user,
      signOutState: "unsaved",
    });

    await useAuthStore.getState().signOut({ force: true });
    expect(useAuthStore.getState().user).toBeNull();
  });

  it("a save that failed before signing out is not retried in, or held against, the next user's account", async () => {
    saveMock.mockResolvedValueOnce("failed");
    useCharacterStore.getState().updateScratchNotes("poprzedni gracz");
    await useAuthStore.getState().signOut();
    await useAuthStore.getState().signOut({ force: true });
    saveMock.mockClear();

    setCloudUserId("user-2");
    expect(await flushCloudSaves()).toBe(true);
    expect(saveMock).not.toHaveBeenCalled();
  });

  it("signs out after a retry that saves", async () => {
    saveMock.mockResolvedValueOnce("failed");
    useCharacterStore.getState().updateScratchNotes("druga próba");
    await useAuthStore.getState().signOut();
    expect(useAuthStore.getState().signOutState).toBe("unsaved");

    // The retry sends the failed save again.
    const retry = useAuthStore.getState().signOut();
    expect(useAuthStore.getState().signOutState).toBe("retrying");
    await retry;
    expect(useAuthStore.getState().user).toBeNull();
    expect(sentSaves()).toEqual([
      { slug: SALI, scratchNotes: "druga próba" },
      { slug: SALI, scratchNotes: "druga próba" },
    ]);
  });
});

describe("a new character", () => {
  const created = createCharacterFromWizardInput({
    characterName: "Varian",
    raceId: "race:ludzie",
    originId: "origin:ludzie:krolestwo_stormwind",
    classId: "class:wojownik",
    pathId: "classPath:wojownik:gladiator",
    baseCharacteristics: recommendedCharacteristics(""),
    grantChoices: { "class:wojownik/characteristic": "sta" },
    size: "Średni",
  });

  it("is saved to the cloud as soon as the wizard finishes", async () => {
    useCharacterStore.getState().setCharacterFromCreation(created);
    await vi.waitFor(() => expect(saveMock).toHaveBeenCalled());
    expect(saveMock.mock.calls.map(([slug]) => slug)).toEqual(["varian"]);
  });

  it("a reset does not upload a blank character", async () => {
    useCharacterStore.getState().resetCharacter();
    await flushCloudSaves();
    expect(saveMock).not.toHaveBeenCalled();
  });
});

describe("during a cloud load", () => {
  it("an edit keeps the edited character on screen and is saved", async () => {
    const answer = deferredLoad(zhaara);
    const opening = openCloudCharacter({ userId: user.id, slug: "zhaara" });
    await vi.waitFor(() => expect(loadMock).toHaveBeenCalled());

    useCharacterStore.getState().updateScratchNotes("w trakcie wczytywania");
    answer();

    expect(await opening).toEqual({ status: "changed" });
    expect(useCharacterStore.getState().character.scratchNotes).toBe(
      "w trakcie wczytywania",
    );
    await flushCloudSaves();
    expect(sentSaves()).toEqual([
      { slug: SALI, scratchNotes: "w trakcie wczytywania" },
    ]);
  });

  it("an edit is saved even when the load fails", async () => {
    loadMock.mockImplementationOnce(async () => {
      useCharacterStore.getState().updateScratchNotes("przed błędem");
      throw new Error("HTTP 500");
    });
    expect(
      await openCloudCharacter({ userId: user.id, slug: "zhaara" }),
    ).toEqual({ status: "unreachable" });
    await flushCloudSaves();
    expect(sentSaves()).toEqual([{ slug: SALI, scratchNotes: "przed błędem" }]);
  });

  it("a second load does not start, so the first one clicked wins", async () => {
    const answer = deferredLoad(zhaara);
    const first = openCloudCharacter({ userId: user.id, slug: "zhaara" });
    expect(await openCloudCharacter({ userId: user.id, slug: "sali" })).toEqual(
      { status: "busy" },
    );
    answer();
    expect(await first).toEqual({ status: "opened" });
    expect(useCharacterStore.getState().character.name).toBe(zhaara.name);
  });

  it("a file imported meanwhile is not replaced by the loaded character", async () => {
    const answer = deferredLoad(zhaara);
    const opening = openCloudCharacter({ userId: user.id, slug: "zhaara" });
    await vi.waitFor(() => expect(loadMock).toHaveBeenCalled());

    const imported = { ...sali, name: "Z pliku" };
    expect(
      (await useCharacterStore.getState().importJSON(JSON.stringify(imported)))
        .success,
    ).toBe(true);
    answer();

    expect(await opening).toEqual({ status: "changed" });
    expect(useCharacterStore.getState().character.name).toBe("Z pliku");
  });

  it("signing out means the cloud character is not imported (it would land in the local save)", async () => {
    const answer = deferredLoad(zhaara);
    const opening = openCloudCharacter({ userId: user.id, slug: "zhaara" });
    await vi.waitFor(() => expect(loadMock).toHaveBeenCalled());

    const signingOut = useAuthStore.getState().signOut();
    answer();

    expect(await opening).toEqual({ status: "cancelled" });
    await signingOut;
    expect(useCharacterStore.getState().character.name).not.toBe(zhaara.name);
  });
});

it("reopening a character just edited downloads it only after the edit is saved", async () => {
  useCharacterStore.getState().updateScratchNotes("świeża zmiana");
  loadMock.mockImplementationOnce(async () => {
    expect(sentSaves()).toEqual([
      { slug: SALI, scratchNotes: "świeża zmiana" },
    ]);
    return { ...sali, scratchNotes: "świeża zmiana" };
  });
  expect(await openCloudCharacter({ userId: user.id, slug: "sali" })).toEqual({
    status: "opened",
  });
  expect(useCharacterStore.getState().character.scratchNotes).toBe(
    "świeża zmiana",
  );
});

it("sends cloud saves one at a time, so an older one cannot land last", async () => {
  let answerFirst: (result: SaveResult) => void = () => {};
  saveMock.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        answerFirst = resolve;
      }),
  );
  const { updateScratchNotes } = useCharacterStore.getState();
  updateScratchNotes("starsza");
  void flushCloudSaves();
  updateScratchNotes("nowsza");
  const flushed = flushCloudSaves();

  await Promise.resolve();
  expect(saveMock).toHaveBeenCalledTimes(1);
  answerFirst("saved");
  expect(await flushed).toBe(true);
  expect(sentSaves().map((save) => save.scratchNotes)).toEqual([
    "starsza",
    "nowsza",
  ]);
});
