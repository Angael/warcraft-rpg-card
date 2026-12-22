// Exercises the campaign board, character sheets and settings in separate signed-in browsers against the real API.
import { type Locator, type Page, expect } from "@playwright/test";
import saliSave from "../src/domain/save/__fixtures__/v4-saves/sali.json" with {
  type: "json",
};
import zhaaraSave from "../src/domain/save/__fixtures__/v4-saves/zhaara.json" with {
  type: "json",
};
import {
  bench,
  button,
  campaignName,
  closeWithEscape,
  dock,
  dockQueue,
  joinCampaign,
  row,
  sali,
  settings,
  startFight,
  startRolled,
  table,
  test,
  zhaara,
} from "./campaignTable";

const bar = (scope: Page | Locator, name: string) =>
  scope.getByRole("slider", { name, exact: true });

/** Adds an enemy behind the GM's screen and names it. */
async function addCreature(gm: Page, name: string, health?: number) {
  await button(gm, "Dodaj wroga").click();
  await bench(gm).getByRole("textbox", { name: "Nazwa: Wróg" }).click();
  await gm.keyboard.type(name);
  await gm.keyboard.press("Enter");
  const creature = row(bench(gm), name);
  await expect(creature).toBeVisible();
  if (health === undefined) return;
  await button(creature, `Zdrowie: ${name}, ustaw`).click();
  const dialog = gm.getByRole("dialog", { name, exact: true });
  await dialog.getByLabel("Zdrowie").fill(String(health));
  await dialog.getByLabel("Zdrowie").press("Enter");
  await expect(bar(creature, `Zdrowie: ${name}`)).toHaveAttribute(
    "aria-valuetext",
    `${health} z ${health}`,
  );
  // The bar appeared under the resting mouse: its tooltip would open and cover the next button.
  await gm.mouse.move(0, 0);
}

async function expectOrder(list: Locator, names: string[]) {
  const rows = list.getByRole("listitem");
  await expect(rows).toHaveCount(names.length);
  for (const [index, name] of names.entries())
    await expect(rows.nth(index)).toHaveAccessibleName(name);
}

/** Carries a creature to the other list from the keyboard: from behind the screen to the end of the table, or back. */
async function carry(gm: Page, name: string, key: "ArrowUp" | "ArrowDown") {
  await button(gm, `Przenieś: ${name}`).focus();
  for (const press of ["Space", key, "Space"]) await gm.keyboard.press(press);
}

async function openBattle(page: Page, phone: boolean) {
  await page.goto("/battle");
  await openResources(page, phone);
}

async function openResources(page: Page, phone: boolean) {
  if (phone) await button(page, "Zasoby i notatki: otwórz panel").click();
}

test("a GM runs a fight for two players", async ({
  campaign: { gm, player, invite },
  signIn,
}, testInfo) => {
  // A whole evening on three pages drawn without a GPU: about 28 s on a busy machine.
  test.slow();
  const other = await signIn("Olek", { name: zhaara, character: zhaaraSave });
  await joinCampaign(other, invite, zhaara);
  // Both arrive on the GM's open page without a reload, in the order they joined.
  await expectOrder(table(gm), [sali, zhaara]);
  await expectOrder(table(player), [sali, zhaara]);

  await addCreature(gm, "Ork", 20);
  await expect(table(player).getByRole("listitem")).toHaveCount(2);
  await expect(
    player.getByRole("listitem", { name: "Ork", exact: true }),
  ).toHaveCount(0);
  await carry(gm, "Ork", "ArrowUp");
  await expectOrder(table(player), [sali, zhaara, "Ork"]);
  // Between fights there is no initiative.
  await expect(gm.getByLabel("Inicjatywa: Ork")).toHaveCount(0);
  await button(gm, "Zacznij walkę").click();
  await gm.getByLabel("Inicjatywa: Ork").fill("12");
  await gm.getByLabel("Inicjatywa: Ork").press("Enter");
  await gm.getByLabel(`Inicjatywa: ${zhaara}`).fill("4");
  await gm.getByLabel(`Inicjatywa: ${zhaara}`).press("Enter");
  // The player types it in the corner of any page.
  const roll = player.getByLabel("Twój rzut na inicjatywę");
  await roll.fill("9");
  await roll.press("Enter");
  await expect(gm.getByLabel(`Inicjatywa: ${sali}`)).toHaveValue("9");
  await startRolled(gm);
  await expectOrder(table(gm), ["Ork", sali, zhaara]);
  await expect(row(table(gm), "Ork")).toHaveAttribute("aria-current", "step");
  await expectOrder(table(other), ["Ork", sali, zhaara]);
  await expect(row(table(other), "Ork")).toHaveAttribute(
    "aria-current",
    "step",
  );

  // The name field has the focus at once and filters the list; Enter gives the top status.
  await gm.getByRole("button", { name: `Dodaj status: ${sali}` }).click();
  await expect(gm.getByLabel("Nazwa statusu")).toBeFocused();
  await gm.keyboard.type("oglu");
  await gm.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("status.png"),
  });
  await gm.keyboard.press("Enter");
  await expect(row(table(gm), sali)).toContainText("Ogłuszenie");
  // A click on it changes its turns; what it does is in a tooltip there.
  await button(gm, "Ogłuszenie: zmień").click();
  const about = button(gm, "Co robi: Ogłuszenie");
  if (testInfo.project.name === "phone") await about.tap();
  else await about.hover();
  await expect(gm.getByText(/^Efekt kontroli tłumu/)).toBeVisible();
  await gm.keyboard.press("Escape");
  await gm.keyboard.press("Escape");

  // The GM's note stays with the GM.
  const note = gm.getByRole("textbox", { name: `Notatka: ${sali}` });
  if (testInfo.project.name === "phone")
    await button(gm, `Dodaj notatkę: ${sali}`).click();
  await note.fill("Zdrajca");
  await note.blur();

  // The other player sees the enemy and the status, but not the enemy's health.
  const seen = table(other);
  await expect(seen.getByRole("listitem", { name: sali })).toContainText(
    "Ogłuszenie",
  );
  await expect(row(seen, "Ork").getByRole("meter")).toHaveCount(0);
  await expect(row(seen, sali).getByRole("meter").first()).toBeVisible();
  await expect(seen).not.toContainText("Zdrajca");
  await gm.reload();
  await expect(note).toHaveValue("Zdrajca");

  // Away from the fight the shell still says whose turn it is and leads to it.
  await player.goto("/wiki");
  await player.getByRole("link", { name: "Tura: Ork" }).click();
  await expect(player).toHaveURL(/\/battle$/);
  // The player's own number stands instead of the counted one, here: nothing.
  const renewal = button(player, "Regeneracja na turę");
  await expect(renewal).toContainText("Energia +1");
  await renewal.click();
  const dialog = player.getByRole("dialog", { name: "Regeneracja" });
  await button(dialog, "Wpisz własną liczbę").click();
  const own = dialog.getByLabel("Energia na początku tury");
  await expect(own).toHaveValue("1");
  await own.fill("0");
  await own.press("Enter");
  await expect(dialog).toContainText("Energia bez zmian");
  await button(dialog, "Zamknij").click();
  await expect(renewal).toContainText("Energia bez zmian");
  // The dock has the fight: whose turn, the round, the order with the active one first (unfolded), their turn.
  // Battle mode keeps the player's own statuses.
  const fight = dock(player);
  const mine = player.getByRole("region", { name: "Twoje statusy" });
  await expect(player.getByRole("button", { name: /^Użyj/ })).toHaveCount(0);
  await button(fight, "Pokaż kolejność").click();
  await expect(dockQueue(player)).toBeVisible();
  await button(fight, "Zwiń kolejność").click();
  await expect(dockQueue(player)).toHaveCount(0);
  await button(fight, "Pokaż kolejność").click();
  await expectOrder(dockQueue(player), ["Ork", sali, zhaara]);
  await expect(fight).toContainText("Runda 1, potem ty");
  await expect(mine).toContainText("Ogłuszenie");
  await gm.getByRole("button", { name: "Zakończ turę" }).click();
  await expect(fight).toContainText("Twoja tura");
  await player.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("fight.png"),
  });
  await fight.getByRole("button", { name: "Zakończ turę" }).click();
  await expect(mine).toContainText("Minęło: Ogłuszenie");
  await button(player, `${zhaara}: pokaż kartę`).click();
  await closeWithEscape(player, player.getByRole("dialog", { name: zhaara }));
  await expect(row(table(gm), zhaara)).toHaveAttribute("aria-current", "step");

  // The player loses health on their sheet and the GM sees it without a reload.
  await openBattle(player, testInfo.project.name === "phone");
  const health = player.getByRole("slider", { name: "Zdrowie" });
  const before = Number(await health.getAttribute("aria-valuenow"));
  const gmHealth = bar(row(table(gm), sali), `Zdrowie: ${sali}`);
  await expect(gmHealth).toHaveAttribute("aria-valuenow", String(before));
  await player.getByRole("button", { name: "Zdrowie −1" }).click();
  await expect(gmHealth).toHaveAttribute("aria-valuenow", String(before - 1));
  await player.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("sheet.png"),
  });

  // A player opens another's character: abilities yes, private notes no.
  await other.getByRole("button", { name: `${sali}: pokaż kartę` }).click();
  const sheet = other.getByRole("dialog", { name: sali });
  await expect(sheet.getByText("Cechy")).toBeVisible();
  await other.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("party-stats.png"),
  });
  await sheet.getByRole("radio", { name: "Umiejętności" }).check();
  await other.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("party-skills.png"),
  });
  await sheet.getByRole("radio", { name: "Zdolności" }).check();
  await expect(sheet.getByRole("article").first()).toBeVisible();
  await expect(
    sheet.getByRole("button", { name: "Dodaj notatkę" }),
  ).toHaveCount(0);
  await other.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("party-sheet.png"),
  });
  await closeWithEscape(other, sheet);

  await gm.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("gm.png"),
    fullPage: true,
  });
  await other.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("player.png"),
    fullPage: true,
  });
});

async function mouseDrag(
  gm: Page,
  name: string,
  target: Locator,
  placement: "above" | "below",
  from = table(gm),
) {
  const item = row(from, name);
  const handle = button(item, `Przenieś: ${name}`);
  await target.scrollIntoViewIfNeeded();
  await handle.scrollIntoViewIfNeeded();
  const grip = await handle.boundingBox();
  const source = await item.boundingBox();
  const destination = await target.boundingBox();
  if (!grip || !source || !destination)
    throw new Error(`Cannot find the drag handle or drop target for ${name}`);
  const x = grip.x + grip.width / 2;
  const y = grip.y + grip.height / 2;
  const targetTop =
    placement === "above" ? destination.y : destination.y + destination.height;
  await gm.mouse.move(x, y);
  await gm.mouse.down();
  const distance = targetTop - source.y;
  await gm.mouse.move(x, y + Math.sign(distance) * 8, { steps: 4 });
  await expect(gm.locator("[data-handle][aria-pressed=true]")).toHaveCount(1);
  await gm.mouse.move(x, y + distance, { steps: 12 });
  await gm.mouse.up();
}

test("the GM drags creatures between the table and behind the screen", async ({
  campaign: { gm, player },
}, testInfo) => {
  await addCreature(gm, "Ork");
  await addCreature(gm, "Troll");
  await expectOrder(table(player), [sali]);

  const handle = button(row(bench(gm), "Ork"), "Przenieś: Ork");
  const announcements = gm.getByRole("status");
  await handle.focus();
  await gm.keyboard.press("Space");
  await expect(
    announcements.filter({ hasText: "Podniesiono. Ork: za zasłoną" }),
  ).toHaveCount(1);
  await gm.keyboard.press("ArrowUp");
  await expect(
    announcements.filter({ hasText: "Ork: na stole, miejsce 2 z 2" }),
  ).toHaveCount(1);
  await gm.keyboard.press("Space");
  await expectOrder(table(gm), [sali, "Ork"]);
  await expectOrder(table(player), [sali, "Ork"]);
  await expectOrder(bench(gm), ["Troll"]);

  if (testInfo.project.name === "desktop") {
    await carry(gm, "Troll", "ArrowUp");
    await expectOrder(table(player), [sali, "Ork", "Troll"]);
    await mouseDrag(gm, "Troll", row(table(gm), "Ork"), "above");
    await expectOrder(table(gm), [sali, "Troll", "Ork"]);
    await expectOrder(table(player), [sali, "Troll", "Ork"]);

    await Promise.all([gm.reload(), player.reload()]);
    await expectOrder(table(gm), [sali, "Troll", "Ork"]);
    await expectOrder(table(player), [sali, "Troll", "Ork"]);

    await mouseDrag(
      gm,
      "Ork",
      gm.getByRole("heading", { name: /^Zasłona Mistrza Gry/ }),
      "below",
    );
    await expectOrder(table(gm), [sali, "Troll"]);
    await expectOrder(bench(gm), ["Ork"]);
    await expectOrder(table(player), [sali, "Troll"]);
    await expect(
      player.getByRole("listitem", { name: "Ork", exact: true }),
    ).toHaveCount(0);

    // Escape puts a held row back; a folded screen takes one too.
    const tab = button(gm, /^Zasłona Mistrza Gry/);
    await tab.click();
    const grip = await button(
      row(table(gm), "Troll"),
      "Przenieś: Troll",
    ).boundingBox();
    if (!grip) throw new Error("Cannot find the handle");
    const drop = async (end: () => Promise<void>) => {
      await gm.mouse.move(grip.x + 10, grip.y + 10);
      await gm.mouse.down();
      await gm.mouse.move(700, 985, { steps: 10 });
      await expect(gm.locator("[data-target]")).toHaveCount(1);
      await end();
      await expect(gm.locator("[data-target], [data-held]")).toHaveCount(0);
    };
    await drop(() => gm.keyboard.press("Escape"));
    await gm.mouse.up();
    await expectOrder(table(gm), [sali, "Troll"]);
    await drop(() => gm.mouse.up());
    await expectOrder(table(gm), [sali]);
    await tab.click();
    await expectOrder(bench(gm), ["Ork", "Troll"]);
  } else {
    await Promise.all([gm.reload(), player.reload()]);
    await expectOrder(table(gm), [sali, "Ork"]);
    await expectOrder(table(player), [sali, "Ork"]);
    await expectOrder(bench(gm), ["Troll"]);
  }
});

test("the GM changes a player's resources while the sheet is open", async ({
  campaign: { gm, player },
}, testInfo) => {
  const phone = testInfo.project.name === "phone";
  await openBattle(player, phone);

  const health = bar(player, "Zdrowie");
  const stamina = bar(player, "Kondycja");
  await expect(health).toBeVisible();
  const current = Number(await health.getAttribute("aria-valuenow"));
  const max = Number(await health.getAttribute("aria-valuemax"));
  const staminaCurrent = Number(await stamina.getAttribute("aria-valuenow"));
  const playerRow = row(table(gm), sali);
  const gmHealth = bar(playerRow, `Zdrowie: ${sali}`);

  // A click opens a popover with the current value alone: the maximum is the sheet's.
  await gmHealth.click();
  const dialog = gm.getByRole("dialog", { name: sali, exact: true });
  await expect(dialog.getByRole("spinbutton")).toHaveCount(1);
  await gm.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("player-health.png"),
  });
  await dialog.getByLabel("Zdrowie").fill(String(current - 3));
  await dialog.getByLabel("Zdrowie").press("Enter");
  await expect(health).toHaveAttribute("aria-valuenow", String(current - 3));
  await expect(health).toHaveAttribute("aria-valuemax", String(max));

  // Dragging the bar works like on the sheet: to the left = a loss.
  const box = await gmHealth.boundingBox();
  if (!box) throw new Error("Cannot find the health bar");
  const y = box.y + box.height / 2;
  // The click has put the hint away until the pointer comes back.
  await gm.mouse.move(box.x + box.width / 2, box.y - 200);
  await gm.mouse.move(box.x + box.width - 5, y);
  const hint = gm.getByRole("tooltip");
  await expect(hint).toContainText("Zdrowie");
  await gm.mouse.down();
  await gm.mouse.move(box.x + box.width - 35, y, { steps: 10 });
  await expect(hint).toHaveCount(0);
  await gm.mouse.up();
  await expect(gmHealth).not.toHaveAttribute(
    "aria-valuenow",
    String(current - 3),
  );
  const dragged = Number(await gmHealth.getAttribute("aria-valuenow"));
  expect(dragged).toBeLessThan(current - 3);
  await expect(health).toHaveAttribute("aria-valuenow", String(dragged));

  await button(player, "Kondycja −1").click();
  await expect(bar(playerRow, `Kondycja: ${sali}`)).toHaveAttribute(
    "aria-valuenow",
    String(staminaCurrent - 1),
  );
  await button(player, "Zdrowie −1").click();
  await expect(gmHealth).toHaveAttribute("aria-valuenow", String(dragged - 1));

  await player.reload();
  await openResources(player, phone);
  await expect(health).toHaveAttribute("aria-valuenow", String(dragged - 1));
  await expect(stamina).toHaveAttribute(
    "aria-valuenow",
    String(staminaCurrent - 1),
  );

  // The same bars, with destiny points, are in the character's dialog.
  await button(playerRow, `${sali}: pokaż kartę`).click();
  await bar(gm, `Przeznaczenie: ${sali}`).click();
  const destiny = gm.getByRole("spinbutton", { name: "Przeznaczenie" });
  await destiny.fill("0");
  await destiny.press("Enter");
  await expect(bar(gm, `Przeznaczenie: ${sali}`)).toHaveAttribute(
    "aria-valuenow",
    "0",
  );
});

test("the app counts a character's renewal and asks what it cannot know", async ({
  campaign: { gm, invite },
  signIn,
}, testInfo) => {
  test.slow();
  const phone = testInfo.project.name === "phone";
  const buy = (abilityId: string) => ({ abilityId, bought: true });
  // Saved before the app counted renewal: opening the sheet adds what the API needs.
  const player = await signIn("Olek", {
    name: zhaara,
    character: {
      ...saliSave,
      resources: { ...saliSave.resources, energy: 5 },
      abilities: [
        ...saliSave.abilities,
        buy("ability:pandareni:wielki_apetyt"),
        buy("ability:walka:naplyw_adrenaliny"),
        buy("ability:cien:siec_mysli"),
      ],
    },
  });
  await joinCampaign(player, invite, zhaara);
  await player.goto("/battle");
  const energyIs = async (value: number) => {
    if (phone) await button(player, "Zasoby i notatki: otwórz panel").click();
    await expect(bar(player, "Energia")).toHaveAttribute(
      "aria-valuenow",
      String(value),
    );
  };
  const shoot = (name: string) =>
    player.screenshot({
      animations: "disabled",
      path: testInfo.outputPath(`${name}.png`),
    });

  // The question comes with the call for initiative, and the player puts it off.
  await button(gm, "Zacznij walkę").click();
  const question = player.getByRole("dialog", {
    name: "Czy twoja postać jest teraz najedzona?",
  });
  await expect(question).toBeVisible();
  await shoot("renewal-question");
  await button(question, "Później").click();
  const roll = gm.getByLabel(`Inicjatywa: ${zhaara}`);
  await roll.fill("20");
  await roll.press("Enter");
  await startRolled(gm);
  const renewal = button(player, "Regeneracja na turę");
  await expect(renewal).toContainText("Energia +1");
  await expect(renewal).toContainText("Czeka na odpowiedź");
  await shoot("renewal-row");

  // The certain point came by itself; one more by hand is allowed, with a word about the first.
  await energyIs(6);
  await button(player, "Energia +1").click();
  await expect(player.getByText("Tura dodała już +1")).toBeVisible();
  await expect(bar(player, "Energia")).toHaveAttribute("aria-valuenow", "7");
  await shoot("renewal-already-added");
  if (phone) await player.keyboard.press("Escape");

  // The late answer pays back this turn, once; two effects change the next one.
  await renewal.click();
  const dialog = player.getByRole("dialog", { name: "Regeneracja" });
  await dialog.getByRole("radio", { name: "Tak, najedzona" }).click();
  await expect(dialog).toContainText("Energia +2");
  await dialog.getByRole("switch", { name: /^Napływ Adrenaliny/ }).click();
  await expect(dialog).toContainText("Energia +4");
  await dialog.getByRole("switch", { name: "Sieć Myśli" }).click();
  await expect(dialog).toContainText("Energia +3");
  // The sum stays in the header however far the list is scrolled.
  await dialog.getByText("Na początku twojej tury").scrollIntoViewIfNeeded();
  await shoot("renewal-dialog");
  await closeWithEscape(player, dialog);
  await energyIs(8);

  // Round the table and back: the effects count, also for a sheet opened again.
  const next = gm.getByRole("button", { name: "Zakończ turę" });
  await next.click();
  await expect(row(table(gm), sali)).toHaveAttribute("aria-current", "step");
  await gm.waitForTimeout(400);
  await next.click();
  await expect(row(table(gm), zhaara)).toHaveAttribute("aria-current", "step");
  await player.reload();
  await energyIs(11);
  await button(player, "Energia +1").click();
  await expect(player.getByText("Tura dodała już +3")).toBeVisible();
});

test("the GM edits, clones, removes and previews creatures", async ({
  campaign: { gm, player },
}) => {
  await addCreature(gm, "Ork", 20);
  await addCreature(gm, "Troll");
  await carry(gm, "Ork", "ArrowUp");
  const ork = row(table(gm), "Ork");
  const enemyPortrait = button(ork, "Ork: Wróg, zmień na sojusznika");
  const allyPortrait = button(ork, "Ork: Sojusznik, zmień na NPC");
  const npcPortrait = button(ork, "Ork: NPC, zmień na wroga");
  const orkForPlayer = row(table(player), "Ork");
  await expect(orkForPlayer.getByRole("meter")).toHaveCount(0);
  await enemyPortrait.click();
  await expect(allyPortrait).toBeVisible();
  // Players see an ally's health.
  await expect(
    orkForPlayer.getByRole("meter", { name: "Zdrowie: Ork" }),
  ).toBeVisible();
  await allyPortrait.click();
  await expect(npcPortrait).toBeVisible();
  await expect(orkForPlayer.getByRole("meter")).toHaveCount(0);
  await npcPortrait.click();
  await expect(enemyPortrait).toBeVisible();

  // A click selects the whole name, so typing replaces it.
  await ork.getByRole("textbox", { name: "Nazwa: Ork" }).click();
  await gm.keyboard.type("Strażnik");
  await gm.keyboard.press("Enter");
  await expectOrder(table(player), [sali, "Strażnik"]);
  const guard = row(table(gm), "Strażnik");
  const guardHealth = bar(guard, "Zdrowie: Strażnik");

  // A creature's maximum is the GM's.
  await guardHealth.click();
  const dialog = gm.getByRole("dialog", { name: "Strażnik", exact: true });
  await dialog.getByLabel("Zdrowie").fill("12");
  await dialog.getByLabel("Maksimum").fill("30");
  await dialog.getByLabel("Maksimum").press("Enter");
  await expect(guardHealth).toHaveAttribute("aria-valuetext", "12 z 30");

  await button(gm, "Klonuj: Strażnik").click();
  await expectOrder(table(player), [sali, "Strażnik", "Strażnik 2"]);
  const clone = row(table(gm), "Strażnik 2");
  await expect(bar(clone, "Zdrowie: Strażnik 2")).toHaveAttribute(
    "aria-valuetext",
    "12 z 30",
  );
  // The first bin asks beside it, the next ones do not, until the GM does something else.
  await button(gm, "Klonuj: Strażnik 2").click();
  await expectOrder(table(gm), [sali, "Strażnik", "Strażnik 2", "Strażnik 3"]);
  const question = gm.getByRole("dialog", { name: "Usunąć?" });
  await button(gm, "Usuń: Strażnik 2").click();
  await gm.keyboard.press("Escape");
  await expect(question).toHaveCount(0);
  await button(gm, "Usuń: Strażnik 2").click();
  await button(question, "Usuń").click();
  await expectOrder(table(gm), [sali, "Strażnik", "Strażnik 3"]);
  // Longer than a double click.
  await gm.waitForTimeout(300);
  await button(gm, "Usuń: Strażnik 3").click();
  await expectOrder(table(player), [sali, "Strażnik"]);
  await gm.waitForTimeout(300);
  await gm.getByRole("textbox", { name: "Nazwa: Troll" }).click();
  await button(gm, "Usuń: Troll").click();
  await expect(question).toBeVisible();
  await gm.keyboard.press("Escape");

  // The focus stays on the creature's handle in the other list.
  const handle = button(gm, "Przenieś: Strażnik");
  await carry(gm, "Strażnik", "ArrowDown");
  await expectOrder(bench(gm), ["Strażnik", "Troll"]);
  await expectOrder(table(player), [sali]);
  await expect(handle).toBeFocused();
  await carry(gm, "Strażnik", "ArrowUp");
  await expectOrder(table(player), [sali, "Strażnik"]);
  await expect(handle).toBeFocused();

  await button(gm, "Widok gracza").click();
  await expect(button(gm, "Wróć do widoku mistrza")).toBeVisible();
  await expectOrder(table(gm), [sali, "Strażnik"]);
  await expect(bench(gm)).toHaveCount(0);
  await expect(
    gm.getByRole("listitem", { name: "Troll", exact: true }),
  ).toHaveCount(0);
  await expect(guard.getByRole("meter")).toHaveCount(0);
  await expect(guardHealth).toHaveCount(0);
  await expect(gm.getByRole("textbox")).toHaveCount(0);
  await expect(button(gm, /^Przenieś:/)).toHaveCount(0);

  await button(gm, "Wróć do widoku mistrza").click();
  await expect(row(bench(gm), "Troll")).toBeVisible();
  await expect(guardHealth).toBeVisible();
  await expect(button(guard, "Przenieś: Strażnik")).toBeVisible();
});

test("the GM adds five creatures in a row and names them later", async ({
  campaign: { gm, player },
}) => {
  const add = button(gm, "Dodaj wroga");
  const before = await add.boundingBox();
  for (let i = 0; i < 5; i++) await add.click();
  await expectOrder(bench(gm), [
    "Wróg",
    "Wróg 2",
    "Wróg 3",
    "Wróg 4",
    "Wróg 5",
  ]);
  // The screen does not grow: the button stays under the pointer.
  expect((await add.boundingBox())?.y).toBeCloseTo(before?.y ?? 0, 0);
  await button(gm, "Dodaj sojusznika").click();
  await expect(row(bench(gm), "Sojusznik")).toBeVisible();

  // Enter goes on to the next one without a name.
  const name = bench(gm).getByRole("textbox", { name: "Nazwa: Wróg" }).first();
  await name.click();
  // The focus ring is drawn outside the field: nothing around it may cut it.
  expect(
    await name.evaluate((field) => {
      for (let box = field.parentElement; box; box = box.parentElement) {
        if (box.tagName === "LI") return false;
        if (getComputedStyle(box).overflowX !== "visible") return true;
      }
    }),
  ).toBe(false);
  await gm.keyboard.type("Herszt");
  await gm.keyboard.press("Enter");
  await gm.keyboard.type("Siepacz");
  await gm.keyboard.press("Enter");
  await expectOrder(bench(gm), [
    "Herszt",
    "Siepacz",
    "Wróg 3",
    "Wróg 4",
    "Wróg 5",
    "Sojusznik",
  ]);
  await expect(
    bench(gm).getByRole("textbox", { name: "Nazwa: Wróg 3" }),
  ).toBeFocused();
  await expectOrder(table(player), [sali]);
});

test("the GM pulls the screen up, down and shut", async ({
  campaign: { gm },
}) => {
  const tab = button(gm, /^Zasłona Mistrza Gry/);
  const top = async () => (await tab.boundingBox())?.y ?? 0;
  const pull = async (by: number) => {
    const box = await tab.boundingBox();
    if (!box) throw new Error("no tab");
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
    await gm.mouse.move(x, y);
    await gm.mouse.down();
    await gm.mouse.move(x, y + by, { steps: 8 });
    await gm.mouse.up();
  };
  const before = await top();
  await pull(-120);
  await expect.poll(top).toBeCloseTo(before - 120, 0);
  await gm.reload();
  await expect.poll(top).toBeCloseTo(before - 120, 0);
  // Pulled down it folds, and stands up again to the height it had.
  await pull(900);
  await expect(tab).toHaveAttribute("aria-expanded", "false");
  await tab.click();
  await expect(tab).toHaveAttribute("aria-expanded", "true");
  await expect.poll(top).toBeCloseTo(before - 120, 0);
  await tab.press("ArrowDown");
  await expect.poll(top).toBeCloseTo(before - 72, 0);
});

test("the GM pulls out a creature's maximum health, or types it", async ({
  campaign: { gm },
}) => {
  await button(gm, "Dodaj wroga").click();
  await button(gm, "Dodaj wroga").click();
  const pulled = row(bench(gm), "Wróg");
  const empty = pulled.getByRole("button", { name: "Zdrowie: Wróg, ustaw" });
  await empty.scrollIntoViewIfNeeded();
  const box = await empty.boundingBox();
  if (!box) throw new Error("no bar to pull");
  const y = box.y + box.height / 2;
  await gm.mouse.move(box.x + 10, y);
  await gm.mouse.down();
  await gm.mouse.move(box.x + 190, y, { steps: 6 });
  await gm.mouse.up();
  const health = pulled.getByRole("slider");
  await expect(health).toHaveAttribute("aria-valuemax", /^[1-9]\d$/);
  const max = await health.getAttribute("aria-valuemax");
  await expect(health).toHaveAttribute("aria-valuenow", max ?? "");
  // The pull is no click: nothing opened.
  await expect(gm.getByRole("dialog")).toHaveCount(0);

  const typed = row(bench(gm), "Wróg 2");
  await typed.getByRole("button", { name: "Zdrowie: Wróg 2, ustaw" }).click();
  await gm.getByRole("dialog").getByLabel("Maksimum").fill("30");
  await gm.keyboard.press("Enter");
  await expect(typed.getByRole("slider")).toHaveAttribute(
    "aria-valuemax",
    "30",
  );
});

test("the fight bar starts, passes and ends a fight", async ({
  campaign: { gm, player },
}) => {
  const bar = (page: typeof gm) =>
    page.getByRole("region", { name: "Przebieg walki" });
  await expect(bar(player)).toHaveCount(0);
  // Called off: back to peace.
  await button(bar(gm), "Zacznij walkę").click();
  await expect(bar(player)).toContainText("Inicjatywa");
  await gm.waitForTimeout(400);
  await button(bar(gm), "Jednak bez walki").click();
  await expect(bar(player)).toHaveCount(0);
  await startFight(gm);
  await expect(bar(player)).toContainText("Twoja tura");
  // Alone at the table: every turn is a new round. A double click is one turn.
  await gm.waitForTimeout(400);
  await button(bar(gm), "Zakończ turę").dblclick();
  await expect(bar(player)).toContainText("Runda 2");
  await gm.waitForTimeout(400);
  await expect(gm.getByRole("textbox", { name: "Runda" })).toHaveValue("2");
  await button(bar(gm), "Zakończ walkę").click();
  await button(gm.getByRole("dialog"), "Zakończ").click();
  await expect(bar(gm)).toContainText("Walka trwała 2 rundy");
  // Nothing on the rows gives the turn: that is on the bar.
  await expect(button(row(table(gm), sali), /^Daj turę/)).toHaveCount(0);
  await expect(bar(player)).toHaveCount(0);
});

test("a GM who looks something up finds the way back, and formulas without a character", async ({
  campaign: { gm },
}) => {
  const campaign = gm.url();
  await expect(button(gm, `Menu: ${campaignName}`)).toBeVisible();
  await gm.goto("/wiki");
  await expect(button(gm, `Menu: ${campaignName}`)).toBeVisible();
  await gm.getByRole("link", { name: "Wróć do stołu" }).click();
  await expect(gm).toHaveURL(campaign);
  // The switch to the players' view stays under the pointer.
  const view = button(gm, "Widok gracza");
  const before = await view.boundingBox();
  await view.click();
  await expect(view).toHaveAttribute("aria-pressed", "true");
  expect(await view.boundingBox()).toEqual(before);
  await view.click();
  await expect(bench(gm)).toHaveCount(1);
});

test("the GM corrects the round without touching statuses", async ({
  campaign: { gm, player },
}) => {
  await startFight(gm);
  await button(gm, `Dodaj status: ${sali}`).click();
  await gm.keyboard.type("Ogłuszenie");
  await gm.keyboard.press("Enter");
  const status = row(table(player), sali);
  await expect(status).toContainText("Ogłuszenie");
  const before = await status.textContent();
  await gm.getByRole("textbox", { name: "Runda" }).click();
  await gm.keyboard.type("5");
  await gm.keyboard.press("Enter");
  await expect(
    player.getByRole("main").getByText("Runda 5", { exact: true }),
  ).toBeVisible();
  await expect(dock(player)).toContainText("Runda 5");
  await expect(status).toHaveText(before ?? "");
});

test("a player who renames their character keeps their seat", async ({
  campaign: { gm, player },
}, testInfo) => {
  const renamed = "Sali Nowa";
  await player.goto("/info");
  await button(player, "Edytuj postać").click();
  const editor = player.getByRole("dialog", { name: "Edytuj postać" });
  await editor.getByLabel("Imię postaci").fill(renamed);
  await button(editor, "Zapisz").click();
  // The same seat gets the new name: no second character, at the table or in the cloud.
  await expectOrder(table(gm), [renamed]);
  await player.reload();
  await expect(player.getByRole("heading", { name: renamed })).toBeVisible();
  await startFight(gm);
  // Their app still knows the seat is theirs: the only one at the table, so it is their turn.
  await expect(dock(player)).toContainText("Twoja tura");
  if (testInfo.project.name === "desktop")
    await expect(button(player, "Przejdź do Trybu Walki")).toBeVisible();
  const saves = await (await player.request.get("/api/characters")).json();
  expect(saves).toHaveLength(1);
});

test("the GM awards XP and the player takes it in the award moment", async ({
  campaign: { gm, player },
}) => {
  await button(gm, "Przyznaj doświadczenie").click();
  const form = gm.getByRole("dialog", { name: "Przyznaj doświadczenie" });
  await form.getByLabel("Surowe PD z sesji").fill("100");
  // Sali is level 10 with 252.2 of 300: the preview says it reaches 11.
  await expect(
    form.getByRole("button", { name: new RegExp(sali) }),
  ).toContainText("poziom 11");
  await button(form, "Przyznaj 100 PD").click();
  await expect(form).toBeHidden();

  const moment = player.locator("dialog[open]");
  await expect(moment).toBeVisible();
  await expect(
    moment.getByRole("heading", { name: "Nowy poziom" }),
  ).toBeVisible();
  await button(moment, "Przyjmij").click();
  await expect(moment).toBeHidden();
  const experience = async () =>
    (await (await player.request.get("/api/characters/sali")).json()).character
      .experience;
  await expect
    .poll(async () => {
      const { level, sessionRawXP } = await experience();
      return { level, sessionRawXP };
    })
    .toEqual({ level: 11, sessionRawXP: 0 });
  // Taken once: it does not come back.
  await player.reload();
  await expect(row(table(player), sali)).toBeVisible();
  await player.waitForTimeout(1000);
  await expect(player.locator("dialog[open]")).toHaveCount(0);
});

test("campaign settings", async ({ campaign: { gm, player } }) => {
  const renamed = "Nowy Portal";
  await settings(gm).click();
  await gm.getByRole("textbox", { name: "Nazwa kampanii" }).fill(renamed);
  await button(gm, "Zapisz").click();
  await expect(player.getByRole("heading", { name: renamed })).toBeVisible();

  await button(gm, `Usuń z kampanii: ${sali}`).click();
  await button(
    gm.getByRole("dialog", { name: `Usunąć z kampanii: ${sali}?` }),
    "Usuń z kampanii",
  ).click();
  await expect(
    player.getByText("Nie ma takiej kampanii", { exact: true }),
  ).toBeVisible();

  await button(gm, "Usuń kampanię").click();
  await button(
    gm.getByRole("dialog", { name: `Usunąć kampanię ${renamed}?` }),
    "Usuń kampanię",
  ).click();
  await expect(gm).toHaveURL(/\/campaigns$/);
  await expect(gm.getByRole("button", { name: /Nowa kampania/ })).toBeVisible();
  await expect(gm.getByRole("link", { name: renamed })).toHaveCount(0);
});

test("a signed-out player joins with the character from their browser", async ({
  campaign: { gm, invite },
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ baseURL });
  await context.route("https://**", (route) => route.abort());
  await context.addInitScript(
    (save) => {
      if (!localStorage.getItem("wow-rpg-character"))
        localStorage.setItem("wow-rpg-character", save);
    },
    JSON.stringify({ character: { ...zhaaraSave, name: zhaara }, meta: {} }),
  );
  const page = await context.newPage();
  await page.goto(invite);
  // The game is there before signing in, with the party and the player's own character at the table.
  await expect(page.getByRole("heading", { name: campaignName })).toBeVisible();
  await expect(page.getByText(sali, { exact: true })).toBeVisible();
  await expect(page.getByText(zhaara, { exact: true }).last()).toBeVisible();
  await expect(button(page, "Zaloguj się i dołącz")).toBeVisible();

  await context.request.post("/api/test/login", {
    data: { email: `olek-${crypto.randomUUID()}@example.test`, name: "Olek" },
  });
  await joinCampaign(page, invite, zhaara);
  await expectOrder(table(gm), [sali, zhaara]);
  // The character stays open: their campaign is a tab of their sheet.
  await page.goto("/info");
  await page.getByRole("link", { name: "Kampania", exact: true }).click();
  await expectOrder(table(page), [sali, zhaara]);
  await context.close();
});

test("a player without a character creates one and comes back to the invitation", async ({
  campaign: { gm, invite },
  signIn,
}) => {
  const page = await signIn("Ewa");
  await page.goto(invite);
  await button(page, "Stwórz postać").click();
  await expect(page).toHaveURL(/\/create$/);
  await expect(page.getByText(/Tworzysz postać do kampanii/)).toBeVisible();

  const next = button(page, "Dalej");
  await page
    .getByRole("combobox", { name: "Rasa", exact: true })
    .selectOption({ label: "Ludzie" });
  await next.click();
  await next.click();
  await page
    .getByRole("radiogroup", { name: "Klasa", exact: true })
    .getByRole("radio", { name: /^Wojownik\b/ })
    .click();
  await page.getByRole("radio", { name: "+2 STA", exact: true }).check();
  await next.click();
  await page
    .getByRole("radiogroup", { name: "Ścieżka klasy" })
    .getByRole("radio", { name: /^Gladiator(?: |$)/ })
    .click();
  await next.click();
  await next.click();
  await page.getByRole("textbox", { name: "Imię postaci" }).fill("Ewka");
  await button(page, "Utwórz postać").click();

  await expect(page).toHaveURL(/\/join\//);
  await button(page, "Dołącz jako Ewka").click();
  await expectOrder(table(gm), [sali, "Ewka"]);
  await expectOrder(table(page), [sali, "Ewka"]);
});
