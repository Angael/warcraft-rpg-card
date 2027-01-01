// @vitest-environment happy-dom
/** One press on the sheet: paid, remembered through a reload, counted by turns, and taken back. */
import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { act, screen, waitFor } from "@testing-library/react";
import { expect, it } from "vitest";

const HIT = "Heroiczny cios";
const STANCE = "Stan bitewny";

const withRage = async (path: string) => {
  const user = await openApp(path);
  await screen.findAllByText(HIT);
  const { useCharacterStore } = await import("@/store/characterStore");
  act(() =>
    useCharacterStore.getState().updateResource("rage", { current: 7 }),
  );
  return {
    user,
    rage: () => useCharacterStore.getState().character.resources.rage?.current,
  };
};

it.each(["/battle", "/abilities"])(
  "%s: a hit is paid for and can be taken back",
  async (path) => {
    seedSave(dalinar);
    const { user, rage } = await withRage(path);
    await user.click(
      await screen.findByRole("button", { name: `Użyj: ${HIT}` }),
    );
    // By its own text a failure takes everything.
    await user.click(await screen.findByRole("button", { name: /^Nieudane/ }));
    expect(rage()).toBe(4);
    await user.click(
      await screen.findByRole("button", { name: `Cofnij: ${HIT}` }),
    );
    expect(rage()).toBe(7);
  },
);

it("only the last thing can be undone, and not in the next turn", async () => {
  seedSave(dalinar);
  const { user } = await withRage("/battle");
  await user.click(
    await screen.findByRole("button", { name: "Zacznij walkę bez kampanii" }),
  );
  await user.click(await screen.findByRole("button", { name: `Użyj: ${HIT}` }));
  await user.click(await screen.findByRole("button", { name: /^Udane/ }));
  const undo = () => screen.getByLabelText(`Cofnij: ${HIT}`);
  await waitFor(() => expect(undo().hasAttribute("inert")).toBe(false));
  await user.click(
    await screen.findByRole("button", { name: "Następna tura" }),
  );
  await waitFor(() => expect(undo().hasAttribute("inert")).toBe(true));
});

it("a stance is on after a reload, and ends with a click", async () => {
  seedSave(dalinar);
  let user = await openApp("/battle");
  await user.click(
    await screen.findByRole("button", { name: `Aktywuj: ${STANCE}` }),
  );
  await waitFor(() =>
    expect(readSave().character.activeStanceId).toBe(
      "ability:orez:stan_bitewny",
    ),
  );
  user = await openApp("/abilities");
  await user.click(
    await screen.findByRole("button", { name: `Aktywny: ${STANCE}` }),
  );
  await screen.findByRole("button", { name: `Aktywuj: ${STANCE}` });
});

it("what rests today waits for a new day passed on the sheet", async () => {
  seedSave(dalinar);
  await openApp("/abilities");
  await waitFor(() => expect(readSave().character.schemaVersion).toBe(21));
  const save = readSave();
  save.character.abilities.push({
    abilityId: "ability:draenei_draenei_z_exodaru:dar_naaru",
    bought: true,
  });
  save.character.uses = {
    "ability:draenei_draenei_z_exodaru:dar_naaru": {
      log: Array.from({ length: 3 }, () => ({ clock: 0, day: 0 })),
    },
  };
  seedSave(save);
  await openApp("/abilities");
  await screen.findByRole("button", { name: /^Jutro: / });
  const { passTimeOnSheet } = await import("@/campaign/renewal/localTime");
  act(() => void passTimeOnSheet({ minutes: 480, newDay: true }));
  await screen.findByRole("button", { name: /3\/3: / });
});
