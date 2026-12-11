// @vitest-environment happy-dom
/** Path progression: newly unlocked picks are asked for, saved and still there after a reload. */
import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";
// A current save from before „Wyrzeczenia” had its talent choice.
import lowcaDemonow from "./__fixtures__/lowcaDemonow.save.json";

/** Opens a reached path level's tab; its page is the tab panel. */
const findLevel = async (level: number) => {
  const tabs = await screen.findAllByTestId("path-level-card");
  const matching = tabs.filter((tab) =>
    tab.getAttribute("aria-label")?.startsWith(`${level} lvl:`),
  );
  expect(matching).toHaveLength(1);
  const tab = matching[0]!;
  fireEvent.click(tab);
  const page = await screen.findByRole("tabpanel", {
    name: new RegExp(`^${level} lvl:`),
  });
  return { tab, ...within(page) };
};

const expectPicked = async (level: number) => {
  const page = await findLevel(level);
  await page.findByRole("button", { name: `Poziom ${level}: zmień` });
  expect(page.tab.dataset.state).toBe("done");
  return page;
};

it("Dalinar saves his level 11 Gladiator picks", async () => {
  seedSave(dalinar);
  const user = await openApp("/info");
  await user.click(
    await screen.findByRole("button", { name: "Ustaw poziom i PD" }),
  );
  const experience = within(
    await screen.findByRole("dialog", { name: "Ustaw doświadczenie" }),
  );
  const levelInput = experience.getByRole<HTMLInputElement>("textbox", {
    name: "Poziom",
  });
  expect(levelInput.value).toBe("10");
  // An emptied field stays empty, so the typed level is not appended to a 1.
  await user.clear(levelInput);
  expect(levelInput.value).toBe("");
  await user.type(levelInput, "11");
  expect(levelInput.value).toBe("11");
  await user.click(experience.getByRole("button", { name: "Zapisz" }));
  await waitFor(() =>
    expect(
      screen.queryByRole("dialog", { name: "Ustaw doświadczenie" }),
    ).toBeNull(),
  );

  const points = await screen.findByRole("navigation", {
    name: "Punkty umiejętności",
  });
  await user.click(within(points).getByRole("link", { name: /^Klasa/ }));
  const level = await findLevel(11);
  expect(level.tab.dataset.state).toBe("pending");
  await user.click(level.getByRole("button", { name: "Poziom 11: wybierz" }));

  const dialogName = "Gladiator · poziom 11";
  const picks = within(await screen.findByRole("dialog", { name: dialogName }));
  const selected = [
    "+4 CHA",
    "Zaczynasz każdą walkę z 1 dodatkowym punktem Gniewu",
  ];
  for (const option of selected) {
    await user.click(picks.getByRole("button", { name: `Wybierz: ${option}` }));
  }
  await user.click(picks.getByRole("button", { name: "Zapisz wybór" }));
  await waitFor(() =>
    expect(screen.queryByRole("dialog", { name: dialogName })).toBeNull(),
  );
  await expectPicked(11);
  await waitFor(() =>
    expect(readSave()).toMatchObject({
      character: {
        experience: { level: 11 },
        pathOptionIds: expect.arrayContaining([
          "pathOption:wojownik:gladiator:11:opt_2",
          "pathOption:wojownik:gladiator:11:opt_4",
        ]),
      },
    }),
  );

  await openApp(window.location.pathname);
  const reloaded = await expectPicked(11);
  for (const option of selected) {
    expect(reloaded.getAllByText(option)).not.toHaveLength(0);
  }
});

it("a path option owned before it got its extra talent asks for the pick", async () => {
  const optionId = "pathOption:czarnoksieznik:lowca_demonow:12";
  seedSave(lowcaDemonow);
  const user = await openApp("/info");
  await user.click(
    await screen.findByRole("button", { name: /^\d+\s*bonus.* ścieżki$/ }),
  );
  const level = await findLevel(12);
  expect(level.tab.dataset.state).toBe("pending");
  await user.click(level.getByRole("button", { name: "Poziom 12: uzupełnij" }));

  const dialogName = "Łowca Demonów · poziom 12";
  const picks = within(await screen.findByRole("dialog", { name: dialogName }));
  const save = picks.getByRole<HTMLButtonElement>("button", {
    name: "Zapisz wybór",
  });
  expect(save.disabled).toBe(true);
  await user.selectOptions(picks.getAllByRole("combobox")[0], "grymuar");
  await user.click(save);
  await waitFor(() =>
    expect(screen.queryByRole("dialog", { name: dialogName })).toBeNull(),
  );
  await expectPicked(12);
  await waitFor(() =>
    expect(readSave()).toMatchObject({
      character: {
        grantChoices: {
          [`${optionId}:wyrzeczenia/extra_talent`]: "grymuar",
          [`${optionId}:opt_3/characteristic`]: "sta",
        },
      },
    }),
  );

  await openApp(window.location.pathname);
  await expectPicked(12);
});
