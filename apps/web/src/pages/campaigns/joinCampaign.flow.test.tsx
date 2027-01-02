// @vitest-environment happy-dom
/** A player opens an invite, brings a new character and comes back to the invite, whichever way the character was made. */
import sali from "@/domain/save/__fixtures__/v2-saves/sali.json";
import zhaara from "@/domain/save/__fixtures__/v2-saves/zhaara.json";
import { mockApi, openApp } from "@/test/renderApp";
import { screen, waitFor } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";

const INVITE = "/join/kod123";
const campaign = { id: "c1", name: "Cienie", gmName: "Ola" };

/** Slug → save of the player's cloud characters. */
let cloud: Record<string, unknown> = {};
/** Slugs of the player's characters already in the campaign. */
let seated: string[] = [];
let inviteStatus = 200;

beforeEach(() => {
  vi.stubGlobal(
    "EventSource",
    class extends EventTarget {
      close() {}
    },
  );
  cloud = {};
  seated = [];
  inviteStatus = 200;
  mockApi((path, init) => {
    const method = init?.method ?? "GET";
    if (path === "/api/auth/me")
      return Response.json({
        user: {
          id: "1",
          email: "p@example.test",
          name: "Gracz",
          picture: null,
        },
      });
    if (path === "/api/campaigns")
      return Response.json(
        seated.length
          ? [
              {
                ...campaign,
                role: "player",
                characterCount: 1,
                inCombat: false,
                mySlugs: seated,
              },
            ]
          : [],
      );
    if (path === "/api/campaigns/invites/kod123")
      return inviteStatus === 200
        ? Response.json({ ...campaign, characters: [] })
        : new Response(null, { status: inviteStatus });
    if (path === "/api/characters" && method === "GET")
      return Response.json(
        Object.keys(cloud).map((slug) => ({
          slug,
          name: slug,
          savedAt: "2026-01-01T00:00:00Z",
        })),
      );
    const slug = /^\/api\/characters\/([^/]+)$/.exec(path)?.[1];
    if (!slug) return undefined;
    if (method === "GET") return Response.json(cloud[slug] ?? null);
    cloud[slug] ??= { ...zhaara, name: slug };
    return new Response(null, { status: 204 });
  });
});

type User = Awaited<ReturnType<typeof openApp>>;

const importCharacter = async (user: User) =>
  user.upload(
    await screen.findByLabelText("Plik postaci"),
    new File([JSON.stringify({ ...zhaara, name: "zhaara" })], "zhaara.json", {
      type: "application/json",
    }),
  );
const button = (name: string | RegExp) => screen.findByRole("button", { name });

it("comes back to the invite after importing in the wizard", async () => {
  const user = await openApp(INVITE);
  await user.click(await button("Stwórz postać"));
  await screen.findByText(/Tworzysz postać do kampanii/);
  await importCharacter(user);
  await button("Dołącz jako zhaara");
  expect(window.location.pathname).toBe(INVITE);
});

it("comes back also when the player left the invite by the menu", async () => {
  const user = await openApp(INVITE);
  await button("Stwórz postać");
  await user.click(screen.getByLabelText("Menu"));
  await user.click(
    await screen.findByRole("menuitem", { name: "Stwórz postać" }),
  );
  await screen.findByText(/Tworzysz postać do kampanii/);
  await importCharacter(user);
  await button("Dołącz jako zhaara");
});

it("seats the new character over one already in the campaign, also after its first save", async () => {
  cloud = { sali: { ...sali, name: "sali" } };
  seated = ["sali"];
  const user = await openApp(INVITE);
  await button("Wróć do gry jako sali");
  await user.click(await button(/^Stwórz nową/));
  await importCharacter(user);
  await button("Dołącz jako zhaara");
  const { openCloudSlug } = await import("@/store/persistence/characterSync");
  await waitFor(() => expect(openCloudSlug()).toBe("zhaara"));
  await button("Dołącz jako zhaara");
});

it("forgets an invite that stopped working", async () => {
  let user = await openApp(INVITE);
  await button("Stwórz postać");
  inviteStatus = 404;
  user = await openApp(INVITE);
  await screen.findByText("To zaproszenie już nie działa");
  user = await openApp("/create");
  await importCharacter(user);
  await waitFor(() => expect(window.location.pathname).toBe("/info"));
});
