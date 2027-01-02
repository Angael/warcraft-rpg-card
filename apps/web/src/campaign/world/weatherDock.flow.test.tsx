// @vitest-environment happy-dom
/** A player on any page watches the GM's draw of the weather: it comes, says what was taken, and leaves when given up. */
import dalinar from "@/domain/save/__fixtures__/v2-saves/dalinar.json";
import { mockApi, openApp } from "@/test/renderApp";
import { act, screen, waitFor } from "@testing-library/react";
import {
  type CampaignAction,
  type CampaignView,
  EMPTY_CAMPAIGN_STATE,
  NEW_WORLD,
  type WeatherSpin,
  applyAction,
  stateForPlayers,
  syncCharacters,
} from "@wrpg/campaign";
import { expect, it, vi } from "vitest";

const ME = "character:1:dalinar";
const spin = (id: string): WeatherSpin => ({
  id,
  kind: "fog",
  shares: { fog: 40, rain: 60 },
  seed: 7,
});

it("shows the player the GM's draw and leaves by itself", async () => {
  const sources = new Set<EventTarget>();
  vi.stubGlobal(
    "EventSource",
    class extends EventTarget {
      static CLOSED = 2;
      constructor() {
        super();
        sources.add(this);
      }
      close() {
        sources.delete(this);
      }
    },
  );
  // Less motion: the reel stops at once.
  const { matchMedia } = window;
  vi.spyOn(window, "matchMedia").mockImplementation((query) =>
    query.includes("reduced-motion")
      ? ({ ...matchMedia(query), matches: true } as MediaQueryList)
      : matchMedia.call(window, query),
  );
  let version = 1;
  let state = syncCharacters(
    {
      ...EMPTY_CAMPAIGN_STATE,
      // Drawn before this page was opened.
      world: {
        ...NEW_WORLD,
        features: { weather: true },
        spin: spin("spin-before"),
      },
    },
    [ME],
  );
  const view = (): CampaignView => ({
    id: "gram",
    name: "gram",
    role: "player",
    gmName: "MG",
    version,
    notesVersion: 0,
    state: stateForPlayers(state),
    characters: [
      {
        participantId: ME,
        ownerName: "Ja",
        isMine: true,
        name: "Dalinar",
        savedAt: "1",
      },
    ],
  });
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
      return Response.json([
        {
          id: "gram",
          name: "gram",
          role: "player",
          gmName: "MG",
          characterCount: 1,
          inCombat: false,
          mySlugs: ["dalinar"],
        },
      ]);
    return path === "/api/campaigns/gram" ? Response.json(view()) : undefined;
  });
  const gmDoes = (action: CampaignAction) =>
    act(async () => {
      state = applyAction(state, action, () => "id");
      version += 1;
      for (const source of sources) source.dispatchEvent(new Event("changed"));
    });
  const dock = () =>
    screen.queryByRole("complementary", { name: "Losowanie pogody" });

  await openApp("/wiki");
  await waitFor(() => expect(sources.size).toBe(1));
  await act(() => new Promise((resolve) => setTimeout(resolve, 200)));
  expect(dock()).toBeNull();

  await gmDoes({ type: "spinWeather", spin: spin("spin-first") });
  await waitFor(() => expect(dock()?.textContent).toContain("Wylosowano"));
  expect(dock()?.textContent).toContain("Mgła");
  await gmDoes({ type: "stopWeatherSpin" });
  await waitFor(() => expect(dock()).toBeNull());

  await gmDoes({ type: "spinWeather", spin: spin("spin-second") });
  await waitFor(() => expect(dock()).not.toBeNull());
  await gmDoes({ type: "setWeather", weather: { kind: "fog" } });
  await waitFor(() => expect(dock()?.textContent).toContain("Nowa pogoda"));
  await waitFor(() => expect(dock()).toBeNull(), { timeout: 6000 });
});
