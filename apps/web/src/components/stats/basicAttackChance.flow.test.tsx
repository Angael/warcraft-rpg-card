// @vitest-environment happy-dom
/**
 * Entering Stan bitewny raises the basic attack's hit chance by 5 on the battle tab; the number turns to the info
 * tone and its calculation names the stance.
 */
import { toSave } from "@/domain/save/saveV2";
import { openApp, seedSave } from "@/test/renderApp";
import { createDefaultCharacter } from "@/types/character";
import { screen, within } from "@testing-library/react";
import { expect, it } from "vitest";

const STANCE = "ability:orez:stan_bitewny";

const attackRow = () =>
  screen
    .getAllByText("Atak podstawowy")
    .map((el) => el.closest("li"))
    .find(Boolean) as HTMLElement;

const chanceOf = (row: HTMLElement) => {
  const fact = row.querySelector("[data-tone]") as HTMLElement;
  return { fact, value: Number.parseInt(fact.textContent ?? "", 10) };
};

it("Stan bitewny adds +5 to the basic attack chance, in the info tone, named in the breakdown", async () => {
  const character = createDefaultCharacter();
  character.isCreated = true;
  character.abilities.abilities.push({ abilityId: STANCE, bought: true });
  seedSave({ character: toSave(character) });
  const user = await openApp("/battle");

  await screen.findAllByText("Atak podstawowy");
  const before = chanceOf(attackRow());
  expect(before.fact.dataset.tone).toBe("accent");

  const stanceCard = (
    await screen.findByText("Stan bitewny", { selector: "article h4" })
  ).closest("article") as HTMLElement;
  await user.click(
    within(stanceCard).getByRole("button", { name: /^Wejdź: Stan bitewny/ }),
  );

  const after = chanceOf(attackRow());
  expect(after.value).toBe(before.value + 5);
  expect(after.fact.dataset.tone).toBe("info");

  await user.hover(within(after.fact).getByText(`${after.value}%`));
  const tooltip = await screen.findByText("Szansa trafienia");
  const breakdown = tooltip.parentElement as HTMLElement;
  within(breakdown).getByText("Stan bitewny");
  within(breakdown).getByText("+5");
});
