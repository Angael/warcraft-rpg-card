// @vitest-environment happy-dom
/** Adding, changing, riding and hiding companions on the sheet, and their survival of a reload. */
import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";

it("a mount from the handbook is ridden and changes the rider's numbers", async () => {
  seedSave(dalinar);
  let user = await openApp("/companions");
  await user.click(
    await screen.findByRole("button", { name: "Dodaj towarzysza" }),
  );
  await user.click(
    await screen.findByRole("button", { name: "Wybierz: Koń bitewny" }),
  );
  const card = await screen.findByRole("article", { name: "Koń bitewny" });
  await user.click(within(card).getByRole("button", { name: "Dosiądź" }));
  await within(card).findByText("W siodle");
  expect(card.textContent).toContain("Bez umiejętności Jeździectwo (1)");

  user = await openApp("/battle");
  expect(await screen.findByText("Ruch w siodle")).toBeTruthy();
  await user.click(await screen.findByRole("button", { name: "Zsiądź" }));
  await waitFor(() => expect(screen.queryByText("Ruch w siodle")).toBeNull());
});

it("an own creature is described, hidden and brought back as it was", async () => {
  seedSave(dalinar);
  let user = await openApp("/companions");
  await user.click(
    await screen.findByRole("button", { name: "Dodaj towarzysza" }),
  );
  await user.click(
    await screen.findByRole("radio", { name: "Przyzwańce i zwierzęta" }),
  );
  await user.click(
    await screen.findByRole("button", { name: "Własna istota" }),
  );
  const editor = within(
    await screen.findByRole("dialog", { name: "Własna istota" }),
  );
  await user.type(editor.getByLabelText("Imię"), "Syl");
  await user.type(editor.getByLabelText("Życie"), "8");
  await user.click(editor.getByRole("tab", { name: "Szanse" }));
  await user.type(editor.getByLabelText("Unik"), "20 + 1/2 AGY");
  await user.click(editor.getByRole("button", { name: "Dodaj" }));

  const card = await screen.findByRole("article", { name: "Syl" });
  // Dalinar's AGY is 32.
  expect(card.textContent).toContain("Unik36");
  await user.click(within(card).getAllByRole("button", { name: /[−-]/ })[0]!);
  await waitFor(() => expect(card.textContent).toMatch(/7\s*\/\s*8/));
  await user.click(within(card).getByRole("button", { name: "Zmień: Unik" }));
  const dodge = await screen.findByRole("textbox", { name: "Unik" });
  // Emptying the field on the way to a new number keeps the value on the card.
  await user.clear(dodge);
  await user.type(dodge, "+5{Enter}");
  await waitFor(() => expect(card.textContent).toContain("Unik41"));

  await user.click(within(card).getByRole("button", { name: "Więcej: Syl" }));
  await user.click(
    await screen.findByRole("menuitem", { name: "Dodaj wartość" }),
  );
  const adding = within(
    await screen.findByRole("dialog", { name: "Nowa wartość: Syl" }),
  );
  await user.selectOptions(adding.getByLabelText("Co dodać"), "Parada");
  await user.type(adding.getByLabelText("Wartość"), "33");
  await user.click(adding.getByRole("button", { name: "Dodaj" }));
  await waitFor(() => expect(card.textContent).toContain("Parada33"));

  await user.click(within(card).getByRole("button", { name: "Więcej: Syl" }));
  await user.click(await screen.findByRole("menuitem", { name: "Ukryj" }));

  user = await openApp("/companions");
  await user.click(
    await screen.findByRole("button", { name: "Przywróć: Syl" }),
  );
  const again = await screen.findByRole("article", { name: "Syl" });
  expect(again.textContent).toMatch(/7\s*\/\s*8/);
});

it("items go to a mount's bags from the checklist and back from their row", async () => {
  seedSave(dalinar);
  let user = await openApp("/companions");
  await user.click(
    await screen.findByRole("button", { name: "Dodaj towarzysza" }),
  );
  await user.click(
    await screen.findByRole("button", { name: "Wybierz: Koń bitewny" }),
  );
  await user.click(
    await screen.findByRole("button", { name: "Spakuj juki: Koń bitewny" }),
  );
  const dialog = within(
    await screen.findByRole("dialog", { name: "Juki: Koń bitewny" }),
  );
  const [box] = dialog.getAllByRole("checkbox");
  await user.click(box!);
  await waitFor(() =>
    expect(readSave().character.gear).toContainEqual(
      expect.objectContaining({ carriedBy: expect.any(String) }),
    ),
  );

  user = await openApp("/equipment");
  const bag = await screen.findByRole("region", { name: "Juki: Koń bitewny" });
  await user.click(
    within(bag).getByRole("button", { name: /^(?:Do plecaka|Przełóż)/ }),
  );
  await waitFor(() => expect(bag.textContent).toContain("Puste"));
});

it("a mount is renamed and changed, on the sheet and in a fight", async () => {
  seedSave(dalinar);
  let user = await openApp("/companions");
  await user.click(
    await screen.findByRole("button", { name: "Dodaj towarzysza" }),
  );
  await user.click(
    await screen.findByRole("button", { name: "Wybierz: Koń bitewny" }),
  );
  await user.click(
    await screen.findByRole("button", { name: "Zmień imię: Koń bitewny" }),
  );
  await user.type(
    await screen.findByRole("textbox", { name: "Imię" }),
    "Gallant{Enter}",
  );
  const card = await screen.findByRole("article", { name: "Gallant" });
  within(card).getByRole("slider", { name: "Życie: Gallant" }).focus();
  await user.keyboard("{Enter}");
  const health = await screen.findByRole("textbox", { name: "Maks. Życie" });
  await user.type(health, "sto");
  expect(health.getAttribute("aria-invalid")).toBe("true");
  await user.clear(health);
  await user.type(health, "77{Enter}");
  await waitFor(() => expect(card.textContent).toMatch(/77\s*\/\s*77/));
  within(card).getByRole("slider", { name: "Życie: Gallant" }).focus();
  await user.keyboard("{Enter}");
  const current = await screen.findByRole("textbox", { name: "Teraz" });
  await user.clear(current);
  await user.type(current, "-7{Enter}");
  await waitFor(() => expect(card.textContent).toMatch(/70\s*\/\s*77/));
  await user.click(
    within(card).getByRole("button", { name: "Zmień cechy i zdolności" }),
  );
  const abilities = within(
    await screen.findByRole("dialog", { name: "Cechy i zdolności: Gallant" }),
  );
  await user.click(abilities.getByRole("button", { name: "Dodaj cechę" }));
  await user.type(
    abilities.getAllByPlaceholderText("Co robi").at(-1)!,
    "Widzi w ciemności",
  );
  await user.click(abilities.getByRole("button", { name: "Zapisz" }));
  await within(card).findByText("Widzi w ciemności");
  await waitFor(() =>
    expect(readSave().character).toMatchObject({
      companions: [
        { name: "Gallant", modifications: { changes: { health: "77" } } },
      ],
    }),
  );

  user = await openApp("/battle");
  (await screen.findByRole("slider", { name: "Życie: Gallant" })).focus();
  await user.keyboard("{Enter}");
  await user.click(await screen.findByRole("button", { name: "Przywróć" }));
  await waitFor(() =>
    expect(
      screen.getByRole("article", { name: "Gallant" }).textContent,
    ).not.toMatch(/77\s*\/\s*77/),
  );
});

it("companions of one name are numbered", async () => {
  seedSave(dalinar);
  const user = await openApp("/companions");
  await user.click(
    await screen.findByRole("button", { name: "Dodaj towarzysza" }),
  );
  await user.click(
    await screen.findByRole("button", { name: "Wybierz: Koń bitewny" }),
  );
  await user.click(
    await screen.findByRole("button", { name: "Więcej: Koń bitewny" }),
  );
  await user.click(await screen.findByRole("menuitem", { name: "Duplikuj" }));
  await screen.findByRole("article", { name: "Koń bitewny (1)" });
  await screen.findByRole("article", { name: "Koń bitewny (2)" });
});

const withSaplings = async () => {
  seedSave(dalinar);
  await openApp("/abilities");
  await screen.findByText("Heroiczny cios");
  await waitFor(() => expect(readSave().character.companions).toEqual([]));
  const save = readSave();
  save.character.abilities.push({
    abilityId: "ability:odnowienie:sadzonki",
    bought: true,
  });
  seedSave(save);
};
const saplings = () => screen.queryAllByRole("article", { name: /^Sadzonka/ });

it("creatures called in the battle view stay there", async () => {
  await withSaplings();
  const user = await openApp("/battle");
  await user.click(
    await screen.findByRole("button", { name: "Użyj: Sadzonki" }),
  );
  await user.click(await screen.findByRole("button", { name: /^Udane/ }));
  await waitFor(() => expect(saplings()).toHaveLength(3));
  expect(window.location.pathname).toBe("/battle");
});

it("creatures called on the abilities tab stand on the ability's card, and undo returns them with the price", async () => {
  await withSaplings();
  const user = await openApp("/abilities");
  // The words only tell who comes.
  await user.click(await screen.findByRole("button", { name: "3 Sadzonki" }));
  const popover = within(
    await screen.findByRole("dialog", { name: "Przywołanie" }),
  );
  expect(popover.getByRole("region", { name: "Sadzonka" })).toBeTruthy();
  expect(popover.queryByRole("button", { name: "Przywołaj" })).toBeNull();
  await user.keyboard("{Escape}");

  await user.click(
    await screen.findByRole("button", { name: "Użyj: Sadzonki" }),
  );
  await user.click(
    await screen.findByRole("button", { name: "Ile istot: więcej" }),
  );
  await user.click(await screen.findByRole("button", { name: /^Udane/ }));
  const called = () =>
    screen.queryAllByRole("slider", { name: /^Życie: Sadzonka/ });
  await waitFor(() => expect(called()).toHaveLength(4));
  expect(window.location.pathname).toBe("/abilities");
  // The name opens the whole card.
  await user.click(
    await screen.findByRole("button", { name: "Otwórz: Sadzonka (1)" }),
  );
  await waitFor(() => expect(saplings()).toHaveLength(1));
  await user.keyboard("{Escape}");

  await user.click(await screen.findByRole("button", { name: "Cofnij" }));
  await waitFor(() => expect(called()).toEqual([]));
});

it("a companion at 0 Życie is removed from its bar with one click", async () => {
  seedSave(dalinar);
  const user = await openApp("/companions");
  await user.click(
    await screen.findByRole("button", { name: "Dodaj towarzysza" }),
  );
  await user.click(
    await screen.findByRole("button", { name: "Wybierz: Koń bitewny" }),
  );
  const bar = await screen.findByRole("slider", { name: "Życie: Koń bitewny" });
  expect(
    screen.queryByRole("button", { name: "Usuń: Koń bitewny" }),
  ).toBeNull();
  bar.focus();
  await user.keyboard("{Home}");
  await user.click(
    await screen.findByRole("button", { name: "Usuń: Koń bitewny" }),
  );
  await waitFor(() => expect(readSave().character.companions).toEqual([]));
  expect(screen.queryByRole("article", { name: "Koń bitewny" })).toBeNull();
});
