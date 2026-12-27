/**
 * Why: the one way to make a cloud save the active character: flush edits, download, import with the
 * right owner and mirror, resume live GM edits. A skipped step could lose edits or save to the wrong account.
 * Use in: every place that opens a cloud character (roster, top bar switcher, admin page, restore after refresh).
 * Keep out: messages, navigation, analytics and busy state (callers), HTTP details (cloudCharacterRepository).
 */
import type { CharacterOwner } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import { loadCharacter } from "@/store/cloudCharacterRepository";
import {
  cloudMirrorFor,
  flushCloudSaves,
  isCloudLoadInProgress,
  isCloudUser,
  setCloudLoadInProgress,
} from "@/store/persistence/characterSync";

import { readGmRevision } from "@wrpg/campaign";

export type OpenCloudResult =
  | { status: "opened" | "missing" | "cancelled" | "unreachable" }
  | { status: "invalid"; error?: string };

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
  if (isCloudLoadInProgress() || !isCloudUser(userId))
    return { status: "cancelled" };
  const previous = useCharacterStore.getState().character;
  const stillCurrent = () =>
    isCloudUser(userId) &&
    previous === useCharacterStore.getState().character &&
    (shouldApply?.() ?? true);
  setCloudLoadInProgress(true);
  try {
    if (!(await flushCloudSaves()))
      return {
        status: "invalid",
        error: "Nie udało się zapisać otwartej postaci. Spróbuj ponownie.",
      };
    if (!stillCurrent()) return { status: "cancelled" };
    const raw = await loadCharacter(slug, owner?.id);
    if (!stillCurrent()) return { status: "cancelled" };
    if (!raw) return { status: "missing" };
    const gmRev = readGmRevision(raw);
    const result = await useCharacterStore
      .getState()
      .importJSON(JSON.stringify(raw), {
        source: "cloud",
        shouldApply: stillCurrent,
        owner,
        slug,
        ...(gmRev > 0 ? { gmRev } : {}),
        mirror: cloudMirrorFor(owner?.id ?? userId, slug),
      });
    return result.success
      ? { status: "opened" }
      : { status: "invalid", error: result.error };
  } catch {
    return { status: "unreachable" };
  } finally {
    setCloudLoadInProgress(false);
  }
}
