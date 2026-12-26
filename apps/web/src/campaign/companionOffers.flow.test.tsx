// @vitest-environment happy-dom
/** Both sides of handing a companion over: the taker gets it in their save, the giver's save loses it. */
import dalinar from "@/domain/save/__fixtures__/v2-saves/dalinar.json";
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import { characterFromSave, isSave, toSave } from "@/domain/save/saveV2";
import { mockApi, openApp } from "@/test/renderApp";
import type { Companion } from "@/types/companions";
import { screen, waitFor, within } from "@testing-library/react";
import {
  type CampaignAction,
  type CampaignState,
  type CampaignView,
  EMPTY_CAMPAIGN_STATE,
  applyAction,
  syncCharacters,
} from "@wrpg/campaign";
import { expect, it, vi } from "vitest";

const ME = "character:1:dalinar";
const SALI = "character:2:sali";
const GALLANT: Companion = {
  id: "horse",
  kind: "mount",
  creatureId: "creature:wierzchowiec_bojowy_duzy",
  name: "Gallant",
  health: 9,
  active: true,
  note: "",
};
const TABLE = syncCharacters(EMPTY_CAMPAIGN_STATE, [ME, SALI]);

/** The API of a campaign with my Dalinar and somebody else's Sali. */
const serve = async (
  start: CampaignState,
  companions: { mine: Companion[]; theirs: Companion[] },
) => {
  const character = await parseStoredCharacterAsync(dalinar);
  if (!character) throw new Error("bad fixture");
  const saveWith = (name: string, owned: Companion[]) => ({
    character: toSave({ ...character, name, companions: owned }),
    meta: {},
  });
  const server = {
    state: start,
    mine: saveWith("Dalinar", companions.mine) as { character: unknown },
  };
  let version = 1;
  const answers = { lost: false };
  const view = (): CampaignView => ({
    id: "stol",
    name: "Stół",
    role: "player",
    gmName: "MG",
    version,
    notesVersion: 0,
    state: server.state,
    characters: [
      {
        participantId: ME,
        ownerName: "Ja",
        isMine: true,
        name: "Dalinar",
        savedAt: "1",
      },
      {
        participantId: SALI,
        ownerName: "Ala",
        isMine: false,
        name: "Sali",
        savedAt: "1",
      },
    ],
  });
  vi.stubGlobal(
    "EventSource",
    class extends EventTarget {
      static CLOSED = 2;
      close() {}
    },
  );
  // The body then arrives as plain JSON.
  vi.stubGlobal("CompressionStream", undefined);
  mockApi((path, init) => {
    if (path === "/api/auth/me")
      return Response.json({
        user: { id: "1", email: "ja@example.test", name: "Ja", picture: null },
      });
    if (path === "/api/characters")
      return Response.json([
        { slug: "dalinar", name: "Dalinar", savedAt: "2026-01-01T00:00:00Z" },
      ]);
    if (path === "/api/characters/dalinar") {
      if (!init?.method || init.method === "GET")
        return Response.json(server.mine);
      server.mine = JSON.parse(String(init.body));
      return undefined;
    }
    if (path === "/api/campaigns")
      return Response.json([
        {
          id: "stol",
          name: "Stół",
          role: "player",
          gmName: "MG",
          characterCount: 2,
          inCombat: false,
          mySlugs: ["dalinar"],
        },
      ]);
    if (path === "/api/campaigns/stol/actions") {
      const action = JSON.parse(String(init?.body)) as CampaignAction;
      server.state = applyAction(server.state, action, () => "id");
      version += 1;
      if (answers.lost) return new Response(null, { status: 502 });
      return Response.json(view());
    }
    if (path.startsWith("/api/campaigns/stol/characters/"))
      return Response.json(
        decodeURIComponent(path).endsWith(SALI)
          ? saveWith("Sali", companions.theirs)
          : server.mine,
      );
    if (path === "/api/campaigns/stol") return Response.json(view());
    return undefined;
  });
  const savedCompanions = () => {
    const { character: save } = server.mine;
    return isSave(save) ? characterFromSave(save).companions : null;
  };
  return { server, answers, savedCompanions };
};

const openCompanions = async () => {
  const user = await openApp("/");
  await user.click(await screen.findByRole("link", { name: "Otwórz kartę" }));
  const nav = screen.getByRole("navigation", { name: "Nawigacja" });
  await user.click(await within(nav).findByRole("link", { name: /^Towarz/ }));
  return user;
};

it("takes an offered companion", async () => {
  const offers = [{ fromId: SALI, toId: ME, companionId: "horse" }];
  const { server, savedCompanions } = await serve(
    { ...TABLE, offers },
    { mine: [], theirs: [GALLANT] },
  );
  const user = await openCompanions();
  const offer = await screen.findByRole("region", {
    name: "Sali przekazuje ci: Gallant",
  });
  await user.click(within(offer).getByRole("button", { name: "Przyjmij" }));
  await screen.findByRole("article", { name: "Gallant" });
  await waitFor(() =>
    expect(server.state.offers).toEqual([
      { ...offers[0], taken: true, received: true },
    ]),
  );
  // Confirmed only with the companion already in the save.
  expect(savedCompanions()).toMatchObject([{ id: "horse", health: 9 }]);
});

it("gets a taken companion after a lost answer and a reload", async () => {
  const offers = [{ fromId: SALI, toId: ME, companionId: "horse" }];
  const { server, answers, savedCompanions } = await serve(
    { ...TABLE, offers },
    { mine: [], theirs: [GALLANT] },
  );
  const user = await openCompanions();
  answers.lost = true;
  await user.click(await screen.findByRole("button", { name: "Przyjmij" }));
  await waitFor(() =>
    expect(server.state.offers).toEqual([{ ...offers[0], taken: true }]),
  );
  await screen.findByText("Nie udało się");
  expect(savedCompanions()).toEqual([]);

  answers.lost = false;
  await openCompanions();
  await screen.findByRole("article", { name: "Gallant" });
  await waitFor(() => expect(server.state.offers?.[0]?.received).toBe(true));
  expect(savedCompanions()).toMatchObject([{ id: "horse", health: 9 }]);
});

it("offers a companion, which stays until the other side has it", async () => {
  const { server, savedCompanions } = await serve(TABLE, {
    mine: [GALLANT],
    theirs: [],
  });
  let user = await openCompanions();
  await user.click(
    await screen.findByRole("button", { name: "Więcej: Gallant" }),
  );
  await user.click(
    await screen.findByRole("menuitem", { name: "Przekaż graczowi" }),
  );
  await user.click(await screen.findByRole("menuitem", { name: "Sali" }));
  await screen.findByRole("button", { name: "Cofnij" });
  expect(savedCompanions()).toHaveLength(1);

  const answer = (type: "takeCompanion" | "receiveCompanion") => {
    server.state = applyAction(
      server.state,
      { type, participantId: SALI, fromId: ME, companionId: "horse" },
      () => "id",
    );
  };
  answer("takeCompanion");
  user = await openCompanions();
  await screen.findByRole("article", { name: "Gallant" });
  await screen.findByRole("button", { name: "Cofnij" });
  expect(savedCompanions()).toHaveLength(1);
  expect(server.state.offers).toHaveLength(1);

  answer("receiveCompanion");
  user = await openCompanions();
  await screen.findByText("Nikt ci nie towarzyszy");
  await waitFor(() => expect(savedCompanions()).toEqual([]));
  await waitFor(() => expect(server.state.offers).toBeUndefined());
});
