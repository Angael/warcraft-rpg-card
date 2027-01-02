// @vitest-environment happy-dom
/** The fight of the open character stays out of the way while its player runs another table. */
import dalinar from "@/domain/save/__fixtures__/v2-saves/dalinar.json";
import { mockApi, openApp } from "@/test/renderApp";
import { screen, waitFor } from "@testing-library/react";
import {
  type CampaignView,
  EMPTY_CAMPAIGN_STATE,
  syncCharacters,
} from "@wrpg/campaign";
import { expect, it, vi } from "vitest";

const ME = "character:1:dalinar";

const table = (id: string, role: "gm" | "player"): CampaignView => {
  const plays = role === "player";
  const state = syncCharacters(EMPTY_CAMPAIGN_STATE, plays ? [ME] : []);
  return {
    id,
    name: id,
    role,
    gmName: "MG",
    version: 1,
    notesVersion: 0,
    state: plays
      ? {
          ...state,
          participants: state.participants.map((p) => ({
            ...p,
            inCombat: true,
          })),
          combat: { round: 2, activeId: ME },
        }
      : state,
    characters: plays
      ? [
          {
            participantId: ME,
            ownerName: "Ja",
            isMine: true,
            name: "Dalinar",
            savedAt: "1",
          },
        ]
      : [],
  };
};

it("shows the fight dock to a GM only on the home page and in the handbook", async () => {
  vi.stubGlobal(
    "EventSource",
    class extends EventTarget {
      static CLOSED = 2;
      close() {}
    },
  );
  const tables = [table("gram", "player"), table("prowadze", "gm")];
  mockApi((path, init) => {
    if (path === "/api/auth/me")
      return Response.json({
        user: { id: "1", email: "ja@example.test", name: "Ja", picture: null },
      });
    if (path === "/api/characters")
      return Response.json([
        { slug: "dalinar", name: "Dalinar", savedAt: "2026-01-01T00:00:00Z" },
      ]);
    if (path === "/api/characters/dalinar" && !init?.method)
      return Response.json({ ...dalinar, name: "Dalinar" });
    if (path === "/api/campaigns")
      return Response.json(
        tables.map(({ id, role }) => ({
          id,
          name: id,
          role,
          gmName: "MG",
          characterCount: 1,
          inCombat: role === "player",
          mySlugs: role === "player" ? ["dalinar"] : [],
        })),
      );
    const view = tables.find(({ id }) => path === `/api/campaigns/${id}`);
    return view && Response.json(view);
  });
  const findDock = () => screen.findByRole("complementary", { name: "Walka" });

  await openApp("/");
  await findDock();

  await openApp("/campaigns/prowadze");
  await screen.findByRole("link", { name: "Ustawienia" });
  await waitFor(() =>
    expect(screen.queryByRole("complementary", { name: "Walka" })).toBeNull(),
  );

  // Still that GM, but the handbook belongs to the player too.
  await openApp("/wiki");
  await findDock();
  await openApp("/info");
  await findDock();
});
