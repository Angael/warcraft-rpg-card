/**
 * Why: JSON file helpers for characters (download the active character or the admin export, read a picked file and peek at
 * its name for the cloud-overwrite warning). Shared by the top-bar character menu and the character list.
 * Keep out: store mutations; callers decide what to do with the parsed payload.
 */

export const downloadJson = (json: string, fileName: string) => {
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
};

export const downloadCharacterJson = (json: string, name: string) =>
  downloadJson(json, `${name || "character"}-character.json`);

export const readTextFile = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(String(e.target?.result ?? ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });

/** Name stored in an exported character payload (bare character or `{ character }` wrapper). */
export const peekCharacterName = (payload: string): string | null => {
  try {
    const parsed = JSON.parse(payload) as Record<string, unknown>;
    const record =
      parsed.character && typeof parsed.character === "object"
        ? (parsed.character as Record<string, unknown>)
        : parsed;
    const name = record.name;
    if (typeof name !== "string") return null;
    const trimmed = name.trim();
    return trimmed.length > 0 ? trimmed : null;
  } catch {
    return null;
  }
};
