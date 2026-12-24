// @vitest-environment happy-dom
/** Adding, riding and dismissing companions on the sheet, and their survival of a reload. */
import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";

it("a mount from the handbook is ridden and changes the rider's numbers", async () => {
  seedSave(dalinar);
  let user = await openApp("/companions");
  await user.click(
    await screen.findByRole("button", { name: "Dodaj wierzchowca" }),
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

it("an own creature is described, dismissed and called again at full health", async () => {
  seedSave(dalinar);
  let user = await openApp("/companions");
  await user.click(await screen.findByRole("button", { name: "Dodaj istotę" }));
  await user.click(
    await screen.findByRole("button", { name: "Własna istota" }),
  );
  const editor = within(
    await screen.findByRole("dialog", { name: "Własna istota" }),
  );
  await user.type(editor.getByLabelText("Imię"), "Syl");
  await user.type(editor.getByLabelText("Życie"), "8");
  await user.type(editor.getByLabelText("Unik"), "20 + 1/2 AGY");
  await user.click(editor.getByRole("button", { name: "Zapisz" }));

  const card = await screen.findByRole("article", { name: "Syl" });
  // Dalinar's AGY is 32.
  expect(card.textContent).toContain("Unik36");
  await user.click(within(card).getAllByRole("button", { name: /[−-]/ })[0]!);
  await waitFor(() => expect(card.textContent).toMatch(/7\s*\/\s*8/));
  await user.click(within(card).getByRole("button", { name: "Odwołaj" }));

  user = await openApp("/companions");
  await user.click(
    await screen.findByRole("button", { name: "Przywołaj: Syl" }),
  );
  const again = await screen.findByRole("article", { name: "Syl" });
  expect(again.textContent).toMatch(/8\s*\/\s*8/);
});

it("items go to a mount's bags from the checklist and back from their row", async () => {
  seedSave(dalinar);
  let user = await openApp("/companions");
  await user.click(
    await screen.findByRole("button", { name: "Dodaj wierzchowca" }),
  );
  await user.click(
    await screen.findByRole("button", { name: "Wybierz: Koń bitewny" }),
  );
  await user.click(await screen.findByRole("button", { name: "Spakuj" }));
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
