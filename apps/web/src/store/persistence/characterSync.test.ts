/**
 * A v1 cloud save migrated on open is written back as v2 once the load ends
 * (#35), so the next open reads v2 instead of migrating, reporting and
 * tracking the same save again. A v2 save opened from the cloud is not
 * rewritten.
 */
import dalinar from "@/domain/save/__fixtures__/v1-exports/dalinar.json";
import { toPersistedCharacter } from "@/domain/save/persist";
import { useCharacterStore } from "@/store/characterStore";
import { saveCharacter } from "@/store/cloudCharacterRepository";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { setCloudLoadInProgress, setCloudUserId } from "./characterSync";

vi.mock("@/store/cloudCharacterRepository", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  saveCharacter: vi.fn(async () => true),
}));
vi.mock("@/domain/save/migrationAnalytics", () => ({
  trackSaveMigration: vi.fn(),
}));

const saveMock = vi.mocked(saveCharacter);

/** What CharacterRoster / CharacterChip / useAuthStore do on a cloud open. */
const openFromCloud = (raw: unknown) => {
  setCloudLoadInProgress(true);
  try {
    return useCharacterStore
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

  it("writes a migrated v1 cloud save back as v2 once the load ends", () => {
    setCloudLoadInProgress(true);
    const result = useCharacterStore
      .getState()
      .importJSON(JSON.stringify(dalinar), { source: "cloud" });
    expect(result.success).toBe(true);
    // Held back while the load is in flight.
    expect(saveMock).not.toHaveBeenCalled();

    setCloudLoadInProgress(false);
    expect(saveMock).toHaveBeenCalledTimes(1);
    const [slug, envelope] = saveMock.mock.calls[0] ?? [];
    expect(slug).toBe("dalinar_kholin");
    expect(envelope).toMatchObject({ meta: { schemaVersion: 2 } });
  });

  it("does not rewrite a v2 save opened from the cloud", () => {
    const v2 = toPersistedCharacter(useCharacterStore.getState().character);
    saveMock.mockClear();
    expect(openFromCloud(v2).success).toBe(true);
    expect(saveMock).not.toHaveBeenCalled();
  });

  it("a load that starts again drops the pending write-back", () => {
    setCloudLoadInProgress(true);
    useCharacterStore
      .getState()
      .importJSON(JSON.stringify(dalinar), { source: "cloud" });
    setCloudLoadInProgress(true); // another character opened before the first ended
    setCloudLoadInProgress(false);
    expect(saveMock).not.toHaveBeenCalled();
  });
});
