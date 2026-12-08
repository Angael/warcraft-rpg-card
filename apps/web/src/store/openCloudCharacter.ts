/**
 * Why: the one way to make a cloud save the active character. A skipped step could lose edits or save to
 * the wrong account, so it: runs one load at a time, sends the pending save of the open character first (and
 * waits, so reopening the same character reads the latest copy), holds the upload of the imported character
 * back, and imports only if nothing changed during the download: not the signed-in user (sign-out), not the
 * character (an edit, a file import). An edit made meanwhile is saved as usual (#82).
 * Use in: every place that opens a cloud character (roster, top bar switcher, admin page, restore after refresh).
 * Keep out: messages, navigation, analytics and busy state (callers), HTTP details (cloudCharacterRepository).
 */
import { readCloudMirror } from "@/domain/save/persist";
import type { CharacterOwner } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import { loadCharacter } from "@/store/cloudCharacterRepository";
import {
  flushCloudSaves,
  getCloudUserId,
  setCloudLoadInProgress,
} from "@/store/persistence/characterSync";

/**
 * `busy`: another load is still running, this one did not start.
 * `changed`: the open character was edited or replaced during the download, so it was kept.
 * `cancelled`: the user signed out (or the caller's `shouldApply` said no) during the download.
 */
export type OpenCloudResult =
  | {
      status:
        | "opened"
        | "missing"
        | "cancelled"
        | "changed"
        | "busy"
        | "unreachable";
    }
  | { status: "invalid"; error?: string };

let loading = false;

export async function openCloudCharacter({
  userId,
  slug,
  owner = null,
  shouldApply,
}: {
  /** The signed-in user. */
  userId: string;
  slug: string;
  /** The player it belongs to when an admin opens someone else's; null = the signed-in user's own. */
  owner?: CharacterOwner | null;
  /** Asked after the download; false leaves the active character alone (`cancelled`). */
  shouldApply?: () => boolean;
}): Promise<OpenCloudResult> {
  if (loading) return { status: "busy" };
  loading = true;
  try {
    // A failed save was already reported; the load goes on either way.
    await flushCloudSaves();
    const before = useCharacterStore.getState().character;
    /** Why the download may no longer replace the open character, if it may not. */
    const staleReason = (): "cancelled" | "changed" | null => {
      if (getCloudUserId() !== userId) return "cancelled";
      if (shouldApply && !shouldApply()) return "cancelled";
      if (useCharacterStore.getState().character !== before) return "changed";
      return null;
    };
    setCloudLoadInProgress(true);
    try {
      const raw = await loadCharacter(slug, owner?.id);
      const stale = staleReason();
      if (stale) return { status: stale };
      if (!raw) return { status: "missing" };
      const result = await useCharacterStore
        .getState()
        .importJSON(JSON.stringify(raw), {
          source: "cloud",
          owner,
          mirror: readCloudMirror(owner?.id ?? userId, slug),
          canApply: () => staleReason() === null,
        });
      if (result.success) return { status: "opened" };
      if (result.refused) return { status: staleReason() ?? "changed" };
      return { status: "invalid", error: result.error };
    } catch {
      return { status: "unreachable" };
    } finally {
      setCloudLoadInProgress(false);
    }
  } finally {
    loading = false;
  }
}
