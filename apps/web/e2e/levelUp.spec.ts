// Covers Dalinar's migrated path progression and saving newly unlocked picks.
import dalinar from "../src/domain/character/__fixtures__/v1-saves/dalinar.json" with {
  type: "json",
};
import { expect, readSave, seedSave, test } from "./fixtures";
// A current save from before „Wyrzeczenia” had its talent choice.
import lowcaDemonow from "./lowcaDemonow.save.json" with { type: "json" };

test("Dalinar saves his level 11 Gladiator picks", async ({ page }) => {
  await seedSave(page, dalinar);
  await page.goto("/info");
  await page.getByRole("button", { name: "Ustaw poziom i PD" }).click();
  const experience = page.getByRole("dialog", { name: "Ustaw doświadczenie" });
  await expect(
    experience.getByRole("spinbutton", { name: "Poziom" }),
  ).toHaveValue("10");
  await experience.getByRole("spinbutton", { name: "Poziom" }).fill("11");
  await experience.getByRole("button", { name: "Zapisz", exact: true }).click();
  await expect(experience).toBeHidden();

  await page
    .getByRole("navigation", { name: "Punkty umiejętności" })
    .getByRole("link", { name: "Klasa" })
    .click();
  const level = page.getByTestId("path-level-card").filter({
    has: page.getByText("Poziom 11", { exact: true }),
  });
  await expect(level.getByText("Do wyboru", { exact: true })).toBeVisible();
  await level.getByRole("button", { name: "Wybierz", exact: true }).click();

  const picks = page.getByRole("dialog", { name: "Gladiator · poziom 11" });
  const selected = [
    "+4 CHA",
    "Zaczynasz każdą walkę z 1 dodatkowym punktem Gniewu",
  ];
  for (const option of selected) {
    await picks
      .getByRole("button", { name: `Wybierz: ${option}`, exact: true })
      .click();
  }
  await picks.getByRole("button", { name: "Zapisz wybór" }).click();
  await expect(picks).toBeHidden();
  await expect(
    level.getByRole("button", { name: "Zmień", exact: true }),
  ).toBeVisible();
  await expect(level.getByText("Do wyboru", { exact: true })).toBeHidden();
  await expect
    .poll(() => readSave(page))
    .toMatchObject({
      character: {
        experience: { level: 11 },
        pathOptionIds: expect.arrayContaining([
          "pathOption:wojownik:gladiator:11:opt_2",
          "pathOption:wojownik:gladiator:11:opt_4",
        ]),
      },
    });
  await page.reload();
  await expect(
    level.getByRole("button", { name: "Zmień", exact: true }),
  ).toBeVisible();
  await expect(level.getByText("Do wyboru", { exact: true })).toBeHidden();
  for (const option of selected) {
    await expect(
      level.getByText(option, { exact: true }).first(),
    ).toBeVisible();
  }
});

test("a path option owned before it got its extra talent asks for the pick", async ({
  page,
}) => {
  const optionId = "pathOption:czarnoksieznik:lowca_demonow:12";
  await seedSave(page, lowcaDemonow);
  await page.goto("/info");
  await page.getByRole("button", { name: /^\d+\s*bonus.* ścieżki$/ }).click();
  const level = page.getByTestId("path-level-card").filter({
    has: page.getByText("Poziom 12", { exact: true }),
  });
  await expect(level.getByText("Do wyboru", { exact: true })).toBeVisible();
  await level.getByRole("button", { name: "Uzupełnij", exact: true }).click();

  const picks = page.getByRole("dialog", { name: "Łowca Demonów · poziom 12" });
  const save = picks.getByRole("button", { name: "Zapisz wybór" });
  await expect(save).toBeDisabled();
  await picks.getByRole("combobox").first().selectOption("grymuar");
  await save.click();
  await expect(picks).toBeHidden();
  await expect(
    level.getByRole("button", { name: "Zmień", exact: true }),
  ).toBeVisible();
  await expect(level.getByText("Do wyboru", { exact: true })).toBeHidden();
  await expect
    .poll(() => readSave(page))
    .toMatchObject({
      character: {
        grantChoices: {
          [`${optionId}:wyrzeczenia/extra_talent`]: "grymuar",
          [`${optionId}:opt_3/characteristic`]: "sta",
        },
      },
    });
  await page.reload();
  await expect(
    level.getByRole("button", { name: "Zmień", exact: true }),
  ).toBeVisible();
  await expect(level.getByText("Do wyboru", { exact: true })).toBeHidden();
});
