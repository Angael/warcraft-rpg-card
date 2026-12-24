import type { CampaignState, Participant } from "@wrpg/campaign";
import { describe, expect, it } from "vitest";
import { turnQueue } from "./turnQueue";

const participant = (id: string, inCombat = true): Participant => ({
  id,
  kind: "enemy",
  name: id,
  initiative: null,
  inCombat,
  statuses: [],
  ended: [],
});
const state = (activeId: string | null): CampaignState => ({
  combat: activeId ? { round: 2, activeId } : null,
  participants: [
    participant("a"),
    participant("b"),
    participant("absent", false),
    participant("c"),
  ],
  bench: [],
});
const read = (activeId: string | null) =>
  turnQueue(state(activeId)).map(
    ({ participant: { id }, opensRound }) => (opensRound ? "| " : "") + id,
  );

describe("turnQueue", () => {
  it("starts with the one on turn and marks where the next round begins", () => {
    expect(read("b")).toEqual(["b", "c", "| a"]);
    expect(read("c")).toEqual(["c", "| a", "b"]);
  });
  it("has no round break while the first one plays", () => {
    expect(read("a")).toEqual(["a", "b", "c"]);
  });
  it("lists everybody between fights", () => {
    expect(read(null)).toEqual(["a", "b", "absent", "c"]);
  });
});
