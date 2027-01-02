// The GM's notes and what players get from them, live, in separate signed-in browsers against the real API.
import { type Locator, type Page, expect } from "@playwright/test";
import { button, closeWithEscape, startFight, test } from "./campaignTable";

const ART = "public/wiki/images/classPath/";
const MAP = `${ART}paladyn_rycerz_srebrnej_dloni_06.avif`;
const PORTRAIT = `${ART}paladyn_rycerz_srebrnej_dloni_05.avif`;
const MAP_TITLE = "paladyn rycerz srebrnej dloni 06";

const tree = (page: Page) => page.getByRole("tree", { name: "Materiały" });
const item = (page: Page, name: string) =>
  tree(page).getByRole("treeitem", { name, exact: true });
const treeShape = (page: Page) =>
  tree(page)
    .getByRole("treeitem")
    .evaluateAll((rows) =>
      rows.map(
        (row) =>
          `${row.getAttribute("aria-level")} ${row.getAttribute("aria-label")}`,
      ),
    );
const loaded = (picture: Locator) =>
  expect
    .poll(() =>
      picture.evaluate((image) => (image as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0);

const textOf = (gm: Page) => gm.getByRole("textbox", { name: "Treść" });
const writeText = (gm: Page, text: string) => textOf(gm).fill(text);

async function openNotes(gm: Page) {
  await gm.getByRole("link", { name: "Materiały", exact: true }).click();
  await expect(gm.getByText("Upuść tu mapy i portrety")).toBeVisible();
}

/** Typing starts right after the click: the title must already be there for it. */
async function addNote(gm: Page, title: string, text = "") {
  const isPhone = (gm.viewportSize()?.width ?? 0) < 992;
  if (isPhone && !(await button(gm, "Nowa notatka").isVisible()))
    await gm.getByRole("link", { name: "Wróć do materiałów" }).click();
  await button(gm, "Nowa notatka").click();
  await gm.keyboard.type(title);
  await gm.keyboard.press("Enter");
  if (text) await gm.keyboard.type(text);
}

test("the GM shows a map and a text, and players get them where they are", async ({
  campaign: { gm, player },
}) => {
  await openNotes(gm);
  await addNote(gm, "Port", "Strażnicy biorą łapówki");
  await gm.locator("input[type=file]").setInputFiles(MAP);
  // One picture opens by itself, in the note it was added to.
  await expect(gm.getByRole("textbox", { name: "Tytuł" })).toHaveValue(
    MAP_TITLE,
  );
  await expect(gm.getByRole("navigation", { name: "Leży w" })).toHaveText(
    "Port",
  );
  await loaded(gm.getByRole("img", { name: MAP_TITLE }));
  await gm.getByRole("textbox", { name: "Tytuł" }).fill("Mapa portu");

  // The player reads their sheet and knows nothing yet.
  await player.goto("/info");
  await expect(player.getByText("Marek pokazuje")).toHaveCount(0);
  await button(gm, "Pokaż graczom").click();
  // The card leads to the Kampania page, with the thing open there.
  await player.getByRole("button", { name: /Marek pokazuje/ }).click();
  await expect(player).toHaveURL(/\/campaigns\/[^/]+\/materials\//);
  const viewer = player.getByRole("dialog", { name: "Mapa portu" });
  await loaded(viewer.getByRole("img", { name: "Mapa portu" }));
  await expect(button(viewer, "Kopiuj obraz")).toBeVisible();
  await expect(button(viewer, "Schowaj przed graczami")).toHaveCount(0);
  // Hidden again: gone from under the player's eyes.
  await button(gm, "Schowaj przed graczami").click();
  await expect(viewer).toHaveCount(0);
  await button(gm, "Pokaż graczom").click();
  await button(player, "Zamknij").click();
  await expect(player.getByText("Marek pokazuje")).toHaveCount(0);

  await addNote(gm, "List", "Spotkajmy się o północy");
  await button(gm, "Pokaż graczom").click();
  await expect(player.getByText("Marek pokazuje")).toBeVisible();
  await player.getByRole("link", { name: "Kampania", exact: true }).click();
  // All shared materials are in one list.
  const gallery = player.getByRole("list", {
    name: "Udostępnione materiały",
  });
  await expect(gallery.getByRole("listitem")).toHaveCount(2);
  await expect(button(gallery, "Mapa portu")).toBeVisible();
  await button(player, "Zamknij").click();
  await button(player, "List").click();
  await expect(player).toHaveURL(/\/materials\//);
  const letter = player.getByRole("dialog", { name: "List" });
  await expect(letter).toContainText("Spotkajmy się o północy");
  // What the GM corrects, the player sees.
  await writeText(gm, "O świcie");
  await expect(letter).toContainText("O świcie");
  // The address opens the same thing again; the GM's own text stays theirs.
  await player.reload();
  await expect(letter).toBeVisible();
  await expect(letter).toContainText("O świcie");
  await closeWithEscape(player, letter);
  await expect(player.getByText("Strażnicy")).toHaveCount(0);

  // Battle mode has none of it: it all lies on the Kampania page. Nor does it ask for initiative without a fight.
  await player.goto("/battle");
  await expect(
    player.getByRole("link", { name: "Kampania", exact: true }),
  ).toBeVisible();
  await expect(player.getByLabel(/inicjatyw/i)).toHaveCount(0);
  await expect(button(player, "Mapa portu")).toHaveCount(0);
  await player.getByRole("link", { name: "Kampania", exact: true }).click();
  await button(gallery, "Mapa portu").click();
  await closeWithEscape(player, viewer);

  // The old address still leads there.
  await gm.goto(`${gm.url().split("/materials")[0]}/notes`);
  await expect(gm).toHaveURL(/\/materials$/);
  // With nothing in the address, the last thing worked on is open.
  await expect(gm.getByRole("textbox", { name: "Tytuł" })).toHaveValue("List");
  await expect(textOf(gm)).toContainText("O świcie");
});

test("notes are arranged by dragging and with the keyboard, and survive a reload", async ({
  campaign: { gm },
}) => {
  await openNotes(gm);
  for (const title of ["Miasto", "Karczma", "Wątki"]) await addNote(gm, title);
  await expect
    .poll(() => treeShape(gm))
    .toEqual(["1 Miasto", "1 Karczma", "1 Wątki"]);

  const drag = async (name: string, target: string, share: number) => {
    const from = await item(gm, name).boundingBox();
    const to = await item(gm, target).boundingBox();
    if (!from || !to) throw new Error("No row");
    await gm.mouse.move(from.x + 90, from.y + from.height / 2);
    await gm.mouse.down();
    await gm.mouse.move(from.x + 96, from.y + from.height / 2 + 10, {
      steps: 3,
    });
    await gm.mouse.move(to.x + 90, to.y + to.height * share, { steps: 8 });
    await gm.mouse.up();
  };
  await drag("Karczma", "Miasto", 0.5);
  await expect
    .poll(() => treeShape(gm))
    .toEqual(["1 Miasto", "2 Karczma", "1 Wątki"]);
  await drag("Wątki", "Miasto", 0.1);
  await expect
    .poll(() => treeShape(gm))
    .toEqual(["1 Wątki", "1 Miasto", "2 Karczma"]);
  // Not into itself.
  await drag("Miasto", "Karczma", 0.5);
  await expect
    .poll(() => treeShape(gm))
    .toEqual(["1 Wątki", "1 Miasto", "2 Karczma"]);

  await item(gm, "Karczma").focus();
  await gm.keyboard.press("Alt+ArrowLeft");
  await expect
    .poll(() => treeShape(gm))
    .toEqual(["1 Wątki", "1 Miasto", "1 Karczma"]);
  await expect(item(gm, "Karczma")).toBeFocused();
  await gm.keyboard.press("Alt+ArrowUp");
  await gm.keyboard.press("Alt+ArrowRight");
  await expect
    .poll(() => treeShape(gm))
    .toEqual(["1 Wątki", "2 Karczma", "1 Miasto"]);
  // The last move has been sent.
  await gm.waitForTimeout(500);
  await gm.reload();
  await expect
    .poll(() => treeShape(gm))
    .toEqual(["1 Wątki", "2 Karczma", "1 Miasto"]);

  await item(gm, "Wątki").focus();
  await gm.keyboard.press("Delete");
  await button(
    gm.getByRole("dialog", { name: "Usunąć: Wątki?" }),
    "Usuń",
  ).click();
  await expect.poll(() => treeShape(gm)).toEqual(["1 Miasto"]);
});

test("several rows are picked and dragged into a folder; a right click renames", async ({
  campaign: { gm },
}) => {
  await openNotes(gm);
  for (const title of ["Miasto", "Karczma", "Wątki"]) await addNote(gm, title);
  await button(gm, "Nowy folder").click();
  await gm.keyboard.type("Akt");
  await expect(item(gm, "Akt")).toHaveCount(0);
  await gm.keyboard.press("Enter");
  await expect
    .poll(() => treeShape(gm))
    .toEqual(["1 Miasto", "1 Karczma", "1 Wątki", "1 Akt"]);

  // Click, Shift-click a range, Ctrl-click in and out again.
  await item(gm, "Miasto").click();
  await item(gm, "Karczma").click({ modifiers: ["Shift"] });
  await item(gm, "Wątki").click({ modifiers: ["ControlOrMeta"] });
  await item(gm, "Wątki").click({ modifiers: ["ControlOrMeta"] });
  await expect(item(gm, "Karczma")).toHaveAttribute("aria-selected", "true");
  await expect(item(gm, "Wątki")).toHaveAttribute("aria-selected", "false");
  const from = await item(gm, "Karczma").boundingBox();
  const to = await item(gm, "Akt").boundingBox();
  if (!from || !to) throw new Error("No row");
  await gm.mouse.move(from.x + 90, from.y + from.height / 2);
  await gm.mouse.down();
  await gm.mouse.move(from.x + 96, from.y + from.height / 2 + 10, {
    steps: 3,
  });
  await gm.mouse.move(to.x + 90, to.y + to.height / 2, { steps: 8 });
  await gm.mouse.up();
  await expect
    .poll(() => treeShape(gm))
    .toEqual(["1 Wątki", "1 Akt", "2 Miasto", "2 Karczma"]);

  await item(gm, "Wątki").click({ button: "right" });
  await gm.getByRole("menuitem", { name: "Zmień nazwę" }).click();
  await expect(gm.getByRole("textbox", { name: "Nowa nazwa" })).toBeFocused();
  await gm.keyboard.type("Plotki");
  await gm.keyboard.press("Enter");
  await expect
    .poll(() => treeShape(gm))
    .toEqual(["1 Plotki", "1 Akt", "2 Miasto", "2 Karczma"]);
});

test("files are dropped on a note and pasted anywhere", async ({
  campaign: { gm },
}) => {
  await openNotes(gm);
  await addNote(gm, "Miasto");
  await addNote(gm, "Wątki");
  const files = await gm.evaluateHandle(
    async (urls) => {
      const transfer = new DataTransfer();
      for (const url of urls) {
        const blob = await (await fetch(url)).blob();
        transfer.items.add(new File([blob], url.split("/").pop() ?? ""));
      }
      transfer.items.add(new File(["Plan napadu"], "plan.txt"));
      transfer.items.add(new File(["<svg/>"], "zle.bin"));
      return transfer;
    },
    [MAP, PORTRAIT].map((path) => path.replace("public", "")),
  );
  await item(gm, "Miasto").dispatchEvent("dragover", { dataTransfer: files });
  await expect(gm.getByText("Upuść, żeby dodać do: Miasto")).toBeVisible();
  await item(gm, "Miasto").dispatchEvent("drop", { dataTransfer: files });
  await expect
    .poll(() => treeShape(gm))
    .toEqual([
      "1 Miasto",
      `2 ${MAP_TITLE}`,
      "2 paladyn rycerz srebrnej dloni 05",
      "2 plan",
      "1 Wątki",
    ]);
  // What cannot be added says why and can be put away.
  await expect(gm.getByRole("alert")).toContainText("Można dodać obrazy");
  await button(gm, "Porzuć: zle").click();
  await expect(gm.getByRole("alert")).toHaveCount(0);

  // A screenshot pasted while writing lands in the same note; a text pasted outside of a field is a new one.
  await item(gm, "Wątki").click();
  await gm.getByLabel("Treść").focus();
  await expect(gm.getByRole("textbox", { name: "Treść" })).toBeFocused();
  const paste = (kind: "picture" | "text") =>
    gm.evaluate(
      async ([kind, url]) => {
        const transfer = new DataTransfer();
        if (kind === "picture") {
          const blob = await (await fetch(url)).blob();
          transfer.items.add(new File([blob], "image.png"));
        } else transfer.setData("text/plain", "Wklejony plan");
        (document.activeElement ?? document.body).dispatchEvent(
          new ClipboardEvent("paste", {
            clipboardData: transfer,
            bubbles: true,
            cancelable: true,
          }),
        );
      },
      [kind, MAP.replace("public", "")] as const,
    );
  await paste("picture");
  await expect(gm.getByRole("textbox", { name: "Tytuł" })).toHaveValue(
    "Wklejony obraz",
  );
  await expect(gm.getByRole("navigation", { name: "Leży w" })).toHaveText(
    "Wątki",
  );
  await gm.evaluate(() => (document.activeElement as HTMLElement).blur());
  await paste("text");
  await expect(textOf(gm)).toContainText("Wklejony plan");
});

test("the GM drags things onto the table and off it, and players read Markdown", async ({
  campaign: { gm, player },
}) => {
  await openNotes(gm);
  await addNote(gm, "Pułapka", "");
  // Tab from the title goes straight to the text, not to the buttons beside it.
  await gm.getByRole("textbox", { name: "Tytuł" }).focus();
  await gm.keyboard.press("Tab");
  const field = gm.getByRole("textbox", { name: "Treść" });
  await expect(field).toBeFocused();
  await field.fill(
    "## Uwaga\n**Podłoga** się zapada\n\n> [!warning] Nie wchodź\n> Kolce\n\n<b>html</b>",
  );
  // It looks finished while it is written: marks show only on the line with the caret.
  await expect(field).not.toContainText("##");
  await expect(field).not.toContainText("**");
  await field.getByText("Uwaga").click();
  await expect(field).toContainText("## Uwaga");
  await expect(field).not.toContainText("**");
  await gm.locator("input[type=file]").setInputFiles(MAP);
  await expect(gm.getByRole("textbox", { name: "Tytuł" })).toHaveValue(
    MAP_TITLE,
  );

  // The table page: both lie under the table; the map is dragged onto it.
  await gm.goto(gm.url().split("/materials")[0]);
  const under = gm.getByRole("list", { name: "Materiały za zasłoną" });
  const onTable = gm.getByRole("region", { name: "Materiały na stole" });
  await expect(under.getByRole("listitem")).toHaveCount(2);
  const dragOver = async (name: string, target: Locator) => {
    const tile = gm
      .getByRole("list", { name: /^Materiały (na stole|za zasłoną)$/ })
      .getByRole("listitem")
      .filter({ has: gm.getByRole("button", { name, exact: true }) });
    // Both in sight: the table's strip lies above the GM screen.
    await onTable.evaluate((zone) => zone.scrollIntoView({ block: "start" }));
    await tile.scrollIntoViewIfNeeded();
    const from = await tile.boundingBox();
    const to = await target.boundingBox();
    if (!from || !to) throw new Error("not laid out");
    const [x, y] = [from.x + from.width / 2, from.y + from.height / 2];
    await gm.mouse.move(x, y);
    await gm.mouse.down();
    await gm.mouse.move(x + 10, y + 10, { steps: 3 });
    await gm.mouse.move(to.x + to.width / 2, to.y + 60, { steps: 8 });
    await gm.mouse.up();
  };
  await dragOver(MAP_TITLE, onTable);
  await expect(
    gm.getByRole("list", { name: "Materiały na stole" }).getByRole("listitem"),
  ).toHaveCount(1);
  await expect(player.getByText("Marek pokazuje")).toBeVisible();

  await dragOver("Pułapka", onTable);
  await player.getByRole("link", { name: "Kampania", exact: true }).click();
  const gallery = player.getByRole("list", {
    name: "Udostępnione materiały",
  });
  await expect(gallery.getByRole("listitem")).toHaveCount(2);
  await button(player, "Zamknij").click();
  await button(player, "Pułapka").click();
  const letter = player.getByRole("dialog", { name: "Pułapka" });
  await expect(letter.getByRole("heading", { name: "Uwaga" })).toBeVisible();
  await expect(letter.locator("strong")).toHaveText("Podłoga");
  await expect(letter.locator("[data-callout=warning]")).toContainText("Kolce");
  await expect(letter.locator("b")).toHaveCount(0);
  await closeWithEscape(player, letter);

  // Off the table again: hidden from the players.
  await dragOver(
    MAP_TITLE,
    gm.getByRole("heading", { name: /^Zasłona Mistrza Gry/ }),
  );
  await expect(gallery.getByRole("listitem")).toHaveCount(1);
  await expect(button(player, "Pułapka")).toBeVisible();
});

test("new handouts stay above the independent turn queue @phone", async ({
  campaign: { gm, player },
}) => {
  await startFight(gm);
  await openNotes(gm);
  await button(gm, "Nowy folder").click();
  await gm.getByLabel("Nazwa folderu").fill("Tymczasowy");
  await gm.keyboard.press("Escape");
  await expect(item(gm, "Tymczasowy")).toHaveCount(0);
  await addNote(gm, "Rozkaz", "Do portu!");
  await button(gm, "Pokaż graczom").click();
  const notice = player.getByRole("button", { name: /Marek pokazuje/ });
  await expect(notice).toBeVisible();
  await button(player, "Pokaż kolejność").click({
    position: { x: 20, y: 20 },
  });
  const queue = player.getByRole("complementary", { name: "Walka" });
  await expect
    .poll(async () => (await notice.boundingBox())?.y ?? -1)
    .toBeGreaterThan(0);
  await expect
    .poll(async () => {
      const a = await notice.boundingBox();
      const b = await queue.boundingBox();
      return a && b && a.y + a.height < b.y;
    })
    .toBe(true);
  await button(player, "Zamknij").click();
  await expect(queue.getByRole("list", { name: "Kolejka" })).toBeVisible();
});

test("the format bar writes what the players then see @phone", async ({
  campaign: { gm, player },
}) => {
  await openNotes(gm);
  await addNote(gm, "Młyn", "latarnia");
  const bar = gm.getByRole("toolbar", { name: "Formatowanie" });
  const pick = async (menu: string, name: string) => {
    await button(bar, menu).click();
    await gm.getByRole("menuitemradio", { name }).click();
  };
  // The selection outlives the press of a button, and an open menu.
  await gm.keyboard.press("Shift+Home");
  await button(bar, "Pogrubienie").click();
  await expect(button(bar, "Pogrubienie")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await pick("Ramka", "Uwaga");
  await expect(textOf(gm)).toBeFocused();
  await gm.keyboard.press("ControlOrMeta+End");
  await gm.keyboard.press("Enter");
  await gm.keyboard.press("Enter");

  await button(bar, "Tabela").click();
  await button(gm, "Kolumny: 2, wiersze: 1").click();
  await gm.keyboard.type("Kto");
  await gm.keyboard.press("Tab");
  await gm.keyboard.type("Cena");
  await gm.keyboard.press("Tab");
  await gm.keyboard.type("Jan");
  await gm.keyboard.press("Tab");
  await gm.keyboard.type("5 sz");
  await pick("Tabela", "Wyrównaj do prawej");
  await gm.keyboard.press("End");
  await gm.keyboard.press("Enter");
  await gm.keyboard.press("Enter");
  // In the editor Ctrl+K is a link, not the search.
  await gm.keyboard.press("ControlOrMeta+k");
  await gm.keyboard.type("Wiki");
  await gm.keyboard.press("ControlOrMeta+k");
  await gm.keyboard.type("example.com");

  await button(gm, "Pokaż graczom").click();
  await player.getByRole("button", { name: /Marek pokazuje/ }).click();
  const note = player.getByRole("dialog", { name: "Młyn" });
  await expect(note.locator("[data-callout=warning] strong")).toHaveText(
    "latarnia",
  );
  await expect(note.getByRole("columnheader")).toHaveText(["Kto", "Cena"]);
  await expect(note.getByRole("cell")).toHaveText(["Jan", "5 sz"]);
  await expect(note.getByRole("cell", { name: "5 sz" })).toHaveCSS(
    "text-align",
    "right",
  );
  await expect(note.getByRole("link", { name: "Wiki" })).toHaveAttribute(
    "href",
    "https://example.com",
  );
});

test("the line being written stays above the phone's tabs @phone-only", async ({
  campaign: { gm },
}) => {
  await openNotes(gm);
  await addNote(gm, "Pokoje");
  for (let room = 1; room <= 30; room++) {
    await gm.keyboard.type(`Pokój ${room}`);
    await gm.keyboard.press("Enter");
  }
  await gm.keyboard.type("Smok");
  const line = await gm.getByText("Smok").boundingBox();
  const tabs = await gm
    .getByRole("link", { name: "Ustawienia" })
    .last()
    .boundingBox();
  if (!line || !tabs) throw new Error("Not on the page");
  expect(line.y + line.height).toBeLessThan(tabs.y);
});
