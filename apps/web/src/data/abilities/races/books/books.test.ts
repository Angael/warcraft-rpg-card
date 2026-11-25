import { describe, expect, it } from "vitest";
import { RACE_ABILITY_BOOK_BY_ID } from "./index";

const bookModules = import.meta.glob("./*.ts", { eager: true });

describe("RACE_ABILITY_BOOK_BY_ID", () => {
  it("includes every race book file from the filesystem", () => {
    const excludedFiles = new Set(["./index.ts", "./books.test.ts"]);
    const filesOnDisk = Object.keys(bookModules).filter(
      (f) => !excludedFiles.has(f),
    );

    const registeredBooks = new Set(
      Object.values(RACE_ABILITY_BOOK_BY_ID).map((book) => book),
    );

    const unregistered: string[] = [];
    for (const filePath of filesOnDisk) {
      const mod = bookModules[filePath] as Record<string, unknown>;
      const books = Object.values(mod).filter(
        (v): v is { baseAbilities: unknown[] } =>
          typeof v === "object" &&
          v !== null &&
          "baseAbilities" in v &&
          Array.isArray((v as { baseAbilities: unknown }).baseAbilities),
      );
      for (const book of books) {
        if (!registeredBooks.has(book as never)) {
          unregistered.push(filePath);
        }
      }
    }

    expect(
      unregistered,
      `Race book files on disk not included in RACE_ABILITY_BOOK_BY_ID:\n${unregistered.join("\n")}`,
    ).toEqual([]);
  });
});
