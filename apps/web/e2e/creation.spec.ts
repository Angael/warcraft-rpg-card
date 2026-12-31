// One full creation in a real browser, with the characteristic drag. Other characters: src/components/creation.flow.test.tsx.
import { expect, readSave, test } from "./fixtures";

const character = {
  race: "Trolle Zandalari",
  characterClass: "Wojownik",
  path: "Gladiator",
  classPick: "+2 STA",
  choices: {
    "ability:plemiona_trolli_trolle_zandalari:kraina_bogow/loa": "gonk",
    "class:wojownik/characteristic": "sta",
  },
  abilities: ["Kraina Bogów"],
};

test(`creates ${character.race} · ${character.characterClass} · ${character.path} @phone`, async ({
  page,
}) => {
  await page.addInitScript(() => {
    if (window.top === window && !sessionStorage.getItem("e2e:cleared")) {
      localStorage.clear();
      sessionStorage.setItem("e2e:cleared", "1");
    }
  });
  await page.goto("/create");

  const next = page.getByRole("button", { name: "Dalej", exact: true });
  await page
    .getByRole("radiogroup", { name: "Rasa", exact: true })
    .getByRole("radio", { name: character.race, exact: true })
    .click();

  await page
    .getByRole("radiogroup", { name: "Loa" })
    .getByRole("radio", { name: /^Gonk\b/ })
    .click();
  await next.click();
  await page
    .getByRole("radiogroup", { name: "Klasa", exact: true })
    .getByRole("radio", {
      name: new RegExp(`^${character.characterClass}\\b`),
    })
    .click();
  await page
    .getByRole("radio", { name: character.classPick, exact: true })
    .check();
  await next.click();
  await page
    .getByRole("radiogroup", { name: "Ścieżka klasy" })
    .getByRole("radio", { name: new RegExp(`^${character.path}(?: |$)`) })
    .click();
  await next.click();

  // The class's recommended split is there from the start; dragging swaps two values.
  const value = (stat: string) =>
    page.getByRole("button", { name: new RegExp(`^${stat} \\(`) });
  await expect(value("WS")).toHaveText("24");
  await expect(value("BS")).toHaveText("14");
  await expect(page.getByRole("combobox")).toHaveCount(0);
  const from = await value("WS").boundingBox();
  const to = await value("BS").boundingBox();
  if (!from || !to) throw new Error("Characteristic values not visible");
  await page.mouse.move(from.x + 20, from.y + 20);
  await page.mouse.down();
  await page.mouse.move(to.x + 20, to.y + 20, { steps: 5 });
  await page.mouse.up();
  await expect(value("WS")).toHaveText("14");
  await expect(value("BS")).toHaveText("24");
  // Two clicks (or taps) swap as well.
  await value("WS").click();
  await value("STR").click();
  await expect(value("STR")).toHaveText("14");
  await page.getByRole("button", { name: /^Przywróć zalecane/ }).click();
  await expect(value("WS")).toHaveText("24");
  await value("WS").click();
  await value("BS").click();
  await next.click();
  const summary = page.getByRole("main");
  await summary
    .getByRole("textbox", { name: "Imię postaci" })
    .fill("Postać testowa");
  for (const ability of character.abilities) {
    await expect(
      summary.getByRole("button", { name: new RegExp(`^${ability}`) }),
    ).toBeVisible();
  }

  await summary.getByRole("button", { name: "Utwórz postać" }).click();
  const characterMenu = page.getByRole("button", { name: "Menu postaci" });
  await characterMenu.click();
  await expect(
    page.getByText(`${character.race} · ${character.characterClass}`, {
      exact: true,
    }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect
    .poll(() => readSave(page))
    .toMatchObject({
      character: {
        name: "Postać testowa",
        schemaVersion: 16,
        grantChoices: character.choices,
        characteristics: { WS: { base: 14 }, BS: { base: 24 } },
      },
    });
});
