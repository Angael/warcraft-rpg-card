// @vitest-environment happy-dom
/** The GM says that time has passed, puts a wrong clock right and begins a session. */
import { mockApi, openApp } from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import {
  type CampaignAction,
  type CampaignState,
  type CampaignView,
  EMPTY_CAMPAIGN_STATE,
  type Elapsed,
  NEW_WORLD,
  SESSION_MS,
  applyAction,
} from "@wrpg/campaign";
import { expect, it, vi } from "vitest";
import { MOCK_CHARACTER_PARTICIPANT } from "../mockCampaign";

const table = (start: Partial<CampaignState> = {}) => {
  const server = {
    state: { ...EMPTY_CAMPAIGN_STATE, ...start } as CampaignState,
    passed: [] as Elapsed[],
    fails: false,
  };
  let version = 1;
  const view = (): CampaignView => ({
    id: "stol",
    name: "Stół",
    role: "gm",
    gmName: "MG",
    version,
    notesVersion: 0,
    state: server.state,
    characters: [
      {
        participantId: "sali",
        name: "Sali",
      } as CampaignView["characters"][number],
    ],
  });
  const act = (action: CampaignAction) => {
    server.state = applyAction(server.state, action, () => "id");
    version += 1;
    return Response.json(view());
  };
  vi.stubGlobal(
    "EventSource",
    class extends EventTarget {
      static CLOSED = 2;
      close() {}
    },
  );
  vi.stubGlobal("CompressionStream", undefined);
  mockApi((path, init) => {
    if (path === "/api/auth/me")
      return Response.json({
        user: { id: "1", email: "ja@example.test", name: "Ja", picture: null },
      });
    if (path === "/api/characters") return Response.json([]);
    if (path === "/api/campaigns")
      return Response.json([
        {
          id: "stol",
          name: "Stół",
          role: "gm",
          gmName: "MG",
          characterCount: 1,
          inCombat: false,
          mySlugs: [],
        },
      ]);
    if (path === "/api/campaigns/stol/notes")
      return Response.json({ version: 0, notes: [] });
    if (path === "/api/campaigns/stol/time") {
      if (server.fails) return new Response(null, { status: 500 });
      const elapsed = JSON.parse(String(init?.body)) as Elapsed;
      server.passed.push(elapsed);
      return act({ type: "timePassed", ...elapsed, at: Date.now() });
    }
    if (path === "/api/campaigns/stol/actions")
      return act(JSON.parse(String(init?.body)) as CampaignAction);
    if (path === "/api/campaigns/stol") return Response.json(view());
    return undefined;
  });
  return server;
};
const at = (minute: number): Partial<CampaignState> => ({
  world: { ...NEW_WORLD, features: { time: true, calendar: true }, minute },
  sessionAt: Date.now(),
});
type User = Awaited<ReturnType<typeof openApp>>;
const openPanel = async (user: User, name: string) => {
  await user.click(await screen.findByRole("button", { name }));
  return within(await screen.findByRole("dialog", { name: "Czas" }));
};
const isClosed = () =>
  waitFor(() =>
    expect(screen.queryByRole("dialog", { name: "Czas" })).toBeNull(),
  );

it("one click passes an hour, and only a new day is said once more", async () => {
  const server = table(at(20 * 60 + 30));
  const user = await openApp("/campaigns/stol");
  let panel = await openPanel(user, "Czas: 20:30");
  // Twice is once: the second press finds the time passing.
  await user.dblClick(panel.getByRole("button", { name: /^1 godz\..*21:30$/ }));
  await isClosed();
  expect(server.passed).toEqual([{ minutes: 60, newDay: false }]);

  panel = await openPanel(user, "Czas: 21:30");
  await user.click(
    panel.getByRole("button", { name: /^Nocleg.*nowy dzień.*jutro 06:00$/ }),
  );
  expect(server.passed).toHaveLength(1);
  await user.click(
    panel.getByRole("button", { name: "Nowy dzień: 2 stycznia, 06:00" }),
  );
  await isClosed();
  await screen.findByRole("button", { name: "Czas: 06:00" });
  expect(server.passed[1]).toEqual({ minutes: 510, newDay: true });
});

it("anything can be written, also the hour; a mistake passes nothing", async () => {
  const server = table(at(9 * 60));
  const user = await openApp("/campaigns/stol");
  let panel = await openPanel(user, "Czas: 09:00");
  const picks = () =>
    panel.getAllByRole("listitem").map((item) => item.textContent);
  // It is morning already, so the next parts are the afternoon and the evening.
  expect(picks()).toEqual([
    "10 min 09:10",
    "1 godz. 10:00",
    "4 godz. 13:00",
    "Do popołudnia 14:00",
    "Do wieczora 19:00",
    "Nocleg nowy dzieńjutro 06:00",
  ]);
  const field = () => panel.getByRole("textbox", { name: "Ile czasu mija" });
  await waitFor(() => expect(document.activeElement).toBe(field()));
  await user.keyboard("trochę{Enter}");
  panel.getByText(/^Napisz, ile minęło/);
  expect(server.passed).toEqual([]);

  for (const [text, read] of [
    ["3", ["3 godz. 12:00", "3 min 09:03"]],
    ["1,5 h", ["1 godz. 30 min 10:30"]],
    ["1h 20", ["1 godz. 20 min 10:20"]],
    ["3 dni", ["3 dni nowy dzień4 stycznia 09:00"]],
    ["19:45", ["10 godz. 45 min 19:45"]],
  ] as const) {
    await user.clear(field());
    await user.type(field(), text);
    expect(picks()).toEqual(read);
  }
  await user.clear(field());
  await user.type(field(), "8 dni");
  panel.getByText(/Najwyżej 7 dni/);
  await user.clear(field());
  await user.type(field(), "25 min{Enter}");
  await isClosed();
  expect(server.passed).toEqual([{ minutes: 25, newDay: false }]);

  server.fails = true;
  panel = await openPanel(user, "Czas: 09:25");
  await user.click(panel.getByRole("button", { name: /^10 min/ }));
  await panel.findByText("Nie udało się. Spróbuj ponownie.");
});

it("a wrong clock is put right, also back, without renewing anything", async () => {
  const server = table(at(9 * 60));
  const user = await openApp("/campaigns/stol");
  const panel = await openPanel(user, "Czas: 09:00");
  await user.click(panel.getByRole("button", { name: "Popraw zegar" }));
  await user.click(panel.getByRole("textbox", { name: "Poprawna godzina" }));
  await user.keyboard("0730");
  await user.click(panel.getByRole("button", { name: "Ustaw 07:30" }));
  await screen.findByRole("button", { name: "Czas: 07:30" });
  expect(server.state.world?.day).toBe(NEW_WORLD.day);
  expect(server.state.clock).toBeUndefined();
  expect(server.passed).toEqual([]);
});

it("works without the calendar and the clock", async () => {
  const server = table({ sessionAt: Date.now() });
  const user = await openApp("/campaigns/stol");
  const panel = await openPanel(user, "Upływ czasu");
  expect(panel.queryByRole("button", { name: /^Popraw/ })).toBeNull();
  expect(panel.queryByRole("button", { name: /^Do / })).toBeNull();
  await user.click(panel.getByRole("button", { name: /^Nocleg/ }));
  await user.click(panel.getByRole("button", { name: "Nowy dzień" }));
  await isClosed();
  expect(server.passed).toEqual([{ minutes: 480, newDay: true }]);
});

it("a session is begun once an evening, and a fight hides the button", async () => {
  const server = table({
    sessionAt: Date.now() - SESSION_MS,
    participants: [MOCK_CHARACTER_PARTICIPANT],
  });
  const user = await openApp("/campaigns/stol");
  const button = () => screen.queryByRole("button", { name: "Zacznij sesję" });
  await screen.findByRole("button", { name: "Zacznij sesję" });
  await user.click(screen.getByRole("button", { name: "Ustal inicjatywę" }));
  await waitFor(() => expect(button()).toBeNull());
  await user.click(screen.getByRole("button", { name: "Jednak bez walki" }));
  await user.click(
    await screen.findByRole("button", { name: "Zacznij sesję" }),
  );
  await screen.findByText("Przeznaczenie odnowione");
  expect(server.passed).toEqual([
    { minutes: 0, newDay: false, newSession: true },
  ]);
  await waitFor(
    () => expect(screen.queryByText("Przeznaczenie odnowione")).toBeNull(),
    { timeout: 4000 },
  );
  expect(button()).toBeNull();

  // Another one on the same day starts in the settings.
  await user.click(screen.getAllByRole("link", { name: "Ustawienia" })[0]);
  await user.click(
    await screen.findByRole("button", { name: "Zacznij sesję" }),
  );
  await waitFor(() => expect(server.passed).toHaveLength(2));
});
