// @vitest-environment happy-dom
/** The GM turns the calendar on, plans a secret, then turns it off; a player sees only what is on and not hidden. */
import { mockApi, openApp } from "@/test/renderApp";
import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import {
  type CampaignAction,
  type CampaignState,
  type CampaignView,
  EMPTY_CAMPAIGN_STATE,
  NEW_WORLD,
  applyAction,
  stateForPlayers,
} from "@wrpg/campaign";
import { expect, it, vi } from "vitest";

const serve = (
  role: "gm" | "player",
  start = EMPTY_CAMPAIGN_STATE,
  characters: CampaignView["characters"] = [],
) => {
  const server = { state: start as CampaignState };
  let version = 1;
  const view = (): CampaignView => ({
    id: "stol",
    name: "Stół",
    role,
    gmName: "MG",
    version,
    notesVersion: 0,
    state: role === "gm" ? server.state : stateForPlayers(server.state),
    characters,
  });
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
          role,
          gmName: "MG",
          characterCount: 0,
          inCombat: false,
          mySlugs: [],
        },
      ]);
    if (path === "/api/campaigns/stol/notes")
      return Response.json({ version: 0, notes: [] });
    if (path === "/api/campaigns/stol/actions") {
      const action = JSON.parse(String(init?.body)) as CampaignAction;
      server.state = applyAction(server.state, action, () => "id");
      version += 1;
      return Response.json(view());
    }
    if (path === "/api/campaigns/stol") return Response.json(view());
    return undefined;
  });
  return server;
};

it("is turned on, used and turned off by the GM without losing anything", async () => {
  const server = serve("gm");
  const user = await openApp("/campaigns/stol/settings");
  const toggle = await screen.findByRole<HTMLInputElement>("switch", {
    name: "Kalendarz",
  });
  expect(toggle.checked).toBe(false);
  await screen.findAllByRole("link", { name: "Ustawienia" });
  expect(screen.queryByRole("link", { name: "Kalendarz" })).toBeNull();
  await user.click(toggle);
  await screen.findAllByRole("link", { name: "Kalendarz" });
  await user.click(screen.getByRole("link", { name: "Zmień w kalendarzu" }));

  await user.click(await screen.findByRole("button", { name: /^17 stycznia/ }));
  await user.click(screen.getByRole("button", { name: "Dodaj wydarzenie" }));
  await user.type(await screen.findByLabelText("Co się wydarzy"), "Atak");
  await user.click(screen.getByRole("button", { name: /^Ikona i kolor/ }));
  await user.click(await screen.findByRole("radio", { name: "Walka" }));
  await user.click(screen.getByRole("radio", { name: "Czerwony" }));
  // The GM's event is hidden until they show it.
  await user.click(screen.getByRole("button", { name: "Dodaj" }));
  await waitFor(() => expect(server.state.world?.events).toHaveLength(1));
  expect(server.state.world?.events[0]).toMatchObject({
    title: "Atak",
    icon: "swords",
    color: "red",
    secret: true,
  });
  expect(stateForPlayers(server.state).world?.events).toEqual([]);
  // From its day it opens to be read, and is then shown to the players.
  await user.click(
    within(screen.getByLabelText("Styczeń 33")).getByRole("button", {
      name: "Atak Niewidoczne dla graczy",
    }),
  );
  await user.click(await screen.findByRole("button", { name: "Edytuj" }));
  await user.click(
    await screen.findByRole("switch", { name: "Widoczne dla graczy" }),
  );
  await user.click(screen.getByRole("button", { name: "Zapisz" }));
  await waitFor(() =>
    expect(stateForPlayers(server.state).world?.events).toHaveLength(1),
  );

  // A day under the mouse is planned or made today without being picked.
  // `fireEvent`: the simulated mouse would leave the day on its way to the button.
  await user.hover(screen.getByRole("button", { name: /^20 stycznia/ }));
  fireEvent.click(
    screen.getByRole("button", { name: "Dodaj wydarzenie: 20 stycznia" }),
  );
  await user.type(await screen.findByLabelText("Co się wydarzy"), "Narada");
  await user.click(screen.getByRole("button", { name: "Dodaj" }));
  await waitFor(() =>
    expect(server.state.world?.events.map(({ day }) => day)).toEqual([
      NEW_WORLD.day + 16,
      NEW_WORLD.day + 19,
    ]),
  );
  await user.hover(screen.getByRole("button", { name: /^20 stycznia/ }));
  fireEvent.click(
    screen.getByRole("button", { name: "Ustaw jako dziś: 20 stycznia" }),
  );
  await waitFor(() => expect(server.state.world?.day).toBe(NEW_WORLD.day + 19));
  // The 17th is still the picked one; once it is today, there is nothing to set.
  await user.click(screen.getByRole("button", { name: "Ustaw jako dziś" }));
  await waitFor(() => expect(server.state.world?.day).toBe(NEW_WORLD.day + 16));
  expect(screen.queryByRole("button", { name: "Ustaw jako dziś" })).toBeNull();

  await user.click(screen.getAllByRole("link", { name: "Ustawienia" })[0]);
  await user.click(await screen.findByRole("switch", { name: "Kalendarz" }));
  await waitFor(() =>
    expect(screen.queryByRole("link", { name: "Kalendarz" })).toBeNull(),
  );
  expect(server.state.world?.events).toHaveLength(2);
});

it("tells a player that the campaign has no calendar while it is off", async () => {
  serve("player");
  await openApp("/campaigns/stol/calendar");
  await screen.findByText("Ta kampania nie ma kalendarza");
});

it("the GM moves the clock without renewing anything, also back", async () => {
  const server = serve("gm", {
    ...EMPTY_CAMPAIGN_STATE,
    world: { ...NEW_WORLD, features: { time: true }, minute: 9 * 60 },
  });
  const user = await openApp("/campaigns/stol");
  await user.click(await screen.findByRole("button", { name: "Czas: 09:00" }));
  const panel = within(await screen.findByRole("dialog", { name: "Czas" }));
  await user.click(panel.getByRole("radio", { name: "Do pory dnia" }));
  // Nine o'clock: dawn and nine itself are tomorrow's, the rest is still today's.
  const dayOf = (name: string) =>
    panel.getByRole("button", { name }).getAttribute("aria-description");
  expect(["Świt", "Rano", "Popołudnie", "Noc"].map(dayOf)).toEqual([
    "jutro",
    "jutro",
    "dziś",
    "dziś",
  ]);
  await user.click(panel.getByRole("button", { name: "Świt" }));
  // Time only goes forward, so dawn is tomorrow's.
  panel.getByRole("button", { name: /^Mija 21 godz\. · nowy dzień$/ });
  panel.getByText("21 godz.");
  await user.click(
    panel.getByRole("switch", { name: "Bez regeneracji zasobów" }),
  );
  // A new session can be marked with it, though nothing renews.
  await user.click(panel.getByRole("switch", { name: "Nowa sesja" }));
  await user.click(panel.getByRole("switch", { name: /^Cofnij zegar/ }));
  expect(dayOf("Świt")).toBe("dziś");
  panel.getByText("−3 godz.");
  await user.click(panel.getByRole("button", { name: "Ustaw 06:00" }));
  await screen.findByRole("button", { name: "Czas: 06:00" });
  expect(server.state.world).toMatchObject({
    day: NEW_WORLD.day,
    minute: 6 * 60,
  });
  expect(server.state.clock ?? 0).toBe(0);

  // The panel opens the way it was last used.
  await user.click(screen.getByRole("button", { name: "Czas: 06:00" }));
  const again = within(await screen.findByRole("dialog", { name: "Czas" }));
  expect(
    again.getByRole<HTMLInputElement>("radio", { name: "Do pory dnia" })
      .checked,
  ).toBe(true);
});

it("the weather is saved as the GM chooses it, the written name also on closing", async () => {
  const server = serve("gm", {
    ...EMPTY_CAMPAIGN_STATE,
    world: { ...NEW_WORLD, features: { weather: true } },
  });
  const user = await openApp("/campaigns/stol");
  await user.click(await screen.findByRole("button", { name: "Ustaw pogodę" }));
  const panel = within(await screen.findByRole("dialog", { name: "Pogoda" }));
  await user.click(panel.getByRole("radio", { name: "Deszcz" }));
  await waitFor(() =>
    expect(server.state.world?.weather).toEqual({ kind: "rain" }),
  );
  await user.click(panel.getByRole("radio", { name: "Własna" }));
  await user.click(panel.getByRole("radio", { name: "Ogień" }));
  await user.type(panel.getByLabelText("Nazwa"), "Deszcz popiołu{Enter}");
  await waitFor(() =>
    expect(screen.queryByRole("dialog", { name: "Pogoda" })).toBeNull(),
  );
  await screen.findByRole("button", { name: "Deszcz popiołu" });
  await waitFor(() =>
    expect(server.state.world?.weather).toEqual({
      kind: "custom",
      name: "Deszcz popiołu",
      icon: "flame",
      color: "purple",
    }),
  );
});

it("the GM draws the weather by their own chances and saves it only with OK", async () => {
  const server = serve("gm", {
    ...EMPTY_CAMPAIGN_STATE,
    world: { ...NEW_WORLD, features: { weather: true } },
  });
  const user = await openApp("/campaigns/stol");
  // Less motion: the result comes at once.
  const { matchMedia } = window;
  vi.spyOn(window, "matchMedia").mockImplementation((query) =>
    query.includes("reduced-motion")
      ? ({ ...matchMedia(query), matches: true } as MediaQueryList)
      : matchMedia.call(window, query),
  );
  const open = async () => {
    await user.click(
      await screen.findByRole("button", { name: "Ustaw pogodę" }),
    );
    await user.click(await screen.findByRole("button", { name: "Wylosuj" }));
    return within(
      await screen.findByRole("dialog", { name: "Losowanie pogody" }),
    );
  };
  let dialog = await open();
  await user.click(dialog.getByRole("button", { name: /^Kraina/ }));
  await user.type(
    await screen.findByRole("combobox", { name: "Szukaj krainy" }),
    "duskw",
  );
  await waitFor(() =>
    expect(screen.getAllByRole("option")[0]?.textContent).toBe("Duskwood"),
  );
  await user.keyboard("{Enter}");
  dialog.getByRole("button", { name: "Kraina: Duskwood" });
  // A picture turns its weather off, and on again with the same chance.
  const fog = dialog.getByRole("button", { name: "Mgła" });
  const fogBar = dialog.getByRole("slider", { name: "Szansa: Mgła" });
  expect(fogBar.getAttribute("aria-valuetext")).toBe("34%");
  await user.click(fog);
  expect(fogBar.getAttribute("aria-valuetext")).toBe("0%");
  await user.click(fog);
  expect(fogBar.getAttribute("aria-valuetext")).toBe("34%");
  for (const bar of dialog.getAllByRole("slider"))
    fireEvent.change(bar, {
      target: {
        value: bar.getAttribute("aria-label") === "Szansa: Śnieg" ? 4 : 0,
      },
    });
  await user.click(dialog.getByRole("button", { name: "Losuj" }));
  await dialog.findByRole("button", { name: "Losuj ponownie" });
  // The players are shown the same draw, and its end with the GM's "Anuluj".
  await waitFor(() =>
    expect(stateForPlayers(server.state).world?.spin).toMatchObject({
      kind: "snow",
      shares: { snow: 100 },
    }),
  );
  await user.click(dialog.getByRole("button", { name: "Anuluj" }));
  await waitFor(() => expect(server.state.world?.spin).toBeUndefined());
  expect(server.state.world?.weather).toBeUndefined();

  // The land and its chances are remembered.
  dialog = await open();
  dialog.getByRole("button", { name: "Kraina: Duskwood" });
  await user.click(dialog.getByRole("button", { name: "Losuj" }));
  await waitFor(() => expect(server.state.world?.spin).toBeDefined());
  // Drawn again quietly: the players stop seeing the first draw and see no other.
  await user.click(dialog.getByRole("button", { name: "Po cichu" }));
  await waitFor(() => expect(server.state.world?.spin).toBeUndefined());
  await user.click(dialog.getByRole("button", { name: "OK" }));
  await waitFor(() =>
    expect(server.state.world?.weather).toEqual({ kind: "snow" }),
  );
  expect(server.state.world?.spin).toBeUndefined();
  expect(screen.queryByRole("dialog")).toBeNull();

  await user.click(screen.getByRole("button", { name: "Śnieg" }));
  await user.click(await screen.findByRole("button", { name: "Wylosuj" }));
  await user.click(await screen.findByRole("button", { name: "Przywróć" }));
  expect(
    screen
      .getByRole("slider", { name: "Szansa: Mgła" })
      .getAttribute("aria-valuetext"),
  ).toBe("34%");
});

it("leads through distant events without moving the calendar by itself", async () => {
  const event = (id: string, day: number, title: string, text?: string) => ({
    id,
    day,
    title,
    icon: "star" as const,
    color: "blue" as const,
    ...(text ? { text } : {}),
  });
  serve("player", {
    ...EMPTY_CAMPAIGN_STATE,
    world: {
      ...NEW_WORLD,
      features: { calendar: true },
      events: [
        event("a", NEW_WORLD.day - 400, "Dawna bitwa"),
        event("b", NEW_WORLD.day + 800, "Powrót statku", "Z Kalimdoru."),
      ],
    },
  });
  const user = await openApp("/campaigns/stol/calendar");
  await user.click(await screen.findByRole("button", { name: /^Powrót/ }));
  const opened = within(await screen.findByRole("dialog"));
  opened.getByText("Z Kalimdoru.");
  expect(opened.queryByRole("button", { name: "Edytuj" })).toBeNull();
  await user.keyboard("{Escape}");
  screen.getByLabelText("Styczeń 33");

  await user.click(await screen.findByRole("button", { name: "Dawna bitwa" }));
  await user.click(
    await screen.findByRole("button", { name: "Pokaż w kalendarzu" }),
  );
  await screen.findByLabelText("Listopad 31");

  await user.click(screen.getByRole("button", { name: "Rok: 31" }));
  await user.click(
    await screen.findByRole("button", { name: "35, 1 wydarzenie" }),
  );
  await user.click(screen.getByRole("button", { name: "Miesiąc: Listopad" }));
  await user.click(
    await screen.findByRole("button", { name: "Marzec, 1 wydarzenie" }),
  );
  await screen.findByLabelText("Marzec 35");

  // The list goes to the typed year, Enter shows it.
  await user.click(screen.getByRole("button", { name: "Rok: 35" }));
  const years = within(await screen.findByRole("dialog", { name: "Rok" }));
  await user.click(years.getByRole("textbox", { name: "Rok" }));
  await user.keyboard("-10000");
  await years.findByRole("button", { name: /^10\s000 przed Portalem$/ });
  await user.keyboard("{Enter}");
  await screen.findByRole("button", { name: /^Rok: 10\s000 przed Portalem$/ });
  expect(screen.queryByRole("dialog", { name: "Rok" })).toBeNull();
});

it("the GM writes the hour it will be, whatever way was chosen before", async () => {
  const server = serve("gm", {
    ...EMPTY_CAMPAIGN_STATE,
    world: { ...NEW_WORLD, features: { time: true }, minute: 9 * 60 },
  });
  const user = await openApp("/campaigns/stol");
  await user.click(await screen.findByRole("button", { name: "Czas: 09:00" }));
  const panel = within(await screen.findByRole("dialog", { name: "Czas" }));
  await user.click(
    panel.getByRole("switch", { name: "Bez regeneracji zasobów" }),
  );
  await user.click(panel.getByRole("radio", { name: "Ile czasu" }));
  const hour = panel.getByRole<HTMLInputElement>("textbox", {
    name: "Do godziny",
  });
  expect(hour.value).toBe("10:00");
  await user.click(hour);
  await user.keyboard("1930");
  expect(hour.value).toBe("19:30");
  expect(
    panel.getByRole<HTMLInputElement>("radio", { name: "Do pory dnia" })
      .checked,
  ).toBe(true);
  panel.getByRole("button", { name: "Ustaw 19:30" });
  // The first Enter ends the writing, the second sends the form.
  await user.keyboard("{Enter}");
  expect(server.state.world?.minute).toBe(9 * 60);
  await user.keyboard("{Enter}");
  await waitFor(() => expect(server.state.world?.minute).toBe(19 * 60 + 30));
});

it("a player plans from the table and finds it in the calendar beside it", async () => {
  const server = serve(
    "player",
    {
      ...EMPTY_CAMPAIGN_STATE,
      world: { ...NEW_WORLD, features: { calendar: true } },
    },
    [
      {
        participantId: "sali",
        name: "Sali",
        isMine: true,
      } as CampaignView["characters"][number],
    ],
  );
  const user = await openApp("/campaigns/stol");
  const line = within(await screen.findByRole("region", { name: "Oś czasu" }));
  await user.click(line.getByRole("button", { name: "Dodaj wydarzenie" }));
  await user.type(await screen.findByLabelText("Co się wydarzy"), "Narada");
  // No day was picked on the way here.
  screen.getByRole("group", { name: "Data" });
  await user.click(screen.getByRole("button", { name: "Dodaj" }));
  await line.findByRole("button", { name: /^Narada/ });
  expect(server.state.world?.events).toMatchObject([
    { title: "Narada", day: NEW_WORLD.day, byId: "sali" },
  ]);

  await user.click(screen.getByRole("link", { name: "Kalendarz" }));
  const day = within(
    await screen.findByRole("region", { name: "Wybrany dzień" }),
  );
  await user.click(day.getByRole("button", { name: /^Narada/ }));
  await screen.findByRole("button", { name: "Edytuj" });
});
