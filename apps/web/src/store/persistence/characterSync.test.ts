/**
 * Regression tests for cloud autosave through the character store.
 * A v1 cloud save migrated on open is written back in the current format once the load ends
 * (#35), so the next open loads it directly instead of migrating, reporting and
 * tracking the same save again. A current save opened from the cloud is not
 * rewritten.
 */
import dalinar from "@/domain/save/__fixtures__/v1-exports/dalinar.json";
import sali from "@/domain/save/__fixtures__/v2-saves/sali.json";
import {
  parseStoredCharacter,
  toPersistedCharacter,
} from "@/domain/save/persist";
import { SAVE_VERSION } from "@/domain/save/saveV2";
import type { CharacterOwner } from "@/store/characterOwnerStore";
import { useCharacterOwnerStore } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import {
  type SaveResult,
  createCharacter,
  nameToSlug,
  saveCharacter,
} from "@/store/cloudCharacterRepository";
import { getToasts } from "@/ui";
import { characterParticipantId } from "@wrpg/campaign";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  flushCloudSaves,
  setCloudLoadInProgress,
  setCloudUserId,
  setLiveCharacterSync,
} from "./characterSync";

vi.mock("@/store/cloudCharacterRepository", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  saveCharacter: vi.fn(async (): Promise<SaveResult> => "saved"),
  createCharacter: vi.fn(async (name: string) => ({
    result: "saved" as const,
    slug: nameToSlug(name),
  })),
  fetchCharactersForUser: vi.fn(async () => []),
}));
vi.mock("@/domain/save/migrationAnalytics", () => ({
  trackSaveMigration: vi.fn(async () => {}),
}));

const saveMock = vi.mocked(saveCharacter);
const createMock = vi.mocked(createCharacter);

/** A save the campaign can already count renewal for, so opening it writes nothing. */
const withRenewalIds = (raw: unknown) => {
  const save = raw as { meta?: object };
  return { ...save, meta: { renewalIds: [], ...save.meta } };
};

/** What CharacterRoster / AppMenu / useAuthStore do on a cloud open. */
const openFromCloud = async (raw: unknown, gmRev?: number, slug = "saved") => {
  setCloudLoadInProgress(true);
  try {
    return await useCharacterStore
      .getState()
      .importJSON(JSON.stringify(withRenewalIds(raw)), {
        source: "cloud",
        gmRev,
        slug,
      });
  } finally {
    setCloudLoadInProgress(false);
  }
};

describe("cloud load write-back (#35)", () => {
  beforeEach(() => {
    saveMock.mockClear();
    setCloudUserId("user-1");
  });

  it("writes a migrated v1 cloud save back in the current format once the load ends", async () => {
    setCloudLoadInProgress(true);
    const result = await useCharacterStore
      .getState()
      .importJSON(JSON.stringify(dalinar), {
        source: "cloud",
        gmRev: 123,
        slug: "dalinar_kholin",
      });
    expect(result.success).toBe(true);
    // Held back while the load is in flight.
    expect(saveMock).not.toHaveBeenCalled();

    setCloudLoadInProgress(false);
    expect(saveMock).toHaveBeenCalledTimes(1);
    const [slug, envelope] = saveMock.mock.calls[0] ?? [];
    expect(slug).toBe("dalinar_kholin");
    expect(envelope).toMatchObject({
      meta: { schemaVersion: SAVE_VERSION, gmRev: 123 },
    });
  });

  it("does not rewrite a current save opened from the cloud", async () => {
    const save = toPersistedCharacter(useCharacterStore.getState().character);
    saveMock.mockClear();
    expect((await openFromCloud(save)).success).toBe(true);
    expect(saveMock).not.toHaveBeenCalled();
  });

  it("writes a current save back once when the campaign could not count its renewal", async () => {
    const save = toPersistedCharacter(useCharacterStore.getState().character);
    const { renewalIds: _ids, ...meta } = save.meta;
    const open = async (owner?: CharacterOwner) => {
      saveMock.mockClear();
      setCloudLoadInProgress(true);
      await useCharacterStore
        .getState()
        .importJSON(JSON.stringify({ ...save, meta }), {
          source: "cloud",
          slug: "saved",
          owner,
        });
      setCloudLoadInProgress(false);
      await flushCloudSaves();
    };
    await open();
    expect(saveMock).toHaveBeenCalledTimes(1);
    expect(saveMock.mock.calls[0]?.[1].meta).toHaveProperty("renewalIds");
    // Looking at somebody else's character changes nothing in their account.
    await open({ id: "2", name: "Ala" } as CharacterOwner);
    expect(saveMock).not.toHaveBeenCalled();
  });

  it("a load that starts again drops the pending write-back", async () => {
    setCloudLoadInProgress(true);
    await useCharacterStore
      .getState()
      .importJSON(JSON.stringify(dalinar), { source: "cloud", slug: "d" });
    setCloudLoadInProgress(true); // another character opened before the first ended
    setCloudLoadInProgress(false);
    expect(saveMock).not.toHaveBeenCalled();
  });
});

it("autosaves a note on a path-modified ability through the character store", async () => {
  vi.useFakeTimers();
  setCloudUserId("user-1");
  saveMock.mockClear();
  try {
    expect((await openFromCloud(sali)).success).toBe(true);
    const abilityId = "ability:dzikosc:forma_kota";
    const note = "Dostaje też odporność na poison";
    const { character, setAbilityNote } = useCharacterStore.getState();
    const index = character.abilities.abilities.findIndex(
      (ability) => ability.abilityId === abilityId,
    );
    expect(index).toBeGreaterThanOrEqual(0);

    setAbilityNote(index, abilityId, note);
    await vi.runAllTimersAsync();

    expect(saveMock).toHaveBeenCalledTimes(1);
    const reloaded = parseStoredCharacter(saveMock.mock.calls[0]?.[1]);
    expect(
      reloaded?.abilities.abilities.find(
        (ability) => ability.abilityId === abilityId,
      )?.helperNote,
    ).toBe(note);
  } finally {
    vi.useRealTimers();
    setCloudUserId(null);
  }
});

it("tells the player to refresh when the cloud refuses an outdated save", async () => {
  setCloudUserId("user-1");
  saveMock.mockResolvedValueOnce("outdated");
  try {
    await openFromCloud(dalinar);
    await vi.waitFor(() =>
      expect(getToasts()).toEqual([
        expect.objectContaining({ id: "outdated-app", autoClose: false }),
      ]),
    );
  } finally {
    setCloudUserId(null);
  }
});

it("flushCloudSaves sends the pending edit at once and reports whether it was saved", async () => {
  setCloudUserId("user-1");
  expect((await openFromCloud(sali)).success).toBe(true);
  await flushCloudSaves();
  saveMock.mockClear();
  const { updateScratchNotes } = useCharacterStore.getState();

  updateScratchNotes("przed odświeżeniem");
  expect(saveMock).not.toHaveBeenCalled();
  expect(await flushCloudSaves()).toBe(true);
  expect(saveMock).toHaveBeenCalledTimes(1);

  saveMock.mockResolvedValueOnce("failed");
  updateScratchNotes("bez sieci");
  expect(await flushCloudSaves()).toBe(false);
});

describe("live sync (the open character is in a campaign)", () => {
  it("saves within a second, one request at a time, always the latest edit", async () => {
    vi.useFakeTimers();
    try {
      setCloudUserId("user-1");
      setLiveCharacterSync(true);
      saveMock.mockClear();
      let finishFirst: (result: SaveResult) => void = () => {};
      saveMock.mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            finishFirst = resolve;
          }),
      );
      const edit = (scratchNotes: string) =>
        useCharacterStore.getState().updateScratchNotes(scratchNotes);

      edit("1");
      await vi.advanceTimersByTimeAsync(1_000);
      expect(saveMock).toHaveBeenCalledTimes(1);

      edit("2");
      edit("3");
      await vi.advanceTimersByTimeAsync(2_000);
      expect(saveMock).toHaveBeenCalledTimes(1);
      finishFirst("saved");
      await vi.advanceTimersByTimeAsync(0);
      expect(saveMock).toHaveBeenCalledTimes(2);
      expect(saveMock.mock.calls[1]?.[1]).toMatchObject({
        character: { scratchNotes: "3" },
      });
    } finally {
      setLiveCharacterSync(false);
      vi.useRealTimers();
    }
  });
});

describe("GM resource edits on the open cloud sheet", () => {
  beforeEach(async () => {
    setCloudUserId("user-1");
    expect((await openFromCloud(sali)).success).toBe(true);
    await flushCloudSaves();
    saveMock.mockClear();
  });

  it("saves newer GM fields and the unsaved player edit together", async () => {
    const { updateScratchNotes, applyGmResourceEdits, exportJSON } =
      useCharacterStore.getState();
    updateScratchNotes("unsaved player edit");
    const subscriber = vi.fn();
    const unsubscribe = useCharacterStore.subscribe(subscriber);
    try {
      applyGmResourceEdits([
        { field: "health", value: 3, rev: 42 },
        { field: "energy", value: 1, rev: 43 },
      ]);
      expect(subscriber).toHaveBeenCalledTimes(1);
      expect(
        useCharacterStore.getState().character.resources.health.current,
      ).toBe(3);
      expect(JSON.parse(exportJSON()).meta.gmRev).toBeUndefined();
      expect(await flushCloudSaves()).toBe(true);
      expect(saveMock).toHaveBeenCalledTimes(1);
      expect(saveMock.mock.calls[0]?.[1]).toMatchObject({
        meta: { gmRev: 43 },
        character: {
          scratchNotes: "unsaved player edit",
          resources: { health: 3, energy: 1 },
        },
      });
    } finally {
      unsubscribe();
    }
  });

  it("applies a turn gain over a pending spend once, respecting the local maximum", async () => {
    const { updateResource, applyGmResourceEdits, character } =
      useCharacterStore.getState();
    const max = character.resources.energy?.max ?? 0;
    expect(max).toBeGreaterThan(2);
    updateResource("energy", { current: 1 });
    const gain = {
      field: "energy",
      value: max,
      rev: 20,
      gain: { after: 0, amount: 1 },
    } as const;
    applyGmResourceEdits([gain]);
    applyGmResourceEdits([gain]);
    expect(
      useCharacterStore.getState().character.resources.energy?.current,
    ).toBe(2);
    applyGmResourceEdits([
      { ...gain, rev: 21, gain: { after: 20, amount: max } },
    ]);
    await flushCloudSaves();
    expect(saveMock.mock.calls[0]?.[1]).toMatchObject({
      meta: { gmRev: 21 },
      character: { resources: { energy: max } },
    });
  });

  it("does not apply an edit the loaded save already contains", async () => {
    expect((await openFromCloud(sali, 40)).success).toBe(true);
    const { updateResource, applyGmResourceEdits } =
      useCharacterStore.getState();
    updateResource("health", { current: 2 });
    applyGmResourceEdits([{ field: "health", value: 3, rev: 40 }]);
    expect(
      useCharacterStore.getState().character.resources.health.current,
    ).toBe(2);
    await flushCloudSaves();
    expect(saveMock.mock.calls[0]?.[1]).toMatchObject({
      meta: { gmRev: 40 },
      character: { resources: { health: 2 } },
    });
  });

  it("flushes the previous character's revision and resets it for the next one", async () => {
    const { applyGmResourceEdits, character } = useCharacterStore.getState();
    applyGmResourceEdits([{ field: "health", value: 3, rev: 42 }]);
    const next = toPersistedCharacter({
      ...character,
      name: "Another character",
    });
    expect(
      (await openFromCloud(next, undefined, "another_character")).success,
    ).toBe(true);
    const { updateScratchNotes } = useCharacterStore.getState();
    updateScratchNotes("another player's own edit");
    await flushCloudSaves();
    expect(saveMock.mock.calls[0]?.[1]).toMatchObject({ meta: { gmRev: 42 } });
    expect(saveMock.mock.calls[1]?.[0]).toBe("another_character");
    expect(saveMock.mock.calls[1]?.[1].meta).not.toHaveProperty("gmRev");
  });

  it("waits until a cloud load finishes before applying a live edit", async () => {
    const { applyGmResourceEdits, character } = useCharacterStore.getState();
    const edits = [{ field: "health" as const, value: 3, rev: 42 }];
    setCloudLoadInProgress(true);
    try {
      applyGmResourceEdits(edits);
      expect(useCharacterStore.getState().character).toBe(character);
    } finally {
      setCloudLoadInProgress(false);
    }
    applyGmResourceEdits(edits);
    await flushCloudSaves();
    expect(saveMock.mock.calls[0]?.[1]).toMatchObject({ meta: { gmRev: 42 } });
  });
});

it("sends a flushed GM revision after the older player save finishes", async () => {
  setCloudUserId("user-1");
  expect((await openFromCloud(sali)).success).toBe(true);
  await flushCloudSaves();
  saveMock.mockClear();
  let finishFirst!: (result: SaveResult) => void;
  saveMock.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        finishFirst = resolve;
      }),
  );
  const { updateScratchNotes, applyGmResourceEdits } =
    useCharacterStore.getState();
  updateScratchNotes("in the older save");
  const first = flushCloudSaves();
  applyGmResourceEdits([{ field: "health", value: 3, rev: 42 }]);
  const second = flushCloudSaves();
  expect(saveMock).toHaveBeenCalledTimes(1);
  finishFirst("saved");
  expect(await first).toBe(true);
  expect(await second).toBe(true);
  expect(saveMock.mock.calls[1]?.[1]).toMatchObject({
    meta: { gmRev: 42 },
    character: { scratchNotes: "in the older save", resources: { health: 3 } },
  });
});

describe("a character's cloud slug is its id, not its name", () => {
  beforeEach(() => {
    saveMock.mockClear();
    createMock.mockClear();
    setCloudUserId("user-1");
  });

  it("a renamed character keeps saving to its slug and keeps its campaign seat", async () => {
    expect((await openFromCloud(sali, undefined, "sali")).success).toBe(true);
    const seat = characterParticipantId(
      "user-1",
      useCharacterOwnerStore.getState().slug ?? "",
    );
    useCharacterStore.getState().updateBasicInfo({ name: "Sali Nowa" });
    await flushCloudSaves();
    expect(saveMock.mock.calls.map(([slug]) => slug)).toEqual(["sali"]);
    expect(createMock).not.toHaveBeenCalled();
    expect(useCharacterOwnerStore.getState().slug).toBe("sali");
    expect(characterParticipantId("user-1", "sali")).toBe(seat);
  });

  it("a new character gets its slug at the first save, once, and keeps it", async () => {
    const { resetCharacter, replaceCharacter } = useCharacterStore.getState();
    resetCharacter();
    expect(useCharacterOwnerStore.getState().slug).toBeNull();
    // Still in the wizard: nothing goes to the cloud.
    useCharacterStore.getState().updateBasicInfo({ name: "Szkic" });
    await flushCloudSaves();
    expect(createMock).not.toHaveBeenCalled();

    let finish!: () => void;
    createMock.mockImplementationOnce(
      (name) =>
        new Promise((resolve) => {
          finish = () => resolve({ result: "saved", slug: nameToSlug(name) });
        }),
    );
    const { character } = useCharacterStore.getState();
    replaceCharacter({ ...character, isCreated: true, name: "Thrall" });
    const first = flushCloudSaves();
    // A second edit while the first save is still picking the slug must not create another character.
    useCharacterStore.getState().updateBasicInfo({ name: "Go'el" });
    const second = flushCloudSaves();
    finish();
    await first;
    await second;
    expect(createMock).toHaveBeenCalledTimes(1);
    expect(createMock.mock.calls[0]?.[0]).toBe("Thrall");
    expect(saveMock.mock.calls.map(([slug]) => slug)).toEqual(["thrall"]);
    expect(useCharacterOwnerStore.getState().slug).toBe("thrall");
    expect(saveMock.mock.calls[0]?.[1]).toMatchObject({
      character: { name: "Go'el" },
    });
  });

  it("a debounced edit of the previous character never goes to the next one's slug", async () => {
    expect((await openFromCloud(sali, undefined, "sali")).success).toBe(true);
    useCharacterStore.getState().updateScratchNotes("sali's edit");
    expect((await openFromCloud(dalinar, undefined, "dalinar")).success).toBe(
      true,
    );
    await flushCloudSaves();
    const sent = saveMock.mock.calls.map(([slug, envelope]) => [
      slug,
      (envelope.character as { scratchNotes?: string }).scratchNotes,
    ]);
    expect(sent[0]).toEqual(["sali", "sali's edit"]);
    expect(useCharacterOwnerStore.getState().slug).toBe("dalinar");
  });
});

it("saves a finished wizard immediately but never a reset", async () => {
  setCloudUserId("user-1");
  const store = useCharacterStore.getState();
  store.resetCharacter();
  await flushCloudSaves();
  createMock.mockClear();
  store.setCharacterFromCreation({
    ...useCharacterStore.getState().character,
    isCreated: true,
    name: "Thrall",
  });
  expect(createMock).toHaveBeenCalledTimes(1);
  await flushCloudSaves();
  store.resetCharacter();
  await flushCloudSaves();
  expect(createMock).toHaveBeenCalledTimes(1);
});

it("keeps edits on the old slug when a download fails", async () => {
  setCloudUserId("user-1");
  await openFromCloud(sali, undefined, "sali");
  await flushCloudSaves();
  saveMock.mockClear();
  setCloudLoadInProgress(true);
  useCharacterStore.getState().updateScratchNotes("w trakcie");
  setCloudLoadInProgress(false);
  await flushCloudSaves();
  expect(saveMock.mock.calls[0]?.slice(0, 2)).toMatchObject([
    "sali",
    { character: { scratchNotes: "w trakcie" } },
  ]);
});

it("saves a file imported during a cloud download under its own identity", async () => {
  setCloudUserId("user-1");
  await openFromCloud(sali, undefined, "original");
  await flushCloudSaves();
  createMock.mockClear();
  setCloudLoadInProgress(true);
  try {
    const result = await useCharacterStore
      .getState()
      .importJSON(JSON.stringify(sali));
    expect(result.success).toBe(true);
    await flushCloudSaves();
    expect(createMock).toHaveBeenCalledTimes(1);
    expect(useCharacterOwnerStore.getState().slug).not.toBe("original");
  } finally {
    setCloudLoadInProgress(false);
  }
});
