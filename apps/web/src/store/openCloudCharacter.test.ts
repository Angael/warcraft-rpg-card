/** Opening a cloud character: each outcome, whose account it belongs to, and autosave released afterwards. */
import { readCloudMirror } from "@/domain/save/persist";
import { useCharacterStore } from "@/store/characterStore";
import { loadCharacter } from "@/store/cloudCharacterRepository";
import {
  flushCloudSaves,
  getCloudUserId,
  setCloudLoadInProgress,
} from "@/store/persistence/characterSync";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { openCloudCharacter } from "./openCloudCharacter";

vi.mock("@/store/cloudCharacterRepository", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  loadCharacter: vi.fn(),
}));
vi.mock("@/domain/save/persist", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  readCloudMirror: vi.fn((uid: string, slug: string) => `${uid}/${slug}`),
}));
vi.mock("@/store/persistence/characterSync", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  flushCloudSaves: vi.fn(async () => true),
  getCloudUserId: vi.fn(() => "1"),
  setCloudLoadInProgress: vi.fn(),
}));

const loadMock = vi.mocked(loadCharacter);
const flagMock = vi.mocked(setCloudLoadInProgress);
const originalImport = useCharacterStore.getState().importJSON;
const importMock = vi.fn<typeof originalImport>();
const own = { userId: "1", slug: "sali" };
const owner = { id: "2", email: "gracz@example.com", name: "Gracz" };

/** A download that answers when the test says so. */
const deferredLoad = () => {
  let answer: (value: Record<string, unknown> | null) => void = () => {};
  loadMock.mockReturnValueOnce(
    new Promise((resolve) => {
      answer = resolve;
    }),
  );
  return (value: Record<string, unknown> | null = { character: {} }) =>
    answer(value);
};

/** What an edit (or a file import) does to the store while a download runs. */
const editCharacter = () =>
  useCharacterStore.setState((state) => ({
    character: { ...state.character, name: `${state.character.name}!` },
  }));

beforeEach(() => {
  vi.clearAllMocks();
  loadMock.mockResolvedValue({ character: {} });
  importMock.mockResolvedValue({ success: true });
  useCharacterStore.setState({ importJSON: importMock });
});

afterEach(() => {
  // Whatever the outcome, autosave is held back once and then released.
  expect(flagMock.mock.calls).toEqual([[true], [false]]);
  useCharacterStore.setState({ importJSON: originalImport });
});

it("opens the user's own character", async () => {
  expect(await openCloudCharacter(own)).toEqual({ status: "opened" });
  expect(loadMock).toHaveBeenCalledWith("sali", undefined);
  expect(importMock).toHaveBeenCalledWith('{"character":{}}', {
    source: "cloud",
    owner: null,
    mirror: "1/sali",
    canApply: expect.any(Function),
  });
});

it("opens another player's character with their account and mirror", async () => {
  expect(await openCloudCharacter({ ...own, owner })).toEqual({
    status: "opened",
  });
  expect(loadMock).toHaveBeenCalledWith("sali", "2");
  expect(readCloudMirror).toHaveBeenCalledWith("2", "sali");
  expect(importMock.mock.calls[0]?.[1]).toMatchObject({
    owner,
    mirror: "2/sali",
  });
});

it("sends the pending save before downloading", async () => {
  let saved = false;
  vi.mocked(flushCloudSaves).mockImplementationOnce(async () => {
    await Promise.resolve();
    saved = true;
    return true;
  });
  loadMock.mockImplementationOnce(async () => {
    expect(saved).toBe(true);
    return { character: {} };
  });
  expect(await openCloudCharacter(own)).toEqual({ status: "opened" });
});

it("reports a missing save without importing", async () => {
  loadMock.mockResolvedValue(null);
  expect(await openCloudCharacter(own)).toEqual({ status: "missing" });
  expect(importMock).not.toHaveBeenCalled();
});

it("reports a failed download", async () => {
  loadMock.mockRejectedValue(new Error("HTTP 500"));
  expect(await openCloudCharacter(own)).toEqual({ status: "unreachable" });
});

it("passes on why a save was refused", async () => {
  importMock.mockResolvedValue({ success: false, error: "zły zapis" });
  expect(await openCloudCharacter(own)).toEqual({
    status: "invalid",
    error: "zły zapis",
  });
});

it("leaves the character alone when the caller no longer wants it", async () => {
  const shouldApply = () => false;
  expect(await openCloudCharacter({ ...own, shouldApply })).toEqual({
    status: "cancelled",
  });
  expect(importMock).not.toHaveBeenCalled();
});

it("runs one load at a time", async () => {
  const answer = deferredLoad();
  const first = openCloudCharacter(own);
  expect(await openCloudCharacter({ ...own, slug: "zhaara" })).toEqual({
    status: "busy",
  });
  answer();
  expect(await first).toEqual({ status: "opened" });
  expect(loadMock).toHaveBeenCalledTimes(1);
});

it("keeps a character edited during the download", async () => {
  const answer = deferredLoad();
  const opening = openCloudCharacter(own);
  await vi.waitFor(() => expect(loadMock).toHaveBeenCalled());
  editCharacter();
  answer();
  expect(await opening).toEqual({ status: "changed" });
  expect(importMock).not.toHaveBeenCalled();
});

it("does not import after the user signed out during the download", async () => {
  const answer = deferredLoad();
  const opening = openCloudCharacter(own);
  await vi.waitFor(() => expect(loadMock).toHaveBeenCalled());
  vi.mocked(getCloudUserId).mockReturnValue(null);
  answer();
  expect(await opening).toEqual({ status: "cancelled" });
  expect(importMock).not.toHaveBeenCalled();
  vi.mocked(getCloudUserId).mockReturnValue("1");
});

it("reports an import refused because the character changed while it was read", async () => {
  importMock.mockImplementationOnce(async (_json, options) => {
    editCharacter();
    expect(options?.canApply?.()).toBe(false);
    return { success: false, refused: true };
  });
  expect(await openCloudCharacter(own)).toEqual({ status: "changed" });
});
