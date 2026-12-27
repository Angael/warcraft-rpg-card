/** Opening a cloud character: each outcome, whose account it belongs to, and autosave released afterwards. */
import { useCharacterStore } from "@/store/characterStore";
import { loadCharacter } from "@/store/cloudCharacterRepository";
import {
  cloudMirrorFor,
  flushCloudSaves,
  isCloudLoadInProgress,
  isCloudUser,
  setCloudLoadInProgress,
} from "@/store/persistence/characterSync";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { openCloudCharacter } from "./openCloudCharacter";

vi.mock("@/store/cloudCharacterRepository", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  loadCharacter: vi.fn(),
}));
vi.mock("@/store/persistence/characterSync", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  cloudMirrorFor: vi.fn((uid: string, slug: string) => `${uid}/${slug}`),
  isCloudUser: vi.fn(() => true),
  setCloudLoadInProgress: vi.fn((value: boolean) => {
    vi.mocked(isCloudLoadInProgress).mockReturnValue(value);
  }),
  isCloudLoadInProgress: vi.fn(() => false),
  flushCloudSaves: vi.fn(async () => true),
}));

const loadMock = vi.mocked(loadCharacter);
const flagMock = vi.mocked(setCloudLoadInProgress);
const originalImport = useCharacterStore.getState().importJSON;
const importMock = vi.fn<typeof originalImport>();
const own = { userId: "1", slug: "sali" };
const owner = { id: "2", email: "gracz@example.com", name: "Gracz" };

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
    shouldApply: expect.any(Function),
    owner: null,
    slug: "sali",
    mirror: "1/sali",
  });
});

it("opens another player's character with their account and mirror", async () => {
  expect(await openCloudCharacter({ ...own, owner })).toEqual({
    status: "opened",
  });
  expect(loadMock).toHaveBeenCalledWith("sali", "2");
  expect(cloudMirrorFor).toHaveBeenCalledWith("2", "sali");
  expect(importMock.mock.calls[0]?.[1]).toMatchObject({
    owner,
    mirror: "2/sali",
  });
});

it("passes the revision of the downloaded save to the character store", async () => {
  loadMock.mockResolvedValue({ character: {}, meta: { gmRev: 123 } });
  expect(await openCloudCharacter(own)).toEqual({ status: "opened" });
  expect(importMock.mock.calls[0]?.[1]).toMatchObject({ gmRev: 123 });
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

it("cancels a download after an edit and refuses overlapping opens", async () => {
  let finish!: () => void;
  loadMock.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        finish = () => resolve({ character: {} });
      }),
  );
  const pending = openCloudCharacter(own);
  await vi.waitFor(() => expect(loadMock).toHaveBeenCalledOnce());
  expect(await openCloudCharacter({ ...own, slug: "other" })).toEqual({
    status: "cancelled",
  });
  useCharacterStore.getState().updateScratchNotes("edit");
  finish();
  expect(await pending).toEqual({ status: "cancelled" });
  expect(importMock).not.toHaveBeenCalled();
});

it("never reads an older copy when the previous save failed", async () => {
  vi.mocked(flushCloudSaves).mockResolvedValueOnce(false);
  expect((await openCloudCharacter({ ...own, owner })).status).toBe("invalid");
  expect(loadMock).not.toHaveBeenCalled();
});

it("discards a response after sign-out", async () => {
  loadMock.mockImplementationOnce(async () => {
    vi.mocked(isCloudUser).mockReturnValueOnce(false);
    return { character: {} };
  });
  expect(await openCloudCharacter(own)).toEqual({ status: "cancelled" });
  expect(importMock).not.toHaveBeenCalled();
});
