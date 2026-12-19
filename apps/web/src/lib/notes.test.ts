/** Check that filtered note cards show the passage that matched. */
import { describe, expect, it } from "vitest";
import { notePreview } from "./notes";

describe("notePreview", () => {
  const content = `${"„Mapa”\n".repeat(60)}Za mostem leży Żelazny Klucz do skarbca.`;
  it("keeps the original spelling and context after quoted lines", () => {
    const preview = notePreview(content, "zelazny klucz", 78);
    expect(preview.before).toContain("leży ");
    expect(preview.match).toBe("Żelazny Klucz");
    expect(preview.after).toBe(" do skarbca.");
  });
  it("shows a body hit when another token only matches the title", () => {
    expect(notePreview(content, "port klucz", 78).match).toBe("Klucz");
  });
  it("keeps the usual opening for title-only and empty searches", () => {
    expect(notePreview(content, "port", 78)).toEqual(
      notePreview(content, "", 78),
    );
  });
});
