// @vitest-environment happy-dom
/**
 * Why: a legacy save opens in the app, is upgraded to the current version and reloads without the migrator.
 * One save per old shape and one per class; that every fixture migrates right, field by field, is in the golden and
 * migration tests of this folder.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  openApp,
  readSave,
  seedSave,
  setViewportWidth,
} from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";

const migrator = vi.hoisted(() => ({ calls: 0 }));

vi.mock("@/domain/save/migrateLegacySave", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("@/domain/save/migrateLegacySave")>();
  return {
    ...original,
    migrateLegacySave: (
      ...args: Parameters<typeof original.migrateLegacySave>
    ) => {
      migrator.calls += 1;
      return original.migrateLegacySave(...args);
    },
  };
});

beforeEach(() => {
  migrator.calls = 0;
});

// WS, health and class PU come from the v1 golden snapshot.
const goldenValues = {
  dalinar: {
    ws: 41,
    health: 32,
    basicPu: 3,
    ability: "Gniew",
    path: "Gladiator",
  },
  sali: {
    ws: 31,
    health: 27,
    basicPu: 3,
    ability: "Forma Kobry",
    path: "Druid Kła",
  },
  zhaara: {
    ws: 19,
    health: 33,
    basicPu: 5,
    ability: "Zniknięcie",
    path: "Truciciel",
  },
};

// The v4 copy fixtures are from earlier levels (Sali 9, Zhaara 8).
const copyHealth: Partial<Record<string, number>> = {
  "sali-copy": 26,
  "zhaara-copy": 30,
};

async function checkSave(path: string, isMobile: boolean) {
  const save = JSON.parse(readFileSync(path, "utf8"));
  const { name } = save.character ?? save;
  const fixture = path.replace(/^.*\/(?:export-)?/, "").replace(/\.json$/, "");
  const golden =
    goldenValues[fixture.split("-")[0] as keyof typeof goldenValues];
  const maxHealth = copyHealth[fixture] ?? golden.health;

  if (isMobile) setViewportWidth(400);
  seedSave(save);
  const user = await openApp("/stats");

  const menu = await screen.findByRole("button", { name: "Menu postaci" });
  await waitFor(() => expect(menu.textContent).toContain(name));
  await waitFor(() =>
    expect(readSave()).toMatchObject({
      meta: { schemaVersion: 12 },
      character: { schemaVersion: 12, name },
    }),
  );
  expect(migrator.calls).toBeGreaterThan(0);

  const main = within(await screen.findByRole("main"));
  await main.findByRole("button", { name: `Walka wręcz (WS): ${golden.ws}` });

  if (isMobile) {
    await user.click(
      screen.getByRole("button", { name: "Zasoby i notatki: otwórz panel" }),
    );
  }
  const resources = isMobile
    ? within(await screen.findByRole("dialog", { name: "Zasoby i notatki" }))
    : screen;
  expect(
    resources
      .getByRole("slider", { name: "Zdrowie" })
      .getAttribute("aria-valuemax"),
  ).toBe(String(maxHealth));
  if (isMobile) {
    await user.click(resources.getByRole("button", { name: "Zamknij" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  }

  const tabs = within(
    screen.getByRole("navigation", {
      name: isMobile ? "Zakładki karty" : "Nawigacja",
    }),
  );
  await user.click(tabs.getByRole("link", { name: "Zdolności" }));
  await main.findByRole("heading", { name: golden.ability });
  await user.click(tabs.getByRole("link", { name: "Klasa" }));
  const pathHeading = { name: new RegExp(` · ${golden.path}$`) };
  await main.findByRole("heading", pathHeading);
  expect(main.getByText("Darmowe PU").parentElement?.textContent).toMatch(
    new RegExp(`^Darmowe PU\\s*${golden.basicPu}$`),
  );

  migrator.calls = 0;
  await openApp(window.location.pathname);
  await screen.findByRole("heading", pathHeading);
  expect(migrator.calls, "migrator calls after reloading").toBe(0);
}

it.each([
  ["../character/__fixtures__/v1-saves/dalinar.json", "desktop"],
  ["../character/__fixtures__/v1-saves/zhaara.json", "phone"],
  ["__fixtures__/v1-exports/sali-copy.json", "desktop"],
  ["__fixtures__/v2-saves/export-zhaara.json", "desktop"],
])("%s upgrades to the current version and renders on a %s", (file, screen) =>
  checkSave(join(import.meta.dirname, file), screen === "phone"),
);
