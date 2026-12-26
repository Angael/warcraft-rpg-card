// @vitest-environment happy-dom
/**
 * The ability editor: buying, persistence, removing with a PU refund, buying despite an unmet
 * requirement, the book filter and a custom ability.
 */
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import { openApp, seedSave } from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";

beforeEach(() => seedSave(sali));

/** Opens /abilities (again = reload) and waits for the sheet. */
const openAbilities = async () => {
  const user = await openApp("/abilities");
  const edit = await screen.findByRole("button", { name: "Edytuj" });
  const openEditor = async () => {
    await user.click(edit);
    return within(
      await screen.findByRole("dialog", { name: "Edycja zdolności" }),
    );
  };
  return { user, openEditor };
};
type Editor = ReturnType<typeof within>;

// Ability cards on the page, outside the editor, title their ability with an <h4>.
const ownedCard = (name: string) =>
  screen
    .queryByText(name, { selector: "article h4" })
    ?.closest<HTMLElement>("article") ?? null;

// The list has hundreds of rows, so rows are found by text and not by accessible name.
const options = (editor: Editor) =>
  within(editor.getByRole("listbox")).getAllByRole("option", { hidden: true });
const row = (editor: Editor, name: string) => {
  const found = options(editor).filter((o) => o.textContent?.includes(name));
  expect(found).toHaveLength(1);
  return found[0];
};
const freePu = (editor: Editor) => {
  const text = editor.getByText("Wolne PU").parentElement?.textContent ?? "";
  expect(text).toMatch(/^Wolne PU\s*\d+$/);
  return Number(text.replace("Wolne PU", ""));
};

it("Sali can buy and remove an ability from Dzikość", async () => {
  const name = "Forma Morsa";
  let { user, openEditor } = await openAbilities();
  expect(ownedCard(name)).toBeNull();
  let editor = await openEditor();
  const before = freePu(editor);
  await user.click(row(editor, name));
  await user.click(editor.getByRole("button", { name: "Wykup za 1 PU" }));
  // The editor stays open: the same ability can now be removed.
  await editor.findByRole("button", { name: "Usuń" });
  editor.getByText("Wykupiona");
  expect(freePu(editor)).toBe(before - 1);

  ({ user, openEditor } = await openAbilities());
  expect(ownedCard(name)).not.toBeNull();
  editor = await openEditor();
  await user.click(row(editor, name));
  editor.getByText("Usunięcie zwróci 1 PU.");
  await user.click(editor.getByRole("button", { name: "Usuń" }));
  await editor.findByRole("button", { name: "Wykup za 1 PU" });
  expect(freePu(editor)).toBe(before);
  await user.click(editor.getByRole("button", { name: "Zamknij" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(ownedCard(name)).toBeNull();
});

it("an unmet requirement warns but does not block the purchase", async () => {
  const name = "Cierniste Pociski";
  const { user, openEditor } = await openAbilities();
  const editor = await openEditor();
  const option = row(editor, name);
  within(option).getByRole("img", {
    name: /^Niespełnione wymagania: .*Nasionka/,
  });
  await user.click(option);
  const requirement = within(
    editor.getByRole("complementary", { name: "Wymagania przy wykupie" }),
  )
    .getAllByRole("listitem")
    .filter((item) => item.textContent?.includes("Nasionka"));
  expect(requirement).toHaveLength(1);
  expect(requirement[0].textContent).toContain("niespełnione");

  await user.click(editor.getByRole("button", { name: "Kup mimo to" }));
  await editor.findByText("Wykupiona");
  await openAbilities();
  expect(ownedCard(name)).not.toBeNull();
});

it("the book select narrows the list to one book", async () => {
  const { user, openEditor } = await openAbilities();
  const editor = await openEditor();
  const book = editor.getByRole("combobox", { name: "Księga" });
  const all = options(editor).length;
  await user.selectOptions(book, "Dzikość");
  row(editor, "Forma Morsa");
  expect(options(editor).length).toBeLessThan(all);
  await user.selectOptions(book, "Wszystkie księgi");
  expect(options(editor)).toHaveLength(all);
});

it("keeps a foreign circle III purchase after the editor resets to character books", async () => {
  const { user, openEditor } = await openAbilities();
  const editor = await openEditor();
  const toggle = { name: "Wszystkie księgi i kręgi" };
  const book = editor.getByRole("combobox", { name: "Księga" });
  expect(within(book).queryByText("Księga Mrozu")).toBeNull();
  await user.click(editor.getByRole("switch", toggle));
  await user.selectOptions(book, "Księga Mrozu");
  await user.click(row(editor, "Pierścień Lodu"));
  await user.click(
    editor.getByRole("button", { name: /Wykup za 3 PU|Kup mimo to/ }),
  );
  await editor.findByText("Wykupiona");

  const reloaded = await openAbilities();
  expect(ownedCard("Pierścień Lodu")).not.toBeNull();
  const reopened = await reloaded.openEditor();
  reopened.getByRole("switch", { ...toggle, checked: false });
  row(reopened, "Pierścień Lodu");
  expect(reopened.queryByText("Zlodowacenie")).toBeNull();
});

it("a custom ability is added, edited and removed in the editor", async () => {
  const { user, openEditor } = await openAbilities();
  const editor = await openEditor();
  await user.click(editor.getByRole("button", { name: "Dodaj własną" }));
  await user.type(editor.getByLabelText("Nazwa"), "Dar MG");
  await user.click(editor.getByRole("button", { name: "Zapisz" }));
  await editor.findByRole("heading", { name: "Dar MG" });

  await user.click(editor.getByRole("button", { name: "Edytuj" }));
  await user.clear(editor.getByLabelText("Nazwa"));
  await user.type(editor.getByLabelText("Nazwa"), "Dar Mistrza");
  await user.click(editor.getByRole("button", { name: "Zapisz" }));
  await editor.findByRole("heading", { name: "Dar Mistrza" });

  const confirm = vi.fn(() => true);
  vi.stubGlobal("confirm", confirm);
  await user.click(editor.getByRole("button", { name: "Usuń" }));
  expect(confirm).toHaveBeenCalledOnce();
  expect(editor.queryByRole("heading", { name: "Dar Mistrza" })).toBeNull();
});
