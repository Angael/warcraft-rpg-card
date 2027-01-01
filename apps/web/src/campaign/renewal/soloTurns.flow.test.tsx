// @vitest-environment happy-dom
/** The open sheet counts standalone turns only after an explicit start, independently of campaign sync. */
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { act, screen, waitFor } from "@testing-library/react";
import { expect, it } from "vitest";

it("advances locally, preserves the renewed resources and drops the counter on reload", async () => {
  seedSave(sali);
  const user = await openApp("/battle");
  const start = () =>
    screen.findByRole("button", { name: "Zacznij walkę bez kampanii" });
  await start();
  const { useCharacterStore } = await import("@/store/characterStore");

  act(() =>
    useCharacterStore.getState().updateResource("energy", { current: 0 }),
  );
  await user.click(await start());
  expect(useCharacterStore.getState().character.resources.energy?.current).toBe(
    1,
  );
  await user.click(
    await screen.findByRole("button", { name: "Następna tura" }),
  );
  expect(screen.getByText("Tura 2")).toBeTruthy();
  await waitFor(() => expect(readSave().character.resources.energy).toBe(2));
  await openApp("/battle");
  await start();
  expect(readSave().character.resources.energy).toBe(2);
});
