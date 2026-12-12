// @vitest-environment happy-dom
/**
 * A state is a toggle: "Wejdź" turns into a pressed "Aktywny", the state is listed in "Twoje statusy" on the battle
 * tab (also outside a campaign), and pressing it again leaves it. An ability with ways of use pays the way picked
 * in the chevron menu.
 */
import { toSave } from "@/domain/save/saveV2";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { createDefaultCharacter } from "@/types/character";
import { screen, within } from "@testing-library/react";
import { expect, it } from "vitest";

const STANCE = "ability:orez:stan_bitewny";
const AIMED = "ability:walka:miedzy_oczy";

const seedOwned = (abilityId: string) => {
  const character = createDefaultCharacter();
  character.isCreated = true;
  character.resources.energyName = "Energia";
  character.resources.energy.current = 5;
  character.abilities.abilities.push({ abilityId, bought: true });
  seedSave({ character: toSave(character) });
};

const card = async (name: string) =>
  (await screen.findByText(name, { selector: "article h4" })).closest(
    "article",
  ) as HTMLElement;

it("Stan bitewny: Wejdź, Aktywny in Twoje statusy, pressing again leaves it", async () => {
  seedOwned(STANCE);
  const user = await openApp("/battle");
  const enter = within(await card("Stan bitewny")).getByRole("button", {
    name: /^Wejdź: Stan bitewny/,
  });
  expect(enter.textContent).toContain("Wejdź");
  expect(enter.getAttribute("aria-pressed")).toBe("false");
  await user.click(enter);

  const active = within(await card("Stan bitewny")).getByRole("button", {
    name: /^Stan bitewny: aktywny/,
  });
  expect(active.textContent).toContain("Aktywny");
  expect(active.getAttribute("aria-pressed")).toBe("true");
  const statuses = screen.getByRole("region", { name: "Twoje statusy" });
  within(statuses).getByText("Stan bitewny");

  await user.click(active);
  expect(readSave().character.battle.active).toEqual([]);
  expect(screen.queryByRole("region", { name: "Twoje statusy" })).toBeNull();
  within(await card("Stan bitewny")).getByRole("button", {
    name: /^Wejdź: Stan bitewny/,
  });
});

it("Między oczy: the second way in the menu pays its own cost", async () => {
  seedOwned(AIMED);
  const user = await openApp("/abilities");
  const article = await card("Między oczy");
  await user.click(
    within(article).getByRole("button", { name: "Sposoby użycia" }),
  );
  await user.click(
    await screen.findByRole("menuitem", { name: /Bronią dwuręczną/ }),
  );
  expect(readSave().character.resources.energy).toBe(1);
  expect(readSave().character.battle.turn[0].wayId).toBe("dwureczna");
});

it("Without a campaign, Koniec tury in Twoje statusy counts a buff's turns down", async () => {
  const BUFF = "ability:ludzie_krolestwo_stormwind:za_przymierze";
  const character = createDefaultCharacter();
  character.isCreated = true;
  character.battle = {
    ...character.battle,
    active: [{ entryId: BUFF, turnsLeft: 2 }],
  };
  seedSave({ character: toSave(character) });
  const user = await openApp("/battle");
  const statuses = await screen.findByRole("region", { name: "Twoje statusy" });
  await user.click(
    within(statuses).getByRole("button", { name: "Koniec tury" }),
  );
  expect(readSave().character.battle.active).toEqual([
    { entryId: BUFF, turnsLeft: 1 },
  ]);
  await user.click(
    within(statuses).getByRole("button", { name: "Koniec tury" }),
  );
  expect(readSave().character.battle.active).toEqual([]);
  expect(screen.queryByRole("region", { name: "Twoje statusy" })).toBeNull();
});
