// @vitest-environment happy-dom
/**
 * Drives handbook race, class and path selections through the creation wizard to the saved character.
 * Dragging a characteristic value needs layout, so it stays in `e2e/creation.spec.ts`.
 */
import { openApp, readSave } from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";

const characters = [
  {
    race: "Ludzie",
    origins: true,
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
    origins: true,
    characterClass: "Mnich",
    path: "Droga Pięści",
    classPick: "Detoks",
    choices: { "class:mnich/starter_ability": "detoks" },
    abilities: ["Detoks", "Pokora"],
    size: "mały",
  },
];

const inGroup = async (name: string) =>
  within(await screen.findByRole("radiogroup", { name }));
const value = (stat: string) =>
  screen.getByLabelText(new RegExp(`^${stat} \\(`), { selector: "button" });

it.each(characters)(
  "creates $race · $characterClass · $path",
  async (character) => {
    const user = await openApp("/create");
    const next = () =>
      user.click(screen.getByRole("button", { name: "Dalej" }));

    const races = await inGroup("Rasa");
    expect(screen.queryByRole("combobox")).toBeNull();
    const race = races.getByRole("radio", { name: character.race });
    await user.click(race);
    // Clicked again it is unpicked, so the choice starts over.
    await user.click(race);
    expect(race.getAttribute("aria-checked")).toBe("false");
    await user.click(race);
    if (character.loa) {
      const loa = await inGroup("Loa");
      await user.click(loa.getByRole("radio", { name: /^Gonk\b/ }));
    }
    // A race without origins goes straight to the class.
    await next();
    if (character.origins) await next();
    const classes = await inGroup("Klasa");
    await user.click(
      classes.getByRole("radio", {
        name: new RegExp(`^${character.characterClass}\\b`),
      }),
    );
    const pick = screen.getByRole<HTMLInputElement>("radio", {
      name: character.classPick,
    });
    await user.click(pick);
    expect(pick.checked).toBe(true);
    await next();
    const paths = await inGroup("Ścieżka klasy");
    await user.click(
      paths.getByRole("radio", {
        name: new RegExp(`^${character.path}(?: |$)`),
      }),
    );
    await next();

    // The class's recommended split is there from the start; clicking two values swaps them.
    expect(value("WS").textContent).toBe("24");
    expect(value("BS").textContent).toBe("14");
    expect(screen.queryByRole("combobox")).toBeNull();
    await user.click(value("WS"));
    await user.click(value("BS"));
    expect(value("WS").textContent).toBe("14");
    expect(value("BS").textContent).toBe("24");
    await user.click(value("WS"));
    await user.click(value("STR"));
    expect(value("STR").textContent).toBe("14");
    await user.click(
      screen.getByRole("button", { name: /^Przywróć zalecane/ }),
    );
    expect(value("WS").textContent).toBe("24");
    await user.click(value("WS"));
    await user.click(value("BS"));
    await next();

    const summary = within(await screen.findByRole("main"));
    await user.click(summary.getByRole("textbox", { name: "Imię postaci" }));
    await user.paste("Postać testowa");
    for (const name of character.abilities)
      expect(
        summary.getByRole("button", { name: new RegExp(`^${name}`) }),
      ).toBeTruthy();
    if (character.size)
      expect(summary.getByText(`Rozmiar: ${character.size}`)).toBeTruthy();
    // The books it can buy from are there to read.
    await user.click(summary.getAllByRole("tab")[1]!);
    expect(summary.getByRole("region", { name: "Krąg I" })).toBeTruthy();

    await user.click(summary.getByRole("button", { name: "Utwórz postać" }));
    await user.click(await screen.findByLabelText("Menu postaci"));
    expect(
      await screen.findByText(
        `${character.race} · ${character.characterClass}`,
      ),
    ).toBeTruthy();
    await user.keyboard("{Escape}");
    await waitFor(() =>
      expect(readSave()).toMatchObject({
        character: {
          name: "Postać testowa",
          schemaVersion: 16,
          grantChoices: character.choices,
          characteristics: { WS: { base: 14 }, BS: { base: 24 } },
        },
      }),
    );
  },
);
