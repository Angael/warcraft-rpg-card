/**
 * Why: read an admin export file (`/api/admin/export`) into the rows the import dialog lists, and name the
 * outcome of each imported save. Pure: no HTTP, no React.
 * Use in: AdminPage (file pick) and AdminImportDialog.
 * Keep out: the upload itself (cloudCharacterRepository.importCharactersAsAdmin).
 */
import type { AdminImportResult } from "@/store/cloudCharacterRepository";

/** One save from the export file, as the dialog lists it. */
export interface ImportEntry {
  /** Unique within the file: original owner id + slug. */
  key: string;
  owner: { id: string; name: string | null };
  slug: string;
  name: string;
  savedAt: string | null;
  save: unknown;
}

export const IMPORT_STATUS_LABEL: Record<AdminImportResult["status"], string> =
  {
    imported: "Zaimportowano",
    skipped: "Pominięto: już istnieje",
    outdated: "Pominięto: zapisana ma nowszy format",
    invalid: "Pominięto: zły zapis",
    "no-owner": "Pominięto: nie ma takiego gracza",
  };

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** Entries of an export file, or null when the text is not one. */
export const parseCharactersExport = (text: string): ImportEntry[] | null => {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isRecord(parsed) || !Array.isArray(parsed.characters)) return null;
  const entries: ImportEntry[] = [];
  for (const item of parsed.characters) {
    if (!isRecord(item) || !isRecord(item.owner) || !isRecord(item.save))
      continue;
    if (typeof item.slug !== "string" || item.slug === "") continue;
    const ownerId = String(item.owner.id ?? "");
    if (!ownerId) continue;
    const character = isRecord(item.save.character) ? item.save.character : {};
    const name =
      typeof character.name === "string" && character.name.trim()
        ? character.name.trim()
        : item.slug;
    entries.push({
      key: `${ownerId}/${item.slug}`,
      owner: {
        id: ownerId,
        name: typeof item.owner.name === "string" ? item.owner.name : null,
      },
      slug: item.slug,
      name,
      savedAt: typeof item.savedAt === "string" ? item.savedAt : null,
      save: item.save,
    });
  }
  return entries;
};
