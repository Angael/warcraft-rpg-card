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
import { useCharacterStore } from "@/store/characterStore";
import {
  type SaveResult,
  saveCharacter,
} from "@/store/cloudCharacterRepository";
import { notifications } from "@mantine/notifications";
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
}));
vi.mock("@/domain/save/migrationAnalytics", () => ({
  trackSaveMigration: vi.fn(async () => {}),
}));

const saveMock = vi.mocked(saveCharacter);

/** What CharacterRoster / CharacterChip / useAuthStore do on a cloud open. */
const openFromCloud = async (raw: unknown) => {
  setCloudLoadInProgress(true);
  try {
    return await useCharacterStore
      .getState()
      .importJSON(JSON.stringify(raw), { source: "cloud" });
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
      .importJSON(JSON.stringify(dalinar), { source: "cloud" });
    expect(result.success).toBe(true);
    // Held back while the load is in flight.
    expect(saveMock).not.toHaveBeenCalled();

    setCloudLoadInProgress(false);
    expect(saveMock).toHaveBeenCalledTimes(1);
    const [slug, envelope] = saveMock.mock.calls[0] ?? [];
    expect(slug).toBe("dalinar_kholin");
    expect(envelope).toMatchObject({ meta: { schemaVersion: SAVE_VERSION } });
  });

  it("does not rewrite a current save opened from the cloud", async () => {
    const save = toPersistedCharacter(useCharacterStore.getState().character);
    saveMock.mockClear();
    expect((await openFromCloud(save)).success).toBe(true);
    expect(saveMock).not.toHaveBeenCalled();
  });

  it("a load that starts again drops the pending write-back", async () => {
    setCloudLoadInProgress(true);
    await useCharacterStore
      .getState()
      .importJSON(JSON.stringify(dalinar), { source: "cloud" });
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
  const show = vi.spyOn(notifications, "show").mockReturnValue("");
  setCloudUserId("user-1");
  saveMock.mockResolvedValueOnce("outdated");
  try {
    await openFromCloud(dalinar);
    await vi.waitFor(() =>
      expect(show).toHaveBeenCalledWith(
        expect.objectContaining({ id: "outdated-app", autoClose: false }),
      ),
    );
    expect(show).toHaveBeenCalledTimes(1);
  } finally {
    show.mockRestore();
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
