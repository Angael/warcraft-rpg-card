import type { CampaignSummary } from "@wrpg/campaign";
import { describe, expect, it } from "vitest";
import {
  type JoinCandidate,
  canSit,
  defaultCandidate,
  joinCandidates,
} from "./joinCandidates";

const campaign = (id: string, mySlugs: string[]): CampaignSummary => ({
  id,
  name: id,
  role: "player",
  gmName: "Marek",
  characterCount: 1,
  inCombat: false,
  mySlugs,
});
const meta = (slug: string) => ({ slug, name: slug });
const unsaved = (
  slug: string,
  source: JoinCandidate["source"] = "open",
): JoinCandidate => ({ ...meta(slug), source });

describe("joinCandidates", () => {
  it("offers unsaved characters first, but never over a cloud one of the same name", () => {
    const list = joinCandidates(
      [meta("sali"), meta("zhaara")],
      [unsaved("nowa"), unsaved("sali", "browser"), null],
      [],
    );
    expect(list.map(({ slug, source }) => `${slug}:${source}`)).toEqual([
      "nowa:open",
      "sali:cloud",
      "zhaara:cloud",
    ]);
  });

  it("knows who plays elsewhere", () => {
    const [sali] = joinCandidates(
      [meta("sali")],
      [],
      [campaign("other", ["sali"])],
    );
    expect(canSit(sali, "here")).toBe(false);
    expect(canSit(sali, "other")).toBe(true);
  });
});

describe("defaultCandidate", () => {
  const list = joinCandidates(
    [meta("busy"), meta("free"), meta("open")],
    [],
    [campaign("other", ["busy"])],
  );
  it("prefers the open character, then the first free one", () => {
    expect(defaultCandidate(list, "here", "open")?.slug).toBe("open");
    expect(defaultCandidate(list, "here", "busy")?.slug).toBe("free");
    expect(defaultCandidate(list, "here", null)?.slug).toBe("free");
  });
  it("prefers the one already at this table", () => {
    expect(defaultCandidate(list, "other", "open")?.slug).toBe("busy");
  });
  it("has none when everybody plays elsewhere", () => {
    expect(
      defaultCandidate(
        joinCandidates([meta("busy")], [], [campaign("other", ["busy"])]),
        "here",
        "busy",
      ),
    ).toBeUndefined();
  });
});
