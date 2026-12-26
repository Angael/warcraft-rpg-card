/**
 * Why: a dropped or pasted folder arrives as a "file" that cannot be read. This reads what is in it, at every level, so
 * it can become a folder of materials. Hidden files and the ones a system leaves in every folder are skipped.
 * Use in: useFileIntake. Keep out: what is made of the items (notesStore).
 */
import { MAX_NOTES } from "@wrpg/campaign";

export interface DroppedFolder {
  name: string;
  items: DroppedItem[];
}
export type DroppedItem = File | DroppedFolder;

/** With the folders themselves and everything in them. */
export const countItems = (items: readonly DroppedItem[]): number =>
  items.reduce(
    (sum, item) =>
      sum + 1 + (item instanceof File ? 0 : countItems(item.items)),
    0,
  );

const isJunk = (name: string) => /^(\..*|thumbs\.db|desktop\.ini)$/i.test(name);

const fileOf = (entry: FileSystemFileEntry) =>
  new Promise<File>((resolve, reject) => entry.file(resolve, reject));

const entriesOf = async (folder: FileSystemDirectoryEntry) => {
  const reader = folder.createReader();
  const entries: FileSystemEntry[] = [];
  // Browsers give them in parts (Chrome: 100); an empty part is the end.
  for (;;) {
    const part = await new Promise<FileSystemEntry[]>((resolve, reject) =>
      reader.readEntries(resolve, reject),
    );
    if (!part.length) break;
    entries.push(...part);
  }
  return entries
    .filter(({ name }) => !isJunk(name))
    .sort(
      (a, b) =>
        Number(b.isDirectory) - Number(a.isDirectory) ||
        a.name.localeCompare(b.name, "pl", { numeric: true }),
    );
};

const readFolder = async (
  folder: FileSystemDirectoryEntry,
  count: { left: number },
): Promise<DroppedFolder> => {
  const items: DroppedItem[] = [];
  for (const entry of await entriesOf(folder)) {
    // More than any campaign holds: the rest of a huge folder is not worth reading, the caller refuses it anyway.
    if (count.left-- <= 0) break;
    items.push(
      entry.isDirectory
        ? await readFolder(entry as FileSystemDirectoryEntry, count)
        : await fileOf(entry as FileSystemFileEntry),
    );
  }
  return { name: folder.name, items };
};

/** Call it in the event itself: the browser empties `data` right after. Rejects when something cannot be read. */
export const readDropped = (data: DataTransfer): Promise<DroppedItem[]> => {
  const count = { left: MAX_NOTES };
  return Promise.all(
    [...data.items]
      .filter(({ kind }) => kind === "file")
      .map((item) => {
        const entry = item.webkitGetAsEntry();
        return entry?.isDirectory
          ? readFolder(entry as FileSystemDirectoryEntry, count)
          : item.getAsFile();
      }),
  ).then((items) => items.filter((item) => item !== null));
};
