// @vitest-environment happy-dom
/**
 * The ability note: edited in place, saved while typing, focus kept (also when the first letter adds
 * a granted ability to the save).
 */
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { screen, within } from "@testing-library/react";
import { expect, it } from "vitest";

const findAddButtons = () =>
  screen.findAllByRole("button", { name: "Dodaj notatkę" });
const cardOf = (element: HTMLElement) => {
  const card = element.closest<HTMLElement>("article");
  if (!card) throw new Error("not inside an ability card");
  return card;
};
const headings = () =>
  screen
    .getAllByRole("article")
    .flatMap((card) => within(card).getAllByRole("heading"))
    .map((heading) => heading.textContent);

it("a note saves while typing and survives a reload", async () => {
  seedSave(sali);
  let user = await openApp("/abilities");
  const [add] = await findAddButtons();
  const name =
    within(cardOf(add)).getByRole("heading").textContent ?? "no name";
  // Looked up by name every time: the card must stay the same ability's.
  const card = () =>
    within(cardOf(screen.getByText(name, { selector: "article h4" })));
  const field = () =>
    card().getByRole<HTMLTextAreaElement>("textbox", { name: "Notatka" });

  await user.click(add);
  expect(document.activeElement).toBe(field());
  await user.keyboard("Ładunki: 5 sztuk");
  expect(document.activeElement).toBe(field());
  expect(field().value).toBe("Ładunki: 5 sztuk");
  // Saved without leaving the field.
  expect(JSON.stringify(readSave())).toContain("Ładunki: 5 sztuk");

  user = await openApp("/abilities");
  await user.click(await screen.findByText("Ładunki: 5 sztuk"));
  await user.keyboard("!");
  await user.click(card().getByRole("button", { name: "Gotowe" }));
  expect(card().queryByRole("textbox", { name: "Notatka" })).toBeNull();
  card().getByText("Ładunki: 5 sztuk!");

  await user.click(card().getByRole("button", { name: "Edytuj notatkę" }));
  await user.clear(field());
  await user.keyboard("{Escape}");
  card().getByRole("button", { name: "Dodaj notatkę" });
});

it.each(["/abilities", "/battle"])(
  "typing a note on a granted ability missing from the save keeps the card on %s",
  async (path) => {
    const save = structuredClone(sali);
    save.abilities.abilities = [];
    seedSave(save);
    const user = await openApp(path);
    const add = (await findAddButtons()).at(-1) as HTMLElement;
    const order = headings();
    await user.click(add);
    const field = screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: "Notatka",
    });
    await user.keyboard(`Od MG ${path}`);
    // The same element, still in the page: the card was not remounted.
    expect(document.activeElement).toBe(field);
    expect(field.value).toBe(`Od MG ${path}`);
    expect(headings()).toEqual(order);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("textbox", { name: "Notatka" })).toBeNull();
  },
);
