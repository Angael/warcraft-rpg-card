// Drives handbook race, class and path selections through the creation wizard.
import { expect, readSave, test } from "./fixtures";

const characters = [
  {
    race: "Ludzie",
    characterClass: "Wojownik",
    path: "Gladiator",
    classPick: "+2 STA",
    choices: { "class:wojownik/characteristic": "sta" },
    abilities: ["Gniew", "Heroiczny cios", "Triumf"],
  },
  {
    race: "Trolle Zandalari",
    characterClass: "Wojownik",
    path: "Gladiator",
    loa: "Gonk",
    classPick: "+2 STA",
    choices: {
      "ability:plemiona_trolli_trolle_zandalari:kraina_bogow/loa": "gonk",
      "class:wojownik/characteristic": "sta",
    },
    abilities: ["Kraina Bogów"],
  },
  {
    race: "Gnomy",
    characterClass: "Mnich",
    path: "Droga Pięści",
    classPick: "Detoks",
    choices: { "class:mnich/starter_ability": "detoks" },
    abilities: ["Detoks", "Pokora"],
    size: "Mały",
  },
];

for (const character of characters) {
  test(`creates ${character.race} · ${character.characterClass} · ${character.path}`, async ({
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
      .getByRole("combobox", { name: "Rasa", exact: true })
      .selectOption({ label: character.race });
    if (character.loa) {
      await page
        .getByRole("radiogroup", { name: "Loa" })
        .getByRole("radio", { name: /^Gonk\b/ })
        .click();
    }
    await next.click();
    await next.click();
    await page
      .getByRole("radiogroup", { name: "Klasa", exact: true })
      .getByRole("radio", {
        name: new RegExp(`^${character.characterClass}\\b`),
      })
      .click();
    await page
      .getByRole("button", { name: character.classPick, exact: true })
      .click();
    await next.click();
    await page
      .getByRole("radiogroup", { name: "Ścieżka klasy" })
      .getByRole("radio", { name: new RegExp(`^${character.path}(?: |$)`) })
      .click();
    await next.click();

    // Dev builds pre-fill the characteristic pool; the production build (CI) doesn't.
    const pool = [14, 16, 18, 18, 20, 20, 22, 22, 24];
    const characteristics = page.getByRole("combobox");
    await expect(characteristics).toHaveCount(pool.length);
    for (const [index, value] of pool.entries()) {
      const select = characteristics.nth(index);
      if ((await select.inputValue()) === "") {
        await select.selectOption(String(value));
      }
    }
    await next.click();
    const summary = page.getByRole("main");
    await summary
      .getByRole("textbox", { name: "Imię postaci" })
      .fill("Postać testowa");
    for (const ability of character.abilities) {
      await expect(summary.getByText(ability, { exact: true })).toBeVisible();
    }
    if (character.size) {
      await expect(
        summary.getByText(character.size, { exact: true }),
      ).toBeVisible();
    }

    await summary.getByRole("button", { name: "Utwórz postać" }).click();
    const characterMenu = page.getByRole("button", { name: "Menu postaci" });
    await expect(
      characterMenu.getByText(
        `${character.race} · ${character.characterClass}`,
        { exact: true },
      ),
    ).toBeVisible();
    await expect
      .poll(() => readSave(page))
      .toMatchObject({
        character: {
          name: "Postać testowa",
          schemaVersion: 7,
          grantChoices: character.choices,
        },
      });
  });
}
