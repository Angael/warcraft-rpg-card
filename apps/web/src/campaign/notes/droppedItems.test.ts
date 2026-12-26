// @vitest-environment happy-dom
import { expect, it } from "vitest";
import { countItems, readDropped } from "./droppedItems";

const fileEntry = (name: string) => ({
  name,
  isDirectory: false,
  file: (resolve: (file: File) => void) => resolve(new File(["x"], name)),
});
/** Gives its entries in parts of two, as a browser does with a big folder. */
const folderEntry = (name: string, entries: { name: string }[]) => ({
  name,
  isDirectory: true,
  createReader: () => {
    const left = [...entries];
    return {
      readEntries: (resolve: (part: unknown[]) => void) =>
        resolve(left.splice(0, 2)),
    };
  },
});
const dropOf = (...entries: { name: string; isDirectory: boolean }[]) =>
  ({
    items: entries.map((entry) => ({
      kind: "file",
      webkitGetAsEntry: () => entry,
      getAsFile: () => new File(["x"], entry.name),
    })),
  }) as unknown as DataTransfer;

it("reads a folder at every level, in order, without hidden files", async () => {
  const items = await readDropped(
    dropOf(
      folderEntry("chapters", [
        fileEntry("10.md"),
        fileEntry(".DS_Store"),
        fileEntry("2.md"),
        folderEntry("maps", [fileEntry("port.png")]),
        folderEntry(".git", [fileEntry("HEAD")]),
      ]),
      fileEntry("loose.md"),
    ),
  );
  expect(items).toMatchObject([
    {
      name: "chapters",
      items: [
        { name: "maps", items: [{ name: "port.png" }] },
        { name: "2.md" },
        { name: "10.md" },
      ],
    },
    { name: "loose.md" },
  ]);
  expect(countItems(items)).toBe(6);
});
