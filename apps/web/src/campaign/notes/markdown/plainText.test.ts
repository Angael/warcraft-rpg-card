import { describe, expect, it } from "vitest";
import { plainText } from "./plainText";

describe("plainText", () => {
  it("drops the marks and keeps the words", () => {
    expect(
      plainText(
        "## Port\n**łapówki** i ~~straż~~ *cicho*\n\n> [!warning] Pułapka\n> Kolce\n\n- [x] zrobione\n1. raz\n\n| a | b |\n|---|---|\n| 1 | 2 |\n[link](https://e.com)",
      ),
    ).toBe(
      "Port\nłapówki i straż cicho\n\nPułapka\nKolce\n\nzrobione\nraz\n\na · b\n1 · 2\nlink",
    );
  });
});
