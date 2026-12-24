/**
 * Why: every legacy save shape opens in the app, is upgraded to the current version and reloads without the migrator.
 * Use in: the `legacy*.flow.test.tsx` files of domain/save, one per fixture folder so they run in parallel.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { screen, waitFor, within } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { openApp, readSave, seedSave, setViewportWidth } from "./renderApp";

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

/** Registers the tests for every save in `directory` (absolute path). */
export function testLegacySaves(directory: string) {
  const files = readdirSync(directory).filter(
    (file) => file.endsWith(".json") && !file.endsWith(".report.json"),
  );
  if (files.length === 0) throw new Error(`No save fixtures in ${directory}`);

  it.each(files)(
    "%s upgrades to the current version and renders the sheet",
    (file) => checkSave(join(directory, file), false),
  );
  // The phone layout does not depend on the save's shape: one file per folder is enough.
  it(`${files[0]} upgrades to the current version and renders the sheet on a phone`, () =>
    checkSave(join(directory, files[0]), true));
}
