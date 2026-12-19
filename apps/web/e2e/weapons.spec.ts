// Verify inline weapon controls and formula explanations in the real sheet layout.
import dalinar from "../src/domain/character/__fixtures__/v1-saves/dalinar.json" with {
  type: "json",
};
import { expect, seedSave, test } from "./fixtures";
test("weapon effects update the sheet and expose the underlying rolls", async ({
  page,
}, info) => {
  const weapon = {
    ...dalinar.weapons[0],
    name: "Kosa Eluny",
    type: "melee",
    count: 1,
    damage: "1d10+1/10 STR",
    notes: `Relikt – broń dwuręczna (kostur)
+4 do wszystkich statystyk

Magiczna Kosa (pasywne) – obrażenia kostura wynoszą 1d10+1/10 STR. Zapewnia +10 do szansy na trafienie krytyczne. Wszystkie obrażenia zadawane przez postać zwiększone są o 1/10 SPT.

Przekleństwo Formy Watahy – za każdą godzinę posiadania Kosy użytkownik wykonuje test na Koncentrację+15.

Wezwanie Watahy – szansa UM-15. Test przeciwstawny UM-20 (użytkownika) przeciw Koncentracji+20 (worgena).`,
  };
  await seedSave(page, {
    ...dalinar,
    weapons: [
      weapon,
      {
        ...weapon,
        name: "Kusza Cichego Zabójcy",
        type: "ranged",
        damage: "1d8",
        notes: '+4 AGY\nEfekt: +2 do "Szybkości".',
      },
    ],
  });
  await page.goto("/equipment");
  const all = page.getByRole("button", { name: /^\+4 do wszystkich cech,/ });
  await all.click();
  await page
    .getByRole("switch", { name: "Dolicz 4 do wszystkich 9 cech" })
    .click();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /^\+2 do szybkości,/ }).click();
  await page.getByRole("switch", { name: "Dolicz 2 do szybkości" }).click();
  await page.keyboard.press("Escape");
  const rack = page.getByRole("list").filter({ has: all });
  await expect(rack).toContainText("Koncentracji+20 (worgena)");
  await expect(rack).not.toContainText("Koncentrację+15");
  expect(await rack.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true,
  );
  await page.mouse.move(0, 0);
  await rack.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await rack.screenshot({ path: info.outputPath("weapons.png") });
  await rack.getByText(/^1d10/).last().hover();
  await expect(page.getByRole("dialog")).toContainText("1d10+1/10 STR");
});
